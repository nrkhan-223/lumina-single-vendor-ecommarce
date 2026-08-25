from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload

from backend.core.database import get_db
from backend.api.deps import get_current_user, get_current_admin_user
from backend.models.order import Order, OrderItem, OrderStatus
from backend.models.catalog import Product
from backend.models.user import User, Address
from backend.schemas.order import OrderCreate, OrderResponse, OrderStatusUpdate

router = APIRouter()

@router.post("/checkout", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
async def checkout(
    order_in: OrderCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    # Verify address belongs to user
    address_result = await db.execute(
        select(Address).where(Address.id == order_in.shipping_address_id, Address.user_id == current_user.id)
    )
    if not address_result.scalars().first():
        raise HTTPException(status_code=400, detail="Invalid shipping address")

    total_amount = 0
    order_items = []

    # Verify products and calculate total securely from DB prices
    for item in order_in.items:
        prod_result = await db.execute(select(Product).where(Product.id == item.product_id))
        product = prod_result.scalars().first()
        
        if not product:
            raise HTTPException(status_code=400, detail=f"Product {item.product_id} not found")
        
        if product.stock_quantity < item.quantity:
            raise HTTPException(status_code=400, detail=f"Not enough stock for product {product.name}")
        
        # Decrease stock
        product.stock_quantity -= item.quantity
        
        item_total = product.price * item.quantity
        total_amount += item_total
        
        order_items.append(OrderItem(
            product_id=product.id,
            quantity=item.quantity,
            unit_price=product.price
        ))

    # Create Order
    order = Order(
        user_id=current_user.id,
        status=OrderStatus.pending,
        total_amount=total_amount,
        shipping_address_id=order_in.shipping_address_id,
        items=order_items
    )
    
    db.add(order)
    await db.commit()
    await db.refresh(order)

    # Reload with relationships for response
    result = await db.execute(
        select(Order)
        .options(
            selectinload(Order.items).selectinload(OrderItem.product),
            selectinload(Order.address)
        )
        .where(Order.id == order.id)
    )
    return result.scalars().first()

@router.get("/me", response_model=List[OrderResponse])
async def get_my_orders(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Order)
        .options(
            selectinload(Order.items).selectinload(OrderItem.product),
            selectinload(Order.address)
        )
        .where(Order.user_id == current_user.id)
        .order_by(Order.created_at.desc())
    )
    return result.scalars().all()

@router.get("/admin", response_model=List[OrderResponse])
async def admin_get_all_orders(
    current_admin: User = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Order)
        .options(
            selectinload(Order.items).selectinload(OrderItem.product),
            selectinload(Order.address),
            selectinload(Order.user)
        )
        .order_by(Order.created_at.desc())
    )
    return result.scalars().all()

@router.patch("/{order_id}/status", response_model=OrderResponse)
async def update_order_status(
    order_id: str,
    status_update: OrderStatusUpdate,
    current_admin: User = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Order)
        .options(
            selectinload(Order.items).selectinload(OrderItem.product),
            selectinload(Order.address)
        )
        .where(Order.id == order_id)
    )
    order = result.scalars().first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
        
    order.status = status_update.status
    await db.commit()
    await db.refresh(order)
    return order
