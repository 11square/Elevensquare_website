import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { navMenu, ICONS, SUB_LINKS } from '../data/nav';

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="lp-header">
      <div className="lp-container lp-header-inner">
        <Link to="/" className="lp-logo" aria-label="ElevenSquare home">
          <span className="lp-logo-word">ELEVENSQUARE<span className="lp-logo-dot">.</span></span>
        </Link>

        <nav className="lp-nav" aria-label="Primary">
          <ul>
            {navMenu.map((item) => (
              <li key={item.label} className="lp-nav-item">
                <button className="lp-nav-link" type="button">
                  {item.label}
                  <svg width="10" height="10" viewBox="0 0 15 15" aria-hidden="true">
                    <path d="M2.1,3.2l5.4,5.4l5.4-5.4L15,4.3l-7.5,7.5L0,4.3L2.1,3.2z" />
                  </svg>
                </button>
                <div className="lp-mega">
                  {item.children.map((col, idx) => (
                    <div key={col.title || idx} className="lp-mega-col">
                      {col.title && <h4>{col.title}</h4>}
                      <ul>
                        {col.items.map((sub) => (
                          <li key={sub}>
                            <Link to={SUB_LINKS[sub] || '/'}>
                              {ICONS[sub] && (
                                <span className="lp-mega-ico" aria-hidden="true">
                                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d={ICONS[sub]} />
                                  </svg>
                                </span>
                              )}
                              <span>{sub}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            ))}
            <li className="lp-nav-item">
              <Link className="lp-nav-link" to="/pricing">Pricing</Link>
            </li>
            <li className="lp-nav-item">
              <Link className="lp-nav-link" to="/contact">Contact Us</Link>
            </li>
          </ul>
        </nav>

        <Link to="/contact" className="lp-btn lp-btn-primary lp-btn-sm">
          Get Product Demo
        </Link>

        <button
          className="lp-burger"
          aria-label="Menu"
          onClick={() => setMobileOpen((v) => !v)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {mobileOpen && (
        <div className="lp-mobile-menu">
          {navMenu.map((item) => (
            <details key={item.label}>
              <summary>{item.label}</summary>
              <div>
                {item.children.map((col) => (
                  <div key={col.title}>
                    <strong>{col.title}</strong>
                    <ul>
                      {col.items.map((sub) => (
                        <li key={sub}>
                          <Link to={SUB_LINKS[sub] || '/'} onClick={() => setMobileOpen(false)}>{sub}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          ))}
          <Link to="/pricing" onClick={() => setMobileOpen(false)}>Pricing</Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact Us</Link>
          <Link to="/contact" className="lp-btn lp-btn-primary" onClick={() => setMobileOpen(false)}>Get Product Demo</Link>
        </div>
      )}
    </header>
  );
}
