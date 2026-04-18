import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#0f172a', padding: '4rem 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container grid grid-cols-2 gap-lg">
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc', marginBottom: '1rem' }}>
            Elevensquare<span className="text-accent">.</span>
          </div>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '300px' }}>
            Elevensquare Infotech Private Limited. Custom software and AI systems that automate operations.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '4rem', justifyContent: 'flex-end' }}>
          <div>
            <h4 style={{ marginBottom: '1rem', color: '#fff' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
              <li><a href="#problem" style={{ transition: 'color 0.2s' }}>The Problem</a></li>
              <li><a href="#solution">Solutions</a></li>
              <li><a href="#services">Services</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1rem', color: '#fff' }}>Contact</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
              <li>hello@elevensquare.com</li>
              <li>+91 XXXXX XXXXX</li>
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
