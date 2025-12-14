import { Express } from 'express';
import pool from './config/database';

/**
 * Start Express server with graceful shutdown
 */
const startServer = async (
  app: Express,
  port: number,
  environment: string
): Promise<void> => {
  try {
    // Test database connection
    const testConnection = await pool.query('SELECT NOW()');
    console.log('✅ Database connected successfully');

    // Start listening
    const server = app.listen(port, () => {
      console.log(`📚 Server listening on port ${port} in ${environment} mode`);
    });

    // Graceful shutdown handlers
    const handleShutdown = (signal: string) => {
      console.log(`\n${signal} received: shutting down gracefully...`);

      server.close(async () => {
        console.log('✅ HTTP server closed');

        try {
          await pool.end();
          console.log('✅ Database connection closed');
        } catch (error) {
          console.error('Error closing database:', error);
        }

        process.exit(0);
      });

      // Force shutdown after 10 seconds
      setTimeout(() => {
        console.error('❌ Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => handleShutdown('SIGTERM'));
    process.on('SIGINT', () => handleShutdown('SIGINT'));

    // Handle uncaught exceptions
    process.on('uncaughtException', (error) => {
      console.error('❌ Uncaught Exception:', error);
      handleShutdown('uncaughtException');
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (reason, promise) => {
      console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
      handleShutdown('unhandledRejection');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

export default startServer;
