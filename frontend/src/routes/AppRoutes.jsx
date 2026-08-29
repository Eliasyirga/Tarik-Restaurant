import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

// ─── Layouts ──────────────────────────────────────────────────────────────────
import MarketingLayout from '../layouts/MarketingLayout';
import CustomerLayout from '../features/customer/layouts/CustomerLayout';
import AdminLayout from '../layouts/AdminLayout';
import SuperAdminLayout from '../layouts/SuperAdminLayout';
import AuthLayout from '../layouts/AuthLayout';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';

// ─── Official Restaurant Website Pages (Marketing) ────────────────────────────
const HomePage         = lazy(() => import('../features/home/pages/HomePage'));
const AboutPage        = lazy(() => import('../features/marketing/pages/AboutPage'));
const GalleryPage      = lazy(() => import('../features/marketing/pages/GalleryPage'));
const ServicesPage     = lazy(() => import('../features/marketing/pages/ServicesPage'));
const ReservationsPage = lazy(() => import('../features/marketing/pages/ReservationsPage'));
const ContactPage      = lazy(() => import('../features/marketing/pages/ContactPage'));

// ─── Auth / Staff Login Pages ─────────────────────────────────────────────────
const LoginPage    = lazy(() => import('../features/auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('../features/auth/pages/RegisterPage'));

// ─── Customer App Pages (Guest Ordering, Zero Friction) ───────────────────────
const RestaurantMenuPage    = lazy(() => import('../features/customer/pages/RestaurantMenuPage'));
const CartPage              = lazy(() => import('../features/customer/pages/CartPage'));
const CheckoutPage          = lazy(() => import('../features/customer/pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('../features/customer/pages/OrderConfirmationPage'));

// ─── Admin ERP Pages ──────────────────────────────────────────────────────────
const DashboardPage          = lazy(() => import('../features/admin-dashboard/pages/DashboardPage'));
const RestaurantSettingsPage = lazy(() => import('../features/restaurant-settings/pages/RestaurantSettingsPage'));
const CategoriesPage         = lazy(() => import('../features/categories/pages/CategoriesPage'));
const MenuItemsPage          = lazy(() => import('../features/menu-items/pages/MenuItemsPage'));
const QrManagementPage       = lazy(() => import('../features/qr-management/pages/QrManagementPage'));
const EmployeesPage          = lazy(() => import('../features/employees/pages/EmployeesPage'));
const TablesPage             = lazy(() => import('../features/tables/pages/TablesPage'));
const OrdersPage             = lazy(() => import('../features/orders/pages/OrdersPage'));
const KitchenPage            = lazy(() => import('../features/kitchen/pages/KitchenPage'));
const PosPage                = lazy(() => import('../features/pos/pages/PosPage'));
const InventoryPage          = lazy(() => import('../features/inventory/pages/InventoryPage'));
const PurchasingPage         = lazy(() => import('../features/purchasing/pages/PurchasingPage'));
const ExpensesPage           = lazy(() => import('../features/expenses/pages/ExpensesPage'));
const CustomersPage          = lazy(() => import('../features/customers/pages/CustomersPage'));
const ReservationsERPPage    = lazy(() => import('../features/reservations/pages/ReservationsPage'));
const ReportsPage            = lazy(() => import('../features/reports/pages/ReportsPage'));
const NotificationsPage      = lazy(() => import('../features/notifications/pages/NotificationsPage'));
const SettingsPage           = lazy(() => import('../features/settings/pages/SettingsPage'));

// ─── Super Admin Pages ────────────────────────────────────────────────────────
const SuperAdminDashboardPage  = lazy(() => import('../features/super-admin/pages/SuperAdminDashboardPage'));
const RestaurantManagementPage = lazy(() => import('../features/super-admin/pages/RestaurantManagementPage'));

// ─── Shared Page Loader ───────────────────────────────────────────────────────
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#FAFAF7]">
    <div className="w-8 h-8 border-4 border-[#14532D] border-t-transparent rounded-full animate-spin" />
  </div>
);

const AppRoutes = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>

      {/* ── 1. Official Restaurant Website (Marketing Layout) ─────────────── */}
      <Route element={<MarketingLayout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.ABOUT} element={<AboutPage />} />
        <Route path={ROUTES.GALLERY} element={<GalleryPage />} />
        <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
        <Route path={ROUTES.RESERVATIONS} element={<ReservationsPage />} />
        <Route path={ROUTES.CONTACT} element={<ContactPage />} />
        <Route path={ROUTES.MENU_PREVIEW} element={<Navigate to={ROUTES.CUSTOMER.MENU} replace />} />
      </Route>

      {/* ── 2. Staff / Admin Auth Routes ──────────────────────────────────── */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.STAFF_LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        </Route>
      </Route>

      {/* ── 3. Customer Ordering Platform (Clean Mobile Ordering Layout) ──── */}
      <Route element={<CustomerLayout />}>
        {/* Simplified Direct Routes */}
        <Route path={ROUTES.CUSTOMER.MENU} element={<RestaurantMenuPage />} />
        <Route path={ROUTES.CUSTOMER.CART} element={<CartPage />} />
        <Route path={ROUTES.CUSTOMER.CHECKOUT} element={<CheckoutPage />} />
        <Route path="/order/:orderId" element={<OrderConfirmationPage />} />

        {/* QR Code Slugs Backward-Compatibility */}
        <Route path="/menu/:slug" element={<RestaurantMenuPage />} />
        <Route path="/menu/:slug/cart" element={<CartPage />} />
        <Route path="/menu/:slug/checkout" element={<CheckoutPage />} />
        <Route path="/menu/:slug/order/:orderId" element={<OrderConfirmationPage />} />
      </Route>

      {/* ── 4. Restaurant ERP (Staff / Admin Authenticated) ───────────────── */}
      <Route element={<ProtectedRoute allowedRoles={['RESTAURANT_ADMIN','SUPER_ADMIN','MANAGER','WAITER','CASHIER','KITCHEN_STAFF','restaurant_admin','super_admin']} />}>
        <Route element={<AdminLayout />}>
          <Route path={ROUTES.ADMIN.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.ADMIN.SETTINGS} element={<SettingsPage />} />
          <Route path={ROUTES.ADMIN.CATEGORIES} element={<CategoriesPage />} />
          <Route path={ROUTES.ADMIN.MENU_ITEMS} element={<MenuItemsPage />} />
          <Route path={ROUTES.ADMIN.QR_CODE} element={<QrManagementPage />} />
          <Route path={ROUTES.ADMIN.EMPLOYEES} element={<EmployeesPage />} />
          <Route path={ROUTES.ADMIN.TABLES} element={<TablesPage />} />
          <Route path={ROUTES.ADMIN.ORDERS} element={<OrdersPage />} />
          <Route path={ROUTES.ADMIN.KITCHEN} element={<KitchenPage />} />
          <Route path={ROUTES.ADMIN.POS} element={<PosPage />} />
          <Route path={ROUTES.ADMIN.INVENTORY} element={<InventoryPage />} />
          <Route path={ROUTES.ADMIN.PURCHASING} element={<PurchasingPage />} />
          <Route path={ROUTES.ADMIN.EXPENSES} element={<ExpensesPage />} />
          <Route path={ROUTES.ADMIN.CUSTOMERS} element={<CustomersPage />} />
          <Route path={ROUTES.ADMIN.RESERVATIONS} element={<ReservationsERPPage />} />
          <Route path={ROUTES.ADMIN.REPORTS} element={<ReportsPage />} />
          <Route path={ROUTES.ADMIN.NOTIFICATIONS} element={<NotificationsPage />} />
        </Route>
      </Route>

      {/* ── 5. Super Admin ─────────────────────────────────────────────────── */}
      <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN','super_admin']} />}>
        <Route element={<SuperAdminLayout />}>
          <Route path={ROUTES.SUPER_ADMIN.DASHBOARD} element={<SuperAdminDashboardPage />} />
          <Route path={ROUTES.SUPER_ADMIN.RESTAURANTS} element={<RestaurantManagementPage />} />
        </Route>
      </Route>

      {/* ── Fallback: back to Official Restaurant Website ──────────────────── */}
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />

    </Routes>
  </Suspense>
);

export default AppRoutes;
