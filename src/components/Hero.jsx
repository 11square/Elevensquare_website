import React, { useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ProcessorBackground from './ProcessorBackground';

const Hero = () => {
  const sectionRef = useRef(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, visible: false });

  const handleMouseMove = useCallback((e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlow({ x, y, visible: true });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setGlow((prev) => ({ ...prev, visible: false }));
  }, []);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }} role="banner" aria-label="Hero section">
      
      {/* Processor Background scoped only to Hero */}
      <ProcessorBackground />

      {/* Cursor-following glow */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: glow.visible ? 1 : 0,
        transition: 'opacity 0.3s ease',
        background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(0, 112, 243, 0.15) 0%, transparent 70%)`
      }}></div>

      {/* Bottom glow for smooth transition */}
      <div style={{ position: 'absolute', bottom: '-10%', left: '50%', transform: 'translateX(-50%)', width: '60vw', height: '400px', background: 'radial-gradient(ellipse at bottom, rgba(0, 112, 243, 0.3) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }}></div>

      <div className="container flex-col items-center text-center animate-fade-up" style={{ zIndex: 1, maxWidth: '900px' }}>
        
        {/* Top Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '2rem', fontSize: '0.875rem', fontWeight: 500, marginBottom: '2rem' }}>
          <span>✨</span> Now with Smart Business Automation
        </div>
        
        {/* Headline */}
        <h1 style={{ 
          fontSize: 'clamp(3rem, 6vw, 5.5rem)', 
          fontWeight: 700, 
          lineHeight: 1.1,
          letterSpacing: '-0.03em',
          marginBottom: '1.5rem',
          color: '#fff'
        }}>
          Turn Manual Work <br />
          Into Real Profit.
        </h1>
        
        {/* Subtitle */}
        <p style={{ 
          fontSize: '1.25rem', 
          color: '#a1a1aa', 
          maxWidth: '700px', 
          margin: '0 auto 2.5rem auto',
          lineHeight: 1.5
        }}>
          Automate operations, engage your team efficiently 24/7, and watch your margins grow — powered by custom software and cutting-edge AI.
        </p>
        
        {/* Buttons */}
        <div className="flex gap-md justify-center items-center">
          <Link to="/contact" style={{ 
            color: '#fff', 
            fontWeight: 600, 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            fontSize: '1rem',
            transition: 'opacity 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
          >
            Get Started ↗
          </Link>
          <Link to="/contact" style={{
            backgroundColor: '#fff',
            color: '#000',
            padding: '0.8rem 1.75rem',
            borderRadius: '2rem',
            fontWeight: 600,
            fontSize: '1rem',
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
            Book Consultation
            <span style={{ backgroundColor: '#000', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
