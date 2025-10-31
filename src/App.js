import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import './App.css';

function App() {
  // State management for products and filtering
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter state
  const [showFilters, setShowFilters] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOption, setSortOption] = useState('recommended');
  
  // Fetch products from Fake Store API on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
        setFilteredProducts(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        setLoading(false);
        console.error('Error fetching products:', err);
      }
    };

    fetchProducts();
  }, []);

  // Filter products by category
  useEffect(() => {
    let filtered = products;

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Sorting
    switch (sortOption) {
      case 'price-low-high':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered = [...filtered].sort((a, b) => b.id - a.id);
        break;
      default:
        // Recommended - keep original order
        break;
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, sortOption, products]);

  // Toggle filter sidebar visibility
  const handleToggleFilters = () => {
    setShowFilters(!showFilters);
  };

  return (
    <div className="app">
      {/* Header Component */}
      <Header />
      
      {/* Main Content Area */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="discover-section">
          <h1>DISCOVER OUR PRODUCTS</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus 
            scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
          </p>
        </section>

        {/* Filter Toggle Bar */}
        <div className="filter-bar">
          <div className="filter-bar-left">
            <span className="item-count">{filteredProducts.length} ITEMS</span>
          </div>
          
          <div className="filter-bar-center">
            <button 
              className="filter-toggle-btn"
              onClick={handleToggleFilters}
              aria-label="Toggle filters"
            >
              <span className="filter-icon">◀</span>
              {showFilters ? 'HIDE FILTER' : 'SHOW FILTER'}
            </button>
          </div>

          <div className="filter-bar-right">
            <select 
              className="sort-dropdown"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              aria-label="Sort products"
            >
              <option value="recommended">RECOMMENDED</option>
              <option value="newest">NEWEST FIRST</option>
              <option value="popular">POPULAR</option>
              <option value="price-high-low">PRICE: HIGH TO LOW</option>
              <option value="price-low-high">PRICE: LOW TO HIGH</option>
            </select>
          </div>
        </div>

        {/* Products Section with Sidebar */}
        <div className="content-wrapper">
          {/* Filters Sidebar */}
          {showFilters && (
            <Filters 
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          )}
          
          {/* Product Grid */}
          <ProductGrid 
            products={filteredProducts}
            loading={loading}
            error={error}
          />
        </div>
      </main>

      {/* Footer Component */}
      <Footer />
    </div>
  );
}

export default App;
