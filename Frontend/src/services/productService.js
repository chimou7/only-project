// src/services/productService.js - Complete CRUD operations
import { api } from './api';
import productsData from '../data/products';

export const productService = {
  // GET - Get all products
  getAllProducts: async (filters = {}) => {
    try {
      const products = await api.get('/products', filters);
      return products;
    } catch (error) {
      console.log('Using local products data');
      // Filter local data based on filters
      let filteredProducts = [...productsData];
      
      if (filters.category && filters.category !== 'All') {
        filteredProducts = filteredProducts.filter(
          p => p.category === filters.category.toLowerCase()
        );
      }
      
      if (filters.search) {
        filteredProducts = filteredProducts.filter(
          p => p.name.toLowerCase().includes(filters.search.toLowerCase())
        );
      }
      
      return filteredProducts;
    }
  },

  // GET - Get product by ID
  getProductById: async (id) => {
    try {
      const product = await api.get(`/products/${id}`);
      return product;
    } catch (error) {
      console.log('Using local product data');
      const product = productsData.find(p => p.id === parseInt(id));
      if (!product) throw new Error('Product not found');
      return product;
    }
  },

  // GET - Get products by category
  getProductsByCategory: async (category) => {
    try {
      const products = await api.get(`/products/category/${category}`);
      return products;
    } catch (error) {
      console.log('Using local products by category');
      return productsData.filter(p => p.category === category.toLowerCase());
    }
  },

  // GET - Search products
  searchProducts: async (query) => {
    try {
      const products = await api.get(`/products/search?q=${query}`);
      return products;
    } catch (error) {
      console.log('Searching local products');
      return productsData.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      );
    }
  },

  // POST - Create new product (Admin only)
  createProduct: async (productData) => {
    const product = await api.post('/products', productData);
    return product;
  },

  // PUT - Update product (Admin only)
  updateProduct: async (id, productData) => {
    const product = await api.put(`/products/${id}`, productData);
    return product;
  },

  // PATCH - Partial update (Admin only)
  updateProductPartial: async (id, updates) => {
    const product = await api.patch(`/products/${id}`, updates);
    return product;
  },

  // DELETE - Delete product (Admin only)
  deleteProduct: async (id) => {
    await api.delete(`/products/${id}`);
    return { success: true, message: 'Product deleted successfully' };
  },

  // GET - Get product reviews
  getProductReviews: async (productId) => {
    try {
      const reviews = await api.get(`/products/${productId}/reviews`);
      return reviews;
    } catch (error) {
      return []; // Return empty array if no reviews
    }
  },

  // POST - Add review to product
  addProductReview: async (productId, reviewData) => {
    const review = await api.post(`/products/${productId}/reviews`, reviewData);
    return review;
  },

  // GET - Get product statistics
  getProductStats: async () => {
    try {
      const stats = await api.get('/products/stats');
      return stats;
    } catch (error) {
      return {
        totalProducts: productsData.length,
        categories: [...new Set(productsData.map(p => p.category))],
        averagePrice: productsData.reduce((sum, p) => sum + p.price, 0) / productsData.length
      };
    }
  }
};