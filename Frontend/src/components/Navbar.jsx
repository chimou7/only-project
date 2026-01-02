// src/components/Navbar.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaShoppingCart, 
  FaUser, 
  FaBars, 
  FaTimes,
  FaHeart,
  FaBox,
  FaHome,
  FaStore,
  FaInfoCircle
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container">
        <div className="nav-content">
          {/* Logo */}
          <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
            <h1>Only4You</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <Link to="/" className="nav-link">
              
              Home
            </Link>
            <Link to="/about" className="nav-link">
              
              About Us
            </Link>
            <Link to="/collections" className="nav-link">
              
              Our Collection
            </Link>
            
            {user && (
              <>
                <Link to="/profile" className="nav-link">
                  <FaUser className="nav-icon" />
                  Profile
                </Link>
                <Link to="/orders" className="nav-link">
                  <FaBox className="nav-icon" />
                  My Orders
                </Link>
                <Link to="/wishlist" className="nav-link">
                  <FaHeart className="nav-icon" />
                  Wishlist
                </Link>
              </>
            )}
          </nav>

          {/* Right Section */}
          <div className="nav-right">
            {user && (
              <div className="user-welcome">
                <span className="welcome-text">Hi, </span>
                <span className="username">@{user.username || user.name?.split(' ')[0]}</span>
              </div>
            )}
            
           
<Link to="/cart" className="cart-icon">
  <FaShoppingCart />
  {user && cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}
</Link>
            
            {user ? (
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            ) : (
              <Link to="/signin" className="login-btn">
                <FaUser /> Login
              </Link>
            )}
            
            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <Link to="/" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
              <FaHome /> Home
            </Link>
            <Link to="/about" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
              <FaInfoCircle /> About Us
            </Link>
            <Link to="/collections" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
              <FaStore /> Our Collection
            </Link>
            
            {user ? (
              <>
                <Link to="/profile" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
                  <FaUser /> Profile
                </Link>
                <Link to="/orders" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
                  <FaBox /> My Orders
                </Link>
                <Link to="/wishlist" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
                  <FaHeart /> Wishlist
                </Link>
                <Link to="/cart" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
                  <FaShoppingCart /> Cart ({cartCount})
                </Link>
                <button onClick={handleLogout} className="mobile-link">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/signin" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
                <FaUser /> Login
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;