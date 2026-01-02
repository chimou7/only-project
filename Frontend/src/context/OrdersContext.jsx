// src/context/OrdersContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const OrdersContext = createContext();

export const useOrders = () => useContext(OrdersContext);

export const OrdersProvider = ({ children }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadOrders();
    } else {
      setOrders([]);
    }
  }, [user]);

  const loadOrders = () => {
    setLoading(true);
    
    try {
      const storedOrders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
      
      // Filter orders for current user
      const userOrders = storedOrders.filter(order => order.userId === user.id);
      
      // Sort by date (newest first)
      userOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      setOrders(userOrders);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const createOrder = (orderData) => {
    const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
    const newOrder = {
      ...orderData,
      id: Date.now(),
      orderNumber: `ORD${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    
    orders.unshift(newOrder);
    localStorage.setItem('only4you_orders', JSON.stringify(orders));
    loadOrders(); // Reload orders
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    const storedOrders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
    const updatedOrders = storedOrders.map(order => 
      order.id === orderId ? { ...order, status } : order
    );
    
    localStorage.setItem('only4you_orders', JSON.stringify(updatedOrders));
    loadOrders(); // Reload orders
  };

  const cancelOrder = (orderId) => {
    updateOrderStatus(orderId, 'cancelled');
  };

  const getOrderById = (orderId) => {
    return orders.find(order => order.id === orderId);
  };

  const getOrdersByStatus = (status) => {
    if (status === 'all') return orders;
    return orders.filter(order => order.status === status);
  };

  return (
    <OrdersContext.Provider value={{
      orders,
      loading,
      loadOrders,
      createOrder,
      updateOrderStatus,
      cancelOrder,
      getOrderById,
      getOrdersByStatus
    }}>
      {children}
    </OrdersContext.Provider>
  );
};