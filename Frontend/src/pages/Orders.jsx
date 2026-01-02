import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrdersContext';
import { 
  FaBox, 
  FaShippingFast, 
  FaCheckCircle, 
  FaTimesCircle,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCreditCard,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Orders = () => {
  const { user } = useAuth();
  const { orders, loading, cancelOrder } = useOrders();
  const [filter, setFilter] = useState('all');
  const [filteredOrders, setFilteredOrders] = useState([]);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status === filter));
    }
  }, [orders, filter]);

  const getStatusInfo = (status) => {
    switch(status) {
      case 'pending':
        return { 
          icon: <FaBox className="icon" />, 
          color: '#FF9800', 
          text: 'Order Placed',
          bgColor: '#FFF3E0'
        };
      case 'processing':
        return { 
          icon: <FaShippingFast className="icon" />, 
          color: '#2196F3', 
          text: 'Processing',
          bgColor: '#E3F2FD'
        };
      case 'shipped':
        return { 
          icon: <FaShippingFast className="icon" />, 
          color: '#673AB7', 
          text: 'Shipped',
          bgColor: '#EDE7F6'
        };
      case 'delivered':
        return { 
          icon: <FaCheckCircle className="icon" />, 
          color: '#4CAF50', 
          text: 'Delivered',
          bgColor: '#E8F5E9'
        };
      case 'cancelled':
        return { 
          icon: <FaTimesCircle className="icon" />, 
          color: '#F44336', 
          text: 'Cancelled',
          bgColor: '#FFEBEE'
        };
      default:
        return { 
          icon: <FaBox className="icon" />, 
          color: '#9E9E9E', 
          text: 'Unknown',
          bgColor: '#F5F5F5'
        };
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateEstimatedDelivery = (orderDate) => {
    const date = new Date(orderDate);
    date.setDate(date.getDate() + 3); // Add 3 days for delivery
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleCancelOrder = (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      cancelOrder(orderId);
    }
  };

  if (!user) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="login-required">
            <h2>Sign in to view your orders</h2>
            <p>Please sign in to access your order history and track your purchases.</p>
            <Link to="/signin" className="btn btn-primary">Sign In</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <div className="page-header">
          <h1>My Orders</h1>
          <p className="subtitle">Track and manage all your purchases</p>
        </div>

        {/* Orders Summary */}
        <div className="orders-summary-cards">
          <div className="summary-card total-orders">
            <div className="summary-icon">📦</div>
            <div className="summary-content">
              <h3>Total Orders</h3>
              <p className="summary-number">{orders.length}</p>
            </div>
          </div>
          
          <div className="summary-card pending-orders">
            <div className="summary-icon">⏳</div>
            <div className="summary-content">
              <h3>Pending</h3>
              <p className="summary-number">
                {orders.filter(o => o.status === 'pending').length}
              </p>
            </div>
          </div>
          
          <div className="summary-card delivered-orders">
            <div className="summary-icon">✅</div>
            <div className="summary-content">
              <h3>Delivered</h3>
              <p className="summary-number">
                {orders.filter(o => o.status === 'delivered').length}
              </p>
            </div>
          </div>
          
          <div className="summary-card total-spent">
            <div className="summary-icon">💰</div>
            <div className="summary-content">
              <h3>Total Spent</h3>
              <p className="summary-number">
                {orders.reduce((total, order) => total + order.total, 0).toFixed(2)} TND
              </p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="orders-filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Orders ({orders.length})
          </button>
          <button 
            className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending ({orders.filter(o => o.status === 'pending').length})
          </button>
          <button 
            className={`filter-tab ${filter === 'delivered' ? 'active' : ''}`}
            onClick={() => setFilter('delivered')}
          >
            Delivered ({orders.filter(o => o.status === 'delivered').length})
          </button>
          <button 
            className={`filter-tab ${filter === 'cancelled' ? 'active' : ''}`}
            onClick={() => setFilter('cancelled')}
          >
            Cancelled ({orders.filter(o => o.status === 'cancelled').length})
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading your orders...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredOrders.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>No orders found</h3>
            <p>{filter === 'all' 
              ? "You haven't placed any orders yet. Start shopping to see your orders here!" 
              : `No ${filter} orders found.`}
            </p>
            {filter === 'all' && (
              <Link to="/collections" className="btn btn-primary">Browse Collection</Link>
            )}
          </div>
        )}

        {/* Orders List */}
        {!loading && filteredOrders.length > 0 && (
          <div className="orders-list">
            {filteredOrders.map(order => {
              const statusInfo = getStatusInfo(order.status);
              
              return (
                <div key={order.id} className="order-card">
                  <div className="order-card-header">
                    <div className="order-header-left">
                      <div className="order-id">
                        <span className="order-id-label">Order #</span>
                        <span className="order-id-number">{order.orderNumber}</span>
                      </div>
                      <div className="order-date">
                        <FaCalendarAlt className="date-icon" />
                        <span>Placed on {formatDateTime(order.createdAt)}</span>
                      </div>
                    </div>
                    <div className="order-header-right">
                      <div 
                        className="order-status"
                        style={{ 
                          backgroundColor: statusInfo.bgColor,
                          color: statusInfo.color
                        }}
                      >
                        {statusInfo.icon}
                        <span>{statusInfo.text}</span>
                      </div>
                      <div className="order-total">
                        <span className="total-label">Total: </span>
                        <span className="total-amount">{order.total.toFixed(2)} TND</span>
                      </div>
                    </div>
                  </div>

                  <div className="order-card-body">
                    {/* Order Items */}
                    <div className="order-items-section">
                      <h4>Items ({order.items.length})</h4>
                      <div className="order-items-grid">
                        {order.items.map((item, index) => (
                          <div key={index} className="order-item">
                            <div className="item-image">
                              <img src={item.image} alt={item.name} />
                            </div>
                            <div className="item-details">
                              <h5 className="item-name">{item.name}</h5>
                              <div className="item-meta">
                                <span className="item-quantity">Qty: {item.quantity}</span>
                                <span className="item-size">{item.selectedSize && `Size: ${item.selectedSize}`}</span>
                              </div>
                              <p className="item-price">{item.price.toFixed(2)} TND each</p>
                            </div>
                            <div className="item-subtotal">
                              {(item.price * item.quantity).toFixed(2)} TND
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Details */}
                    <div className="order-details-section">
                      <div className="detail-column">
                        <h4>
                          <FaMapMarkerAlt className="detail-icon" />
                          Shipping Address
                        </h4>
                        <div className="detail-content">
                          <p><strong>{order.shippingAddress.name}</strong></p>
                          <p>{order.shippingAddress.address}</p>
                          <p>{order.shippingAddress.city}</p>
                          <p className="phone">
                            <FaPhone className="phone-icon" />
                            {order.shippingAddress.phone}
                          </p>
                        </div>
                      </div>

                      <div className="detail-column">
                        <h4>
                          <FaCreditCard className="detail-icon" />
                          Payment Information
                        </h4>
                        <div className="detail-content">
                          <p>
                            <strong>Method: </strong>
                            {order.paymentMethod === 'cash' ? 'Cash on Delivery' : 'Credit Card'}
                          </p>
                          <p>
                            <strong>Status: </strong>
                            <span className={`payment-status ${order.paymentStatus}`}>
                              {order.paymentStatus}
                            </span>
                          </p>
                          <p>
                            <strong>Subtotal: </strong>
                            {order.subtotal.toFixed(2)} TND
                          </p>
                          <p>
                            <strong>Delivery: </strong>
                            {order.deliveryFee.toFixed(2)} TND
                          </p>
                        </div>
                      </div>

                      <div className="detail-column">
                        <h4>
                          <FaShippingFast className="detail-icon" />
                          Delivery Information
                        </h4>
                        <div className="detail-content">
                          <p>
                            <strong>Estimated Delivery: </strong>
                            {calculateEstimatedDelivery(order.createdAt)}
                          </p>
                          <p>
                            <strong>Delivery Time: </strong>
                            3 Days
                          </p>
                          <p>
                            <strong>Delivery Fee: </strong>
                            10 TND (Fixed)
                          </p>
                          <p className="delivery-note">
                            Your order will be delivered within 3 business days
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Actions */}
                  <div className="order-card-footer">
                    <div className="order-actions">
                      {order.status === 'pending' && (
                        <button 
                          className="btn btn-danger"
                          onClick={() => handleCancelOrder(order.id)}
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Delivery Info */}
        <div className="delivery-info-section">
          <h3>Delivery Information</h3>
          <div className="delivery-info-cards">
            <div className="info-card">
              <div className="info-icon">🚚</div>
              <h4>Free Delivery</h4>
              <p>Free delivery on orders above 300 TND</p>
            </div>
            <div className="info-card">
              <div className="info-icon">⏱️</div>
              <h4>Fast Delivery</h4>
              <p>3-day delivery across all Tunisia</p>
            </div>
            <div className="info-card">
              <div className="info-icon">📞</div>
              <h4>Customer Support</h4>
              <p>Call us: +216 12 345 678</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;