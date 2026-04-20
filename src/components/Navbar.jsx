import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const closeMenu = () => setMenuOpen(false);

  // For hash links: if on home page, just scroll. If on another page, navigate to /#hash
  const hashHref = (hash) => isHome ? hash : `/${hash}`;

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(10px)',
      zIndex: 50,
      padding: '1rem 0'
    }} role="navigation" aria-label="Main navigation">
      <div className="container flex justify-between items-center" style={{ padding: '0 2rem' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.05em' }} aria-label="Elevensquare home">
          ELEVENSQUARE<span className="text-accent">.</span>
        </Link>
        
        <div className="nav-links">
          <a href={hashHref('#problem')} style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s' }}>The Problem</a>
          <a href={hashHref('#solution')} style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s' }}>Solutions</a>
          <a href={hashHref('#services')} style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s' }}>Services</a>
          <div style={{ position: 'relative', display: 'inline-block' }} 
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <span style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Products <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transition: 'transform 0.2s', transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <div style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: dropdownOpen ? 'translate(-50%, 10px) scale(1)' : 'translate(-50%, 0px) scale(0.95)',
              opacity: dropdownOpen ? 1 : 0,
              visibility: dropdownOpen ? 'visible' : 'hidden',
              backgroundColor: 'rgba(10, 10, 10, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              padding: '0.5rem',
              display: 'flex',
              flexDirection: 'column',
              minWidth: '160px',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              zIndex: 100
            }}>
              <Link to="/products/mes-pro" onClick={() => setDropdownOpen(false)} style={{ color: '#e2e8f0', padding: '0.75rem 1rem', borderRadius: '8px', textDecoration: 'none', fontSize: '0.9rem', transition: 'background-color 0.2s', fontWeight: 500 }} onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                MES Pro
              </Link>
              <Link to="/products/arc-pro" onClick={() => setDropdownOpen(false)} style={{ color: '#e2e8f0', padding: '0.75rem 1rem', borderRadius: '8px', textDecoration: 'none', fontSize: '0.9rem', transition: 'background-color 0.2s', fontWeight: 500 }} onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                ARC Pro
              </Link>
            </div>
          </div>
          <Link to="/contact" style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s' }}>Contact</Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a href="#solution" style={{
            backgroundColor: '#fff',
            color: '#000',
            padding: '0.6rem 1.25rem',
            borderRadius: '2rem',
            fontWeight: 600,
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: 'none',
            cursor: 'pointer',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Learn More
            <span style={{ backgroundColor: '#000', color: '#fff', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>↗</span>
          </a>

          {/* Hamburger Button */}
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
        <a href={hashHref('#problem')} onClick={closeMenu}>The Problem</a>
        <a href={hashHref('#solution')} onClick={closeMenu}>Solutions</a>
        <a href={hashHref('#services')} onClick={closeMenu}>Services</a>
        
        <div style={{ width: '100%' }}>
          <button 
            onClick={(e) => { e.preventDefault(); setMobileDropdownOpen(!mobileDropdownOpen); }}
            style={{ width: '100%', background: 'none', border: 'none', color: '#e2e8f0', fontWeight: 500, fontSize: '1.2rem', padding: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
          >
            Products <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transition: 'transform 0.2s', transform: mobileDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          
          <div style={{ 
            maxHeight: mobileDropdownOpen ? '200px' : '0', 
            overflow: 'hidden', 
            transition: 'max-height 0.3s ease-in-out',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor: 'rgba(255,255,255,0.03)',
            borderRadius: '12px'
          }}>
            <Link to="/products/mes-pro" onClick={closeMenu} style={{ fontSize: '1.1rem', padding: '0.75rem', color: '#a1a1aa' }}>MES Pro</Link>
            <Link to="/products/arc-pro" onClick={closeMenu} style={{ fontSize: '1.1rem', padding: '0.75rem', color: '#a1a1aa', marginBottom: '0.5rem' }}>ARC Pro</Link>
          </div>
        </div>

        <Link to="/contact" onClick={closeMenu}>Contact</Link>
        <a href="https://wa.me/919999999999?text=Hi%20Elevensquare%2C%20I%27m%20interested%20in%20your%20services" target="_blank" rel="noopener noreferrer" onClick={closeMenu} style={{ color: '#25D366' }}>
          WhatsApp Us
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
