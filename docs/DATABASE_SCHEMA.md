# Restaurant ERP + QR Digital Menu — Database Schema & Entity Relationships

The relational database is built using PostgreSQL with Sequelize ORM.

---

## 1. Entity Relationship Overview

```text
               ┌───────────────────────┐
               │         User          │
               │  (Admins / Employees) │
               └───────────┬───────────┘
                           │ 1:N
                           ▼
               ┌───────────────────────┐
               │      Restaurant       │ ◄─── Central Multi-Tenant Root
               └───────────┬───────────┘
                           │
       ┌───────────────────┼───────────────────┬───────────────────┐
       │ 1:N               │ 1:N               │ 1:N               │ 1:N
       ▼                   ▼                   ▼                   ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Category   │    │  DiningTable │    │  Inventory   │    │   Expense    │
└──────┬───────┘    └──────┬───────┘    │     Item     │    └──────────────┘
       │ 1:N               │ 1:N        └──────┬───────┘
       ▼                   ▼                   │ 1:N
┌──────────────┐    ┌──────────────┐           ▼
│   MenuItem   │    │    Order     │    ┌──────────────┐
└──────┬───────┘    └──────┬───────┘    │    Recipe    │
       │                   │ 1:N        │  Ingredient  │
       │                   ▼            └──────────────┘
       │            ┌──────────────┐
       └───────────►│  OrderItem   │
         1:N        └──────────────┘
```

---

## 2. Core Entity Definitions

### `users`
- `id` (UUID, Primary Key)
- `fullName` (VARCHAR(100), NOT NULL)
- `email` (VARCHAR(255), UNIQUE, NOT NULL)
- `passwordHash` (VARCHAR(255), NOT NULL)
- `role` (ENUM: `SUPER_ADMIN`, `RESTAURANT_ADMIN`, `MANAGER`, `WAITER`, `CASHIER`, `KITCHEN_STAFF`)
- `isActive` (BOOLEAN, DEFAULT true)
- `restaurantId` (UUID, Foreign Key -> `restaurants.id`, Nullable for Super Admin)

### `restaurants`
- `id` (UUID, Primary Key)
- `name` (VARCHAR(150), NOT NULL)
- `slug` (VARCHAR(150), UNIQUE, NOT NULL)
- `description` (TEXT)
- `currency` (VARCHAR(10), DEFAULT 'ETB')
- `phone` (VARCHAR(50))
- `address` (TEXT)
- `logoUrl` (TEXT)
- `coverImageUrl` (TEXT)
- `isActive` (BOOLEAN, DEFAULT true)
- `ownerId` (UUID, Foreign Key -> `users.id`)

### `categories`
- `id` (UUID, Primary Key)
- `restaurantId` (UUID, Foreign Key -> `restaurants.id`, NOT NULL)
- `name` (VARCHAR(100), NOT NULL)
- `description` (TEXT)
- `displayOrder` (INTEGER, DEFAULT 0)
- `isActive` (BOOLEAN, DEFAULT true)

### `menu_items`
- `id` (UUID, Primary Key)
- `restaurantId` (UUID, Foreign Key -> `restaurants.id`, NOT NULL)
- `categoryId` (UUID, Foreign Key -> `categories.id`, NOT NULL)
- `name` (VARCHAR(150), NOT NULL)
- `description` (TEXT)
- `price` (DECIMAL(10, 2), NOT NULL)
- `imageUrl` (TEXT)
- `isAvailable` (BOOLEAN, DEFAULT true)
- `isFasting` (BOOLEAN, DEFAULT false)
- `isSpicy` (BOOLEAN, DEFAULT false)
- `prepTimeMinutes` (INTEGER, DEFAULT 15)
- `displayOrder` (INTEGER, DEFAULT 0)

### `qr_codes`
- `id` (UUID, Primary Key)
- `restaurantId` (UUID, Foreign Key -> `restaurants.id`, NOT NULL)
- `tableNumber` (INTEGER, NULLABLE for general menu QR)
- `qrDataUrl` (TEXT, NOT NULL)
- `targetUrl` (TEXT, NOT NULL)
- `isActive` (BOOLEAN, DEFAULT true)

---

## 3. Future ERP Tables (Roadmap)

- `tables` (`id`, `restaurantId`, `tableNumber`, `capacity`, `area`, `status`)
- `orders` (`id`, `restaurantId`, `tableId`, `orderType`, `status`, `totalAmount`, `paymentStatus`)
- `order_items` (`id`, `orderId`, `menuItemId`, `quantity`, `unitPrice`, `notes`)
- `inventory_items` (`id`, `restaurantId`, `name`, `unit`, `currentStock`, `reorderThreshold`)
- `recipes` (`id`, `menuItemId`, `inventoryItemId`, `quantityRequired`)
- `expenses` (`id`, `restaurantId`, `category`, `amount`, `receiptUrl`, `expenseDate`)
- `customers` (`id`, `restaurantId`, `fullName`, `phone`, `totalOrders`, `loyaltyPoints`)
- `reservations` (`id`, `restaurantId`, `tableId`, `customerName`, `phone`, `partySize`, `reservationTime`, `status`)
