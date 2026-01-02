// src/pages/ProductDetail.js
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  FaHeart, 
  FaShoppingCart, 
  FaStar, 
  FaStarHalfAlt,
  FaTruck, 
  FaShieldAlt,
  FaExchangeAlt,
  FaChevronLeft,
  FaTag
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import products from '../data/products';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showSizeError, setShowSizeError] = useState(false);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="product-not-found">
            <h2>Product Not Found</h2>
            <p>The product you're looking for doesn't exist.</p>
            <Link to="/collections" className="btn btn-primary">
              <FaChevronLeft /> Back to Collection
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Render star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="star full" />);
    }
    
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="star half" />);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaStar key={`empty-${i}`} className="star empty" />);
    }
    
    return stars;
  };

  const handleAddToCart = () => {
    if (!user) {
      alert('Please login to add items to cart');
      navigate('/signin');
      return;
    }

    // Check if size selection is required
    const hasSizes = product.availableSizes && product.availableSizes.length > 0;
    const isOneSize = hasSizes && product.availableSizes.includes('One Size');
    
    if (hasSizes && !isOneSize && !selectedSize) {
      setShowSizeError(true);
      alert('Please select a size');
      return;
    }

    const productToAdd = {
      ...product,
      selectedSize: selectedSize || (isOneSize ? 'One Size' : ''),
      selectedColor: selectedColor || product.colors[0]
    };

    const success = addToCart(productToAdd, quantity);
    
    if (success) {
      alert(`✅ Added ${quantity} item(s) to cart!`);
    }
  };

  const handleBuyNow = () => {
    if (!user) {
      navigate('/signin');
      return;
    }

    const hasSizes = product.availableSizes && product.availableSizes.length > 0;
    const isOneSize = hasSizes && product.availableSizes.includes('One Size');
    
    if (hasSizes && !isOneSize && !selectedSize) {
      setShowSizeError(true);
      alert('Please select a size');
      return;
    }

    const productToAdd = {
      ...product,
      selectedSize: selectedSize || (isOneSize ? 'One Size' : ''),
      selectedColor: selectedColor || product.colors[0]
    };

    addToCart(productToAdd, quantity);
    navigate('/checkout');
  };

  const handleWishlist = () => {
    if (!user) {
      alert('Please login to add items to your wishlist');
      navigate('/signin');
      return;
    }

    toggleWishlist(product);
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span> / </span>
          <Link to="/collections">Collection</Link>
          <span> / </span>
          <Link to={`/collections?category=${product.category}`}>{product.category}</Link>
          <span> / </span>
          <span className="current">{product.name}</span>
        </div>

        <div className="product-detail-content">
          {/* Product Images */}
          <div className="product-images">
            <div className="main-image">
              <img 
                src={product.images ? product.images[selectedImage] : product.image} 
                alt={product.name} 
              />
            </div>
            
            {product.images && product.images.length > 1 && (
              <div className="thumbnail-images">
                {product.images.map((img, index) => (
                  <div 
                    key={index}
                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={img} alt={`${product.name} view ${index + 1}`} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <div className="product-meta">
                <div className="product-rating">
                  {renderStars(product.rating)}
                  <span className="rating-value">{product.rating}</span>
                  <span className="rating-count">({product.reviews} reviews)</span>
                </div>
                <div className="product-sku">
                  <span>SKU: </span>
                  <span>ONLY4YOU-{product.id.toString().padStart(4, '0')}</span>
                </div>
              </div>
            </div>

            <div className="product-price-section">
              <p className="product-price">{product.price.toFixed(2)} TND</p>
              <p className="price-note">All prices include VAT</p>
            </div>

            <div className="product-description">
              <p>{product.fullDescription || product.description}</p>
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="color-selection">
                <h3>Color: <span className="selected-color">{selectedColor || product.colors[0]}</span></h3>
                <div className="color-options">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                      style={{ backgroundColor: getColorCode(color) }}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.availableSizes && product.availableSizes.length > 0 && (
              <div className="size-selection-detail">
                <div className="size-header">
                  <h3>Size</h3>
                  <Link to="/size-guide" className="size-guide-link">Size Guide</Link>
                </div>
                
                <div className="size-options-detail">
                  {product.availableSizes.map(size => (
                    <button
                      key={size}
                      className={`size-option-detail ${selectedSize === size ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedSize(size);
                        setShowSizeError(false);
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                
                {showSizeError && (
                  <p className="size-error-detail">⚠️ Please select a size</p>
                )}
              </div>
            )}

            {/* Quantity Selector */}
            <div className="quantity-selection">
              <h3>Quantity</h3>
              <div className="quantity-controls-detail">
                <button 
                  className="quantity-btn"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                >
                  -
                </button>
                <span className="quantity-number">{quantity}</span>
                <button 
                  className="quantity-btn"
                  onClick={() => setQuantity(q => q + 1)}
                >
                  +
                </button>
              </div>
              <p className="stock-status">
                {product.inStock ? '✅ In Stock' : '❌ Out of Stock'}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                className="btn btn-primary add-to-cart-btn"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <FaShoppingCart /> Add to Cart
              </button>
              
              <button 
                className="btn btn-secondary buy-now-btn"
                onClick={handleBuyNow}
                disabled={!product.inStock}
              >
                Buy Now
              </button>
              
              <button 
                className={`wishlist-btn-detail ${isInWishlist(product.id) ? 'active' : ''}`}
                onClick={handleWishlist}
              >
                <FaHeart />
                {isInWishlist(product.id) ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Product Details */}
            <div className="product-details-info">
              <div className="detail-item">
                <FaTag className="detail-icon" />
                <div>
                  <h4>Category</h4>
                  <p>{product.category}</p>
                </div>
              </div>
              
              <div className="detail-item">
                <FaTag className="detail-icon" />
                <div>
                  <h4>Material</h4>
                  <p>{product.material}</p>
                </div>
              </div>
              
              <div className="detail-item">
                <FaTag className="detail-icon" />
                <div>
                  <h4>Care Instructions</h4>
                  <p>{product.care}</p>
                </div>
              </div>
            </div>

            {/* Delivery & Services */}
            <div className="delivery-services">
              <div className="service-item">
                <FaTruck className="service-icon" />
                <div>
                  <h4>Free Delivery</h4>
                  <p>Free delivery on orders above 300 TND</p>
                </div>
              </div>
              
              <div className="service-item">
                <FaExchangeAlt className="service-icon" />
                <div>
                  <h4>Easy Returns</h4>
                  <p>30-day return policy</p>
                </div>
              </div>
              
              <div className="service-item">
                <FaShieldAlt className="service-icon" />
                <div>
                  <h4>Secure Payment</h4>
                  <p>100% secure payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="product-tabs">
          <div className="tabs">
            <button className="tab active">Description</button>
          </div>
          
          <div className="tab-content">
            <div className="tab-pane active">
              <h3>Product Details</h3>
              <p>{product.fullDescription || product.description}</p>
              
              <h4>Features:</h4>
              <ul className="features-list">
                <li>High-quality materials</li>
                <li>Perfect fit and comfort</li>
                <li>Designed for durability</li>
                <li>Easy to care for</li>
                <li>Versatile styling options</li>
              </ul>
              
              <h4>Specifications:</h4>
              <table className="specs-table">
                <tbody>
                  <tr>
                    <td>Material</td>
                    <td>{product.material}</td>
                  </tr>
                  <tr>
                    <td>Care</td>
                    <td>{product.care}</td>
                  </tr>
                  <tr>
                    <td>Available Colors</td>
                    <td>{product.colors.join(', ')}</td>
                  </tr>
                  <tr>
                    <td>Available Sizes</td>
                    <td>{product.availableSizes.join(', ')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="related-products">
          <h2>You May Also Like</h2>
          <div className="related-products-grid">
            {products
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map(relatedProduct => (
                <Link 
                  key={relatedProduct.id} 
                  to={`/product/${relatedProduct.id}`}
                  className="related-product"
                >
                  <img src={relatedProduct.image} alt={relatedProduct.name} />
                  <h4>{relatedProduct.name}</h4>
                  <p>{relatedProduct.price.toFixed(2)} TND</p>
                </Link>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function to get color codes
const getColorCode = (colorName) => {
  const colorMap = {
    'Pink': '#ffb6c1',
    'Rose Gold': '#e0bfb8',
    'Blush': '#de5d83',
    'White': '#ffffff',
    'Beige': '#f5f5dc',
    'Sky Blue': '#87ceeb',
    'Mint': '#98ff98',
    'Black': '#000000',
    'Brown': '#a52a2a',
    'Navy': '#000080',
    'Blue': '#0000ff',
    'Light Wash': '#b0c4de',
    'Burgundy': '#800020',
    'Gray': '#808080',
    'Red': '#ff0000'
  };
  
  return colorMap[colorName] || '#cccccc';
};

export default ProductDetail;