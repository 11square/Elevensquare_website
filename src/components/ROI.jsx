import React, { useState, useEffect, useRef, useCallback } from 'react';

const AnimatedCounter = ({ end, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const nodeRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.5 }
    );
    
    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }
    
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;
    
    let startTimestamp = null;
    const duration = 2500; // slightly longer for premium feel
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * end));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [hasAnimated, end]);

  return (
    <span ref={nodeRef}>
      {prefix}{count}{suffix}
    </span>
  );
};

const ROI = () => {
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

  const metrics = [
    {
      end: 200,
      prefix: "₹",
      suffix: "K+",
      label: "Monthly Savings Potential"
    },
    {
      end: 60,
      prefix: "",
      suffix: "%",
      label: "Workload Reduction"
    },
    {
      end: 100,
      prefix: "",
      suffix: "%",
      label: "Data Accuracy & Uptime"
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{ backgroundColor: 'transparent', padding: '10rem 0', position: 'relative', overflow: 'hidden' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      
      {/* Cursor-following color-shifting glow */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: glowPos.visible ? 0.7 : 0,
        transition: 'opacity 0.4s ease',
        background: `radial-gradient(600px circle at ${glowPos.x}% ${glowPos.y}%, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.1) 30%, transparent 70%)`
      }}></div>

      {/* Background Orbs for Glassmorphism to catch */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '20%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(0, 112, 243, 0.4) 0%, rgba(0,0,0,0) 70%)',
        filter: 'blur(80px)',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.6
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '15%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(0,0,0,0) 70%)',
        filter: 'blur(100px)',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.5
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center reveal" style={{ marginBottom: '5rem' }}>
          <h2 style={{ 
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
            fontWeight: 700, 
            letterSpacing: '-0.04em',
            color: '#fff',
            marginBottom: '1rem'
          }}>
            The ROI of Going Digital.
          </h2>
          <p style={{ color: '#a1a1aa', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto' }}>
            Measurable impact from day one. Stop guessing and start tracking.
          </p>
        </div>
        
        <div className="grid grid-cols-3 gap-md" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {metrics.map((metric, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}`} style={{
              padding: '4rem 3rem',
              minHeight: '260px',
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderTop: '1px solid rgba(255, 255, 255, 0.15)',
              borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.02)',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              cursor: 'default',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 30px 60px rgba(0, 112, 243, 0.15), inset 0 0 20px rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.background = 'linear-gradient(145deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 100%)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.02)';
              e.currentTarget.style.background = 'linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)';
            }}
            >
              <div style={{ 
                fontSize: 'clamp(3rem, 6vw, 4.5rem)', 
                fontWeight: 600, 
                letterSpacing: '-0.05em', 
                color: '#fff',
                lineHeight: 1,
                marginBottom: '1rem',
                textShadow: '0 0 30px rgba(255,255,255,0.2)'
              }}>
                <AnimatedCounter end={metric.end} prefix={metric.prefix} suffix={metric.suffix} />
              </div>
              <div style={{ 
                fontSize: '1.1rem', 
                color: '#a1a1aa',
                fontWeight: 500,
                letterSpacing: '0.02em'
              }}>
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ROI;
