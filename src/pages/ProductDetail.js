import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) {
    return (
      <div style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-primary mt-4">
          Back to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setQuantity(1);
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div style={{ padding: '2rem 0' }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ color: '#007bff', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <Link to="/products" style={{ color: '#007bff', textDecoration: 'none' }}>Products</Link>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="grid grid-2" style={{ gap: '3rem', marginBottom: '4rem' }}>
          {/* Product Image */}
          <div>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />
          </div>

          {/* Product Info */}
          <div>
            <h1 style={{ marginBottom: '1rem' }}>{product.name}</h1>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#ffc107' }}>★</span>
                <span>{product.rating}</span>
                <span style={{ color: '#666' }}>({product.reviews} reviews)</span>
              </div>
            </div>

            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#007bff', marginBottom: '1rem' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </div>

            <p style={{ marginBottom: '2rem', lineHeight: '1.6' }}>
              {product.description}
            </p>

            <div style={{ marginBottom: '2rem' }}>
              <strong>Category:</strong> {product.category}
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <strong>Availability:</strong>{' '}
              <span style={{ color: product.inStock ? '#28a745' : '#dc3545' }}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {product.inStock && (
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  Quantity:
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="btn btn-secondary"
                    style={{ padding: '0.5rem' }}
                  >
                    -
                  </button>
                  <span style={{ fontSize: '1.2rem', minWidth: '2rem', textAlign: 'center' }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="btn btn-secondary"
                    style={{ padding: '0.5rem' }}
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem' }}>
              {product.inStock ? (
                <button
                  onClick={handleAddToCart}
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '1rem' }}
                >
                  Add to Cart
                </button>
              ) : (
                <button
                  disabled
                  className="btn btn-secondary"
                  style={{ flex: 1, padding: '1rem' }}
                >
                  Out of Stock
                </button>
              )}
              <button className="btn btn-secondary" style={{ padding: '1rem' }}>
                ♥ Wishlist
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="mb-4">Related Products</h2>
            <div className="grid grid-4">
              {relatedProducts.map(product => (
                <div key={product.id} className="card">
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
                      <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>{product.name}</h3>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 'bold', color: '#007bff' }}>₹{product.price.toLocaleString('en-IN')}</span>
                        <span style={{ fontSize: '0.9rem' }}>★ {product.rating}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
