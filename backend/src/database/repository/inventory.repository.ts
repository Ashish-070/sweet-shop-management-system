import { query, getClient } from '../../config/database';

export class InventoryRepository {
  static async findById(id: number) {
    const result = await query('SELECT * FROM sweets WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async getHistory(sweetId: number, limit: number = 20, offset: number = 0) {
    const result = await query(
      'SELECT * FROM inventory_logs WHERE sweet_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
      [sweetId, limit, offset]
    );
    return result.rows;
  }

  static async getHistoryCount(sweetId: number) {
    const result = await query(
      'SELECT COUNT(*) FROM inventory_logs WHERE sweet_id = $1',
      [sweetId]
    );
    return parseInt(result.rows[0].count);
  }

  static async logTransaction(sweetId: number, action: string, quantity: number, userId?: number, totalPrice?: number, reason?: string) {
    const result = await query(
      'INSERT INTO inventory_logs (sweet_id, user_id, action, quantity, total_price, reason, created_at) VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING *',
      [sweetId, userId || null, action, quantity, totalPrice || null, reason || null]
    );
    return result.rows[0];
  }

  static async updateQuantity(sweetId: number, quantity: number) {
    const result = await query(
      'UPDATE sweets SET quantity = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [quantity, sweetId]
    );
    return result.rows[0];
  }
}
