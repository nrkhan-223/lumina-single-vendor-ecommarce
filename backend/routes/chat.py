import json
from typing import List, Dict
from fastapi import APIRouter, Depends, HTTPException, status, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload
from jose import jwt, JWTError

from backend.core.config import settings
from backend.core.database import get_db, AsyncSessionLocal
from backend.api.deps import get_current_user, get_current_admin_user
from backend.models.chat import Conversation, Message
from backend.models.user import User, UserRole
from backend.schemas.chat import ConversationResponse, MessageResponse, MessageCreate
from backend.schemas.user import TokenData

router = APIRouter()

# Simple In-Memory WebSocket Connection Manager
class ConnectionManager:
    def __init__(self):
        # Maps conversation_id to a list of active WebSockets
        self.active_connections: Dict[str, List[WebSocket]] = {}

    async def connect(self, websocket: WebSocket, conversation_id: str):
        await websocket.accept()
        if conversation_id not in self.active_connections:
            self.active_connections[conversation_id] = []
        self.active_connections[conversation_id].append(websocket)

    def disconnect(self, websocket: WebSocket, conversation_id: str):
        if conversation_id in self.active_connections:
            self.active_connections[conversation_id].remove(websocket)
            if not self.active_connections[conversation_id]:
                del self.active_connections[conversation_id]

    async def broadcast_to_conversation(self, conversation_id: str, message: dict):
        if conversation_id in self.active_connections:
            for connection in self.active_connections[conversation_id]:
                await connection.send_json(message)

manager = ConnectionManager()

# --- REST Endpoints for Chat History ---

@router.get("/conversations", response_model=List[ConversationResponse])
async def get_conversations(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    query = select(Conversation).options(selectinload(Conversation.customer))
    
    if current_user.role != UserRole.admin:
        # Customers only see their own conversation
        query = query.where(Conversation.customer_id == current_user.id)
        
    result = await db.execute(query.order_by(Conversation.updated_at.desc()))
    return result.scalars().all()

@router.get("/conversations/{conversation_id}/messages", response_model=List[MessageResponse])
async def get_messages(
    conversation_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Conversation).where(Conversation.id == conversation_id))
    conversation = result.scalars().first()
    
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")
        
    if current_user.role != UserRole.admin and conversation.customer_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
        
    # Mark messages as read based on who is fetching
    if current_user.role == UserRole.admin:
        conversation.unread_by_admin = 0
    else:
        conversation.unread_by_customer = 0
        
    await db.commit()
        
    msg_result = await db.execute(
        select(Message)
        .where(Message.conversation_id == conversation_id)
        .order_by(Message.created_at.asc())
    )
    return msg_result.scalars().all()

# --- WebSockets ---

async def get_user_from_token(token: str) -> User:
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            return None
    except JWTError:
        return None
        
    async with AsyncSessionLocal() as db:
        result = await db.execute(select(User).where(User.email == email))
        return result.scalars().first()

@router.websocket("/ws/{conversation_id}")
async def websocket_endpoint(websocket: WebSocket, conversation_id: str, token: str):
    user = await get_user_from_token(token)
    if not user:
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return

    # Verify access to conversation
    async with AsyncSessionLocal() as db:
        result = await db.execute(select(Conversation).where(Conversation.id == conversation_id))
        conversation = result.scalars().first()
        
        # Auto-create conversation for customer if it doesn't exist
        if not conversation and user.role == UserRole.customer:
            conversation = Conversation(customer_id=user.id)
            db.add(conversation)
            await db.commit()
            await db.refresh(conversation)
            conversation_id = str(conversation.id)
        elif not conversation:
            await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
            return
            
        if user.role != UserRole.admin and conversation.customer_id != user.id:
            await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
            return

    await manager.connect(websocket, conversation_id)
    try:
        while True:
            data = await websocket.receive_text()
            
            # Save message to DB
            async with AsyncSessionLocal() as db:
                # Re-fetch conversation to update timestamps and unread counts
                conv_result = await db.execute(select(Conversation).where(Conversation.id == conversation_id))
                conv = conv_result.scalars().first()
                
                if user.role == UserRole.admin:
                    conv.unread_by_customer += 1
                else:
                    conv.unread_by_admin += 1

                new_msg = Message(
                    conversation_id=conversation_id,
                    sender_id=user.id,
                    sender_role=user.role,
                    content=data
                )
                db.add(new_msg)
                await db.commit()
                await db.refresh(new_msg)
                
                # Broadcast back to all clients in the conversation
                response_data = {
                    "id": str(new_msg.id),
                    "conversation_id": str(new_msg.conversation_id),
                    "sender_id": str(new_msg.sender_id),
                    "sender_role": new_msg.sender_role,
                    "content": new_msg.content,
                    "created_at": new_msg.created_at.isoformat()
                }
                await manager.broadcast_to_conversation(conversation_id, response_data)
                
    except WebSocketDisconnect:
        manager.disconnect(websocket, conversation_id)
