import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ products, loading, error }) => {
  // Loading State
  if (loading) {
    return (
      <div className="product-grid-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading amazing products...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="product-grid-container">
        <div className="error-state">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#ff4444" strokeWidth="2"/>
            <line x1="12" y1="8" x2="12" y2="12" stroke="#ff4444" strokeWidth="2"/>
            <line x1="12" y1="16" x2="12.01" y2="16" stroke="#ff4444" strokeWidth="2"/>
          </svg>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty State
  if (products.length === 0) {
    return (
      <div className="product-grid-container">
        <div className="empty-state">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#888888" strokeWidth="2"/>
            <line x1="8" y1="12" x2="16" y2="12" stroke="#888888" strokeWidth="2"/>
          </svg>
          <p>No products found matching your filters.</p>
          <p className="empty-subtitle">Try adjusting your filters or search criteria.</p>
        </div>
      </div>
    );
  }

  // Product Grid
  return (
    <section className="product-grid-container">
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
