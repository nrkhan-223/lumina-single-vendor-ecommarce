from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from backend.core.database import get_db
from backend.api.deps import get_current_admin_user
from backend.models.catalog import Banner
from backend.models.user import User
from backend.schemas.catalog import BannerUpdate, BannerResponse

router = APIRouter()

@router.get("/", response_model=List[BannerResponse])
async def list_banners(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Banner))
    return result.scalars().all()

@router.put("/{banner_id}", response_model=BannerResponse)
async def update_banner(
    banner_id: str,
    banner_in: BannerUpdate,
    current_admin: User = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Banner).where(Banner.id == banner_id))
    banner = result.scalars().first()
    if not banner:
        raise HTTPException(status_code=404, detail="Banner not found")
        
    update_data = banner_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(banner, field, value)
        
    await db.commit()
    await db.refresh(banner)
    return banner
