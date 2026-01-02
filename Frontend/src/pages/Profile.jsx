// src/pages/Profile.js
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaUser, 
  FaBox, 
  FaHeart, 
  FaMapMarkerAlt, 
  FaCreditCard,
  FaEdit,
  FaSignOutAlt,
  FaHistory,
  FaStar
} from 'react-icons/fa';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) {
    return (
      <div className="profile-page">
        <div className="container">
          <div className="login-required">
            <FaUser className="profile-icon" />
            <h2>Profile</h2>
            <p>Please login to view your profile</p>
            <Link to="/signin" className="btn btn-primary">Sign In</Link>
          </div>
        </div>
      </div>
    );
  }

  // Get user stats from localStorage
  const getUserStats = () => {
    const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
    const userOrders = orders.filter(order => order.userId === user.id);
    
    const wishlist = JSON.parse(localStorage.getItem(`only4you_wishlist_${user.id}`) || '[]');
    
    return {
      totalOrders: userOrders.length,
      totalSpent: userOrders.reduce((sum, order) => sum + order.total, 0),
      wishlistItems: wishlist.length,
      memberSince: user.isDemo ? '2024' : new Date().getFullYear()
    };
  };

  const stats = getUserStats();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p className="welcome">Welcome back, @{user.username}!</p>
        </div>

        <div className="profile-content">
          {/* Profile Sidebar */}
          <div className="profile-sidebar">
            <div className="user-card">
              <div className="avatar">
                {user.username?.charAt(0).toUpperCase() || user.name?.charAt(0)}
              </div>
              <h2 className="user-name">{user.name}</h2>
              <p className="user-username">@{user.username}</p>
              <p className="user-email">{user.email}</p>
              <div className="user-badge">
                {user.isDemo ? 'Demo Account' : 'Member since ' + stats.memberSince}
              </div>
            </div>

            <div className="profile-menu">
              <button 
                className={`menu-item ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <FaUser /> Overview
              </button>
              <button 
                className={`menu-item ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                <FaBox /> My Orders
              </button>
              <button 
                className={`menu-item ${activeTab === 'wishlist' ? 'active' : ''}`}
                onClick={() => setActiveTab('wishlist')}
              >
                <FaHeart /> Wishlist
              </button>
              <button className="menu-item logout" onClick={handleLogout}>
                <FaSignOutAlt /> Logout
              </button>
            </div>
          </div>

          {/* Profile Main Content */}
          <div className="profile-main">
            {activeTab === 'overview' && (
              <div className="tab-content">
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon orders">
                      <FaBox />
                    </div>
                    <div className="stat-info">
                      <h3>Total Orders</h3>
                      <p className="stat-number">{stats.totalOrders}</p>
                    </div>
                    <Link to="/orders" className="stat-link">View All</Link>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-card">
                    <div className="stat-icon spent">
                      <FaCreditCard />
                    </div>
                    <div className="stat-info">
                      <h3>Total Spent</h3>
                      <p className="stat-number">{stats.totalSpent.toFixed(2)} TND</p>
                    </div>
                  </div>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-icon wishlist">
                      <FaHeart />
                    </div>
                    <div className="stat-info">
                      <h3>Wishlist Items</h3>
                      <p className="stat-number">{stats.wishlistItems}</p>
                    </div>
                    <Link to="/wishlist" className="stat-link">View All</Link>
                  </div>
                  
                  <div className="stat-card">
                    <div className="stat-icon member">
                      <FaStar />
                    </div>
                    <div className="stat-info">
                      <h3>Member Since</h3>
                      <p className="stat-number">{stats.memberSince}</p>
                    </div>
                  </div>
                </div>

                <div className="recent-orders">
                  <div className="section-header">
                    <h2>Recent Orders</h2>
                    <Link to="/orders" className="view-all">View All</Link>
                  </div>
                  <div className="orders-preview">
                    <p>View your recent orders and track their status</p>
                    <Link to="/orders" className="btn btn-primary">Go to Orders</Link>
                  </div>
                </div>

                <div className="personal-info">
                  <div className="section-header">
                    <h2>Personal Information</h2>
                    <hr />
                  </div>
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="info-label">Full Name</span>
                      <span className="info-value">{user.name}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Username</span>
                      <span className="info-value">@{user.username}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Email</span>
                      <span className="info-value">{user.email}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Account Type</span>
                      <span className="info-value">{user.isDemo ? 'Demo Account' : 'Regular Account'}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="tab-content">
                <div className="section-header">
                  <h2>My Orders</h2>
                </div>
                <div className="orders-full">
                  <p>View and manage all your orders in one place</p>
                  <Link to="/orders" className="btn btn-primary">
                    <FaHistory /> View Order History
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="tab-content">
                <div className="section-header">
                  <h2>My Wishlist</h2>
                </div>
                <div className="wishlist-full">
                  <p>View and manage your saved items</p>
                  <Link to="/wishlist" className="btn btn-primary">
                    <FaHeart /> Go to Wishlist
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;