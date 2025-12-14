export interface PurchaseDTO {
  quantity: number;
}

export interface RestockDTO {
  quantity: number;
  reason?: string;
}

export interface InventoryResponse {
  success: boolean;
  message?: string;
  data?: any;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
