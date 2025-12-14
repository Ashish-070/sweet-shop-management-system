import { Router } from 'express';
import sweetController from './sweet.controller';
import { authMiddleware, adminMiddleware } from '../../middleware/auth.middleware';

const router = Router();

// Public routes
/**
 * GET /api/sweets - Get all sweets
 */
router.get('/', (req, res) => sweetController.getAll(req, res));

/**
 * GET /api/sweets/search - Search sweets
 */
router.get('/search', (req, res) => sweetController.search(req, res));

/**
 * GET /api/sweets/:id - Get sweet by ID
 */
router.get('/:id', (req, res) => sweetController.getById(req, res));

// Protected routes (require authentication)
/**
 * POST /api/sweets - Create sweet
 */
router.post('/', authMiddleware, (req, res) => sweetController.create(req, res));

// Admin only routes
/**
 * PUT /api/sweets/:id - Update sweet (Admin)
 */
router.put('/:id', authMiddleware, adminMiddleware, (req, res) =>
  sweetController.update(req, res)
);

/**
 * DELETE /api/sweets/:id - Delete sweet (Admin)
 */
router.delete('/:id', authMiddleware, adminMiddleware, (req, res) =>
  sweetController.delete(req, res)
);

export default router;
