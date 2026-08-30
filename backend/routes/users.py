from typing import Annotated, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from core.database import get_db
from api.deps import get_current_user, get_current_admin_user
from models.user import User, Address
from schemas.user import UserResponse, UserUpdate, AddressResponse, AddressCreate

router = APIRouter()

@router.get("/me", response_model=UserResponse)
async def read_user_me(
    current_user: Annotated[User, Depends(get_current_user)]
):
    return current_user

@router.put("/me", response_model=UserResponse)
async def update_user_me(
    user_in: UserUpdate,
    current_user: Annotated[User, Depends(get_current_user)],
    db: AsyncSession = Depends(get_db)
):
    if user_in.first_name is not None:
        current_user.first_name = user_in.first_name
    if user_in.last_name is not None:
        current_user.last_name = user_in.last_name
        
    await db.commit()
    await db.refresh(current_user)
    return current_user

@router.get("/admin", response_model=List[UserResponse])
async def admin_get_all_users(
    current_admin: Annotated[User, Depends(get_current_admin_user)],
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(User).order_by(User.created_at.desc()))
    return result.scalars().all()

@router.get("/me/addresses", response_model=List[AddressResponse])
async def read_user_addresses(
    current_user: Annotated[User, Depends(get_current_user)],
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Address).where(Address.user_id == current_user.id)
    )
    return result.scalars().all()

@router.post("/me/addresses", response_model=AddressResponse)
async def create_user_address(
    address_in: AddressCreate,
    current_user: Annotated[User, Depends(get_current_user)],
    db: AsyncSession = Depends(get_db)
):
    # If this is set to default, optionally unset other defaults here
    
    address = Address(
        **address_in.model_dump(),
        user_id=current_user.id
    )
    db.add(address)
    await db.commit()
    await db.refresh(address)
    return address
