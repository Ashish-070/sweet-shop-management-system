import { query } from '../../config/database';
import { CreateSweetDTO, UpdateSweetDTO, SearchSweetDTO } from './dto/create-sweet.dto';
import { validateSweetInput } from '../../utils/validators';

class SweetService {
  /**
   * Get all sweets with pagination
   */
  async getAllSweets(page: number = 1, limit: number = 10) {
    try {
      const offset = (page - 1) * limit;

      const totalResult = await query('SELECT COUNT(*) FROM sweets');
      const total = parseInt(totalResult.rows[0].count);

      const result = await query(
        'SELECT * FROM sweets ORDER BY created_at DESC LIMIT $1 OFFSET $2',
        [limit, offset]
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
      console.error('Get all sweets error:', error);
      return {
        success: false,
        message: 'Failed to retrieve sweets',
      };
    }
  }

  /**
   * Get sweet by ID
   */
  async getSweetById(id: number) {
    try {
      const result = await query('SELECT * FROM sweets WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return {
          success: false,
          message: 'Sweet not found',
        };
      }

      return {
        success: true,
        data: result.rows[0],
      };
    } catch (error) {
      console.error('Get sweet by ID error:', error);
      return {
        success: false,
        message: 'Failed to retrieve sweet',
      };
    }
  }

  /**
   * Create new sweet
   */
  async createSweet(data: CreateSweetDTO) {
    try {
      // Validate input
      const validation = validateSweetInput(data);
      if (!validation.valid) {
        return {
          success: false,
          message: 'Validation failed',
          errors: validation.errors,
        };
      }

      const result = await query(
        `INSERT INTO sweets (name, category, price, quantity, description, image_url, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
         RETURNING *`,
        [
          data.name.trim(),
          data.category.trim(),
          data.price,
          data.quantity,
          data.description?.trim() || null,
          data.image_url || null,
        ]
      );

      return {
        success: true,
        data: result.rows[0],
      };
    } catch (error) {
      console.error('Create sweet error:', error);
      return {
        success: false,
        message: 'Failed to create sweet',
      };
    }
  }

  /**
   * Update sweet
   */
  async updateSweet(id: number, data: UpdateSweetDTO) {
    try {
      // Check if sweet exists
      const existsResult = await query(
        'SELECT id FROM sweets WHERE id = $1',
        [id]
      );

      if (existsResult.rows.length === 0) {
        return {
          success: false,
          message: 'Sweet not found',
        };
      }

      // Build dynamic update query
      const updates: string[] = [];
      const values: any[] = [];
      let paramCount = 1;

      if (data.name !== undefined) {
        updates.push(`name = $${paramCount}`);
        values.push(data.name.trim());
        paramCount++;
      }

      if (data.category !== undefined) {
        updates.push(`category = $${paramCount}`);
        values.push(data.category.trim());
        paramCount++;
      }

      if (data.price !== undefined) {
        updates.push(`price = $${paramCount}`);
        values.push(data.price);
        paramCount++;
      }

      if (data.quantity !== undefined) {
        updates.push(`quantity = $${paramCount}`);
        values.push(data.quantity);
        paramCount++;
      }

      if (data.description !== undefined) {
        updates.push(`description = $${paramCount}`);
        values.push(data.description?.trim() || null);
        paramCount++;
      }

      if (data.image_url !== undefined) {
        updates.push(`image_url = $${paramCount}`);
        values.push(data.image_url || null);
        paramCount++;
      }

      // Always update updated_at
      updates.push(`updated_at = NOW()`);
      values.push(id);

      const updateQuery = `
        UPDATE sweets 
        SET ${updates.join(', ')}
        WHERE id = $${paramCount}
        RETURNING *
      `;

      const result = await query(updateQuery, values);

      return {
        success: true,
        data: result.rows[0],
      };
    } catch (error) {
      console.error('Update sweet error:', error);
      return {
        success: false,
        message: 'Failed to update sweet',
      };
    }
  }

  /**
   * Delete sweet
   */
  async deleteSweet(id: number) {
    try {
      // Check if sweet exists
      const existsResult = await query(
        'SELECT id FROM sweets WHERE id = $1',
        [id]
      );

      if (existsResult.rows.length === 0) {
        return {
          success: false,
          message: 'Sweet not found',
        };
      }

      await query('DELETE FROM sweets WHERE id = $1', [id]);

      return {
        success: true,
        message: 'Sweet deleted successfully',
      };
    } catch (error) {
      console.error('Delete sweet error:', error);
      return {
        success: false,
        message: 'Failed to delete sweet',
      };
    }
  }

  /**
   * Search sweets
   */
  async searchSweets(searchParams: SearchSweetDTO) {
    try {
      let whereClause = 'WHERE 1=1';
      const params: any[] = [];
      let paramCount = 1;

      if (searchParams.name) {
        whereClause += ` AND name ILIKE $${paramCount}`;
        params.push(`%${searchParams.name}%`);
        paramCount++;
      }

      if (searchParams.category) {
        whereClause += ` AND category ILIKE $${paramCount}`;
        params.push(`%${searchParams.category}%`);
        paramCount++;
      }

      if (searchParams.minPrice !== undefined) {
        whereClause += ` AND price >= $${paramCount}`;
        params.push(searchParams.minPrice);
        paramCount++;
      }

      if (searchParams.maxPrice !== undefined) {
        whereClause += ` AND price <= $${paramCount}`;
        params.push(searchParams.maxPrice);
        paramCount++;
      }

      const page = searchParams.page || 1;
      const limit = searchParams.limit || 10;
      const offset = (page - 1) * limit;

      // Get total count
      const countResult = await query(
        `SELECT COUNT(*) FROM sweets ${whereClause}`,
        params
      );
      const total = parseInt(countResult.rows[0].count);

      // Get paginated results
      const searchQuery = `
        SELECT * FROM sweets 
        ${whereClause}
        ORDER BY created_at DESC
        LIMIT $${paramCount} OFFSET $${paramCount + 1}
      `;
      params.push(limit, offset);

      const result = await query(searchQuery, params);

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
      console.error('Search sweets error:', error);
      return {
        success: false,
        message: 'Search failed',
        data: [],
      };
    }
  }
}

export default new SweetService();
