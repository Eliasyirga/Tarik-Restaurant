export const ROUTES = {
  // Public Landing Page
  HOME: '/',

  // Auth
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',

  // Restaurant Admin / ERP Portal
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

  // Super Admin
  SUPER_ADMIN: {
    ROOT: '/super-admin',
    DASHBOARD: '/super-admin/dashboard',
    RESTAURANTS: '/super-admin/restaurants',
    USERS: '/super-admin/users',
  },

  // Customer Ordering Experience (Guest / Zero Registration Required)
  CUSTOMER: {
    MENU: '/menu/:slug',
    CART: '/menu/:slug/cart',
    CHECKOUT: '/menu/:slug/checkout',
    ORDER_STATUS: '/menu/:slug/order/:orderId',
    RESERVATION: '/menu/:slug/reservation',
  },
  PUBLIC_MENU: '/menu/:slug',
};
