import React, { useRef, useState, useCallback } from 'react';

const ProductSection = () => {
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
      className="section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ backgroundColor: 'transparent', padding: '8rem 0', position: 'relative', overflow: 'hidden' }}
      aria-label="Product showcase"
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
        opacity: glow.visible ? 1 : 0,
        transition: 'opacity 0.4s ease',
        background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 40%, transparent 70%)`
      }}></div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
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
          
          {/* Right: HUD-style Grid Radar */}
          <div
            className="reveal reveal-delay-2"
            style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              position: 'relative',
              height: '450px'
            }}
          >
            {/* Main HUD Frame */}
            <div style={{
              width: '100%',
              maxWidth: '420px',
              aspectRatio: '1/1',
              backgroundColor: '#060610',
              borderRadius: '16px',
              border: '1px solid rgba(0, 112, 243, 0.3)',
              boxShadow: '0 0 60px rgba(0, 112, 243, 0.08), inset 0 0 40px rgba(0, 112, 243, 0.05)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>

              {/* Scan grid lines — horizontal */}
              {[20, 40, 60, 80].map((p, i) => (
                <div key={`h${i}`} style={{
                  position: 'absolute',
                  top: `${p}%`,
                  left: 0,
                  width: '100%',
                  height: '1px',
                  backgroundColor: 'rgba(0, 112, 243, 0.1)',
                  zIndex: 1
                }}></div>
              ))}
              {/* Scan grid lines — vertical */}
              {[20, 40, 60, 80].map((p, i) => (
                <div key={`v${i}`} style={{
                  position: 'absolute',
                  left: `${p}%`,
                  top: 0,
                  height: '100%',
                  width: '1px',
                  backgroundColor: 'rgba(0, 112, 243, 0.1)',
                  zIndex: 1
                }}></div>
              ))}

              {/* Scanning horizontal beam */}
              <div className="animate-scan-beam" style={{
                position: 'absolute',
                left: 0,
                width: '100%',
                height: '2px',
                background: 'linear-gradient(90deg, transparent 0%, rgba(0, 112, 243, 0.8) 50%, transparent 100%)',
                boxShadow: '0 0 20px rgba(0, 112, 243, 0.5), 0 0 60px rgba(0, 112, 243, 0.2)',
                zIndex: 5
              }}></div>

              {/* Pulsing center reticle */}
              <div style={{
                position: 'absolute',
                width: '80px',
                height: '80px',
                border: '1px solid rgba(0, 112, 243, 0.4)',
                borderRadius: '50%',
                zIndex: 2,
                animation: 'pulse-ring 3s ease-in-out infinite'
              }}></div>
              <div style={{
                position: 'absolute',
                width: '40px',
                height: '40px',
                border: '1px solid rgba(0, 112, 243, 0.6)',
                borderRadius: '50%',
                zIndex: 2,
                animation: 'pulse-ring 3s ease-in-out infinite 0.5s'
              }}></div>
              {/* Center crosshair */}
              <div style={{ position: 'absolute', width: '20px', height: '1px', backgroundColor: 'rgba(0, 112, 243, 0.6)', zIndex: 3 }}></div>
              <div style={{ position: 'absolute', width: '1px', height: '20px', backgroundColor: 'rgba(0, 112, 243, 0.6)', zIndex: 3 }}></div>

              {/* Tracked nodes */}
              {[
                { top: '25%', left: '30%', label: 'NODE-01', status: 'ACTIVE', color: '#10b981' },
                { top: '55%', left: '70%', label: 'NODE-02', status: 'ACTIVE', color: '#10b981' },
                { top: '70%', left: '25%', label: 'NODE-03', status: 'ALERT', color: '#f59e0b' },
                { top: '35%', left: '75%', label: 'NODE-04', status: 'DOWN', color: '#ef4444' }
              ].map((node, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  top: node.top,
                  left: node.left,
                  zIndex: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  {/* Ping ring */}
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    border: `1px solid ${node.color}`,
                    opacity: 0.4,
                    position: 'absolute',
                    top: '-10px',
                    left: '-10px',
                    animation: `node-ping 2.5s ease-out infinite ${i * 0.6}s`
                  }}></div>
                  {/* Dot */}
                  <div style={{
                    width: '8px',
                    height: '8px',
                    backgroundColor: node.color,
                    borderRadius: '50%',
                    boxShadow: `0 0 10px ${node.color}`,
                    animation: `node-blink 2s ease-in-out infinite ${i * 0.3}s`
                  }}></div>
                  {/* Label */}
                  <div style={{
                    marginTop: '6px',
                    fontSize: '8px',
                    fontFamily: 'monospace',
                    color: node.color,
                    letterSpacing: '0.05em',
                    opacity: 0.8,
                    whiteSpace: 'nowrap'
                  }}>
                    {node.label}
                  </div>
                </div>
              ))}

              {/* Corner brackets */}
              {[
                { top: '8px', left: '8px', borderTop: '2px solid rgba(0, 112, 243, 0.5)', borderLeft: '2px solid rgba(0, 112, 243, 0.5)' },
                { top: '8px', right: '8px', borderTop: '2px solid rgba(0, 112, 243, 0.5)', borderRight: '2px solid rgba(0, 112, 243, 0.5)' },
                { bottom: '8px', left: '8px', borderBottom: '2px solid rgba(0, 112, 243, 0.5)', borderLeft: '2px solid rgba(0, 112, 243, 0.5)' },
                { bottom: '8px', right: '8px', borderBottom: '2px solid rgba(0, 112, 243, 0.5)', borderRight: '2px solid rgba(0, 112, 243, 0.5)' }
              ].map((corner, i) => (
                <div key={`c${i}`} style={{
                  position: 'absolute',
                  width: '20px',
                  height: '20px',
                  zIndex: 6,
                  ...corner
                }}></div>
              ))}

              {/* HUD text overlays */}
              <div style={{ position: 'absolute', top: '12px', left: '36px', color: 'rgba(0, 112, 243, 0.5)', fontSize: '9px', fontFamily: 'monospace', zIndex: 10, letterSpacing: '0.1em' }}>
                OPS.MONITOR v3.2
              </div>
              <div style={{ position: 'absolute', top: '12px', right: '36px', color: 'rgba(0, 112, 243, 0.5)', fontSize: '9px', fontFamily: 'monospace', zIndex: 10, textAlign: 'right', letterSpacing: '0.1em' }}>
                LIVE
                <span style={{ display: 'inline-block', width: '5px', height: '5px', backgroundColor: '#10b981', borderRadius: '50%', marginLeft: '4px', verticalAlign: 'middle', animation: 'node-blink 1.5s ease-in-out infinite' }}></span>
              </div>
              <div style={{ position: 'absolute', bottom: '12px', left: '36px', color: 'rgba(0, 112, 243, 0.4)', fontSize: '8px', fontFamily: 'monospace', zIndex: 10, letterSpacing: '0.1em' }}>
                NODES: 4 &nbsp;|&nbsp; UPTIME: 99.7%
              </div>
              <div style={{ position: 'absolute', bottom: '12px', right: '36px', color: 'rgba(0, 112, 243, 0.4)', fontSize: '8px', fontFamily: 'monospace', zIndex: 10, textAlign: 'right', letterSpacing: '0.1em' }}>
                LAT 13.08 &nbsp; LNG 80.27
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductSection;
