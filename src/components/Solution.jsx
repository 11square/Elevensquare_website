import React, { useRef, useState, useCallback } from 'react';

const Solution = () => {
  const sectionRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, visible: false });

  const handleMouseMove = useCallback((e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y, visible: true });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setGlowPos((prev) => ({ ...prev, visible: false }));
  }, []);
  return (
    <section
      ref={sectionRef}
      id="solution"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ padding: '8rem 0', backgroundColor: 'transparent', color: '#fff', overflow: 'hidden', position: 'relative' }}
    >
      {/* Cursor-following glow */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: glowPos.visible ? 1 : 0,
        transition: 'opacity 0.3s ease',
        background: `radial-gradient(circle 300px at ${glowPos.x}% ${glowPos.y}%, rgba(56, 189, 248, 0.2) 0%, rgba(0, 112, 243, 0.06) 40%, transparent 70%)`
      }}></div>
      <div className="container grid grid-cols-2 gap-lg items-center" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Left Side: Text */}
        <div className="reveal" style={{ paddingRight: '2rem' }}>
          <h2 style={{ 
            fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', 
            fontWeight: 600, 
            letterSpacing: '-0.03em',
            marginBottom: '1.5rem',
            lineHeight: 1.1
          }}>
            Your Digital Engine, Always Ready.
          </h2>
          <p style={{ 
            fontSize: '1.15rem', 
            color: '#a1a1aa', 
            marginBottom: '2.5rem',
            lineHeight: 1.6,
            maxWidth: '500px'
          }}>
            Meet your operational co-pilot. Automate workflows, sync inventory, and get real-time tracking — all without losing your unique process. Stay in the flow, skip the manual work.
          </p>
          <a href="#services" style={{
            backgroundColor: '#fff',
            color: '#000',
            padding: '0.8rem 1.75rem',
            borderRadius: '2rem',
            fontWeight: 600,
            fontSize: '1rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: 'none',
            cursor: 'pointer',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Discover How
            <span style={{ backgroundColor: '#000', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>↗</span>
          </a>
        </div>
        
        {/* Right Side: Graphic */}
        <div
          className="reveal reveal-delay-2"
          style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '500px' }}
        >
          
          {/* Masked Grid Container */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gridTemplateRows: 'repeat(5, 70px)',
            gap: '12px',
            width: '100%',
            maxWidth: '500px',
            WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)',
            maskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)'
          }}>
            {/* Row 1 */}
            <div style={{ gridColumn: '1', gridRow: '1', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '2', gridRow: '1 / span 2', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '3', gridRow: '1', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '4 / span 2', gridRow: '1', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            
            {/* Row 2 */}
            <div style={{ gridColumn: '1', gridRow: '2 / span 2', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '3', gridRow: '2', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '4', gridRow: '2 / span 2', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '5', gridRow: '2', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            
            {/* Row 3 */}
            <div style={{ gridColumn: '2', gridRow: '3', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            
            {/* HIGHLIGHTED ITEM */}
            <div style={{ 
              gridColumn: '3', 
              gridRow: '3', 
              border: '2px solid #38bdf8', 
              borderRadius: '16px',
              boxShadow: '0 0 25px rgba(56, 189, 248, 0.4), inset 0 0 15px rgba(56, 189, 248, 0.2)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38bdf8'
            }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 300 }}>+</span>
              
              {/* Background Glow originating from highlighted item */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '400px',
                height: '400px',
                background: 'radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(0,0,0,0) 60%)',
                zIndex: -1,
                pointerEvents: 'none'
              }}></div>
              
              {/* Cursor Arrow */}
              <svg style={{ 
                position: 'absolute', 
                bottom: '-12px', 
                right: '-12px', 
                zIndex: 10, 
                width: '32px', 
                height: '32px', 
                filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))' 
              }} viewBox="0 0 24 24" fill="#000" stroke="#fff" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 4l5.5 17.5 3-7 7-3L4 4z" />
              </svg>
            </div>
            
            <div style={{ gridColumn: '5', gridRow: '3 / span 2', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            
            {/* Row 4 */}
            <div style={{ gridColumn: '1', gridRow: '4', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '2 / span 2', gridRow: '4 / span 2', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '4', gridRow: '4', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            
            {/* Row 5 */}
            <div style={{ gridColumn: '1', gridRow: '5', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '4', gridRow: '5', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            <div style={{ gridColumn: '5', gridRow: '5', border: '1px solid #27272a', borderRadius: '16px' }}></div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Solution;
