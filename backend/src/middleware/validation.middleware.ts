import { Request, Response, NextFunction } from 'express';

/**
 * Validation middleware factory
 */
export const validateRequest = (validator: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validator(req.body);
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors,
        });
      }
      next();
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Validation error',
        error: (error as Error).message,
      });
    }
  };
};
