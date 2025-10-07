import axios from 'axios';

// Configure axios base URL
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types for API responses
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  sizes: string[];
  colors: string[];
  rating: number;
}

export interface Comment {
  id: string;
  productId: string;
  author: string;
  content: string;
  rating: number;
  date: string;
}

export interface CartItem {
  productId: string;
  size: string;
  color: string;
}

// API Functions

/**
 * Get all products
 */
export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get<Product[]>('/products');
  return response.data;
};

/**
 * Get a single product by ID
 */
export const getProductById = async (id: string): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};

/**
 * Create a new product (Admin)
 */
export const createProduct = async (formData: FormData): Promise<Product> => {
  const response = await api.post<Product>('/products', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

/**
 * Add product to cart
 */
export const addProductToCart = async (data: CartItem): Promise<void> => {
  await api.post('/cart', data);
};

/**
 * Get product comments
 */
export const getProductComments = async (productId: string): Promise<Comment[]> => {
  const response = await api.get<Comment[]>(`/products/${productId}/comments`);
  return response.data;
};

export default api;
