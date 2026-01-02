// src/context/AuthContext.js
import React, { createContext, useState, useContext } from 'react';
import { authService } from '../services';


const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('only4you_user')) || null
  );

  // Function to get all registered users from localStorage
  const getAllUsers = () => {
    const users = JSON.parse(localStorage.getItem('only4you_all_users') || '[]');
    return users;
  };

  // Function to save a new user
  const saveUser = (userData) => {
    const users = getAllUsers();
    users.push(userData);
    localStorage.setItem('only4you_all_users', JSON.stringify(users));
  };

  const login = (email, password) => {
    // Get all registered users
    const users = getAllUsers();
    
    // First, check in registered users by email
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    // If not found in registered users, check demo users
    if (!foundUser) {
      const demoUsers = [
        { id: 1, username: 'sarah', name: 'Sarah Johnson', email: 'sarah@example.com', password: 'password123' },
        { id: 2, username: 'emma', name: 'Emma Wilson', email: 'emma@example.com', password: 'password123' }
      ];
      
      const demoUser = demoUsers.find(u => u.email === email && u.password === password);
      if (demoUser) {
        const userData = { 
          id: demoUser.id, 
          username: demoUser.username,
          name: demoUser.name, 
          email: demoUser.email,
          isDemo: true 
        };
        setUser(userData);
        localStorage.setItem('only4you_user', JSON.stringify(userData));
        return { success: true, user: userData };
      }
    } else {
      // Found in registered users
      const userData = { 
        id: foundUser.id, 
        username: foundUser.username,
        name: foundUser.name, 
        email: foundUser.email,
        isDemo: false 
      };
      setUser(userData);
      localStorage.setItem('only4you_user', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    
    return { success: false, message: 'Invalid email or password' };
  };

  const signup = (userData) => {
    // Get all registered users
    const users = getAllUsers();
    
    // Check if email already exists
    const emailExists = users.some(u => u.email === userData.email);
    
    if (emailExists) {
      return { 
        success: false, 
        message: 'Email already registered. Please use a different email or login.' 
      };
    }
    
    // Check if username already exists
    const usernameExists = users.some(u => u.username === userData.username);
    
    if (usernameExists) {
      return { 
        success: false, 
        message: 'Username already taken. Please choose a different username.' 
      };
    }
    
    // Check if username is valid (no spaces, special chars)
    const usernameRegex = /^[a-zA-Z0-9_]+$/;
    if (!usernameRegex.test(userData.username)) {
      return { 
        success: false, 
        message: 'Username can only contain letters, numbers, and underscores.' 
      };
    }
    
    // Check if username is at least 3 characters
    if (userData.username.length < 3) {
      return { 
        success: false, 
        message: 'Username must be at least 3 characters long.' 
      };
    }
    
    // Check if password is strong enough
    if (userData.password.length < 6) {
      return { 
        success: false, 
        message: 'Password must be at least 6 characters long' 
      };
    }
    
    // Create new user with unique ID
    const newUser = {
      id: Date.now(),
      username: userData.username,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      createdAt: new Date().toISOString()
    };
    
    // Save to all users list
    saveUser(newUser);
    
    // Set as current user (without password in state)
    const userForState = {
      id: newUser.id,
      username: newUser.username,
      name: newUser.name,
      email: newUser.email,
      isDemo: false
    };
    
    setUser(userForState);
    localStorage.setItem('only4you_user', JSON.stringify(userForState));
    
    return { success: true, user: userForState };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('only4you_user');
  };

  const isEmailRegistered = (email) => {
    const users = getAllUsers();
    return users.some(u => u.email === email);
  };

  const isUsernameTaken = (username) => {
    const users = getAllUsers();
    return users.some(u => u.username === username);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      signup, 
      logout,
      isEmailRegistered,
      isUsernameTaken
    }}>
      {children}
    </AuthContext.Provider>
  );
};