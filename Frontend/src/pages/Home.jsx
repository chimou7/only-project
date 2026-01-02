import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

const Home = () => {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Elegant Fashion for Every Occasion</h1>
          <p>Discover timeless pieces that celebrate your unique style at Only4You</p>
          <Link to="/collections" className="hero-btn">View Collection</Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <h2>Featured Products</h2>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="view-more">
            <Link to="/collections" className="btn">View All Products</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;