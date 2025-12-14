import { query } from '../../config/database';

export class SweetRepository {
  static async findById(id: number) {
    const result = await query('SELECT * FROM sweets WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async findAll(limit: number = 10, offset: number = 0) {
    const result = await query(
      'SELECT * FROM sweets ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  static async count() {
    const result = await query('SELECT COUNT(*) FROM sweets');
    return parseInt(result.rows[0].count);
  }

  static async create(name: string, category: string, price: number, quantity: number, description?: string, imageUrl?: string) {
    const result = await query(
      'INSERT INTO sweets (name, category, price, quantity, description, image_url, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW()) RETURNING *',
      [name, category, price, quantity, description || null, imageUrl || null]
    );
    return result.rows[0];
  }

  static async update(id: number, updates: any) {
    const updateClauses: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (updates.name) {
      updateClauses.push(`name = $${paramCount}`);
      values.push(updates.name);
      paramCount++;
    }

    if (updates.category) {
      updateClauses.push(`category = $${paramCount}`);
      values.push(updates.category);
      paramCount++;
    }

    if (updates.price !== undefined) {
      updateClauses.push(`price = $${paramCount}`);
      values.push(updates.price);
      paramCount++;
    }

    if (updates.quantity !== undefined) {
      updateClauses.push(`quantity = $${paramCount}`);
      values.push(updates.quantity);
      paramCount++;
    }

    updateClauses.push(`updated_at = NOW()`);
    values.push(id);

    const result = await query(
      `UPDATE sweets SET ${updateClauses.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );
    return result.rows[0];
  }

  static async delete(id: number) {
    await query('DELETE FROM sweets WHERE id = $1', [id]);
  }

  static async search(name?: string, category?: string, minPrice?: number, maxPrice?: number, limit: number = 10, offset: number = 0) {
    let sql = 'SELECT * FROM sweets WHERE 1=1';
    const values: any[] = [];
    let paramCount = 1;

    if (name) {
      sql += ` AND name ILIKE $${paramCount}`;
      values.push(`%${name}%`);
      paramCount++;
    }

    if (category) {
      sql += ` AND category ILIKE $${paramCount}`;
      values.push(`%${category}%`);
      paramCount++;
    }

    if (minPrice !== undefined) {
      sql += ` AND price >= $${paramCount}`;
      values.push(minPrice);
      paramCount++;
    }

    if (maxPrice !== undefined) {
      sql += ` AND price <= $${paramCount}`;
      values.push(maxPrice);
      paramCount++;
    }

    sql += ` ORDER BY created_at DESC LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    values.push(limit, offset);

    const result = await query(sql, values);
    return result.rows;
  }
}
