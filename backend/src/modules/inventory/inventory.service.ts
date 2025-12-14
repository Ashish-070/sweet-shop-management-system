import { query, getClient } from '../../config/database';

class InventoryService {
  /**
   * Purchase sweet - with transaction
   */
  async purchaseSweet(sweetId: number, quantity: number, userId: number) {
    const client = await getClient();

    try {
      await client.query('BEGIN');

      // Get sweet with row lock
      const sweetResult = await client.query(
        'SELECT id, name, quantity, price FROM sweets WHERE id = $1 FOR UPDATE',
        [sweetId]
      );

      if (sweetResult.rows.length === 0) {
        await client.query('ROLLBACK');
        return {
          success: false,
          message: 'Sweet not found',
        };
      }

      const sweet = sweetResult.rows[0];

      // Check stock
      if (sweet.quantity < quantity) {
        await client.query('ROLLBACK');
        return {
          success: false,
          message: `Insufficient stock. Available: ${sweet.quantity}, Requested: ${quantity}`,
        };
      }

      // Update sweet quantity
      const newQuantity = sweet.quantity - quantity;
      await client.query(
        'UPDATE sweets SET quantity = $1, updated_at = NOW() WHERE id = $2',
        [newQuantity, sweetId]
      );

      // Log transaction
      const totalPrice = sweet.price * quantity;
      await client.query(
        `INSERT INTO inventory_logs (sweet_id, user_id, action, quantity, total_price, created_at)
         VALUES ($1, $2, $3, $4, $5, NOW())`,
        [sweetId, userId, 'purchase', quantity, totalPrice]
      );

      await client.query('COMMIT');

      return {
        success: true,
        data: {
          sweetId,
          name: sweet.name,
          quantityPurchased: quantity,
          totalPrice: parseFloat(totalPrice.toString()),
          remainingQuantity: newQuantity,
          timestamp: new Date().toISOString(),
        },
      };
    } catch (error) {
      await client.query('ROLLBACK');
      console.error('Purchase error:', error);
      return {
        success: false,
        message: 'Purchase transaction failed',
      };
    } finally {
      client.release();
    }
  }

  /**
   * Restock sweet - with transaction
   */
  async restockSweet(sweetId: number, quantity: number, reason?: string) {
    const client = await getClient();

    try {
      await client.query('BEGIN');

      // Get sweet with row lock
      const sweetResult = await client.query(
        'SELECT id, name, quantity FROM sweets WHERE id = $1 FOR UPDATE',
        [sweetId]
      );

      if (sweetResult.rows.length === 0) {
        await client.query('ROLLBACK');
        return {
          success: false,
          message: 'Sweet not found',
        };
      }

      const sweet = sweetResult.rows[0];
      const newQuantity = sweet.quantity + quantity;

      // Update sweet quantity
      await client.query(
        'UPDATE sweets SET quantity = $1, updated_at = NOW() WHERE id = $2',
        [newQuantity, sweetId]
      );

      // Log transaction
      await client.query(
        `INSERT INTO inventory_logs (sweet_id, action, quantity, reason, created_at)
         VALUES ($1, $2, $3, $4, NOW())`,
        [sweetId, 'restock', quantity, reason || 'Admin restock']
      );

      await client.query('COMMIT');

      return {
        success: true,
        data: {
          sweetId,
          name: sweet.name,
          quantityAdded: quantity,
          previousQuantity: sweet.quantity,
          newQuantity,
          reason: reason || 'Admin restock',
          timestamp: new Date().toISOString(),
        },
      };
    } catch (error) {
      await client.query('ROLLBACK');
      console.error('Restock error:', error);
      return {
        success: false,
        message: 'Restock transaction failed',
      };
    } finally {
      client.release();
    }
  }

  /**
   * Get inventory transaction history
   */
  async getInventoryHistory(sweetId: number, page: number = 1, limit: number = 20) {
    try {
      const offset = (page - 1) * limit;

      // Get total count
      const countResult = await query(
        'SELECT COUNT(*) FROM inventory_logs WHERE sweet_id = $1',
        [sweetId]
      );
      const total = parseInt(countResult.rows[0].count);

      // Get paginated history
      const result = await query(
        `SELECT il.*, s.name as sweet_name FROM inventory_logs il
         LEFT JOIN sweets s ON il.sweet_id = s.id
         WHERE il.sweet_id = $1 
         ORDER BY il.created_at DESC 
         LIMIT $2 OFFSET $3`,
        [sweetId, limit, offset]
      );

      return {
        success: true,
        data: result.rows,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      console.error('Get inventory history error:', error);
      return {
        success: false,
        message: 'Failed to retrieve inventory history',
        data: [],
      };
    }
  }
}

export default new InventoryService();
