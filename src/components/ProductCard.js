import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <article className="product-card">
      {/* Product Image */}
      <div className="product-image-wrapper">
        <img 
          src={product.image} 
          alt={`${product.title} - Product image for ${product.category}`}
          loading="lazy"
          className="product-image"
        />
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h2 className="product-title">{product.title}</h2>
        
        <div className="product-meta">
          <p className="product-signup">
            <a href="#signin">Sign in</a> or Create an account to see pricing
          </p>
        </div>

        {/* Wishlist Icon */}
        <button className="wishlist-btn" aria-label="Add to wishlist">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path 
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" 
              stroke="currentColor" 
              strokeWidth="2"
            />
          </svg>
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
