// src/context/WishlistContext.js - Complete rewrite
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  // Load wishlist from localStorage based on user
  useEffect(() => {
    if (user) {
      loadWishlist();
    } else {
      setWishlist([]);
    }
  }, [user]);

  const loadWishlist = () => {
    if (!user) return;
    
    try {
      const userWishlist = JSON.parse(localStorage.getItem(`only4you_wishlist_${user.id}`)) || [];
      setWishlist(userWishlist);
    } catch (error) {
      console.error('Error loading wishlist:', error);
      setWishlist([]);
    }
  };

  const saveWishlist = (items) => {
    if (!user) return;
    localStorage.setItem(`only4you_wishlist_${user.id}`, JSON.stringify(items));
  };

  const toggleWishlist = (product) => {
    if (!user) {
      alert('Please login to add items to your wishlist');
      return false;
    }

    setWishlist(prev => {
      let newWishlist;
      
      // Check if product is already in wishlist
      const existingIndex = prev.findIndex(item => item.id === product.id);
      
      if (existingIndex > -1) {
        // Remove from wishlist
        newWishlist = prev.filter(item => item.id !== product.id);
        alert('Removed from wishlist ❤️');
      } else {
        // Add to wishlist
        newWishlist = [...prev, {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          addedAt: new Date().toISOString()
        }];
        alert('Added to wishlist ❤️');
      }
      
      // Save to localStorage
      saveWishlist(newWishlist);
      return newWishlist;
    });
    
    return true;
  };

  const isInWishlist = (productId) => {
    if (!user) return false;
    return wishlist.some(item => item.id === productId);
  };

  const removeFromWishlist = (productId) => {
    if (!user) return;
    
    setWishlist(prev => {
      const newWishlist = prev.filter(item => item.id !== productId);
      saveWishlist(newWishlist);
      return newWishlist;
    });
  };

  const clearWishlist = () => {
    if (!user) return;
    
    setWishlist([]);
    localStorage.removeItem(`only4you_wishlist_${user.id}`);
  };

  return (
    <WishlistContext.Provider value={{ 
      wishlist, 
      toggleWishlist, 
      isInWishlist,
      removeFromWishlist,
      clearWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};