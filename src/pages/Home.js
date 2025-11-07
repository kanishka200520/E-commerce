import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const featuredProducts = products.slice(0, 4);
  const categories = [
    { 
      name: 'Electronics', 
      count: products.filter(p => p.category === 'Electronics').length, 
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
      icon: '📱',
      description: 'Latest gadgets & tech'
    },
    { 
      name: 'Clothing', 
      count: products.filter(p => p.category === 'Clothing').length, 
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      icon: '👕',
      description: 'Fashion & style'
    },
    { 
      name: 'Home & Kitchen', 
      count: products.filter(p => p.category === 'Home & Kitchen').length, 
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      icon: '🏠',
      description: 'Home essentials'
    },
    { 
      name: 'Shoes', 
      count: products.filter(p => p.category === 'Shoes').length, 
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop',
      icon: '👟',
      description: 'Footwear & sneakers'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '6rem 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.3
        }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{
              fontSize: '4rem',
              display: 'block',
              marginBottom: '1rem',
              animation: 'pulse 2s infinite'
            }}>🛍️</span>
          </div>
          <h1 style={{ 
            fontSize: '3.5rem', 
            marginBottom: '1rem',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            Welcome to ShopEasy
          </h1>
          <p style={{ 
            fontSize: '1.3rem', 
            marginBottom: '2rem', 
            opacity: 0.9,
            maxWidth: '600px',
            margin: '0 auto 2rem auto'
          }}>
            Discover amazing products at unbeatable prices. Your one-stop destination for everything you need!
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/products" className="btn btn-primary" style={{ 
              fontSize: '1.1rem', 
              padding: '1rem 2rem',
              background: 'rgba(255,255,255,0.2)',
              border: '2px solid white',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '50px',
              transition: 'all 0.3s ease'
            }}>
              🛒 Shop Now
            </Link>
            <Link to="/products" style={{ 
              fontSize: '1.1rem', 
              padding: '1rem 2rem',
              background: 'transparent',
              border: '2px solid white',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '50px',
              transition: 'all 0.3s ease'
            }}>
              🔍 Browse Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: '5rem 0', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ 
              fontSize: '2.5rem', 
              marginBottom: '1rem',
              fontWeight: 'bold',
              color: '#333'
            }}>
              Shop by Category
            </h2>
            <p style={{ 
              fontSize: '1.1rem', 
              color: '#666',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Explore our wide range of categories and find exactly what you're looking for
            </p>
          </div>
          
          <div className="grid grid-4" style={{ gap: '2rem' }}>
            {categories.map((category, index) => (
              <Link
                key={index}
                to="/products"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="card category-card" style={{ 
                  textAlign: 'center', 
                  cursor: 'pointer',
                  overflow: 'hidden',
                  border: 'none',
                  borderRadius: '15px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img
                      src={category.image}
                      alt={category.name}
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease'
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      fontSize: '3rem',
                      opacity: 0.8,
                      textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                    }}>
                      {category.icon}
                    </div>
                    <div style={{
                      position: 'absolute',
                      bottom: '10px',
                      right: '10px',
                      background: 'rgba(0,123,255,0.9)',
                      color: 'white',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold'
                    }}>
                      {category.count} items
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ 
                      marginBottom: '0.5rem',
                      fontSize: '1.3rem',
                      fontWeight: 'bold',
                      color: '#333'
                    }}>
                      {category.name}
                    </h3>
                    <p style={{ 
                      color: '#666',
                      fontSize: '0.9rem',
                      margin: 0
                    }}>
                      {category.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section style={{ padding: '5rem 0', backgroundColor: 'white' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ 
              fontSize: '2.5rem', 
              marginBottom: '1rem',
              fontWeight: 'bold',
              color: '#333'
            }}>
              ⭐ Featured Products
            </h2>
            <p style={{ 
              fontSize: '1.1rem', 
              color: '#666',
              maxWidth: '600px',
              margin: '0 auto 2rem auto'
            }}>
              Handpicked products that our customers love the most
            </p>
            <Link to="/products" className="btn btn-primary" style={{
              padding: '0.8rem 2rem',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem'
            }}>
              View All Products
            </Link>
          </div>
          
          <div className="grid grid-4" style={{ gap: '2rem' }}>
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '5rem 0', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 style={{ 
              fontSize: '2.5rem', 
              marginBottom: '1rem',
              fontWeight: 'bold',
              color: '#333'
            }}>
              Why Choose ShopEasy?
            </h2>
            <p style={{ 
              fontSize: '1.1rem', 
              color: '#666',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              We're committed to providing the best shopping experience for our customers
            </p>
          </div>
          
          <div className="grid grid-3" style={{ gap: '2rem' }}>
            <div className="text-center">
              <div style={{
                fontSize: '4rem',
                marginBottom: '1.5rem',
                color: '#007bff',
                animation: 'bounce 2s infinite'
              }}>🚚</div>
              <h3 style={{ 
                fontSize: '1.5rem',
                marginBottom: '1rem',
                color: '#333'
              }}>Free Shipping</h3>
              <p style={{ 
                color: '#666',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}>
                Free shipping on orders over ₹500. Fast and reliable delivery across India.
              </p>
            </div>
            
            <div className="text-center">
              <div style={{
                fontSize: '4rem',
                marginBottom: '1.5rem',
                color: '#28a745',
                animation: 'pulse 2s infinite'
              }}>🔒</div>
              <h3 style={{ 
                fontSize: '1.5rem',
                marginBottom: '1rem',
                color: '#333'
              }}>Secure Payment</h3>
              <p style={{ 
                color: '#666',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}>
                Your payment information is safe with us. SSL encrypted transactions guaranteed.
              </p>
            </div>
            
            <div className="text-center">
              <div style={{
                fontSize: '4rem',
                marginBottom: '1.5rem',
                color: '#ffc107',
                animation: 'shake 2s infinite'
              }}>⭐</div>
              <h3 style={{ 
                fontSize: '1.5rem',
                marginBottom: '1rem',
                color: '#333'
              }}>Quality Products</h3>
              <p style={{ 
                color: '#666',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}>
                Only the best products from trusted brands. Quality assurance on every item.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
