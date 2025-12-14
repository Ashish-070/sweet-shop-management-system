import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

import authRoutes from './modules/auth/auth.routes';
import sweetRoutes from './modules/sweets/sweet.routes';
import inventoryRoutes from './modules/inventory/inventory.routes';
import errorHandler from './middleware/error-handler.middleware';

dotenv.config();

const app = express();

// ============================================
// SECURITY MIDDLEWARE
// ============================================
app.use(helmet());

// ============================================
// CORS CONFIGURATION
// ============================================
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// ============================================
// LOGGING MIDDLEWARE
// ============================================
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ============================================
// BODY PARSER MIDDLEWARE
// ============================================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ============================================
// HEALTH CHECK ENDPOINTS
// ============================================
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
  });
});

app.get('/api', (req: Request, res: Response) => {
  res.status(200).json({
    name: 'Sweet Shop Management System',
    version: '1.0.0',
    description: 'RESTful API for managing sweet shop operations',
    phase: 'PHASE-1-BACKEND',
    endpoints: {
      auth: '/api/auth',
      sweets: '/api/sweets',
      inventory: '/api/inventory',
    },
  });
});

// ============================================
// API ROUTES
// ============================================
const apiPrefix = process.env.API_PREFIX || '/api';

app.use(`${apiPrefix}/auth`, authRoutes);
app.use(`${apiPrefix}/sweets`, sweetRoutes);
app.use(`${apiPrefix}/inventory`, inventoryRoutes);

// ============================================
// 404 HANDLER
// ============================================
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
    timestamp: new Date().toISOString(),
  });
});

// ============================================
// ERROR HANDLER (MUST BE LAST)
// ============================================
app.use(errorHandler);

export default app;
