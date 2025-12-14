export interface CreateSweetDTO {
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
  image_url?: string;
}

export interface UpdateSweetDTO {
  name?: string;
  category?: string;
  price?: number;
  quantity?: number;
  description?: string;
  image_url?: string;
}

export interface SearchSweetDTO {
  name?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}
