import { Router } from 'express';
import authController from './auth.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

const router = Router();

// Public routes
/**
 * POST /api/auth/register
 * Register a new user
 */
router.post('/register', (req, res) => authController.register(req, res));

/**
 * POST /api/auth/login
 * Login user and get JWT token
 */
router.post('/login', (req, res) => authController.login(req, res));

// Protected routes
/**
 * GET /api/auth/profile
 * Get current user profile
 */
router.get('/profile', authMiddleware, (req, res) => authController.getProfile(req, res));

export default router;
