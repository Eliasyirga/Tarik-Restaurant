const app = require('./app');
const config = require('./config/env');
const { sequelize } = require('./database/models');
const logger = require('./utils/logger');

const startServer = async () => {
  try {
    // Test Database connection
    // In production/development, connect to postgres:
    // await sequelize.authenticate();
    // logger.info('Database connection established successfully.');

    const PORT = config.port;
    app.listen(PORT, () => {
      logger.info(`Server running in [${config.nodeEnv}] mode on port ${PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
