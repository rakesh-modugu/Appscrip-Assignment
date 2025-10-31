import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div className="newsletter-content">
          <div className="newsletter-left">
            <h3>BE THE FIRST TO KNOW</h3>
            <p>Sign up for updates from mettā muse.</p>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your e-mail..." 
                aria-label="Email address for newsletter"
                required
              />
              <button type="submit">SUBSCRIBE</button>
            </form>
          </div>

          <div className="newsletter-right">
            <h3>CONTACT US</h3>
            <p>+44 221 133 5360</p>
            <p>customercare@mettamuse.com</p>
            
            <h3 className="currency-title">CURRENCY</h3>
            <div className="currency-selector">
              <span className="flag">🇺🇸</span>
              <select aria-label="Select currency">
                <option value="usd">USD</option>
                <option value="inr">INR</option>
                <option value="eur">EUR</option>
                <option value="gbp">GBP</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="footer-links">
        <div className="footer-column">
          <h4>mettā muse</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#stories">Stories</a></li>
            <li><a href="#artisans">Artisans</a></li>
            <li><a href="#boutiques">Boutiques</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#eu-compliances">EU Compliances Docs</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>QUICK LINKS</h4>
          <ul>
            <li><a href="#orders">Orders & Shipping</a></li>
            <li><a href="#join">Join/Login as a Seller</a></li>
            <li><a href="#payment">Payment & Pricing</a></li>
            <li><a href="#return">Return & Refunds</a></li>
            <li><a href="#faqs">FAQs</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>FOLLOW US</h4>
          <div className="social-icons">
            <a href="#instagram" aria-label="Follow us on Instagram">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" fill="none" strokeWidth="2"/>
                <circle cx="12" cy="12" r="4" stroke="currentColor" fill="none" strokeWidth="2"/>
                <circle cx="18" cy="6" r="1" fill="currentColor"/>
              </svg>
            </a>
            <a href="#linkedin" aria-label="Follow us on LinkedIn">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="2" width="20" height="20" rx="2" ry="2" stroke="currentColor" fill="none" strokeWidth="2"/>
                <line x1="8" y1="11" x2="8" y2="16" stroke="currentColor" strokeWidth="2"/>
                <circle cx="8" cy="8" r="1" fill="currentColor"/>
                <path d="M12 16v-5a2 2 0 0 1 4 0v5" stroke="currentColor" fill="none" strokeWidth="2"/>
              </svg>
            </a>
          </div>

          <h4 className="payment-title">mettā muse ACCEPTS</h4>
          <div className="payment-icons">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg" alt="Amex" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Apple Pay" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/GPay_Logo_%282020%29.svg" alt="Google Pay" />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>Copyright © 2023 mettamuse. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
