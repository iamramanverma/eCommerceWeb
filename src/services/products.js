import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const productService = {
  // Get all products
  getAllProducts: async (limit = null, sort = null) => {
    try {
      let url = API_ENDPOINTS.PRODUCTS;
      const params = {};
      
      if (limit) params.limit = limit;
      if (sort) params.sort = sort;
      
      const response = await api.get(url, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // Get product by ID
  getProductById: async (id) => {
    try {
      const response = await api.get(API_ENDPOINTS.PRODUCT_BY_ID(id));
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  },

  // Get all categories
  getCategories: async () => {
    try {
      const response = await api.get(API_ENDPOINTS.CATEGORIES);
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    try {
      const response = await api.get(API_ENDPOINTS.PRODUCTS_BY_CATEGORY(category));
      return response.data;
    } catch (error) {
      console.error(`Error fetching products in category ${category}:`, error);
      throw error;
    }
  },

  // Search products
  searchProducts: async (query) => {
    try {
      const allProducts = await productService.getAllProducts();
      return allProducts.filter(product => 
        product.title.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error('Error searching products:', error);
      throw error;
    }
  },

  // Get featured products (highest rated)
  getFeaturedProducts: async (limit = 8) => {
    try {
      const products = await productService.getAllProducts();
      return products
        .sort((a, b) => b.rating.rate - a.rating.rate)
        .slice(0, limit);
    } catch (error) {
      console.error('Error fetching featured products:', error);
      throw error;
    }
  },

  // Get new arrivals (by ID, assuming higher ID = newer)
  getNewArrivals: async (limit = 8) => {
    try {
      const products = await productService.getAllProducts();
      return products
        .sort((a, b) => b.id - a.id)
        .slice(0, limit);
    } catch (error) {
      console.error('Error fetching new arrivals:', error);
      throw error;
    }
  }
};