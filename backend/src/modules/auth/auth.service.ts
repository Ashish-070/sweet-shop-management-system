import { query } from '../../config/database';
import { generateToken } from '../../config/jwt';
import { validateEmail, validatePassword } from '../../utils/validators';
import { hashPassword, comparePassword } from '../../utils/password-hash';

interface AuthResult {
  success: boolean;
  message: string;
  data?: {
    userId: number;
    email: string;
    token: string;
    role: string;
    createdAt: string;
  };
}

class AuthService {
  /**
   * Register a new user
   */
  async register(email: string, password: string): Promise<AuthResult> {
    try {
      // Validate email
      if (!validateEmail(email)) {
        return {
          success: false,
          message: 'Invalid email format',
        };
      }

      // Validate password strength
      const passwordValidation = validatePassword(password);
      if (!passwordValidation.valid) {
        return {
          success: false,
          message: 'Password does not meet requirements',
        };
      }

      // Check if user already exists
      const existingUser = await query(
        'SELECT id FROM users WHERE LOWER(email) = LOWER($1)',
        [email]
      );

      if (existingUser.rows.length > 0) {
        return {
          success: false,
          message: 'User with this email already exists',
        };
      }

      // Hash password
      const hashedPassword = await hashPassword(password);

      // Create user
      const result = await query(
        `INSERT INTO users (email, password, role, created_at, updated_at)
         VALUES ($1, $2, $3, NOW(), NOW())
         RETURNING id, email, role, created_at`,
        [email, hashedPassword, 'user']
      );

      const user = result.rows[0];

      // Generate token
      const token = generateToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      return {
        success: true,
        message: 'User registered successfully',
        data: {
          userId: user.id,
          email: user.email,
          token,
          role: user.role,
          createdAt: user.created_at,
        },
      };
    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        message: 'Registration failed',
      };
    }
  }

  /**
   * Login user
   */
  async login(email: string, password: string): Promise<AuthResult> {
    try {
      // Find user
      const result = await query(
        'SELECT id, email, password, role, created_at FROM users WHERE LOWER(email) = LOWER($1)',
        [email]
      );

      if (result.rows.length === 0) {
        return {
          success: false,
          message: 'Invalid email or password',
        };
      }

      const user = result.rows[0];

      // Verify password
      const isPasswordValid = await comparePassword(password, user.password);

      if (!isPasswordValid) {
        return {
          success: false,
          message: 'Invalid email or password',
        };
      }

      // Generate token
      const token = generateToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      return {
        success: true,
        message: 'Login successful',
        data: {
          userId: user.id,
          email: user.email,
          token,
          role: user.role,
          createdAt: user.created_at,
        },
      };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: 'Login failed',
      };
    }
  }

  /**
   * Get user profile
   */
  async getUserProfile(userId: number) {
    try {
      const result = await query(
        'SELECT id, email, role, created_at, updated_at FROM users WHERE id = $1',
        [userId]
      );

      if (result.rows.length === 0) {
        return {
          success: false,
          message: 'User not found',
        };
      }

      return {
        success: true,
        data: result.rows[0],
      };
    } catch (error) {
      console.error('Get profile error:', error);
      return {
        success: false,
        message: 'Failed to retrieve user profile',
      };
    }
  }
}

export default new AuthService();
