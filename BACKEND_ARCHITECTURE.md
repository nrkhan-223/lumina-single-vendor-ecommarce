# Lumina Studio - Backend Architecture Plan

This document outlines the complete backend architecture required to transition the Lumina Studio e-commerce application from local mock state to a production-ready system.

## 1. Core Technology Stack

* **Framework:** Python FastAPI (High performance, async, auto-generated Swagger/OpenAPI docs)
* **Database ORM:** SQLAlchemy 2.0 (Async) or SQLModel
* **Database Engine:** PostgreSQL (Driver: `asyncpg`)
* **Migrations:** Alembic
* **Data Validation:** Pydantic
* **Authentication:** Passlib (bcrypt) & PyJWT (JSON Web Tokens)
* **Real-Time Comm:** FastAPI WebSockets (For Customer/Admin chat)
* **Cloud Storage:** AWS S3 via `boto3` or `aioboto3` (For image uploads)

---

## 2. PostgreSQL Database Schema

### Users & Authentication
* **`users`**
  * `id` (UUID, Primary Key)
  * `email` (String, Unique, Indexed)
  * `password_hash` (String)
  * `role` (Enum: 'customer', 'admin')
  * `first_name` (String), `last_name` (String)
  * `created_at` (Timestamp)
* **`addresses`** (1-to-Many with `users`)
  * `id` (UUID, Primary Key)
  * `user_id` (UUID, Foreign Key -> `users.id`)
  * `street`, `city`, `state`, `postal_code`, `country` (Strings)
  * `is_default` (Boolean)

### Catalog & Inventory
* **`products`**
  * `id` (UUID, Primary Key)
  * `name` (String, Indexed)
  * `description` (Text)
  * `price` (Decimal)
  * `category` (String, Indexed)
  * `subcategory` (String)
  * `stock_quantity` (Integer)
  * `created_at` (Timestamp)
* **`product_images`** (1-to-Many with `products`)
  * `id` (UUID, Primary Key)
  * `product_id` (UUID, Foreign Key -> `products.id`, On Delete Cascade)
  * `url` (String - S3 URL)
  * `is_primary` (Boolean)

### Orders & Checkout
* **`orders`**
  * `id` (UUID, Primary Key)
  * `user_id` (UUID, Foreign Key -> `users.id`)
  * `status` (Enum: 'pending', 'processing', 'shipped', 'delivered', 'cancelled')
  * `total_amount` (Decimal)
  * `shipping_address_id` (UUID, Foreign Key -> `addresses.id`)
  * `created_at` (Timestamp)
* **`order_items`** (1-to-Many with `orders`)
  * `id` (UUID, Primary Key)
  * `order_id` (UUID, Foreign Key -> `orders.id`)
  * `product_id` (UUID, Foreign Key -> `products.id`)
  * `quantity` (Integer)
  * `unit_price` (Decimal - captured at checkout)

### Real-Time Messaging (Support)
* **`conversations`**
  * `id` (UUID, Primary Key)
  * `customer_id` (UUID, Foreign Key -> `users.id`)
  * `unread_by_admin` (Integer, Default: 0)
  * `unread_by_customer` (Integer, Default: 0)
  * `updated_at` (Timestamp)
* **`messages`** (1-to-Many with `conversations`)
  * `id` (UUID, Primary Key)
  * `conversation_id` (UUID, Foreign Key -> `conversations.id`)
  * `sender_id` (UUID, Foreign Key -> `users.id`)
  * `sender_role` (Enum: 'customer', 'admin')
  * `content` (Text)
  * `created_at` (Timestamp)

### Storefront Configuration (Admin Settings)
* **`categories`**
  * `id` (UUID, Primary Key)
  * `name` (String, Unique)
  * `slug` (String, Unique, Indexed)
* **`subcategories`** (1-to-Many with `categories`)
  * `id` (UUID, Primary Key)
  * `category_id` (UUID, Foreign Key -> `categories.id`, On Delete Cascade)
  * `name` (String)
  * `slug` (String)
* **`banners`**
  * `id` (UUID, Primary Key)
  * `type` (Enum: 'hero', 'showcase')
  * `title` (String - Eyebrow title)
  * `heading` (String)
  * `description` (Text, Nullable)
  * `image_url` (String - S3 URL)
  * `link_url` (String - Target href)

---

## 3. API Routing Plan

### Auth & Users
* `POST /api/auth/register` - Create a new user.
* `POST /api/auth/login` - Authenticate and return JWT.
* `GET  /api/users/me` - Get current user profile.
* `GET  /api/users/me/addresses` - Get user's saved addresses.

### Uploads (AWS S3)
* `POST /api/upload/presigned-url` - (Admin only) Generates a secure AWS S3 presigned URL for direct frontend-to-bucket uploads.

### Settings (Categories & Banners)
* `GET    /api/categories` - Returns category tree.
* `POST   /api/categories` - (Admin) Create category.
* `POST   /api/categories/{id}/subcategories` - (Admin) Add subcategory.
* `DELETE /api/categories/{cat_id}/subcategories/{sub_id}` - (Admin) Remove.
* `GET    /api/banners` - Returns active banners.
* `PUT    /api/banners/{id}` - (Admin) Update banner content and image URL.

### Products
* `GET    /api/products` - List all products (with pagination/filters).
* `GET    /api/products/{id}` - Get product details.
* `POST   /api/products` - (Admin) Create product (includes S3 URLs).
* `PUT    /api/products/{id}` - (Admin) Update product.
* `DELETE /api/products/{id}` - (Admin) Delete product.

### Orders
* `POST   /api/orders/checkout` - Create new order from cart.
* `GET    /api/orders/me` - Customer order history.
* `GET    /api/orders/admin` - (Admin) View all orders.
* `PATCH  /api/orders/{id}/status` - (Admin) Update order status.

### Real-time Chat
* `GET /api/chat/conversations` - List conversations.
* `GET /api/chat/conversations/{id}/messages` - Chat history.
* `WS  /ws/chat/{conversation_id}` - **WebSocket** endpoint for bidirectional real-time messaging between `ChatWidget` and `AdminMessages`.

---

## 4. AWS S3 Upload Workflow

To avoid bottlenecking the FastAPI server with large image files, the system will use **Direct-to-S3 Uploads**:
1. **Request:** Admin selects an image in the React dashboard.
2. **Sign:** React calls `POST /api/upload/presigned-url` (sends filename/type).
3. **Authorize:** FastAPI uses `boto3` to generate a presigned URL and returns it.
4. **Upload:** React performs an HTTP `PUT` directly to the S3 bucket using the presigned URL.
5. **Save:** React takes the final S3 public URL and sends it in the payload to `POST /api/products` or `PUT /api/banners`.
