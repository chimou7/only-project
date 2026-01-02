// src/pages/Cart.js - Update to require login
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { user } = useAuth();
  const { cartItems, removeFromCart, updateQuantity, clearCart, getCartTotal, loading } = useCart();
  const navigate = useNavigate();

  const deliveryFee = 10;
  const subtotal = getCartTotal();
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (!user) {
      navigate('/signin');
      return;
    }
    
    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    navigate('/checkout');
  };

  if (!user) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="login-required-cart">
            <FaShoppingBag className="cart-icon-large" />
            <h2>Your Shopping Cart</h2>
            <p>Please login to view and manage your cart</p>
            <Link to="/signin" className="btn btn-primary">Sign In</Link>
            <p className="or-continue">or</p>
            <Link to="/collections" className="btn btn-outline">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="loading-cart">
            <div className="spinner"></div>
            <p>Loading your cart...</p>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <FaShoppingBag className="empty-cart-icon" />
            <h2>Your cart is empty</h2>
            <p>Add some beautiful items to your cart</p>
            <Link to="/collections" className="btn btn-primary">Browse Collection</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Your Shopping Cart</h1>
          <p className="cart-subtitle">You have {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>
        </div>
        
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={`${item.id}-${item.selectedSize}`} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">{item.price.toFixed(2)} TND</p>
                  {item.selectedSize && item.selectedSize !== 'One Size' && (
                    <p className="cart-item-size">Size: {item.selectedSize}</p>
                  )}
                  
                  <div className="quantity-controls">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedSize)}
                      className="quantity-btn"
                    >
                      <FaMinus />
                    </button>
                    <span className="quantity-number">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedSize)}
                      className="quantity-btn"
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>
                
                <div className="cart-item-subtotal">
                  <p className="subtotal-amount">{(item.price * item.quantity).toFixed(2)} TND</p>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                  >
                    <FaTrash /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            
            <div className="summary-row">
              <span>Subtotal ({cartItems.reduce((total, item) => total + item.quantity, 0)} items)</span>
              <span>{subtotal.toFixed(2)} TND</span>
            </div>
            
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>{deliveryFee.toFixed(2)} TND</span>
            </div>
            
            <div className="summary-row total">
              <span>Total Amount</span>
              <span>{total.toFixed(2)} TND</span>
            </div>

            <div className="delivery-info">
              <p className="delivery-note">🚚 Free delivery on orders above 300 TND</p>
              <p className="delivery-time">⏱️ Delivery in 3 Days</p>
              <p className="delivery-location">📍 Tunisia Only</p>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>

            <button className="clear-cart-btn" onClick={clearCart}>
              Clear Cart
            </button>

            <Link to="/collections" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;