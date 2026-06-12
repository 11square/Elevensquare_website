import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-grid">
        <div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-text)', marginBottom: '1rem', letterSpacing: '-0.04em' }}>
            ELEVENSQUARE<span className="text-accent">.</span>
          </div>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '340px', fontSize: '0.95rem', lineHeight: 1.7 }}>
            Elevensquare Infotech Private Limited builds operations software —
            MES Pro for manufacturers and ARC Pro for interior design and
            architecture firms — with implementation, training, and support included.
          </p>
        </div>

        <div>
          <h4>Products</h4>
          <ul>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/products/mes-pro">MES Pro</Link></li>
            <li><Link to="/products/arc-pro">ARC Pro</Link></li>
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="/#about">About Us</a></li>
            <li><a href="/#services">Services</a></li>
            <li><a href="/#process">How We Work</a></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4>Get in Touch</h4>
          <ul>
            <li>
              <a href="mailto:elevensquareinfotech@gmail.com">elevensquareinfotech@gmail.com</a>
            </li>
            <li>
              <a href="tel:+918610713197">+91 86107 13197</a>
            </li>
            <li>
              <a
                href="https://wa.me/918610713197?text=Hi%20Elevensquare%2C%20I%27m%20interested%20in%20your%20products"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-whatsapp)' }}
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Elevensquare Infotech Private Limited. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
