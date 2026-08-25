from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload

from backend.core.database import get_db
from backend.api.deps import get_current_admin_user
from backend.models.catalog import Category, Subcategory
from backend.models.user import User
from backend.schemas.catalog import CategoryCreate, CategoryResponse, SubcategoryCreate, SubcategoryResponse

router = APIRouter()

@router.get("/", response_model=List[CategoryResponse])
async def list_categories(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Category).options(selectinload(Category.subcategories))
    )
    return result.scalars().all()

@router.post("/", response_model=CategoryResponse, status_code=status.HTTP_201_CREATED)
async def create_category(
    category_in: CategoryCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Category).where(Category.slug == category_in.slug))
    if result.scalars().first():
        raise HTTPException(status_code=400, detail="Category with this slug already exists")
        
    category = Category(**category_in.model_dump())
    db.add(category)
    await db.commit()
    await db.refresh(category)
    
    # Return with empty subcategories list
    category.subcategories = []
    return category

@router.post("/{category_id}/subcategories", response_model=SubcategoryResponse, status_code=status.HTTP_201_CREATED)
async def create_subcategory(
    category_id: str,
    sub_in: SubcategoryCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    # Check if parent category exists
    cat_result = await db.execute(select(Category).where(Category.id == category_id))
    if not cat_result.scalars().first():
        raise HTTPException(status_code=404, detail="Category not found")
        
    subcategory = Subcategory(
        **sub_in.model_dump(),
        category_id=category_id
    )
    db.add(subcategory)
    await db.commit()
    await db.refresh(subcategory)
    return subcategory

@router.delete("/{category_id}/subcategories/{subcategory_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_subcategory(
    category_id: str,
    subcategory_id: str,
    current_admin: User = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Subcategory).where(
            Subcategory.id == subcategory_id,
            Subcategory.category_id == category_id
        )
    )
    subcategory = result.scalars().first()
    if not subcategory:
        raise HTTPException(status_code=404, detail="Subcategory not found")
        
    await db.delete(subcategory)
    await db.commit()
    return None
