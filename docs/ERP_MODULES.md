# Restaurant ERP System — Module Architecture Blueprint

This document specifies the boundaries, responsibilities, and data contracts for all modules in the Restaurant ERP + QR Digital Menu SaaS Platform.

---

## 1. Core & Administration

### `auth`
- **Responsibilities**: JWT token generation/refresh, user authentication, bcrypt password hashing, session hydration.
- **Key Entities**: `User`, `RefreshToken`
- **Security**: Strict token expiration, role claims in JWT.

### `roles` & `permissions`
- **Responsibilities**: Granular RBAC (Role-Based Access Control) and permission matrix.
- **Roles**: `SUPER_ADMIN`, `RESTAURANT_ADMIN`, `MANAGER`, `WAITER`, `CASHIER`, `KITCHEN_STAFF`.
- **Permissions**: Resource-level capabilities (`menu:read`, `menu:write`, `orders:create`, `inventory:adjust`, `reports:view`).

### `restaurants`
- **Responsibilities**: Restaurant tenant profile, slug resolution, branding metadata, currency (`ETB`), tax configuration (VAT, TOT), multi-branch linkages.
- **Key Entities**: `Restaurant`, `Branch`
- **Multi-Tenancy**: Central root entity for all tenant-scoped data.

### `employees`
- **Responsibilities**: Staff onboarding, role assignments, shift tracking, active status management, contact information.
- **Key Entities**: `Employee`, `ShiftLog`

---

## 2. Digital Menu & QR Engine

### `menu/categories`
- **Responsibilities**: Menu hierarchy grouping, display ordering, category availability, category icons and badges.
- **Key Entities**: `Category`

### `menu/items`
- **Responsibilities**: Food dish and beverage catalog, pricing in ETB, descriptions, dietary flags (Fasting, Vegan, Spicy, Gluten-Free), prep time, stock availability toggle.
- **Key Entities**: `MenuItem`, `MenuItemVariant`, `MenuItemAddon`

### `menu/pricing`
- **Responsibilities**: Dynamic pricing, branch-specific pricing, size variants (Small, Medium, Large), happy-hour / discount rule management.

### `menu/qr` (`qr-codes`)
- **Responsibilities**: Dynamic QR code generation for the public restaurant URL (`/menu/:slug`) and table-specific URLs (`/menu/:slug?table=5`). High-resolution SVG/PNG rendering, download, and print templates.
- **Key Entities**: `QrCode`

### `public-menu`
- **Responsibilities**: Fast, unauthenticated customer-facing menu delivery. Real-time availability sync, search filters, dietary categorization, mobile viewport optimization.

---

## 3. Operations & Sales

### `tables`
- **Responsibilities**: Floor planning, dining zones (Main Hall, Terrace, VIP), table capacities, live occupancy state (`AVAILABLE`, `OCCUPIED`, `RESERVED`, `CLEANING`), table QR association.
- **Key Entities**: `Table`, `DiningArea`

### `orders`
- **Responsibilities**: Dine-in, takeaway, and digital menu customer order intake. Order lifecycle state machine (`PENDING` -> `CONFIRMED` -> `PREPARING` -> `READY` -> `SERVED` -> `PAID` -> `CANCELLED`), bill splitting.
- **Key Entities**: `Order`, `OrderItem`, `OrderItemAddon`

### `kitchen` (KDS)
- **Responsibilities**: Kitchen Display System order dispatching, station routing (Shiro Pot Station, Grill/Tibs Station, Drink Station), cook countdown timers, bump-bar completion triggers.
- **Key Entities**: `KitchenTicket`, `KitchenStation`

### `pos`
- **Responsibilities**: High-speed touch cashier interface, counter order creation, instant modifier selection, discount application, fiscal receipt printing.

### `payments`
- **Responsibilities**: Multi-tender transaction settlement (Cash, Telebirr, CBE Birr, Debit/Credit Card), split payments, payment verification, digital receipts.
- **Key Entities**: `Payment`, `Invoice`

---

## 4. Supply Chain & Inventory

### `inventory`
- **Responsibilities**: Raw ingredient and dry goods tracking (Teff flour, Shiro legumes, Berbere spices, meats, oils, drinks), unit conversions (kg, grams, liters, units), live stock balances, automatic order deduction.
- **Key Entities**: `InventoryItem`, `StockMovement`, `Recipe`, `RecipeIngredient`

### `suppliers`
- **Responsibilities**: Vendor directory, contact details, product catalogs, payment terms, purchasing history.
- **Key Entities**: `Supplier`

### `purchases`
- **Responsibilities**: Purchase Order (PO) creation, manager approval workflows, goods receipt verification (GRN), inventory stock-in automation, supplier invoicing.
- **Key Entities**: `PurchaseOrder`, `PurchaseOrderItem`

---

## 5. Finance & CRM

### `expenses`
- **Responsibilities**: Operating expense logging (Utilities, Rent, Staff Wages, Maintenance, Marketing, Supplies), invoice attachment storage, expense category classification.
- **Key Entities**: `Expense`, `ExpenseCategory`

### `customers`
- **Responsibilities**: Diner directory, phone records, order frequency, favorite dishes, dietary habits, loyalty points, return visit promotions.
- **Key Entities**: `Customer`, `LoyaltyPoint`

### `reservations`
- **Responsibilities**: Table reservation calendar, party sizes, special requests, arrival status tracking (`CONFIRMED`, `SEATED`, `NO_SHOW`, `CANCELLED`), automatic SMS/Email confirmations.
- **Key Entities**: `Reservation`

---

## 6. Intelligence & System

### `reports`
- **Responsibilities**: Daily Gross/Net Revenue, sales by category, hourly order volume, top-selling dishes matrix, food cost analysis, staff sales performance, PDF/CSV audit exports.

### `notifications`
- **Responsibilities**: Real-time WebSocket and push alerts for tabletop QR orders, low ingredient stock thresholds, reservation requests, and critical kitchen delays.
- **Key Entities**: `Notification`
