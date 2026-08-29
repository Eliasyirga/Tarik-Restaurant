const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const config = require('./config/env');
const { apiLimiter } = require('./middleware/rateLimiter');
const errorHandler = require('./errors/errorHandler');
const AppError = require('./errors/AppError');
const ERROR_CODES = require('./constants/errorCodes');

// Module Routes
const authRoutes = require('./modules/auth/auth.routes');
const userRoutes = require('./modules/users/user.routes');
const restaurantRoutes = require('./modules/restaurants/restaurant.routes');
const categoryRoutes = require('./modules/categories/category.routes');
const menuItemRoutes = require('./modules/menu-items/menu-item.routes');
const qrCodeRoutes = require('./modules/qr-codes/qr-code.routes');
const uploadRoutes = require('./modules/uploads/upload.routes');
const superAdminRoutes = require('./modules/super-admin/super-admin.routes');
const publicMenuRoutes = require('./modules/public-menu/public-menu.routes');

const app = express();

// Global Middleware
app.use(helmet());
app.use(cors({ origin: config.clientUrl, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// Global Rate Limiting
app.use('/api/', apiLimiter);

// Base Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// REST API v1 Mounting
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/restaurants', restaurantRoutes);
app.use('/api/v1/restaurants/:restaurantId/categories', categoryRoutes);
app.use('/api/v1/restaurants/:restaurantId/menu-items', menuItemRoutes);
app.use('/api/v1/restaurants/:restaurantId/qr-codes', qrCodeRoutes);
app.use('/api/v1/uploads', uploadRoutes);
app.use('/api/v1/admin', superAdminRoutes);
app.use('/api/v1/public', publicMenuRoutes);

// Unhandled Route 404
app.all('*', (req, res, next) => {
  next(new AppError(`Cannot find ${req.originalUrl} on this server`, 404, ERROR_CODES.NOT_FOUND));
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;
