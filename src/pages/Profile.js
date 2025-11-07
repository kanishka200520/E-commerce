import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div style={{ padding: '2rem 0' }}>
      <div className="container">
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="card">
            <div style={{ padding: '2rem' }}>
              <h2 className="mb-4">My Profile</h2>
              
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <img
                  src={user?.avatar || 'https://via.placeholder.com/150'}
                  alt="Profile"
                  style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    marginBottom: '1rem'
                  }}
                />
                <h3>{user?.name}</h3>
                <p style={{ color: '#666' }}>{user?.email}</p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4>Account Information</h4>
                <div style={{
                  backgroundColor: '#f8f9fa',
                  padding: '1rem',
                  borderRadius: '4px',
                  marginTop: '1rem'
                }}>
                  <div className="d-flex justify-content-between mb-2">
                    <span><strong>Name:</strong></span>
                    <span>{user?.name}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span><strong>Email:</strong></span>
                    <span>{user?.email}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span><strong>Member Since:</strong></span>
                    <span>January 2024</span>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4>Quick Actions</h4>
                <div className="grid grid-2" style={{ marginTop: '1rem' }}>
                  <Link to="/cart" className="btn btn-primary">
                    View Cart
                  </Link>
                  <Link to="/products" className="btn btn-secondary">
                    Browse Products
                  </Link>
                </div>
              </div>

              <div>
                <h4>Account Settings</h4>
                <div style={{ marginTop: '1rem' }}>
                  <button
                    onClick={logout}
                    className="btn btn-danger"
                    style={{ width: '100%' }}
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div style={{
            marginTop: '2rem',
            padding: '1rem',
            backgroundColor: '#e7f3ff',
            borderRadius: '4px',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#0066cc' }}>
              <strong>Demo Note:</strong> This is a demo application. User data is stored locally and will be cleared when you refresh the page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
