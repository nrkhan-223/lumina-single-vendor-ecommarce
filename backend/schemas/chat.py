from pydantic import BaseModel
from typing import Optional, List
from uuid import UUID
from datetime import datetime
from backend.models.user import UserRole
from backend.schemas.user import UserResponse

class MessageCreate(BaseModel):
    content: str

class MessageResponse(BaseModel):
    id: UUID
    conversation_id: UUID
    sender_id: UUID
    sender_role: UserRole
    content: str
    created_at: datetime

    class Config:
        from_attributes = True

class ConversationResponse(BaseModel):
    id: UUID
    customer_id: UUID
    unread_by_admin: int
    unread_by_customer: int
    updated_at: datetime
    customer: Optional[UserResponse] = None
    messages: List[MessageResponse] = []

    class Config:
        from_attributes = True
