// src/pages/SignIn.js - Complete update
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignIn = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isLogin) {
      const result = login(formData.email, formData.password);
      if (result.success) {
        setSuccess('Login successful!');
        setTimeout(() => navigate('/'), 1000);
      } else {
        setError(result.message || 'Invalid email or password');
      }
    } else {
      // Signup validation
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
      
      if (formData.username.length < 3) {
        setError('Username must be at least 3 characters');
        return;
      }
      
      const result = signup(formData);
      if (result.success) {
        setSuccess('Account created successfully!');
        setTimeout(() => navigate('/'), 1500);
      } else {
        setError(result.message || 'Signup failed. Please try again.');
      }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="signin-page">
      <div className="container">
        <div className="signin-form">
          <h2>{isLogin ? 'Sign In' : 'Create Account'}</h2>
          
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          
          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div className="form-group">
                  <label>Username *</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    placeholder="Choose a unique username"
                  />
                  <small className="form-hint">Must be at least 3 characters, no spaces</small>
                </div>
                
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}
            
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              {!isLogin && (
                <small className="form-hint">Minimum 6 characters</small>
              )}
            </div>
            
            {!isLogin && (
              <div className="form-group">
                <label>Confirm Password *</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            )}
            
            <button type="submit" className="btn">
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>
          
          <p className="switch-form">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
                setSuccess('');
                setFormData({
                  username: '',
                  name: '',
                  email: '',
                  password: '',
                  confirmPassword: ''
                });
              }}
              className="switch-btn"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>

          <div className="demo-credentials">
            <p><strong>Demo Accounts:</strong></p>
            <div className="demo-account">
              <p><strong>User 1:</strong></p>
              <p>Email: sarah@example.com</p>
              <p>Password: password123</p>
            </div>
            <div className="demo-account">
              <p><strong>User 2:</strong></p>
              <p>Email: emma@example.com</p>
              <p>Password: password123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;