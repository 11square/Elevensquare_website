import React from 'react';

const ProductSection = () => {
  return (
    <section className="section" style={{ backgroundColor: 'transparent', padding: '8rem 0' }}>
      <div className="container">
        <div className="grid grid-cols-2 gap-lg items-center" style={{ marginBottom: '6rem' }}>
          
          {/* Left Text */}
          <div className="reveal" style={{ paddingRight: '2rem' }}>
            <h3 style={{ 
              fontSize: 'clamp(2rem, 3vw, 3rem)', 
              fontWeight: 600, 
              letterSpacing: '-0.02em',
              marginBottom: '1rem',
              color: '#fff'
            }}>
              Operations Command Center
            </h3>
            <p style={{ 
              fontSize: '1.15rem', 
              color: '#a1a1aa', 
              marginBottom: '2rem',
              lineHeight: 1.6
            }}>
              We deploy custom operations systems that connect your floor to your ceiling. Track every metric, every person, and every asset from one secure dashboard.
            </p>
            <ul style={{ color: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.05rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: '#10b981' }}>✓</span> Custom KPI Tracking
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: '#10b981' }}>✓</span> Inventory Management Sync
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: '#10b981' }}>✓</span> Automated Alerts & Escalations
              </li>
            </ul>
          </div>
          
          {/* Right Radar Animation (Ship Console Style) */}
          <div className="reveal reveal-delay-2" style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            position: 'relative',
            height: '400px'
          }}>
            {/* Console Frame */}
            <div style={{
              width: '100%',
              maxWidth: '450px',
              aspectRatio: '1/1',
              backgroundColor: '#0a0a0f',
              borderRadius: '50%',
              border: '4px solid #1a1a24',
              boxShadow: '0 20px 50px rgba(0,0,0,0.8), inset 0 0 40px rgba(16, 185, 129, 0.1)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              
              {/* Outer Glow */}
              <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                boxShadow: 'inset 0 0 60px rgba(16, 185, 129, 0.2)',
                zIndex: 1
              }}></div>

              {/* Grid / Rings */}
              {[100, 75, 50, 25].map((size, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  width: `${size}%`,
                  height: `${size}%`,
                  borderRadius: '50%',
                  border: i % 2 === 0 ? '1px solid rgba(16, 185, 129, 0.3)' : '1px dashed rgba(16, 185, 129, 0.2)',
                  zIndex: 2
                }}></div>
              ))}

              {/* Crosshairs */}
              <div style={{ position: 'absolute', width: '100%', height: '1px', backgroundColor: 'rgba(16, 185, 129, 0.3)', zIndex: 2 }}></div>
              <div style={{ position: 'absolute', height: '100%', width: '1px', backgroundColor: 'rgba(16, 185, 129, 0.3)', zIndex: 2 }}></div>

              {/* Sweeping Radar Beam */}
              <div className="animate-radar-spin" style={{
                position: 'absolute',
                width: '50%',
                height: '50%',
                bottom: '50%',
                left: '50%',
                transformOrigin: 'bottom left',
                background: 'conic-gradient(from 0deg, rgba(16, 185, 129, 0) 0deg, rgba(16, 185, 129, 0.1) 70deg, rgba(16, 185, 129, 0.8) 90deg)',
                borderRight: '2px solid rgba(16, 185, 129, 0.9)',
                zIndex: 3,
                borderRadius: '0 100% 0 0'
              }}></div>

              {/* Radar Blips (Targets) */}
              {[
                { top: '30%', left: '60%', delay: '0.5s', color: '#10b981' }, // Friendly
                { top: '65%', left: '25%', delay: '2.1s', color: '#10b981' }, // Friendly
                { top: '20%', left: '35%', delay: '3.8s', color: '#ef4444' }  // Threat/Alert
              ].map((blip, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  top: blip.top,
                  left: blip.left,
                  zIndex: 4
                }}>
                  {/* Blip Dot */}
                  <div style={{
                    width: '6px',
                    height: '6px',
                    backgroundColor: blip.color,
                    borderRadius: '50%',
                    position: 'absolute',
                    top: '-3px',
                    left: '-3px',
                    animation: `radar-blip 4s ease-out infinite`,
                    animationDelay: blip.delay
                  }}></div>
                  {/* Blip Trail/Glow */}
                  <div style={{
                    width: '16px',
                    height: '16px',
                    border: `1px solid ${blip.color}`,
                    borderRadius: '50%',
                    position: 'absolute',
                    top: '-8px',
                    left: '-8px',
                    animation: `radar-blip 4s ease-out infinite`,
                    animationDelay: blip.delay
                  }}></div>
                </div>
              ))}

              {/* Center Node */}
              <div style={{
                position: 'absolute',
                width: '12px',
                height: '12px',
                backgroundColor: '#10b981',
                borderRadius: '50%',
                zIndex: 5,
                boxShadow: '0 0 15px #10b981'
              }}></div>
              
              {/* Corner UI Elements to sell the "console" look */}
              <div style={{ position: 'absolute', top: '15px', left: '20px', color: 'rgba(16, 185, 129, 0.6)', fontSize: '10px', fontFamily: 'monospace', zIndex: 10 }}>
                SYS.TRACKING<br/>ONLINE
              </div>
              <div style={{ position: 'absolute', bottom: '15px', right: '20px', color: 'rgba(16, 185, 129, 0.6)', fontSize: '10px', fontFamily: 'monospace', zIndex: 10, textAlign: 'right' }}>
                RADAR: 360<br/>FREQ: 124.8
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductSection;
