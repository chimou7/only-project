import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { user } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cash'
  });

  const deliveryFee = 10;
  const subtotal = getCartTotal();
  const total = subtotal + deliveryFee;

// In Checkout.js - Add validation before placing order
const handleSubmit = (e) => {
  e.preventDefault();
  
  // In Checkout.js - Add at beginning of component
if (!user) {
  return (
    <div className="checkout-page">
      <div className="container">
        <div className="login-required-checkout">
          <h2>Please Login to Checkout</h2>
          <p>You need to be logged in to complete your purchase</p>
          <Link to="/signin" className="btn btn-primary">Sign In</Link>
        </div>
      </div>
    </div>
  );
}

  if (cartItems.length === 0) {
    alert('Your cart is empty');
    return;
  }

  // Check if all cart items have selected sizes (where applicable)
  const itemsMissingSize = cartItems.filter(item => 
    item.availableSizes && item.availableSizes.length > 0 && !item.selectedSize
  );
  
  if (itemsMissingSize.length > 0) {
    alert('Some items are missing size selection. Please go back to cart and select sizes.');
    navigate('/cart');
    return;
  }


  // Create order with all necessary data
  const orderData = {
    id: Date.now(),
    orderNumber: `ORD${Date.now().toString().slice(-6)}`,
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    items: cartItems.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
      selectedSize: item.selectedSize || ''
    })),
    shippingAddress: {
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      city: formData.city
    },
    paymentMethod: formData.paymentMethod,
    paymentStatus: formData.paymentMethod === 'cash' ? 'pending' : 'completed',
    status: 'pending',
    subtotal: subtotal,
    deliveryFee: deliveryFee,
    total: total,
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
  };

  // Save order to localStorage
  const orders = JSON.parse(localStorage.getItem('only4you_orders') || '[]');
  orders.unshift(orderData);
  localStorage.setItem('only4you_orders', JSON.stringify(orders));

  // Clear cart
  clearCart();

  // Show success message
  alert(`Order placed successfully! Order #${orderData.orderNumber}`);
  navigate('/orders');
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>
        
        <div className="checkout-content">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Shipping Information</h2>
            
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

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+216 XX XXX XXX"
              />
            </div>

            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <h2>Payment Method</h2>
            <div className="payment-methods">
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={formData.paymentMethod === 'cash'}
                  onChange={handleChange}
                />
                <span>💵 Cash on Delivery</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === 'card'}
                  onChange={handleChange}
                />
                <span>💳 Credit Card</span>
              </label>
            </div>

            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </form>

          <div className="order-summary-checkout">
            <h2>Order Summary</h2>
            
            <div className="summary-items">
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <span>{item.name} x {item.quantity}</span>
                  <span>{(item.price * item.quantity).toFixed(2)} TND</span>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{subtotal.toFixed(2)} TND</span>
              </div>
              
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>{deliveryFee.toFixed(2)} TND</span>
              </div>
              
              <div className="summary-row total">
                <span>Total</span>
                <span>{total.toFixed(2)} TND</span>
              </div>
            </div>

            <div className="delivery-details">
              <p>⏱️ <strong>Delivery Time:</strong> 3 Days</p>
              <p>📍 <strong>Delivery Area:</strong> All Tunisia</p>
              <p>🚚 <strong>Delivery Fee:</strong> 10 TND (Fixed)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;