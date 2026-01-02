// src/services/orderService.js - Complete order operations
import { api } from './api';

export const orderService = {
  // GET - Get all orders
  getAllOrders: async (filters = {}) => {
    try {
      const orders = await api.get('/orders', filters);
      return orders;
    } catch (error) {
      // Fallback to localStorage
      const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
      
      if (filters.status && filters.status !== 'all') {
        return orders.filter(order => order.status === filters.status);
      }
      
      return orders;
    }
  },

  // GET - Get order by ID
  getOrderById: async (orderId) => {
    try {
      const order = await api.get(`/orders/${orderId}`);
      return order;
    } catch (error) {
      // Fallback to localStorage
      const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
      const order = orders.find(o => o.id === orderId);
      
      if (!order) throw new Error('Order not found');
      return order;
    }
  },

  // POST - Create order
  createOrder: async (orderData) => {
    try {
      const order = await api.post('/orders', orderData);
      
      // Clear cart on successful order
      try {
        await api.delete('/cart');
      } catch (cartError) {
        // Silently fail cart clear
      }
      
      return order;
    } catch (error) {
      // Fallback to localStorage
      const newOrder = {
        ...orderData,
        id: Date.now(),
        orderNumber: `ORD${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toISOString(),
        status: 'pending'
      };
      
      const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
      orders.unshift(newOrder);
      localStorage.setItem('only4you_orders', JSON.stringify(orders));
      
      // Clear local cart
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      if (user) {
        localStorage.removeItem(`only4you_cart_${user.id}`);
      }
      
      return newOrder;
    }
  },

  // PUT - Update order
  updateOrder: async (orderId, orderData) => {
    try {
      const order = await api.put(`/orders/${orderId}`, orderData);
      return order;
    } catch (error) {
      // Fallback to localStorage
      const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
      const orderIndex = orders.findIndex(o => o.id === orderId);
      
      if (orderIndex === -1) throw new Error('Order not found');
      
      orders[orderIndex] = {
        ...orders[orderIndex],
        ...orderData,
        updatedAt: new Date().toISOString()
      };
      
      localStorage.setItem('only4you_orders', JSON.stringify(orders));
      return orders[orderIndex];
    }
  },

  // PATCH - Update order status
  updateOrderStatus: async (orderId, status) => {
    try {
      const order = await api.patch(`/orders/${orderId}/status`, { status });
      return order;
    } catch (error) {
      // Fallback to localStorage
      const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
      const orderIndex = orders.findIndex(o => o.id === orderId);
      
      if (orderIndex === -1) throw new Error('Order not found');
      
      orders[orderIndex] = {
        ...orders[orderIndex],
        status,
        updatedAt: new Date().toISOString()
      };
      
      localStorage.setItem('only4you_orders', JSON.stringify(orders));
      return orders[orderIndex];
    }
  },

  // DELETE - Cancel order
  cancelOrder: async (orderId) => {
    try {
      await api.delete(`/orders/${orderId}`);
      return { success: true, message: 'Order cancelled' };
    } catch (error) {
      // Fallback to localStorage
      const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
      const orderIndex = orders.findIndex(o => o.id === orderId);
      
      if (orderIndex === -1) throw new Error('Order not found');
      
      orders[orderIndex] = {
        ...orders[orderIndex],
        status: 'cancelled',
        cancelledAt: new Date().toISOString()
      };
      
      localStorage.setItem('only4you_orders', JSON.stringify(orders));
      return { success: true, order: orders[orderIndex] };
    }
  },

  // GET - Get order statistics
  getOrderStats: async () => {
    try {
      const stats = await api.get('/orders/stats');
      return stats;
    } catch (error) {
      // Fallback to localStorage calculation
      const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
      const user = JSON.parse(localStorage.getItem('only4you_user'));
      
      if (!user) return { total: 0, totalAmount: 0, statusCounts: {} };
      
      const userOrders = orders.filter(order => order.userId === user.id);
      
      const statusCounts = userOrders.reduce((acc, order) => {
        acc[order.status] = (acc[order.status] || 0) + 1;
        return acc;
      }, {});
      
      return {
        total: userOrders.length,
        totalAmount: userOrders.reduce((sum, order) => sum + order.total, 0),
        statusCounts
      };
    }
  }
};