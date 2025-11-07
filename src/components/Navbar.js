import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { getTotalItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav style={{
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center" style={{ padding: '1rem 0' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', color: '#007bff', fontSize: '1.5rem', fontWeight: 'bold' }}>
            ShopEasy
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Home</Link>
            <Link to="/products" style={{ textDecoration: 'none', color: '#333' }}>Products</Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/profile" style={{ textDecoration: 'none', color: '#333' }}>
                  {user?.name}
                </Link>
                <button onClick={logout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" style={{ textDecoration: 'none', color: '#333' }}>Login</Link>
                <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                  Register
                </Link>
              </>
            )}
            
            <Link to="/cart" style={{ textDecoration: 'none', color: '#333', position: 'relative' }}>
              Cart
              {getTotalItems() > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-12px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="mobile-menu-btn"
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer'
            }}
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mobile-nav" style={{
            padding: '1rem 0',
            borderTop: '1px solid #eee'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Home</Link>
              <Link to="/products" style={{ textDecoration: 'none', color: '#333' }}>Products</Link>
              
              {isAuthenticated ? (
                <>
                  <Link to="/profile" style={{ textDecoration: 'none', color: '#333' }}>
                    {user?.name}
                  </Link>
                  <button onClick={logout} className="btn btn-secondary">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" style={{ textDecoration: 'none', color: '#333' }}>Login</Link>
                  <Link to="/register" className="btn btn-primary">Register</Link>
                </>
              )}
              
              <Link to="/cart" style={{ textDecoration: 'none', color: '#333' }}>
                Cart ({getTotalItems()})
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
