# Restaurant ERP + QR Digital Menu — Development Phases Roadmap

This document outlines the systematic, incremental 8-phase implementation roadmap for building the complete Restaurant ERP and QR Digital Menu platform.

---

## Phase Roadmap Overview

```text
PHASE 1: Core Architecture & Restaurant Profile
   ↓
PHASE 2: Menu Categories, Dishes & Media
   ↓
PHASE 3: Public Digital Menu & Dynamic QR Engine
   ↓
PHASE 4: Dining Tables, Orders, KDS & POS Billing
   ↓
PHASE 5: Inventory, Recipe Costing & Purchasing
   ↓
PHASE 6: Payments, Expenses, CRM & Reservations
   ↓
PHASE 7: Analytics, Reports & Push Notifications
   ↓
PHASE 8: Flutter Mobile App (Staff & Kitchen)
```

---

## Phase Breakdown

### Phase 1: Core Architecture & Restaurant Profile
* **Focus**: Tenant onboarding, user authentication, RBAC authorization, restaurant profile configuration.
* **Deliverables**:
  - Multi-tenant data model with `restaurantId` enforcement.
  - JWT auth engine (`/api/v1/auth/*`), password hashing, session tokens.
  - Role management (`SUPER_ADMIN`, `RESTAURANT_ADMIN`, `MANAGER`, `WAITER`, `CASHIER`, `KITCHEN_STAFF`).
  - Restaurant settings (Name, address, currency `ETB`, tax/VAT rates, operating hours).

### Phase 2: Menu Management & Catalog
* **Focus**: Category hierarchy, menu items, prices, dietary badges, image uploads.
* **Deliverables**:
  - Category CRUD (`/api/v1/restaurants/:id/categories`).
  - Menu Items CRUD (`/api/v1/restaurants/:id/menu-items`) with Ethiopian dietary tags (Fasting, Vegan, Spicy).
  - Availability toggles with instant ERP database reflection.
  - Cloudinary dish image optimization & asset uploads.

### Phase 3: Public Digital Menu & QR Engine
* **Focus**: Frictionless customer dining experience and dynamic QR code generation.
* **Deliverables**:
  - High-performance public API (`/api/v1/public/restaurants/:slug/menu`).
  - Mobile-first responsive digital menu with category jump-tabs and instant search.
  - High-res QR generator (PNG, SVG, printable tabletop card templates).
  - Table-specific QR parameters (`/menu/tarik-shiro?table=4`).

### Phase 4: Operations, Orders, Kitchen (KDS) & POS
* **Focus**: Front-of-house and back-of-house dining synchronization.
* **Deliverables**:
  - Floor management: Dining areas (Main Hall, Terrace) and Table statuses.
  - Live Order Engine: order intake, item modifiers, bill splitting.
  - Kitchen Display System (KDS): station routing, countdown timers, bump-bar tickets.
  - Point of Sale (POS): touch cashier terminal, receipt printing.

### Phase 5: Inventory, Recipe Costing & Purchasing
* **Focus**: Supply chain tracking and automated ingredient deduction.
* **Deliverables**:
  - Raw ingredient inventory tracking (flour, legumes, spices, meats, drinks).
  - Dish recipe mapping (auto-deduct ingredients when orders are marked served).
  - Low-stock threshold alerts.
  - Vendor directory and Purchase Order (PO) workflows.

### Phase 6: Finance, CRM & Reservations
* **Focus**: Financial management, customer retention, and table booking.
* **Deliverables**:
  - Operating expense tracking and invoice receipt management.
  - Customer directory, dining visit history, loyalty rewards.
  - Table reservation booking calendar and automated confirmations.
  - Payment settlement (Cash, Telebirr, CBE Birr, Card).

### Phase 7: Analytics, Reports & Notifications
* **Focus**: Business intelligence and automated real-time alerts.
* **Deliverables**:
  - Real-time revenue dashboards, hourly sales heatmaps, top-selling dishes.
  - Food cost and profit margin analysis.
  - WebSocket & push notification engine for instant order and stock alerts.
  - Audit report exports (PDF, Excel, CSV).

### Phase 8: Flutter Mobile Staff Application
* **Focus**: Dedicated mobile client for waitstaff, kitchen cooks, and floor managers.
* **Deliverables**:
  - Waitstaff handheld ordering and table status updates.
  - Kitchen tablet display for ticket cooking status.
  - Manager live dashboard and real-time push alerts.
