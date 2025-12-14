import { Router } from 'express';
import inventoryController from './inventory.controller';
import { authMiddleware, adminMiddleware } from '../../middleware/auth.middleware';

const router = Router();

/**
 * Protected routes (require authentication)
 */

/**
 * POST /api/inventory/:id/purchase - Purchase sweet
 */
router.post('/:id/purchase', authMiddleware, (req, res) =>
  inventoryController.purchase(req, res)
);

/**
 * GET /api/inventory/:id/history - Get inventory history
 */
router.get('/:id/history', authMiddleware, (req, res) =>
  inventoryController.getInventoryHistory(req, res)
);

/**
 * Admin only routes
 */

/**
 * POST /api/inventory/:id/restock - Restock sweet (Admin)
 */
router.post('/:id/restock', authMiddleware, adminMiddleware, (req, res) =>
  inventoryController.restock(req, res)
);

export default router;
