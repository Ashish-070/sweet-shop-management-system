import { Request, Response } from 'express';
import InventoryService from './inventory.service';
import { PurchaseDTO, RestockDTO } from './dto/purchase.dto';
import { validatePagination } from '../../utils/validators';

class InventoryController {
  /**
   * POST /api/inventory/:id/purchase - Purchase sweet
   */
  async purchase(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { quantity }: PurchaseDTO = req.body;
      const userId = req.userId;

      if (!quantity || quantity <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Quantity must be greater than 0',
        });
      }

      if (!Number.isInteger(quantity)) {
        return res.status(400).json({
          success: false,
          message: 'Quantity must be an integer',
        });
      }

      const result = await InventoryService.purchaseSweet(
        parseInt(id),
        quantity,
        userId!
      );

      if (!result.success) {
        return res.status(400).json(result);
      }

      res.status(200).json({
        success: true,
        message: 'Purchase successful',
        data: result.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Purchase failed',
        error: (error as Error).message,
      });
    }
  }

  /**
   * POST /api/inventory/:id/restock - Restock sweet (Admin)
   */
  async restock(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { quantity, reason }: RestockDTO = req.body;

      if (!quantity || quantity <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Quantity must be greater than 0',
        });
      }

      if (!Number.isInteger(quantity)) {
        return res.status(400).json({
          success: false,
          message: 'Quantity must be an integer',
        });
      }

      const result = await InventoryService.restockSweet(
        parseInt(id),
        quantity,
        reason
      );

      if (!result.success) {
        return res.status(400).json(result);
      }

      res.status(200).json({
        success: true,
        message: 'Restock successful',
        data: result.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Restock failed',
        error: (error as Error).message,
      });
    }
  }

  /**
   * GET /api/inventory/:id/history - Get inventory history
   */
  async getInventoryHistory(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { page, limit } = validatePagination(req.query.page, req.query.limit);

      const result = await InventoryService.getInventoryHistory(
        parseInt(id),
        page,
        limit
      );

      res.status(200).json({
        success: true,
        message: 'Inventory history retrieved',
        data: result.data,
        pagination: result.pagination,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve inventory history',
        error: (error as Error).message,
      });
    }
  }
}

export default new InventoryController();
