const sequelize = require('../../config/database');
const User = require('./User');
const Restaurant = require('./Restaurant');
const Category = require('./Category');
const MenuItem = require('./MenuItem');
const QrCode = require('./QrCode');
const RefreshToken = require('./RefreshToken');
const Customer = require('./Customer');
const Table = require('./Table');
const Reservation = require('./Reservation');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const MenuVariation = require('./MenuVariation');
const MenuVariationOption = require('./MenuVariationOption');
const MenuAddonGroup = require('./MenuAddonGroup');
const MenuAddon = require('./MenuAddon');
const OrderItemAddon = require('./OrderItemAddon');
const Cart = require('./Cart');
const CartItem = require('./CartItem');
const Payment = require('./Payment');
const Invoice = require('./Invoice');
const InvoiceItem = require('./InvoiceItem');
const CateringRequest = require('./CateringRequest');
const CateringQuote = require('./CateringQuote');
const InventoryItem = require('./InventoryItem');
const Supplier = require('./Supplier');
const Coupon = require('./Coupon');
const CouponUsage = require('./CouponUsage');
const Notification = require('./Notification');
const Review = require('./Review');
const AuditLog = require('./AuditLog');

// User <-> Restaurant (1:N owner relationship)
User.hasMany(Restaurant, { foreignKey: 'ownerId', as: 'restaurants', onDelete: 'CASCADE' });
Restaurant.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

// User <-> Restaurant (Staff assignment 1:N)
Restaurant.hasMany(User, { foreignKey: 'restaurantId', as: 'staff', onDelete: 'SET NULL' });
User.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Restaurant <-> Category (1:N)
Restaurant.hasMany(Category, { foreignKey: 'restaurantId', as: 'categories', onDelete: 'CASCADE' });
Category.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Restaurant <-> MenuItem (1:N)
Restaurant.hasMany(MenuItem, { foreignKey: 'restaurantId', as: 'menuItems', onDelete: 'CASCADE' });
MenuItem.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Category <-> MenuItem (1:N)
Category.hasMany(MenuItem, { foreignKey: 'categoryId', as: 'items', onDelete: 'CASCADE' });
MenuItem.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

// Restaurant <-> QrCode (1:N)
Restaurant.hasMany(QrCode, { foreignKey: 'restaurantId', as: 'qrCodes', onDelete: 'CASCADE' });
QrCode.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// User <-> RefreshToken (1:N)
User.hasMany(RefreshToken, { foreignKey: 'userId', as: 'refreshTokens', onDelete: 'CASCADE' });
RefreshToken.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Restaurant <-> Customer (1:N)
Restaurant.hasMany(Customer, { foreignKey: 'restaurantId', as: 'customers', onDelete: 'SET NULL' });
Customer.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Restaurant <-> Table (1:N)
Restaurant.hasMany(Table, { foreignKey: 'restaurantId', as: 'tables', onDelete: 'CASCADE' });
Table.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Table <-> Reservation (1:N)
Table.hasMany(Reservation, { foreignKey: 'tableId', as: 'reservations', onDelete: 'SET NULL' });
Reservation.belongsTo(Table, { foreignKey: 'tableId', as: 'table' });

// Customer <-> Reservation (1:N)
Customer.hasMany(Reservation, { foreignKey: 'customerId', as: 'reservations', onDelete: 'SET NULL' });
Reservation.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

// Restaurant <-> Reservation (1:N)
Restaurant.hasMany(Reservation, { foreignKey: 'restaurantId', as: 'reservations', onDelete: 'CASCADE' });
Reservation.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Restaurant <-> Order (1:N)
Restaurant.hasMany(Order, { foreignKey: 'restaurantId', as: 'orders', onDelete: 'CASCADE' });
Order.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Customer <-> Order (1:N)
Customer.hasMany(Order, { foreignKey: 'customerId', as: 'orders', onDelete: 'SET NULL' });
Order.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

// Table <-> Order (1:N)
Table.hasMany(Order, { foreignKey: 'tableId', as: 'orders', onDelete: 'SET NULL' });
Order.belongsTo(Table, { foreignKey: 'tableId', as: 'table' });

// Order <-> OrderItem (1:N)
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// MenuItem <-> OrderItem (1:N)
MenuItem.hasMany(OrderItem, { foreignKey: 'menuItemId', as: 'orderItems', onDelete: 'RESTRICT' });
OrderItem.belongsTo(MenuItem, { foreignKey: 'menuItemId', as: 'menuItem' });

// MenuItem <-> MenuVariation (1:N)
MenuItem.hasMany(MenuVariation, { foreignKey: 'menuItemId', as: 'variations', onDelete: 'CASCADE' });
MenuVariation.belongsTo(MenuItem, { foreignKey: 'menuItemId', as: 'menuItem' });

// MenuVariation <-> MenuVariationOption (1:N)
MenuVariation.hasMany(MenuVariationOption, { foreignKey: 'variationId', as: 'options', onDelete: 'CASCADE' });
MenuVariationOption.belongsTo(MenuVariation, { foreignKey: 'variationId', as: 'variation' });

// MenuItem <-> MenuAddonGroup (1:N)
MenuItem.hasMany(MenuAddonGroup, { foreignKey: 'menuItemId', as: 'addonGroups', onDelete: 'CASCADE' });
MenuAddonGroup.belongsTo(MenuItem, { foreignKey: 'menuItemId', as: 'menuItem' });

// MenuAddonGroup <-> MenuAddon (1:N)
MenuAddonGroup.hasMany(MenuAddon, { foreignKey: 'addonGroupId', as: 'addons', onDelete: 'CASCADE' });
MenuAddon.belongsTo(MenuAddonGroup, { foreignKey: 'addonGroupId', as: 'addonGroup' });

// OrderItem <-> OrderItemAddon (1:N)
OrderItem.hasMany(OrderItemAddon, { foreignKey: 'orderItemId', as: 'addons', onDelete: 'CASCADE' });
OrderItemAddon.belongsTo(OrderItem, { foreignKey: 'orderItemId', as: 'orderItem' });

// MenuAddon <-> OrderItemAddon (1:N)
MenuAddon.hasMany(OrderItemAddon, { foreignKey: 'addonId', as: 'orderItemAddons', onDelete: 'RESTRICT' });
OrderItemAddon.belongsTo(MenuAddon, { foreignKey: 'addonId', as: 'menuAddon' });

// Restaurant <-> Cart (1:N)
Restaurant.hasMany(Cart, { foreignKey: 'restaurantId', as: 'carts', onDelete: 'CASCADE' });
Cart.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Customer <-> Cart (1:1)
Customer.hasOne(Cart, { foreignKey: 'customerId', as: 'cart', onDelete: 'CASCADE' });
Cart.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

// Cart <-> CartItem (1:N)
Cart.hasMany(CartItem, { foreignKey: 'cartId', as: 'items', onDelete: 'CASCADE' });
CartItem.belongsTo(Cart, { foreignKey: 'cartId', as: 'cart' });

// MenuItem <-> CartItem (1:N)
MenuItem.hasMany(CartItem, { foreignKey: 'menuItemId', as: 'cartItems', onDelete: 'CASCADE' });
CartItem.belongsTo(MenuItem, { foreignKey: 'menuItemId', as: 'menuItem' });

// MenuVariationOption <-> CartItem (1:N)
MenuVariationOption.hasMany(CartItem, { foreignKey: 'variationOptionId', as: 'cartItems', onDelete: 'SET NULL' });
CartItem.belongsTo(MenuVariationOption, { foreignKey: 'variationOptionId', as: 'variationOption' });

// Order <-> Payment (1:N)
Order.hasMany(Payment, { foreignKey: 'orderId', as: 'payments', onDelete: 'CASCADE' });
Payment.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Order <-> Invoice (1:1)
Order.hasOne(Invoice, { foreignKey: 'orderId', as: 'invoice', onDelete: 'CASCADE' });
Invoice.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Invoice <-> InvoiceItem (1:N)
Invoice.hasMany(InvoiceItem, { foreignKey: 'invoiceId', as: 'items', onDelete: 'CASCADE' });
InvoiceItem.belongsTo(Invoice, { foreignKey: 'invoiceId', as: 'invoice' });

// Restaurant <-> CateringRequest (1:N)
Restaurant.hasMany(CateringRequest, { foreignKey: 'restaurantId', as: 'cateringRequests', onDelete: 'CASCADE' });
CateringRequest.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// CateringRequest <-> CateringQuote (1:1)
CateringRequest.hasOne(CateringQuote, { foreignKey: 'requestId', as: 'quote', onDelete: 'CASCADE' });
CateringQuote.belongsTo(CateringRequest, { foreignKey: 'requestId', as: 'request' });

// Restaurant <-> InventoryItem (1:N)
Restaurant.hasMany(InventoryItem, { foreignKey: 'restaurantId', as: 'inventoryItems', onDelete: 'CASCADE' });
InventoryItem.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Supplier <-> InventoryItem (1:N)
Supplier.hasMany(InventoryItem, { foreignKey: 'supplierId', as: 'items', onDelete: 'SET NULL' });
InventoryItem.belongsTo(Supplier, { foreignKey: 'supplierId', as: 'supplier' });

// Restaurant <-> Supplier (1:N)
Restaurant.hasMany(Supplier, { foreignKey: 'restaurantId', as: 'suppliers', onDelete: 'CASCADE' });
Supplier.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Restaurant <-> Coupon (1:N)
Restaurant.hasMany(Coupon, { foreignKey: 'restaurantId', as: 'coupons', onDelete: 'CASCADE' });
Coupon.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Coupon <-> CouponUsage (1:N)
Coupon.hasMany(CouponUsage, { foreignKey: 'couponId', as: 'usages', onDelete: 'CASCADE' });
CouponUsage.belongsTo(Coupon, { foreignKey: 'couponId', as: 'coupon' });

// Customer <-> CouponUsage (1:N)
Customer.hasMany(CouponUsage, { foreignKey: 'customerId', as: 'couponUsages', onDelete: 'SET NULL' });
CouponUsage.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

// Order <-> CouponUsage (1:1)
Order.hasOne(CouponUsage, { foreignKey: 'orderId', as: 'couponUsage', onDelete: 'CASCADE' });
CouponUsage.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// User <-> Notification (1:N)
User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications', onDelete: 'CASCADE' });
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Customer <-> Notification (1:N)
Customer.hasMany(Notification, { foreignKey: 'customerId', as: 'notifications', onDelete: 'CASCADE' });
Notification.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

// Restaurant <-> Review (1:N)
Restaurant.hasMany(Review, { foreignKey: 'restaurantId', as: 'reviews', onDelete: 'CASCADE' });
Review.belongsTo(Restaurant, { foreignKey: 'restaurantId', as: 'restaurant' });

// Customer <-> Review (1:N)
Customer.hasMany(Review, { foreignKey: 'customerId', as: 'reviews', onDelete: 'CASCADE' });
Review.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

// Order <-> Review (1:1)
Order.hasOne(Review, { foreignKey: 'orderId', as: 'review', onDelete: 'CASCADE' });
Review.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// User <-> AuditLog (1:N)
User.hasMany(AuditLog, { foreignKey: 'userId', as: 'auditLogs', onDelete: 'SET NULL' });
AuditLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  sequelize,
  User,
  Restaurant,
  Category,
  MenuItem,
  QrCode,
  RefreshToken,
  Customer,
  Table,
  Reservation,
  Order,
  OrderItem,
  MenuVariation,
  MenuVariationOption,
  MenuAddonGroup,
  MenuAddon,
  OrderItemAddon,
  Cart,
  CartItem,
  Payment,
  Invoice,
  InvoiceItem,
  CateringRequest,
  CateringQuote,
  InventoryItem,
  Supplier,
  Coupon,
  CouponUsage,
  Notification,
  Review,
  AuditLog,
};
