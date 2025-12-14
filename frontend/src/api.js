"""API client for backend communication."""
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (email, username, password) =>
    api.post('/api/auth/register', { email, username, password }),
  login: (email, password) =>
    api.post('/api/auth/login', { email, password }),
};

export const sweetsAPI = {
  getAll: (skip = 0, limit = 100) =>
    api.get('/api/sweets', { params: { skip, limit } }),
  
  getById: (id) =>
    api.get(`/api/sweets/${id}`),
  
  search: (name = '', category = '', minPrice = null, maxPrice = null) =>
    api.get('/api/sweets/search', {
      params: {
        ...(name && { name }),
        ...(category && { category }),
        ...(minPrice !== null && { min_price: minPrice }),
        ...(maxPrice !== null && { max_price: maxPrice }),
      },
    }),
  
  create: (sweet) =>
    api.post('/api/sweets', sweet),
  
  update: (id, sweet) =>
    api.put(`/api/sweets/${id}`, sweet),
  
  delete: (id) =>
    api.delete(`/api/sweets/${id}`),
  
  purchase: (id, quantity) =>
    api.post(`/api/sweets/${id}/purchase`, { quantity }),
  
  restock: (id, quantity) =>
    api.post(`/api/sweets/${id}/restock`, { quantity }),
};

export default api;
