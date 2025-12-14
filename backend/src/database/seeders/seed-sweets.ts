import { query } from '../../config/database';

/**
 * Seed sweets table with sample data
 */
export const seedSweets = async () => {
  try {
    const existingSweets = await query('SELECT COUNT(*) FROM sweets');
    if (parseInt(existingSweets.rows[0].count) > 0) {
      console.log('⚠️  Sweets already exist, skipping seed');
      return;
    }

    const sweets = [
      {
        name: 'Chocolate Cake',
        category: 'Cake',
        price: 5.99,
        quantity: 50,
        description: 'Rich chocolate cake with creamy frosting',
      },
      {
        name: 'Vanilla Cupcake',
        category: 'Cupcake',
        price: 3.49,
        quantity: 100,
        description: 'Classic vanilla cupcake',
      },
      {
        name: 'Strawberry Jam',
        category: 'Jam',
        price: 7.99,
        quantity: 30,
        description: 'Fresh strawberry jam',
      },
      {
        name: 'Lollipop',
        category: 'Candy',
        price: 1.99,
        quantity: 200,
        description: 'Colorful assorted lollipops',
      },
      {
        name: 'Donuts Box',
        category: 'Donuts',
        price: 12.99,
        quantity: 25,
        description: 'Box of 6 assorted donuts',
      },
    ];

    for (const sweet of sweets) {
      await query(
        'INSERT INTO sweets (name, category, price, quantity, description, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, NOW(), NOW())',
        [sweet.name, sweet.category, sweet.price, sweet.quantity, sweet.description]
      );
    }

    console.log('✅ Sweets seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding sweets:', error);
    throw error;
  }
};
