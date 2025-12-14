import { query } from '../../config/database';

/**
 * Migration: Create sweets table
 */
export const up = async () => {
  await query(`
    CREATE TABLE IF NOT EXISTS sweets (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
      quantity INT NOT NULL DEFAULT 0 CHECK (quantity >= 0),
      description TEXT,
      image_url VARCHAR(500),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_sweets_category ON sweets(category);
    CREATE INDEX IF NOT EXISTS idx_sweets_name ON sweets(name);
  `);
  console.log('✅ Created sweets table');
};

/**
 * Rollback: Drop sweets table
 */
export const down = async () => {
  await query('DROP TABLE IF EXISTS sweets CASCADE');
  console.log('✅ Dropped sweets table');
};
