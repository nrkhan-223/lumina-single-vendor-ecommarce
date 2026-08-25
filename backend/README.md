# Lumina Studio Backend

This is the FastAPI backend for Lumina Studio, providing REST APIs for users, catalog, orders, and real-time WebSockets for customer support chat.

## Prerequisites
- Python 3.14.4 (or 3.10+)
- PostgreSQL Database

## Setup Instructions

1. **Install Dependencies**
   Navigate to this directory and install the packages:
   ```bash
   pip install -r requirements.txt
   ```

2. **Environment Variables**
   Set up your PostgreSQL database and AWS credentials. You can export these variables in your terminal:
   ```bash
   export POSTGRES_USER="postgres"
   export POSTGRES_PASSWORD="yourpassword"
   export POSTGRES_SERVER="localhost"
   export POSTGRES_PORT="5432"
   export POSTGRES_DB="lumina"
   
   export SECRET_KEY="your-secure-jwt-secret-key"
   
   # For S3 Uploads
   export AWS_ACCESS_KEY_ID="your_access_key"
   export AWS_SECRET_ACCESS_KEY="your_secret_key"
   export AWS_REGION="us-east-1"
   export AWS_S3_BUCKET="lumina-studio-assets"
   ```

3. **Database Migrations (Alembic)**
   To initialize the database tables, run:
   ```bash
   alembic init alembic
   ```
   *Edit `alembic/env.py` to import your Base and Models:*
   ```python
   # Inside alembic/env.py
   from backend.core.database import Base
   from backend.models.user import User, Address
   from backend.models.catalog import Category, Subcategory, Product, ProductImage, Banner
   from backend.models.order import Order, OrderItem
   from backend.models.chat import Conversation, Message
   
   target_metadata = Base.metadata
   ```
   Then generate and apply the migrations:
   ```bash
   alembic revision --autogenerate -m "Initial migration"
   alembic upgrade head
   ```

4. **Run the Server**
   Start the FastAPI development server:
   ```bash
   uvicorn backend.main:app --reload --port 8000
   ```

5. **API Documentation**
   Once the server is running, visit:
   - **Swagger UI:** [http://localhost:8000/docs](http://localhost:8000/docs)
   - **ReDoc:** [http://localhost:8000/redoc](http://localhost:8000/redoc)
