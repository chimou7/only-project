// src/services/authService.js - Complete auth operations
import { api } from './api';
import { localStorageService } from './localStorageService';

export const authService = {
  // POST - Login
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      
      if (response.user && response.token) {
        localStorageService.saveUser({
          ...response.user,
          token: response.token
        });
      }
      
      return response;
    } catch (error) {
      // Fallback to demo users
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
        
        localStorageService.saveUser(userData);
        return { 
          success: true, 
          user: userData,
          message: 'Logged in with demo account'
        };
      }
      
      throw new Error('Invalid email or password');
    }
  },

  // POST - Register
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      
      if (response.user && response.token) {
        localStorageService.saveUser({
          ...response.user,
          token: response.token
        });
      }
      
      return response;
    } catch (error) {
      // Fallback to localStorage for demo
      const allUsers = localStorageService.getAllUsers();
      
      // Check if email exists
      const emailExists = allUsers.some(u => u.email === userData.email);
      if (emailExists) {
        throw new Error('Email already registered');
      }
      
      // Check if username exists
      const usernameExists = allUsers.some(u => u.username === userData.username);
      if (usernameExists) {
        throw new Error('Username already taken');
      }
      
      // Create new user
      const newUser = {
        id: Date.now(),
        username: userData.username,
        name: userData.name,
        email: userData.email,
        isDemo: false,
        createdAt: new Date().toISOString()
      };
      
      // Save to all users
      localStorageService.saveUserToAll({
        ...newUser,
        password: userData.password
      });
      
      // Set as current user
      localStorageService.saveUser(newUser);
      
      return { 
        success: true, 
        user: newUser,
        message: 'Account created successfully'
      };
    }
  },

  // GET - Get current user profile
  getProfile: async () => {
    try {
      const profile = await api.get('/auth/profile');
      return profile;
    } catch (error) {
      // Fallback to localStorage
      const user = localStorageService.getUser();
      if (!user) throw new Error('Not authenticated');
      return user;
    }
  },

  // PUT - Update profile
  updateProfile: async (userData) => {
    try {
      const updatedProfile = await api.put('/auth/profile', userData);
      
      // Update localStorage
      const currentUser = localStorageService.getUser();
      if (currentUser) {
        localStorageService.saveUser({
          ...currentUser,
          ...updatedProfile.user
        });
      }
      
      return updatedProfile;
    } catch (error) {
      // Fallback to localStorage update
      const currentUser = localStorageService.getUser();
      if (!currentUser) throw new Error('Not authenticated');
      
      const updatedUser = { ...currentUser, ...userData };
      localStorageService.saveUser(updatedUser);
      
      return { 
        success: true, 
        user: updatedUser,
        message: 'Profile updated locally'
      };
    }
  },

  // PATCH - Change password
  changePassword: async (currentPassword, newPassword) => {
    try {
      const response = await api.patch('/auth/change-password', {
        currentPassword,
        newPassword
      });
      return response;
    } catch (error) {
      throw new Error('Password change requires backend connection');
    }
  },

  // DELETE - Delete account
  deleteAccount: async () => {
    try {
      await api.delete('/auth/account');
      localStorageService.removeUser();
      return { success: true, message: 'Account deleted' };
    } catch (error) {
      // Fallback to localStorage cleanup
      localStorageService.removeUser();
      return { success: true, message: 'Account removed locally' };
    }
  },

  // POST - Request password reset
  forgotPassword: async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return response;
    } catch (error) {
      throw new Error('Password reset requires backend connection');
    }
  },

  // POST - Reset password
  resetPassword: async (token, newPassword) => {
    try {
      const response = await api.post('/auth/reset-password', { token, newPassword });
      return response;
    } catch (error) {
      throw new Error('Password reset requires backend connection');
    }
  },

  // POST - Logout
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Silently fail if backend not available
    } finally {
      localStorageService.removeUser();
    }
    
    return { success: true, message: 'Logged out' };
  }
};