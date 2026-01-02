// src/services/localStorageService.js - Complete localStorage helper
export const localStorageService = {
  // USER OPERATIONS
  getUser: () => {
    return JSON.parse(localStorage.getItem('only4you_user'));
  },
  
  saveUser: (user) => {
    localStorage.setItem('only4you_user', JSON.stringify(user));
  },
  
  removeUser: () => {
    localStorage.removeItem('only4you_user');
  },
  
  // CART OPERATIONS
  getCart: (userId) => {
    return JSON.parse(localStorage.getItem(`only4you_cart_${userId}`)) || [];
  },
  
  saveCart: (userId, cart) => {
    localStorage.setItem(`only4you_cart_${userId}`, JSON.stringify(cart));
  },
  
  removeCart: (userId) => {
    localStorage.removeItem(`only4you_cart_${userId}`);
  },
  
  // WISHLIST OPERATIONS
  getWishlist: (userId) => {
    return JSON.parse(localStorage.getItem(`only4you_wishlist_${userId}`)) || [];
  },
  
  saveWishlist: (userId, wishlist) => {
    localStorage.setItem(`only4you_wishlist_${userId}`, JSON.stringify(wishlist));
  },
  
  removeWishlist: (userId) => {
    localStorage.removeItem(`only4you_wishlist_${userId}`);
  },
  
  // ORDER OPERATIONS
  getOrders: () => {
    return JSON.parse(localStorage.getItem('only4you_orders') || '[]');
  },
  
  saveOrder: (order) => {
    const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('only4you_orders', JSON.stringify(orders));
  },
  
  updateOrder: (orderId, updates) => {
    const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
    const index = orders.findIndex(o => o.id === orderId);
    
    if (index !== -1) {
      orders[index] = { ...orders[index], ...updates };
      localStorage.setItem('only4you_orders', JSON.stringify(orders));
      return orders[index];
    }
    
    return null;
  },
  
  // USER REGISTRATION (for demo)
  getAllUsers: () => {
    return JSON.parse(localStorage.getItem('only4you_all_users') || '[]');
  },
  
  saveUserToAll: (user) => {
    const users = JSON.parse(localStorage.getItem('only4you_all_users') || '[]');
    users.push(user);
    localStorage.setItem('only4you_all_users', JSON.stringify(users));
  },
  
  findUserByEmail: (email) => {
    const users = JSON.parse(localStorage.getItem('only4you_all_users') || '[]');
    return users.find(u => u.email === email);
  },
  
  // PRODUCTS (for demo)
  getProducts: () => {
    return JSON.parse(localStorage.getItem('only4you_products') || '[]');
  },
  
  saveProducts: (products) => {
    localStorage.setItem('only4you_products', JSON.stringify(products));
  },
  
  // Clear all app data
  clearAll: () => {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith('only4you_')) {
        localStorage.removeItem(key);
      }
    });
  }
};