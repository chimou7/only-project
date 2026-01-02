// src/services/wishlistService.js - Complete wishlist operations
import { api } from './api';

export const wishlistService = {
  // GET - Get wishlist
  getWishlist: async () => {
    try {
      const wishlist = await api.get('/wishlist');
      return wishlist;
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) return [];
      
      const wishlist = JSON.parse(localStorage.getItem(`only4you_wishlist_${user.id}`)) || [];
      return wishlist;
    }
  },

  // POST - Add to wishlist
  addToWishlist: async (product) => {
    try {
      const wishlistItem = await api.post('/wishlist/items', {
        productId: product.id
      });
      return wishlistItem;
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) throw new Error('User not logged in');
      
      let wishlist = JSON.parse(localStorage.getItem(`only4you_wishlist_${user.id}`)) || [];
      
      const exists = wishlist.some(item => item.id === product.id);
      if (exists) {
        throw new Error('Product already in wishlist');
      }
      
      wishlist.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        addedAt: new Date().toISOString()
      });
      
      localStorage.setItem(`only4you_wishlist_${user.id}`, JSON.stringify(wishlist));
      return wishlist;
    }
  },

  // DELETE - Remove from wishlist
  removeFromWishlist: async (productId) => {
    try {
      await api.delete(`/wishlist/items/${productId}`);
      return { success: true };
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) throw new Error('User not logged in');
      
      let wishlist = JSON.parse(localStorage.getItem(`only4you_wishlist_${user.id}`)) || [];
      
      wishlist = wishlist.filter(item => item.id !== productId);
      
      localStorage.setItem(`only4you_wishlist_${user.id}`, JSON.stringify(wishlist));
      return { success: true, wishlist };
    }
  },

  // DELETE - Clear wishlist
  clearWishlist: async () => {
    try {
      await api.delete('/wishlist');
      return { success: true };
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) throw new Error('User not logged in');
      
      localStorage.removeItem(`only4you_wishlist_${user.id}`);
      return { success: true };
    }
  },

  // GET - Check if product is in wishlist
  isInWishlist: async (productId) => {
    try {
      const response = await api.get(`/wishlist/contains/${productId}`);
      return response.isInWishlist;
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) return false;
      
      const wishlist = JSON.parse(localStorage.getItem(`only4you_wishlist_${user.id}`)) || [];
      return wishlist.some(item => item.id === productId);
    }
  }
};