import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
        <h2>Your cart is empty</h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Looks like you haven't added any items to your cart yet.
        </p>
        <Link to="/products" className="btn btn-primary">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem 0' }}>
      <div className="container">
        <h1 className="mb-4">Shopping Cart</h1>
        
        <div className="grid grid-2" style={{ gap: '2rem' }}>
          {/* Cart Items */}
          <div>
            <div className="card">
              <div style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                <div className="d-flex justify-content-between align-items-center">
                  <h3>Cart Items ({items.length})</h3>
                  <button
                    onClick={clearCart}
                    className="btn btn-danger"
                    style={{ padding: '0.5rem 1rem' }}
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
              
              <div style={{ padding: '1rem' }}>
                {items.map(item => (
                  <div key={item.id} style={{
                    display: 'flex',
                    gap: '1rem',
                    padding: '1rem 0',
                    borderBottom: '1px solid #eee'
                  }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '80px',
                        height: '80px',
                        objectFit: 'cover',
                        borderRadius: '4px'
                      }}
                    />
                    
                    <div style={{ flex: 1 }}>
                      <h4 style={{ marginBottom: '0.5rem' }}>{item.name}</h4>
                      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                        ₹{item.price.toLocaleString('en-IN')} each
                      </p>
                      
                      <div className="d-flex justify-content-between align-items-center">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="btn btn-secondary"
                            style={{ padding: '0.25rem 0.5rem' }}
                          >
                            -
                          </button>
                          <span style={{ minWidth: '2rem', textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="btn btn-secondary"
                            style={{ padding: '0.25rem 0.5rem' }}
                          >
                            +
                          </button>
                        </div>
                        
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: 'bold', color: '#007bff' }}>
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="btn btn-danger"
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="card">
              <div style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                <h3>Order Summary</h3>
              </div>
              
              <div style={{ padding: '1rem' }}>
                <div className="d-flex justify-content-between mb-3">
                  <span>Subtotal ({items.reduce((total, item) => total + item.quantity, 0)} items):</span>
                  <span>₹{getTotalPrice().toLocaleString('en-IN')}</span>
                </div>
                
                <div className="d-flex justify-content-between mb-3">
                  <span>Shipping:</span>
                  <span style={{ color: '#28a745' }}>FREE</span>
                </div>
                
                <div className="d-flex justify-content-between mb-3">
                  <span>Tax (18% GST):</span>
                  <span>₹{(getTotalPrice() * 0.18).toLocaleString('en-IN')}</span>
                </div>
                
                <hr />
                
                <div className="d-flex justify-content-between mb-3" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                  <span>Total:</span>
                  <span>₹{(getTotalPrice() * 1.18).toLocaleString('en-IN')}</span>
                </div>
                
                <Link
                  to="/checkout"
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '1rem', marginBottom: '1rem' }}
                >
                  Proceed to Checkout
                </Link>
                
                <Link
                  to="/products"
                  className="btn btn-secondary"
                  style={{ width: '100%', padding: '1rem' }}
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
