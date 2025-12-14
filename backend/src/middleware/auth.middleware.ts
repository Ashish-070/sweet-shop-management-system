import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../config/jwt';

/**
 * Extend Express Request interface with user info
 */
declare global {
  namespace Express {
    interface Request {
      userId?: number;
      email?: string;
      role?: string;
      token?: string;
    }
  }
}

/**
 * Authentication middleware - verifies JWT token
 */
export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Extract token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'No token provided. Use format: Authorization: Bearer <token>',
      });
    }

    const token = authHeader.substring(7); // Remove "Bearer " prefix

    // Verify token
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token',
      });
    }

    // Attach decoded data to request
    req.userId = decoded.userId;
    req.email = decoded.email;
    req.role = decoded.role;
    req.token = token;

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Token validation failed',
      error: (error as Error).message,
    });
  }
};

/**
 * Admin authorization middleware
 */
export const adminMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Admin access required',
      requiredRole: 'admin',
      userRole: req.role,
    });
  }

  next();
};

/**
 * Optional authentication middleware
 */
export const optionalAuthMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const decoded = verifyToken(token);
      if (decoded) {
        req.userId = decoded.userId;
        req.email = decoded.email;
        req.role = decoded.role;
        req.token = token;
      }
    }
    next();
  } catch (error) {
    next();
  }
};
