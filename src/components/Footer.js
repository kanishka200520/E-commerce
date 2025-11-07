import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#343a40',
      color: 'white',
      padding: '2rem 0',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div className="grid grid-4">
          <div>
            <h4>ShopEasy</h4>
            <p style={{ marginTop: '1rem', opacity: 0.8 }}>
              Your trusted online shopping destination for quality products at great prices.
            </p>
          </div>
          
          <div>
            <h4>Quick Links</h4>
            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Home</Link>
              <Link to="/products" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Products</Link>
              <Link to="/cart" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>Cart</Link>
            </div>
          </div>
          
          <div>
            <h4>Customer Service</h4>
            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={{ opacity: 0.8 }}>Contact Us</span>
              <span style={{ opacity: 0.8 }}>Shipping Info</span>
              <span style={{ opacity: 0.8 }}>Returns</span>
              <span style={{ opacity: 0.8 }}>FAQ</span>
            </div>
          </div>
          
          <div>
            <h4>Connect With Us</h4>
            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={{ opacity: 0.8 }}>Facebook</span>
              <span style={{ opacity: 0.8 }}>Twitter</span>
              <span style={{ opacity: 0.8 }}>Instagram</span>
              <span style={{ opacity: 0.8 }}>LinkedIn</span>
            </div>
          </div>
        </div>
        
        <div style={{
          marginTop: '2rem',
          paddingTop: '2rem',
          borderTop: '1px solid #495057',
          textAlign: 'center',
          opacity: 0.8
        }}>
          <p>&copy; 2024 ShopEasy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
