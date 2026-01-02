// src/services/api.js - Complete CRUD API with Fetch
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => {
  const user = JSON.parse(localStorage.getItem('only4you_user'));
  return user?.token;
};

// Get common headers
const getHeaders = () => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// Handle API response
const handleResponse = async (response) => {
  // If response is empty (204 No Content)
  if (response.status === 204) {
    return { success: true };
  }
  
  // Parse JSON response
  const data = await response.json();
  
  if (!response.ok) {
    // Handle specific HTTP errors
    switch (response.status) {
      case 400:
        throw new Error(data.message || 'Bad request');
      case 401:
        // Clear user and redirect to login
        localStorage.removeItem('only4you_user');
        window.location.href = '/signin';
        throw new Error('Session expired. Please login again.');
      case 403:
        throw new Error('You do not have permission to access this resource');
      case 404:
        throw new Error(data.message || 'Resource not found');
      case 409:
        throw new Error(data.message || 'Conflict: Resource already exists');
      case 422:
        throw new Error(data.message || 'Validation failed');
      case 500:
        throw new Error('Server error. Please try again later.');
      default:
        throw new Error(data.message || 'Something went wrong');
    }
  }
  
  return data;
};

// CRUD Operations
export const api = {
  // GET - Retrieve data
  get: async (endpoint, params = {}) => {
    // Convert params to query string
    const queryString = new URLSearchParams(params).toString();
    const url = queryString 
      ? `${API_BASE_URL}${endpoint}?${queryString}`
      : `${API_BASE_URL}${endpoint}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(),
    });
    
    return handleResponse(response);
  },

  // POST - Create data
  post: async (endpoint, data) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    
    return handleResponse(response);
  },

  // PUT - Update data (full update)
  put: async (endpoint, data) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    
    return handleResponse(response);
  },

  // PATCH - Partial update
  patch: async (endpoint, data) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    
    return handleResponse(response);
  },

  // DELETE - Remove data
  delete: async (endpoint) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    
    return handleResponse(response);
  },

  // UPLOAD - File upload
  upload: async (endpoint, formData) => {
    const token = getToken();
    const headers = {};
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    // Note: Don't set Content-Type for FormData, browser will set it automatically
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: formData,
    });
    
    return handleResponse(response);
  },

  // GET with authentication check
  getWithAuth: async (endpoint) => {
    const user = JSON.parse(localStorage.getItem('only4you_user'));
    if (!user) {
      throw new Error('Authentication required');
    }
    return api.get(endpoint);
  }
};