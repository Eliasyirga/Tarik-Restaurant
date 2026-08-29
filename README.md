# Restaurant ERP + QR Digital Menu SaaS Platform

> A comprehensive, multi-tenant Restaurant Enterprise Resource Planning (ERP) and contactless QR Digital Menu platform built with Node.js, Express, PostgreSQL (Sequelize), React, Vite, and Tailwind CSS.

---

## 🌟 System Overview

1. **Restaurant ERP Hub**: Complete daily operations suite including staff management, dining floor tables, live orders, Kitchen Display System (KDS), cashier POS billing, inventory tracking, vendor purchasing, expense logging, customer CRM, table reservations, and revenue analytics.
2. **Contactless QR Digital Menu**: Zero-install, instant mobile customer dining experience. Guests scan tabletop QR codes to browse dishes, view dietary tags (Fasting, Vegan, Spicy), inspect live stock availability, and check prices in Ethiopian Birr (`ETB`).
3. **Multi-Tenant SaaS**: Built from the ground up for tenant isolation using `restaurantId` scoping across all database models and API endpoints.

---

## 🎨 Design System

- **Primary Color**: Dark Green (`#14532D`)
- **Deep Background**: Deep Green (`#0B3B24`)
- **Secondary**: Forest Green (`#166534`)
- **Accent Soft**: Soft Green (`#DCFCE7`)
- **Page Background**: Warm White (`#FAFAF7`)
- **Cards**: White (`#FFFFFF`)
- **Typography**: Inter (Body) + Playfair Display (Serif Headings)
- **Subtle Gold**: (`#B08D57`)
- **Strict Guidelines**: Solid colors only, no gradients, no emojis (Lucide icons only).

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)
- Cloudinary account (for media storage)

### 2. Installation
```bash
npm install
```

### 3. Run Development Servers
```bash
# Run both Backend API and Frontend Vite server concurrently
npm run dev

# Or run separately:
npm run dev:backend   # Express API on http://localhost:5000
npm run dev:frontend  # Vite Dev Server on http://localhost:5174
```

---

## 📚 Project Documentation

- [System Architecture](file:///docs/ARCHITECTURE.md)
- [ERP Module Blueprint](file:///docs/ERP_MODULES.md)
- [API Specification](file:///docs/API_SPECIFICATION.md)
- [Database Schema & ERD](file:///docs/DATABASE_SCHEMA.md)
- [Development Phases Roadmap](file:///docs/DEVELOPMENT_PHASES.md)
- [Mobile App Architecture](file:///mobile/README.md)
"# Tarik-Restaurant" 
