import React from 'react';

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        <h1>About Only4You</h1>
        
        <div className="about-content">
          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              Only4You was founded with a simple mission: to provide elegant, 
              high-quality fashion for women in Tunisia. We believe every woman 
              deserves to feel confident and beautiful in her own style.
            </p>
          </div>
          
          <div className="about-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>Quality</h3>
                <p>Carefully curated pieces made from premium materials</p>
              </div>
              <div className="value-card">
                <h3>Style</h3>
                <p>Timeless designs that celebrate your unique personality</p>
              </div>
              <div className="value-card">
                <h3>Comfort</h3>
                <p>Fashion that feels as good as it looks</p>
              </div>
              <div className="value-card">
                <h3>Service</h3>
                <p>Dedicated customer support across Tunisia</p>
              </div>
            </div>
          </div>
          
          <div className="about-section">
            <h2>Our Promise</h2>
            <p>
              We promise 3-day delivery across all of Tunisia, easy returns, 
              and exceptional customer service. Your satisfaction is our priority.
            </p>
          </div>
          
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p><strong>Email:</strong> info@only4you.tn</p>
            <p><strong>Phone:</strong> +216 12 345 678</p>
            <p><strong>Location:</strong> Tunis, Tunisia</p>
            <p><strong>Business Hours:</strong> Mon-Sat: 9AM-6PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;