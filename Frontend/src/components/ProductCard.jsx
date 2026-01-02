// src/components/ProductCard.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const [selectedSize, setSelectedSize] = useState('');
  const [showSizeError, setShowSizeError] = useState(false);
  const [isWishlistProcessing, setIsWishlistProcessing] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  // Check if product requires size selection (not for "One Size" items)
  const hasSizes = product.availableSizes && product.availableSizes.length > 0;
  const isOneSize = hasSizes && product.availableSizes.includes('One Size');
  const requiresSizeSelection = hasSizes && !isOneSize;

  // Handle click on the entire card (navigate to product detail)
  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  // Handle Add to Cart button click
  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent navigating to product page
    
    if (!user) {
      alert('Please login to add items to your cart');
      navigate('/signin');
      return;
    }
    
    // Validate size selection if required
    if (requiresSizeSelection && !selectedSize) {
      setShowSizeError(true);
      alert('Please select a size before adding to cart');
      return;
    }
    
    setIsAddingToCart(true);
    
    const productToAdd = {
      ...product,
      selectedSize: selectedSize || (isOneSize ? 'One Size' : ''),
      addedAt: new Date().toISOString()
    };
    
    const success = addToCart(productToAdd);
    
    if (success) {
      alert('✅ Added to cart!');
      setSelectedSize('');
      setShowSizeError(false);
    }
    
    setIsAddingToCart(false);
  };

  // Handle Wishlist button click
  const handleWishlist = (e) => {
    e.stopPropagation(); // Prevent navigating to product page
    
    if (isWishlistProcessing) return;
    
    setIsWishlistProcessing(true);
    
    if (!user) {
      alert('Please login to save items to your wishlist');
      navigate('/signin');
      return;
    }
    
    toggleWishlist(product);
    setIsWishlistProcessing(false);
  };

  // Handle Size selection
  const handleSizeSelect = (e, size) => {
    e.stopPropagation(); // Prevent navigating to product page
    setSelectedSize(size);
    setShowSizeError(false);
  };

  // Quick add to cart (for mobile/quick actions)
  const handleQuickAdd = (e) => {
    e.stopPropagation();
    
    if (!user) {
      navigate('/signin');
      return;
    }
    
    if (requiresSizeSelection) {
      // If size is required, show size selection
      const sizeButtons = document.querySelectorAll('.size-option');
      if (sizeButtons.length > 0) {
        sizeButtons[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        setShowSizeError(true);
      }
    } else {
      handleAddToCart(e);
    }
  };

  // Get first available color for display
  const getDisplayColor = () => {
    if (product.colors && product.colors.length > 0) {
      return product.colors[0];
    }
    return '';
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      {/* Product Image with Wishlist Button */}
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.name}
          loading="lazy"
        />
        
        {/* Wishlist Button */}
        <button 
          className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
          onClick={handleWishlist}
          disabled={isWishlistProcessing}
          aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <FaHeart />
        </button>
        
        {/* Quick Add Button for Mobile */}
        <button 
          className="quick-add-btn"
          onClick={handleQuickAdd}
          aria-label="Quick add to cart"
        >
          <FaShoppingCart />
        </button>
        
        {/* Product Badges */}
        {product.availableSizes && product.availableSizes.length > 0 && (
          <div className="size-badge">
            {product.availableSizes.length} sizes
          </div>
        )}
        
        {product.colors && product.colors.length > 1 && (
          <div className="color-badge">
            {product.colors.length} colors
          </div>
        )}
      </div>
      
      {/* Product Information */}
      <div className="product-info">
        {/* Category */}
        <div className="product-category">{product.category}</div>
        
        {/* Product Name */}
        <h3 className="product-name" title={product.name}>
          {product.name}
        </h3>
        
        {/* Product Description (Short) */}
        <p className="product-description">
          {product.description}
        </p>
        
        {/* Size Selection (if required) */}
        {requiresSizeSelection && (
          <div className="size-selection" onClick={(e) => e.stopPropagation()}>
            <div className="size-options">
              {product.availableSizes.map(size => (
                <button
                  key={size}
                  type="button"
                  className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                  onClick={(e) => handleSizeSelect(e, size)}
                  aria-label={`Select size ${size}`}
                >
                  {size}
                </button>
              ))}
            </div>
            {showSizeError && (
              <p className="size-error">⚠️ Select size</p>
            )}
          </div>
        )}
        
        {/* Product Footer (Price & Add to Cart) */}
        <div className="product-footer">
          {/* Price */}
          <div className="price-section">
            <p className="product-price">{product.price.toFixed(2)} TND</p>
            {getDisplayColor() && (
              <p className="product-color">Color: {getDisplayColor()}</p>
            )}
          </div>
          
          {/* Add to Cart Button */}
          <button 
            className={`add-to-cart-btn ${isAddingToCart ? 'loading' : ''}`}
            onClick={handleAddToCart}
            disabled={isAddingToCart}
            aria-label="Add to cart"
          >
            {isAddingToCart ? (
              <span className="loading-spinner"></span>
            ) : (
              <>
                <FaShoppingCart className="cart-icon" />
                Add to Cart
              </>
            )}
          </button>
        </div>
        
        {/* Product Meta Information */}
        <div className="product-meta">
          {product.rating && (
            <div className="rating">
              <span className="stars">★★★★★</span>
              <span className="rating-value">{product.rating}</span>
            </div>
          )}
          
          {product.inStock === false && (
            <span className="out-of-stock">Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;