import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" aria-label="Elevensquare home">
          ELEVENSQUARE<span className="text-accent">.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>

          <div className="nav-dropdown">
            <Link to="/products" className="nav-dropdown-trigger">
              Products
              <svg className="nav-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <div className="nav-dropdown-menu">
              <Link to="/products">
                <span className="item-title">All Products</span>
                <span className="item-desc">Overview of everything we build</span>
              </Link>
              <Link to="/products/mes-pro">
                <span className="item-title">MES Pro</span>
                <span className="item-desc">Manufacturing Execution System</span>
              </Link>
              <Link to="/products/arc-pro">
                <span className="item-title">ARC Pro</span>
                <span className="item-desc">Interior Design & Architecture ERP</span>
              </Link>
            </div>
          </div>

          <a href="/#services">Services</a>
          <a href="/#about">About</a>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="navbar-actions">
          <Link to="/contact" className="btn btn-light btn-sm navbar-cta">
            Get in Touch
          </Link>

          <button
            className={`hamburger${menuOpen ? ' active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} role="dialog" aria-label="Mobile navigation menu">
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/products" onClick={closeMenu}>Products</Link>
        <Link to="/products/mes-pro" onClick={closeMenu} className="mobile-sub">MES Pro</Link>
        <Link to="/products/arc-pro" onClick={closeMenu} className="mobile-sub">ARC Pro</Link>
        <a href="/#services" onClick={closeMenu}>Services</a>
        <a href="/#about" onClick={closeMenu}>About</a>
        <Link to="/contact" onClick={closeMenu}>Contact</Link>
        <a
          href="https://wa.me/918610713197?text=Hi%20Elevensquare%2C%20I%27m%20interested%20in%20your%20products"
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
          style={{ color: 'var(--color-whatsapp)' }}
        >
          WhatsApp Us
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
