import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Filters.css';

const Filters = ({ selectedCategory, setSelectedCategory }) => {
  const [categories, setCategories] = useState([]);
  const [openSections, setOpenSections] = useState({
    idealFor: true,
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitableFor: false,
    rawMaterials: false,
    pattern: false
  });

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products/categories');
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  // Toggle filter section
  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <aside className="filters-sidebar">
      {/* Customizable Checkbox */}
      <div className="filter-option">
        <label className="checkbox-label">
          <input type="checkbox" />
          <span>CUSTOMIZABLE</span>
        </label>
      </div>

      <div className="filter-divider"></div>

      {/* IDEAL FOR Section */}
      <div className="filter-section">
        <button 
          className="filter-header"
          onClick={() => toggleSection('idealFor')}
        >
          <span>IDEAL FOR</span>
          <span className={`arrow ${openSections.idealFor ? 'open' : ''}`}>▼</span>
        </button>
        
        {openSections.idealFor && (
          <div className="filter-content">
            <p className="filter-all-link">All</p>
            <label className="checkbox-label">
              <input 
                type="radio" 
                name="category"
                value="all"
                checked={selectedCategory === 'all'}
                onChange={() => setSelectedCategory('all')}
              />
              <span>All Products</span>
            </label>
            {categories.map((category) => (
              <label key={category} className="checkbox-label">
                <input 
                  type="radio" 
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={() => setSelectedCategory(category)}
                />
                <span className="capitalize">{category}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="filter-divider"></div>

      {/* OCCASION Section */}
      <div className="filter-section">
        <button 
          className="filter-header"
          onClick={() => toggleSection('occasion')}
        >
          <span>OCCASION</span>
          <span className={`arrow ${openSections.occasion ? 'open' : ''}`}>▼</span>
        </button>
        
        {openSections.occasion && (
          <div className="filter-content">
            <p className="filter-all-link">All</p>
          </div>
        )}
      </div>

      <div className="filter-divider"></div>

      {/* WORK Section */}
      <div className="filter-section">
        <button 
          className="filter-header"
          onClick={() => toggleSection('work')}
        >
          <span>WORK</span>
          <span className={`arrow ${openSections.work ? 'open' : ''}`}>▼</span>
        </button>
        
        {openSections.work && (
          <div className="filter-content">
            <p className="filter-all-link">All</p>
          </div>
        )}
      </div>

      <div className="filter-divider"></div>

      {/* FABRIC Section */}
      <div className="filter-section">
        <button 
          className="filter-header"
          onClick={() => toggleSection('fabric')}
        >
          <span>FABRIC</span>
          <span className={`arrow ${openSections.fabric ? 'open' : ''}`}>▼</span>
        </button>
        
        {openSections.fabric && (
          <div className="filter-content">
            <p className="filter-all-link">All</p>
          </div>
        )}
      </div>

      <div className="filter-divider"></div>

      {/* SEGMENT Section */}
      <div className="filter-section">
        <button 
          className="filter-header"
          onClick={() => toggleSection('segment')}
        >
          <span>SEGMENT</span>
          <span className={`arrow ${openSections.segment ? 'open' : ''}`}>▼</span>
        </button>
        
        {openSections.segment && (
          <div className="filter-content">
            <p className="filter-all-link">All</p>
          </div>
        )}
      </div>

      <div className="filter-divider"></div>

      {/* SUITABLE FOR Section */}
      <div className="filter-section">
        <button 
          className="filter-header"
          onClick={() => toggleSection('suitableFor')}
        >
          <span>SUITABLE FOR</span>
          <span className={`arrow ${openSections.suitableFor ? 'open' : ''}`}>▼</span>
        </button>
        
        {openSections.suitableFor && (
          <div className="filter-content">
            <p className="filter-all-link">All</p>
          </div>
        )}
      </div>

      <div className="filter-divider"></div>

      {/* RAW MATERIALS Section */}
      <div className="filter-section">
        <button 
          className="filter-header"
          onClick={() => toggleSection('rawMaterials')}
        >
          <span>RAW MATERIALS</span>
          <span className={`arrow ${openSections.rawMaterials ? 'open' : ''}`}>▼</span>
        </button>
        
        {openSections.rawMaterials && (
          <div className="filter-content">
            <p className="filter-all-link">All</p>
          </div>
        )}
      </div>

      <div className="filter-divider"></div>

      {/* PATTERN Section */}
      <div className="filter-section">
        <button 
          className="filter-header"
          onClick={() => toggleSection('pattern')}
        >
          <span>PATTERN</span>
          <span className={`arrow ${openSections.pattern ? 'open' : ''}`}>▼</span>
        </button>
        
        {openSections.pattern && (
          <div className="filter-content">
            <p className="filter-all-link">All</p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Filters;
