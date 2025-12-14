export interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
  image_url?: string;
  created_at: Date;
  updated_at: Date;
}

export interface SweetResponse {
  success: boolean;
  message?: string;
  data?: Sweet | Sweet[];
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
