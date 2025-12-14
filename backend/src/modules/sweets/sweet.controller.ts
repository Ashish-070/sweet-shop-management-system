import { Request, Response } from 'express';
import SweetService from './sweet.service';
import { CreateSweetDTO, UpdateSweetDTO } from './dto/create-sweet.dto';
import { validatePagination } from '../../utils/validators';

class SweetController {
  /**
   * GET /api/sweets - Get all sweets with pagination
   */
  async getAll(req: Request, res: Response) {
    try {
      const { page, limit } = validatePagination(req.query.page, req.query.limit);

      const result = await SweetService.getAllSweets(page, limit);

      if (!result.success) {
        return res.status(400).json(result);
      }

      res.status(200).json({
        success: true,
        message: 'Sweets retrieved successfully',
        data: result.data,
        pagination: result.pagination,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve sweets',
        error: (error as Error).message,
      });
    }
  }

  /**
   * GET /api/sweets/:id - Get sweet by ID
   */
  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await SweetService.getSweetById(parseInt(id));

      if (!result.success) {
        return res.status(404).json(result);
      }

      res.status(200).json({
        success: true,
        message: 'Sweet retrieved successfully',
        data: result.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve sweet',
        error: (error as Error).message,
      });
    }
  }

  /**
   * POST /api/sweets - Create new sweet
   */
  async create(req: Request, res: Response) {
    try {
      const sweetData: CreateSweetDTO = req.body;
      const result = await SweetService.createSweet(sweetData);

      if (!result.success) {
        return res.status(400).json(result);
      }

      res.status(201).json({
        success: true,
        message: 'Sweet created successfully',
        data: result.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to create sweet',
        error: (error as Error).message,
      });
    }
  }

  /**
   * PUT /api/sweets/:id - Update sweet
   */
  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData: UpdateSweetDTO = req.body;

      const result = await SweetService.updateSweet(parseInt(id), updateData);

      if (!result.success) {
        return res.status(404).json(result);
      }

      res.status(200).json({
        success: true,
        message: 'Sweet updated successfully',
        data: result.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to update sweet',
        error: (error as Error).message,
      });
    }
  }

  /**
   * DELETE /api/sweets/:id - Delete sweet
   */
  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await SweetService.deleteSweet(parseInt(id));

      if (!result.success) {
        return res.status(404).json(result);
      }

      res.status(200).json({
        success: true,
        message: 'Sweet deleted successfully',
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to delete sweet',
        error: (error as Error).message,
      });
    }
  }

  /**
   * GET /api/sweets/search - Search sweets
   */
  async search(req: Request, res: Response) {
    try {
      const { name, category, minPrice, maxPrice, page, limit } = req.query;
      const { page: pageNum, limit: limitNum } = validatePagination(page, limit);

      const result = await SweetService.searchSweets({
        name: name as string,
        category: category as string,
        minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
        page: pageNum,
        limit: limitNum,
      });

      res.status(200).json({
        success: true,
        message: 'Search completed',
        data: result.data,
        pagination: result.pagination,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Search failed',
        error: (error as Error).message,
      });
    }
  }
}

export default new SweetController();
