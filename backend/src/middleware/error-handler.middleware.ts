import { Request, Response, NextFunction } from 'express';

interface CustomError extends Error {
  status?: number;
  code?: string;
}

/**
 * Global error handling middleware
 */
const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  const code = err.code || 'INTERNAL_ERROR';

  // Log error
  console.error(`
╔════════════════════════════════════════════════════════╗
║ 🚨 ERROR DETECTED                                      ║
╚════════════════════════════════════════════════════════╝
Status: ${status}
Code: ${code}
Message: ${message}
Method: ${req.method}
Path: ${req.path}
Timestamp: ${new Date().toISOString()}
${process.env.NODE_ENV === 'development' ? 'Stack: ' + err.stack : ''}
  `);

  // Send error response
  res.status(status).json({
    success: false,
    error: {
      status,
      code,
      message,
      timestamp: new Date().toISOString(),
      path: req.path,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  });
};

export default errorHandler;
