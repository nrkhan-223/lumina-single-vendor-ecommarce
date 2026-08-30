import asyncio
import logging
from core.database import AsyncSessionLocal, engine, Base
from core.init_db import init_db

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def run_seed():
    logger.info("Initializing database tables and seed data...")
    # Create tables if not present
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    # Run seed script
    async with AsyncSessionLocal() as session:
        await init_db(session)
    
    logger.info("Database seeding completed!")

if __name__ == "__main__":
    asyncio.run(run_seed())
