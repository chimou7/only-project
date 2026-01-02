// src/context/CartContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load cart when user changes
  useEffect(() => {
    if (user) {
      loadUserCart();
    } else {
      setCartItems([]);
      setLoading(false);
    }
  }, [user]);

  const loadUserCart = () => {
    setLoading(true);
    try {
      const userCart = JSON.parse(localStorage.getItem(`only4you_cart_${user.id}`)) || [];
      setCartItems(userCart);
    } catch (error) {
      console.error('Error loading cart:', error);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  const saveUserCart = (items) => {
    if (!user) return;
    localStorage.setItem(`only4you_cart_${user.id}`, JSON.stringify(items));
  };

  const addToCart = (product, quantity = 1) => {
    if (!user) {
      alert('Please login to add items to cart');
      return false;
    }

    setCartItems(prev => {
      const existingItem = prev.find(item => 
        item.id === product.id && item.selectedSize === product.selectedSize
      );
      
      let newCartItems;
      
      if (existingItem) {
        // Update quantity if same product with same size
        newCartItems = prev.map(item =>
          item.id === product.id && item.selectedSize === product.selectedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item with selected size
        const newItem = {
          ...product,
          quantity,
          addedAt: new Date().toISOString()
        };
        newCartItems = [...prev, newItem];
      }
      
      // Save to user's cart
      saveUserCart(newCartItems);
      return newCartItems;
    });
    
    return true;
  };

  const removeFromCart = (productId, selectedSize = '') => {
    if (!user) return;
    
    setCartItems(prev => {
      const newCartItems = prev.filter(item => 
        !(item.id === productId && item.selectedSize === selectedSize)
      );
      saveUserCart(newCartItems);
      return newCartItems;
    });
  };

  const updateQuantity = (productId, quantity, selectedSize = '') => {
    if (!user) return;
    
    if (quantity < 1) {
      removeFromCart(productId, selectedSize);
      return;
    }
    
    setCartItems(prev => {
      const newCartItems = prev.map(item =>
        item.id === productId && item.selectedSize === selectedSize
          ? { ...item, quantity }
          : item
      );
      saveUserCart(newCartItems);
      return newCartItems;
    });
  };

  const clearCart = () => {
    if (!user) return;
    
    setCartItems([]);
    localStorage.removeItem(`only4you_cart_${user.id}`);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const hasItemInCart = (productId, selectedSize = '') => {
    return cartItems.some(item => 
      item.id === productId && item.selectedSize === selectedSize
    );
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      loading,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount,
      hasItemInCart
    }}>
      {children}
    </CartContext.Provider>
  );
};