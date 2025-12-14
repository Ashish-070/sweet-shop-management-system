import { query } from '../../config/database';
import { hashPassword } from '../../utils/password-hash';

/**
 * Seed users table with sample data
 */
export const seedUsers = async () => {
  try {
    const existingUsers = await query('SELECT COUNT(*) FROM users');
    if (parseInt(existingUsers.rows[0].count) > 0) {
      console.log('⚠️  Users already exist, skipping seed');
      return;
    }

    const password = 'Password123';
    const hashedPassword = await hashPassword(password);

    await query(
      'INSERT INTO users (email, password, role, created_at, updated_at) VALUES ($1, $2, $3, NOW(), NOW())',
      ['admin@example.com', hashedPassword, 'admin']
    );

    await query(
      'INSERT INTO users (email, password, role, created_at, updated_at) VALUES ($1, $2, $3, NOW(), NOW())',
      ['user@example.com', hashedPassword, 'user']
    );

    console.log('✅ Users seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding users:', error);
    throw error;
  }
};
