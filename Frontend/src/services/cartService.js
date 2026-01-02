// src/services/cartService.js - Complete cart operations
import { api } from './api';

export const cartService = {
  // GET - Get cart
  getCart: async () => {
    try {
      const cart = await api.get('/cart');
      return cart;
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) return [];
      
      const cart = JSON.parse(localStorage.getItem(`only4you_cart_${user.id}`)) || [];
      return cart;
    }
  },

  // POST - Add to cart
  addToCart: async (product, quantity = 1, selectedSize = '') => {
    try {
      const cartItem = await api.post('/cart/items', {
        productId: product.id,
        quantity,
        selectedSize
      });
      return cartItem;
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) throw new Error('User not logged in');
      
      let cart = JSON.parse(localStorage.getItem(`only4you_cart_${user.id}`)) || [];
      
      const existingItem = cart.find(item => 
        item.id === product.id && item.selectedSize === selectedSize
      );
      
      if (existingItem) {
        // Update quantity
        cart = cart.map(item =>
          item.id === product.id && item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item
        cart.push({
          ...product,
          quantity,
          selectedSize,
          addedAt: new Date().toISOString()
        });
      }
      
      localStorage.setItem(`only4you_cart_${user.id}`, JSON.stringify(cart));
      return cart;
    }
  },

  // PUT - Update cart item quantity
  updateCartItem: async (productId, quantity, selectedSize = '') => {
    try {
      const updatedItem = await api.put(`/cart/items/${productId}`, {
        quantity,
        selectedSize
      });
      return updatedItem;
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) throw new Error('User not logged in');
      
      let cart = JSON.parse(localStorage.getItem(`only4you_cart_${user.id}`)) || [];
      
      cart = cart.map(item =>
        item.id === productId && item.selectedSize === selectedSize
          ? { ...item, quantity }
          : item
      );
      
      localStorage.setItem(`only4you_cart_${user.id}`, JSON.stringify(cart));
      return cart;
    }
  },

  // PATCH - Update cart item attributes
  updateCartItemPartial: async (productId, updates, selectedSize = '') => {
    try {
      const updatedItem = await api.patch(`/cart/items/${productId}`, {
        ...updates,
        selectedSize
      });
      return updatedItem;
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) throw new Error('User not logged in');
      
      let cart = JSON.parse(localStorage.getItem(`only4you_cart_${user.id}`)) || [];
      
      cart = cart.map(item =>
        item.id === productId && item.selectedSize === selectedSize
          ? { ...item, ...updates }
          : item
      );
      
      localStorage.setItem(`only4you_cart_${user.id}`, JSON.stringify(cart));
      return cart;
    }
  },

  // DELETE - Remove from cart
  removeFromCart: async (productId, selectedSize = '') => {
    try {
      await api.delete(`/cart/items/${productId}?size=${selectedSize}`);
      return { success: true };
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) throw new Error('User not logged in');
      
      let cart = JSON.parse(localStorage.getItem(`only4you_cart_${user.id}`)) || [];
      
      cart = cart.filter(item => 
        !(item.id === productId && item.selectedSize === selectedSize)
      );
      
      localStorage.setItem(`only4you_cart_${user.id}`, JSON.stringify(cart));
      return { success: true, cart };
    }
  },

  // DELETE - Clear cart
  clearCart: async () => {
    try {
      await api.delete('/cart');
      return { success: true };
    } catch (error) {
      // Fallback to localStorage
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) throw new Error('User not logged in');
      
      localStorage.removeItem(`only4you_cart_${user.id}`);
      return { success: true };
    }
  },

  // GET - Get cart summary
  getCartSummary: async () => {
    try {
      const summary = await api.get('/cart/summary');
      return summary;
    } catch (error) {
      // Fallback to localStorage calculation
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (!user) return { items: 0, total: 0 };
      
      const cart = JSON.parse(localStorage.getItem(`only4you_cart_${user.id}`)) || [];
      
      const items = cart.reduce((total, item) => total + item.quantity, 0);
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return {
        items,
        total: total.toFixed(2),
        cartItems: cart
      };
    }
  }
};