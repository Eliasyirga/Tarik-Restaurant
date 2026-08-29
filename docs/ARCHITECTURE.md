# Restaurant ERP + Customer Ordering Platform — System Architecture

## 1. High-Level Product Architecture Overview

The system is a two-sided platform connecting the **Restaurant ERP & Operations Hub** with the **Frictionless Customer Ordering Platform**.

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               CLIENT LAYER EXPERIENCES                                 │
│                                                                                        │
│  ┌────────────────────────────────────────┐  ┌──────────────────────────────────────┐  │
│  │       CUSTOMER ORDERING PLATFORM       │  │        RESTAURANT ERP PLATFORM       │  │
│  │      (Mobile-First / Guest Access)     │  │       (Authenticated Staff/Admin)    │  │
│  ├────────────────────────────────────────┤  ├──────────────────────────────────────┤  │
│  │ • Zero-Registration Guest Ordering     │  │ • Operations Hub & Table Occupancy   │  │
│  │ • Table QR Auto-Detection (?table=12)  │  │ • Kitchen Display System (KDS) Queue │  │
│  │ • Instant Search & Dietary Filters     │  │ • Fast Touch POS & Payment Settlement│  │
│  │ • Floating Cart & Item Customization   │  │ • Menu Catalog & Availability Toggle │  │
│  │ • Live Order Progress Tracking         │  │ • Inventory Ledger & Recipe Costing  │  │
│  │ • Table Service Requests (Call Waiter) │  │ • Staff Roles & RBAC Permissions     │  │
│  │ • Table Reservations & Booking         │  │ • Revenue Analytics & Audit Exports  │  │
│  └───────────────────┬────────────────────┘  └──────────────────┬───────────────────┘  │
└──────────────────────┼──────────────────────────────────────────┼──────────────────────┘
                       │                                          │
                       ▼                                          ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                             API GATEWAY & SECURITY LAYER                               │
│                                                                                        │
│  • Public Guest Ordering APIs (`/api/v1/public/*`)                                     │
│  • Authenticated ERP Protected APIs (`/api/v1/restaurants/:id/*`)                      │
│  • JWT Authentication, RBAC Authorizer, Rate Limiter, and Helmet Security               │
│  • Multi-Tenant Isolation (`restaurantId` scoping)                                     │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │
                                            ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               DATA PERSISTENCE LAYER                                   │
│                                                                                        │
│  • PostgreSQL Relational Database (Sequelize ORM)                                      │
│  • Cloudinary Media CDN Storage (Dish & Receipt Images)                                │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Guest Ordering Lifecycle & Table QR Context

```text
Customer scans Table QR (/menu/tarik-shiro?table=12)
        ↓
Public Restaurant Storefront (Table #12 identified)
        ↓
Customer explores dishes (ETB prices, Fasting/Vegan filters)
        ↓
Adds items to Cart with optional cooking instructions
        ↓
Guest Checkout (Name, Phone, Dine-In Table #12 auto-filled)
        ↓
Order dispatched into ERP database
        ↓
Kitchen KDS receives live preparation ticket
        ↓
Customer tracks real-time progress (Received -> Confirmed -> Cooking -> Ready)
```

---

## 3. Strict Design System Tokens

- **Primary Color**: Dark Green (`#14532D`)
- **Deep Background**: Deep Green (`#0B3B24`)
- **Secondary Accent**: Forest Green (`#166534`)
- **Soft Highlights**: Soft Light Green (`#DCFCE7`)
- **Page Surface**: Warm White (`#FAFAF7`)
- **Card Surfaces**: Pure White (`#FFFFFF`)
- **Primary Typography**: Deep Charcoal (`#17201A`)
- **Secondary Typography**: Slate Gray (`#5F6B63`)
- **Subtle Gold Accent**: Warm Gold (`#B08D57`)
- **Strict Guidelines**: Solid colors only, zero gradients, zero emojis (Lucide vector icons).
