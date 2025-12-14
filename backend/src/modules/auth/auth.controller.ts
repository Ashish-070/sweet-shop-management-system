import { Request, Response } from 'express';
import AuthService from './auth.service';
import { RegisterDTO, LoginDTO } from './dto/register.dto';

class AuthController {
  /**
   * Register a new user
   */
  async register(req: Request, res: Response) {
    try {
      const { email, password, confirmPassword }: RegisterDTO = req.body;

      // Validation
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required',
        });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({
          success: false,
          message: 'Passwords do not match',
        });
      }

      const result = await AuthService.register(email, password);

      if (!result.success) {
        return res.status(400).json(result);
      }

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: result.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Registration failed',
        error: (error as Error).message,
      });
    }
  }

  /**
   * Login user
   */
  async login(req: Request, res: Response) {
    try {
      const { email, password }: LoginDTO = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required',
        });
      }

      const result = await AuthService.login(email, password);

      if (!result.success) {
        return res.status(401).json(result);
      }

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Login failed',
        error: (error as Error).message,
      });
    }
  }

  /**
   * Get current user profile
   */
  async getProfile(req: Request, res: Response) {
    try {
      const result = await AuthService.getUserProfile(req.userId!);

      if (!result.success) {
        return res.status(404).json(result);
      }

      res.status(200).json({
        success: true,
        message: 'Profile retrieved successfully',
        data: result.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve profile',
        error: (error as Error).message,
      });
    }
  }
}

export default new AuthController();
