import { closePool } from '../src/config/database';

// Set test environment
process.env.NODE_ENV = 'test';
process.env.DB_NAME = 'sweet_shop_test';

// Clean up after tests
afterAll(async () => {
  await closePool();
}, 30000);
