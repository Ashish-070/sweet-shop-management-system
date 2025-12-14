export interface RegisterDTO {
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    userId: number;
    email: string;
    token: string;
    role: string;
    createdAt: string;
  };
  error?: string;
}
