/**
 * Email validation
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Password strength validation
 */
export const validatePassword = (
  password: string
): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Sweet input validation
 */
export const validateSweetInput = (data: any): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    errors.push('Sweet name is required and must be a non-empty string');
  }

  if (!data.category || typeof data.category !== 'string' || data.category.trim().length === 0) {
    errors.push('Category is required and must be a non-empty string');
  }

  if (typeof data.price !== 'number' || data.price < 0) {
    errors.push('Price is required and must be a non-negative number');
  }

  if (typeof data.quantity !== 'number' || data.quantity < 0) {
    errors.push('Quantity is required and must be a non-negative number');
  }

  if (data.price > 999999.99) {
    errors.push('Price cannot exceed 999,999.99');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Pagination validation
 */
export const validatePagination = (page: any, limit: any) => {
  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 10;

  return {
    page: pageNum < 1 ? 1 : pageNum,
    limit: limitNum < 1 ? 10 : limitNum > 100 ? 100 : limitNum,
  };
};

/**
 * Sanitize string input
 */
export const sanitizeString = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .substring(0, 255);
};
