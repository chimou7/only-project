// src/pages/Wishlist.js
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaTrash } from 'react-icons/fa';

const Wishlist = () => {
  const { user } = useAuth();
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    if (!user) return;
    
    addToCart({
      ...product,
      selectedSize: product.availableSizes ? product.availableSizes[0] : 'One Size'
    });
    alert('Added to cart!');
  };

  if (!user) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="login-required">
            <FaHeart className="heart-icon" />
            <h2>Your Wishlist</h2>
            <p>Please login to view and manage your wishlist</p>
            <Link to="/signin" className="btn btn-primary">Sign In</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1>My Wishlist</h1>
          <p>Your favorite items ({wishlist.length})</p>
        </div>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <FaHeart className="empty-heart" />
            <h3>Your wishlist is empty</h3>
            <p>Save items you love by clicking the heart icon</p>
            <Link to="/collections" className="btn btn-primary">Browse Collection</Link>
          </div>
        ) : (
          <>
            <div className="wishlist-actions">
              <button 
                className="btn btn-danger"
                onClick={clearWishlist}
              >
                <FaTrash /> Clear All
              </button>
            </div>

            <div className="wishlist-grid">
              {wishlist.map(item => (
                <div key={item.id} className="wishlist-item">
                  <div className="wishlist-item-image">
                    <img src={item.image} alt={item.name} />
                    <button 
                      className="remove-wishlist"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <FaHeart className="filled-heart" />
                    </button>
                  </div>
                  
                  <div className="wishlist-item-info">
                    <h3>{item.name}</h3>
                    <p className="wishlist-price">{item.price.toFixed(2)} TND</p>
                    <p className="wishlist-category">{item.category}</p>
                    
                    <div className="wishlist-actions-row">
                      <button 
                        className="btn btn-outline"
                        onClick={() => handleAddToCart(item)}
                      >
                        <FaShoppingCart /> Add to Cart
                      </button>
                      <Link 
                        to={`/product/${item.id}`}
                        className="btn btn-primary"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Wishlist;