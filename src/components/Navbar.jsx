import React from 'react';

const Navbar = () => {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(10px)',
      zIndex: 50,
      padding: '1rem 0'
    }}>
      <div className="container flex justify-between items-center" style={{ padding: '0 2rem' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.05em' }}>
          ELEVENSQUARE<span className="text-accent">.</span>
        </div>
        
        <div className="flex gap-lg items-center" style={{ display: 'none', '@media(min-width: 768px)': { display: 'flex' } }}>
          <a href="#problem" style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s' }}>The Problem</a>
          <a href="#solution" style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s' }}>Solutions</a>
          <a href="#services" style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s' }}>Services</a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button style={{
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
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
