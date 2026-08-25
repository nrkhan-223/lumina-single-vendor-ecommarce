from pydantic import BaseModel, Field
from typing import Optional, List
from uuid import UUID
from datetime import datetime
from decimal import Decimal
from backend.models.catalog import BannerType

# --- Product Images ---
class ProductImageBase(BaseModel):
    url: str
    is_primary: bool = False

class ProductImageCreate(ProductImageBase):
    pass

class ProductImageResponse(ProductImageBase):
    id: UUID
    product_id: UUID

    class Config:
        from_attributes = True

# --- Products ---
class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: Decimal = Field(ge=0)
    category: str
    subcategory: Optional[str] = None
    stock_quantity: int = Field(default=0, ge=0)

class ProductCreate(ProductBase):
    images: List[ProductImageCreate] = []

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[Decimal] = Field(None, ge=0)
    category: Optional[str] = None
    subcategory: Optional[str] = None
    stock_quantity: Optional[int] = Field(None, ge=0)
    images: Optional[List[ProductImageCreate]] = None

class ProductResponse(ProductBase):
    id: UUID
    created_at: datetime
    images: List[ProductImageResponse] = []

    class Config:
        from_attributes = True

# --- Subcategories ---
class SubcategoryBase(BaseModel):
    name: str
    slug: str

class SubcategoryCreate(SubcategoryBase):
    pass

class SubcategoryResponse(SubcategoryBase):
    id: UUID
    category_id: UUID

    class Config:
        from_attributes = True

# --- Categories ---
class CategoryBase(BaseModel):
    name: str
    slug: str

class CategoryCreate(CategoryBase):
    pass

class CategoryResponse(CategoryBase):
    id: UUID
    subcategories: List[SubcategoryResponse] = []

    class Config:
        from_attributes = True

# --- Banners ---
class BannerBase(BaseModel):
    title: str
    heading: str
    description: Optional[str] = None
    image_url: str
    link_url: str

class BannerUpdate(BannerBase):
    type: Optional[BannerType] = None
    title: Optional[str] = None
    heading: Optional[str] = None
    image_url: Optional[str] = None
    link_url: Optional[str] = None

class BannerResponse(BannerBase):
    id: UUID
    type: BannerType

    class Config:
        from_attributes = True
