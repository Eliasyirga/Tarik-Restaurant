# Restaurant ERP + QR Digital Menu — API Specification

**Base URL**: `/api/v1`

---

## 1. Authentication & Users
- `POST /api/v1/auth/register` — Register restaurant admin account
- `POST /api/v1/auth/login` — Sign in and receive JWT token
- `GET /api/v1/auth/me` — Fetch authenticated session profile
- `GET /api/v1/users` — List platform users (Super Admin only)
- `GET /api/v1/users/:id` — Get single user profile

---

## 2. Restaurant Profile & Staff
- `GET /api/v1/restaurants` — List all restaurants (Super Admin only)
- `POST /api/v1/restaurants` — Create a new restaurant profile
- `GET /api/v1/restaurants/:id` — Get restaurant profile & settings
- `PUT /api/v1/restaurants/:id` — Update restaurant settings & currency (`ETB`)
- `GET /api/v1/restaurants/:id/employees` — List restaurant staff members
- `POST /api/v1/restaurants/:id/employees` — Add employee with role assignment

---

## 3. Menu Management & QR Engine
- `GET /api/v1/restaurants/:id/categories` — List menu categories
- `POST /api/v1/restaurants/:id/categories` — Create category
- `PUT /api/v1/restaurants/:id/categories/:categoryId` — Update category
- `DELETE /api/v1/restaurants/:id/categories/:categoryId` — Delete category
- `GET /api/v1/restaurants/:id/menu-items` — List menu food & drink items
- `POST /api/v1/restaurants/:id/menu-items` — Create new menu item
- `PUT /api/v1/restaurants/:id/menu-items/:itemId` — Update dish details / price
- `PATCH /api/v1/restaurants/:id/menu-items/:itemId/availability` — Instant stock toggle
- `DELETE /api/v1/restaurants/:id/menu-items/:itemId` — Remove dish
- `GET /api/v1/restaurants/:id/qr-codes` — Get/generate dynamic restaurant & table QR codes

---

## 4. Public Customer API (No Auth Required)
- `GET /api/v1/public/restaurants/:slug/menu` — Fetch public digital menu catalog
- `GET /api/v1/public/restaurants/:slug/categories` — Fetch public category list

---

## 5. Operations & Orders
- `GET /api/v1/restaurants/:id/tables` — List dining floor tables & live occupancy
- `POST /api/v1/restaurants/:id/tables` — Create dining table
- `GET /api/v1/restaurants/:id/orders` — List live active orders
- `POST /api/v1/restaurants/:id/orders` — Create new order (dine-in / takeaway)
- `PATCH /api/v1/restaurants/:id/orders/:orderId/status` — Update lifecycle state
- `POST /api/v1/restaurants/:id/orders/:orderId/payments` — Process payment transaction

---

## 6. Kitchen Display System (KDS)
- `GET /api/v1/restaurants/:id/kitchen/tickets` — Live active cooking tickets
- `PATCH /api/v1/restaurants/:id/kitchen/tickets/:ticketId/bump` — Bump dish/ticket state

---

## 7. Inventory & Purchasing
- `GET /api/v1/restaurants/:id/inventory` — List stock levels of ingredients & goods
- `POST /api/v1/restaurants/:id/inventory/adjust` — Manual stock level adjustments
- `GET /api/v1/restaurants/:id/suppliers` — List vendor directory
- `POST /api/v1/restaurants/:id/purchases` — Create Purchase Order (PO)

---

## 8. Finance, CRM & Reservations
- `GET /api/v1/restaurants/:id/expenses` — List operating expense records
- `POST /api/v1/restaurants/:id/expenses` — Log an expense with receipt upload
- `GET /api/v1/restaurants/:id/customers` — List customer CRM records
- `GET /api/v1/restaurants/:id/reservations` — List table bookings
- `POST /api/v1/restaurants/:id/reservations` — Create table reservation

---

## 9. Reports & Analytics
- `GET /api/v1/restaurants/:id/reports/sales` — Daily/monthly sales summary
- `GET /api/v1/restaurants/:id/reports/popular-items` — Top-selling dishes matrix
- `GET /api/v1/restaurants/:id/reports/export` — Export accounting reports (PDF/CSV)
