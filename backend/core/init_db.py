import logging
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from core.config import settings
from core.security import get_password_hash
from models.user import User, UserRole
from models.catalog import Category, Subcategory, Banner, BannerType

logger = logging.getLogger(__name__)

async def init_db(db: AsyncSession) -> None:
    """
    Initializes the database with fixed default data:
    1. Fixed Administrator Account (admin@lumina.com)
    2. Default Categories & Subcategories
    3. Default Showcase Banners
    """
    try:
        # 1. Check / Seed Fixed Admin User
        admin_result = await db.execute(select(User).where(User.email == settings.FIRST_ADMIN_EMAIL))
        admin_user = admin_result.scalars().first()

        if not admin_user:
            logger.info(f"Creating default admin user: {settings.FIRST_ADMIN_EMAIL}")
            admin_user = User(
                email=settings.FIRST_ADMIN_EMAIL,
                password_hash=get_password_hash(settings.FIRST_ADMIN_PASSWORD),
                role=UserRole.admin,
                first_name=settings.FIRST_ADMIN_FIRST_NAME,
                last_name=settings.FIRST_ADMIN_LAST_NAME
            )
            db.add(admin_user)
            await db.commit()
            logger.info("Default admin user created successfully.")
        else:
            # Ensure admin role is set
            if admin_user.role != UserRole.admin and admin_user.role != "admin":
                admin_user.role = UserRole.admin
                await db.commit()
                logger.info("Existing user role elevated to admin.")

        # 2. Check / Seed Default Categories
        cat_result = await db.execute(select(Category))
        categories = cat_result.scalars().all()

        if not categories:
            logger.info("Seeding default categories...")
            default_categories = [
                {
                    "name": "Living",
                    "slug": "living",
                    "subcategories": [
                        {"name": "Seating", "slug": "seating"},
                        {"name": "Tables", "slug": "tables"},
                        {"name": "Storage", "slug": "storage"},
                        {"name": "Lighting", "slug": "lighting"},
                        {"name": "Decor", "slug": "decor"}
                    ]
                },
                {
                    "name": "Bedroom",
                    "slug": "bedroom",
                    "subcategories": [
                        {"name": "Beds", "slug": "beds"},
                        {"name": "Nightstands", "slug": "nightstands"},
                        {"name": "Dressers", "slug": "dressers"},
                        {"name": "Bedding", "slug": "bedding"},
                        {"name": "Lighting", "slug": "lighting"}
                    ]
                },
                {
                    "name": "Kitchen",
                    "slug": "kitchen",
                    "subcategories": [
                        {"name": "Dining Tables", "slug": "dining-tables"},
                        {"name": "Seating", "slug": "seating"},
                        {"name": "Storage", "slug": "storage"},
                        {"name": "Cookware", "slug": "cookware"},
                        {"name": "Tabletop", "slug": "tabletop"}
                    ]
                },
                {
                    "name": "Office",
                    "slug": "office",
                    "subcategories": [
                        {"name": "Desks", "slug": "desks"},
                        {"name": "Chairs", "slug": "chairs"},
                        {"name": "Storage", "slug": "storage"},
                        {"name": "Lighting", "slug": "lighting"},
                        {"name": "Accessories", "slug": "accessories"}
                    ]
                }
            ]

            for cat_data in default_categories:
                subs = cat_data.pop("subcategories")
                category = Category(**cat_data)
                db.add(category)
                await db.flush()  # get category.id

                for sub in subs:
                    subcategory = Subcategory(**sub, category_id=category.id)
                    db.add(subcategory)

            await db.commit()
            logger.info("Default categories seeded successfully.")

        # 3. Check / Seed Default Banners
        banner_result = await db.execute(select(Banner))
        banners = banner_result.scalars().all()

        if not banners:
            logger.info("Seeding default banners...")
            default_banners = [
                Banner(
                    type=BannerType.hero,
                    title="Spring Collection 2026",
                    heading="Architectural Living",
                    description="Curated furniture pieces designed for quiet luxury and intentional spaces.",
                    image_url="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
                    link_url="/category/living"
                ),
                Banner(
                    type=BannerType.showcase,
                    title="Minimal Tabletop",
                    heading="Refined Ceramics",
                    description="Handmade stoneware designed for daily rituals.",
                    image_url="https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80",
                    link_url="/category/kitchen"
                )
            ]
            for banner in default_banners:
                db.add(banner)
            await db.commit()
            logger.info("Default banners seeded successfully.")

    except Exception as e:
        logger.error(f"Error during init_db: {e}")
        await db.rollback()
