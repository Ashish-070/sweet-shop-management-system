import { query } from '../../config/database';

/**
 * Migration: Create inventory_logs table
 */
export const up = async () => {
  await query(`
    CREATE TABLE IF NOT EXISTS inventory_logs (
      id SERIAL PRIMARY KEY,
      sweet_id INT NOT NULL REFERENCES sweets(id) ON DELETE CASCADE,
      user_id INT REFERENCES users(id) ON DELETE SET NULL,
      action VARCHAR(50) NOT NULL CHECK (action IN ('purchase', 'restock')),
      quantity INT NOT NULL CHECK (quantity > 0),
      total_price DECIMAL(10, 2),
      reason VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_inventory_logs_sweet_id ON inventory_logs(sweet_id);
    CREATE INDEX IF NOT EXISTS idx_inventory_logs_user_id ON inventory_logs(user_id);
    CREATE INDEX IF NOT EXISTS idx_inventory_logs_created_at ON inventory_logs(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_inventory_logs_action ON inventory_logs(action);
  `);
  console.log('✅ Created inventory_logs table');
};

/**
 * Rollback: Drop inventory_logs table
 */
export const down = async () => {
  await query('DROP TABLE IF EXISTS inventory_logs CASCADE');
  console.log('✅ Dropped inventory_logs table');
};
