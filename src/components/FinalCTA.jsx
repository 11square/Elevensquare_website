import React, { useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';

const FinalCTA = () => {
  const sectionRef = useRef(null);
  const [aurora, setAurora] = useState({ x: 50, y: 50, visible: false });

  const handleMouseMove = useCallback((e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setAurora({ x, y, visible: true });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setAurora((prev) => ({ ...prev, visible: false }));
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section text-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ padding: '8rem 0', backgroundColor: 'transparent', position: 'relative', overflow: 'hidden' }}
    >
      {/* Aurora cursor glow — multi-color wave */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: aurora.visible ? 1 : 0,
        transition: 'opacity 0.4s ease',
        background: `
          radial-gradient(350px ellipse at ${aurora.x}% ${aurora.y}%, rgba(239, 68, 68, 0.12) 0%, transparent 50%),
          radial-gradient(400px ellipse at ${aurora.x + 10}% ${aurora.y - 10}%, rgba(0, 112, 243, 0.15) 0%, transparent 50%),
          radial-gradient(300px ellipse at ${aurora.x - 8}% ${aurora.y + 8}%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)
        `
      }}></div>
      <div className="container reveal" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Main CTA Container */}
        <div
          style={{
            position: 'relative',
            padding: '6rem 2rem',
            backgroundColor: '#050505',
            borderRadius: '32px',
            border: '1px solid #27272a',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
          }}
        >
          
          {/* Intense Center Glow */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '80%',
            height: '80%',
            background: 'radial-gradient(circle, rgba(0, 112, 243, 0.25) 0%, rgba(0,0,0,0) 70%)',
            filter: 'blur(60px)',
            zIndex: 0,
            pointerEvents: 'none'
          }}></div>

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              padding: '0.4rem 1rem', 
              backgroundColor: 'rgba(255, 255, 255, 0.05)', 
              border: '1px solid rgba(255, 255, 255, 0.1)', 
              borderRadius: '2rem', 
              fontSize: '0.875rem', 
              fontWeight: 500, 
              marginBottom: '2rem',
              color: '#fff'
            }}>
              <span style={{ color: '#38bdf8' }}>⚡</span> Take the Next Step
            </div>
            
            <h2 style={{ 
              fontSize: 'clamp(3rem, 5vw, 4.5rem)', 
              fontWeight: 700, 
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              color: '#fff'
            }}>
              Every month you delay <br/> is <span style={{ color: '#ef4444' }}>money lost.</span>
            </h2>
            
            <p style={{ 
              fontSize: '1.25rem', 
              color: '#a1a1aa', 
              marginBottom: '3rem', 
              lineHeight: 1.6
            }}>
              Stop bleeding profits to inefficiency. Let's build an intelligent system that works for you 24/7.
            </p>
            
            <div className="flex justify-center items-center gap-md" style={{ flexWrap: 'wrap' }}>
              {/* Primary White Pill Button */}
              <Link to="/contact" style={{
                backgroundColor: '#fff',
                color: '#000',
                padding: '1rem 2rem',
                borderRadius: '2rem',
                fontWeight: 600,
                fontSize: '1.1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                boxShadow: '0 10px 25px rgba(255, 255, 255, 0.15)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(255, 255, 255, 0.15)';
              }}
              >
                Book Free Consultation
                <span style={{ backgroundColor: '#000', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>↗</span>
              </Link>
              
              {/* Sleek WhatsApp Button */}
              <a href="https://wa.me/919999999999?text=Hi%20Elevensquare%2C%20I%27m%20interested%20in%20your%20services" target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: 'rgba(37, 211, 102, 0.1)',
                color: '#fff',
                padding: '1rem 2rem',
                borderRadius: '2rem',
                fontWeight: 600,
                fontSize: '1.1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                border: '1px solid rgba(37, 211, 102, 0.4)',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.backgroundColor = 'rgba(37, 211, 102, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(37, 211, 102, 0.8)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(37, 211, 102, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.backgroundColor = 'rgba(37, 211, 102, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(37, 211, 102, 0.4)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                <svg style={{ width: '24px', height: '24px', color: '#25D366' }} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.082 21.166c-1.493 0-2.909-.387-4.152-1.082l-4.631 1.214 1.236-4.516c-.786-1.288-1.236-2.793-1.236-4.408 0-4.963 4.037-9 9-9s9 4.037 9 9-4.037 9-9 9z"/>
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
