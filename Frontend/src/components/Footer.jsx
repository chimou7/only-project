import React from 'react';
import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Description */}
          <div className="footer-section">
            <h3>Only4You</h3>
            <p>Elegant women's fashion for every occasion. Quality, comfort, and style in every piece.</p>
          </div>

          {/* Follow Us */}
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebook /> Facebook
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram /> Instagram
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                <FaTiktok /> TikTok
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3>Contact Us</h3>
            <p>Email: info@only4you.tn</p>
            <p>Phone: +216 12 345 678</p>
            <p>Tunis, Tunisia</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Only4You. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;