import { query } from '../../config/database';

/**
 * Migration: Create users table
 */
export const up = async () => {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_users_email ON users(LOWER(email));
  `);
  console.log('✅ Created users table');
};

/**
 * Rollback: Drop users table
 */
export const down = async () => {
  await query('DROP TABLE IF EXISTS users CASCADE');
  console.log('✅ Dropped users table');
};
