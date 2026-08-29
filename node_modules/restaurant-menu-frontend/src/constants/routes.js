export const ROUTES = {
  // ── Official Restaurant Website ──────────────────────────────────────────
  HOME: '/',
  ABOUT: '/about',
  GALLERY: '/gallery',
  SERVICES: '/services',
  RESERVATIONS: '/reservations',
  CONTACT: '/contact',
  MENU_PREVIEW: '/menu-preview',

  // ── Auth / Staff Login ───────────────────────────────────────────────────
  LOGIN: '/login',            // legacy alias kept for existing bookmarks
  STAFF_LOGIN: '/staff/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',

  // ── Restaurant Admin / ERP Portal ────────────────────────────────────────
  ADMIN: {
    ROOT: '/admin',
    DASHBOARD: '/admin/dashboard',
    SETTINGS: '/admin/settings',

    // Menu Management
    CATEGORIES: '/admin/categories',
    MENU_ITEMS: '/admin/menu-items',
    QR_CODE: '/admin/qr-codes',

    // ERP Operations
    EMPLOYEES: '/admin/employees',
    TABLES: '/admin/tables',
    ORDERS: '/admin/orders',
    KITCHEN: '/admin/kitchen',
    POS: '/admin/pos',

    // Inventory & Supply Chain
    INVENTORY: '/admin/inventory',
    PURCHASING: '/admin/purchases',

    // Finance & CRM
    EXPENSES: '/admin/expenses',
    CUSTOMERS: '/admin/customers',
    RESERVATIONS: '/admin/reservations',

    // Intelligence & System
    REPORTS: '/admin/reports',
    NOTIFICATIONS: '/admin/notifications',
  },

  // ── Super Admin ──────────────────────────────────────────────────────────
  SUPER_ADMIN: {
    ROOT: '/super-admin',
    DASHBOARD: '/super-admin/dashboard',
    RESTAURANTS: '/super-admin/restaurants',
    USERS: '/super-admin/users',
  },

  // ── Customer Ordering (public, guest – no registration required) ─────────
  CUSTOMER: {
    MENU: '/menu',
    MENU_CATEGORY: '/menu/category/:categorySlug',
    MENU_ITEM: '/menu/item/:itemId',
    CART: '/cart',
    CHECKOUT: '/checkout',
    ORDER: '/order/:trackingToken',

    // Legacy QR slug route kept for table QR codes
    MENU_SLUG: '/menu/:slug',
    CART_SLUG: '/menu/:slug/cart',
    CHECKOUT_SLUG: '/menu/:slug/checkout',
    ORDER_SLUG: '/menu/:slug/order/:orderId',
  },
};
