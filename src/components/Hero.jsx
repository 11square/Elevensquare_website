import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero" role="banner" aria-label="Hero section">
      <div className="hero-glow"></div>

      <div className="container text-center animate-fade-up" style={{ position: 'relative', zIndex: 1, maxWidth: '960px' }}>
        <div className="badge" style={{ marginBottom: '2rem' }}>
          Elevensquare Infotech Private Limited
        </div>

        <h1>
          Software that runs your <br />
          business operations, <span className="text-accent">end to end.</span>
        </h1>

        <p className="hero-sub">
          We build industry-specific platforms that replace spreadsheets, WhatsApp groups,
          and disconnected tools with one clear system — <strong style={{ color: '#fff' }}>MES Pro</strong> for
          manufacturers and <strong style={{ color: '#fff' }}>ARC Pro</strong> for interior design and
          architecture firms — backed by implementation, training, and support.
        </p>

        <div className="flex justify-center items-center gap-sm flex-wrap">
          <Link to="/products" className="btn btn-light">
            Explore Our Products →
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Book a Free Consultation
          </Link>
        </div>

        <div className="hero-points">
          <span><span style={{ color: 'var(--color-success)' }}>✓</span> Web + mobile platforms</span>
          <span><span style={{ color: 'var(--color-success)' }}>✓</span> Implementation & training included</span>
          <span><span style={{ color: 'var(--color-success)' }}>✓</span> Built and supported in India</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
