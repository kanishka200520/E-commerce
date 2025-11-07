import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <div className="card">
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover'
          }}
        />
        <div style={{ padding: '1rem' }}>
          <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{product.name}</h3>
          <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1rem' }}>
            {product.description.substring(0, 80)}...
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#007bff' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ color: '#ffc107' }}>★</span>
              <span style={{ fontSize: '0.9rem' }}>{product.rating}</span>
              <span style={{ fontSize: '0.8rem', color: '#666' }}>({product.reviews})</span>
            </div>
          </div>
          {!product.inStock && (
            <div style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              padding: '0.5rem',
              borderRadius: '4px',
              textAlign: 'center',
              marginBottom: '1rem',
              fontSize: '0.9rem'
            }}>
              Out of Stock
            </div>
          )}
        </div>
      </Link>
      <div style={{ padding: '0 1rem 1rem 1rem' }}>
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`btn ${product.inStock ? 'btn-primary' : 'btn-secondary'}`}
          style={{ width: '100%' }}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
