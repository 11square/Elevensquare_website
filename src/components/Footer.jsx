import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#0f172a', padding: '4rem 0', borderTop: '1px solid rgba(255,255,255,0.05)' }} role="contentinfo">
      <div className="container grid grid-cols-2 gap-lg">
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc', marginBottom: '1rem' }}>
            Elevensquare<span className="text-accent">.</span>
          </div>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '300px' }}>
            Elevensquare Infotech Private Limited. Custom software and AI systems that automate operations.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '4rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ marginBottom: '1rem', color: '#fff' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
              <li><a href="#problem" style={{ transition: 'color 0.2s' }}>The Problem</a></li>
              <li><a href="#solution">Solutions</a></li>
              <li><a href="#services">Services</a></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1rem', color: '#fff' }}>Contact</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
              <li><a href="mailto:hello@elevensquare.com" style={{ transition: 'color 0.2s' }}>hello@elevensquare.com</a></li>
              <li><a href="tel:+918610713197" style={{ transition: 'color 0.2s' }}>+91 86107 13197</a></li>
              <li><a href="https://wa.me/918610713197?text=Hi%20Elevensquare%2C%20I%27m%20interested%20in%20your%20services" target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', transition: 'opacity 0.2s' }}>WhatsApp Us</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '4rem', paddingTop: '2rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
        © {new Date().getFullYear()} Elevensquare Infotech Private Limited. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
