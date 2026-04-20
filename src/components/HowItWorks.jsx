import React, { useRef, useState, useCallback } from 'react';

const HowItWorks = () => {
  const sectionRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, visible: false });

  const handleMouseMove = useCallback((e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, visible: true });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setSpot((prev) => ({ ...prev, visible: false }));
  }, []);

  const steps = [
    {
      num: "01",
      title: "Analyze & Blueprint",
      desc: "We dive deep into your current operations to find the bottlenecks costing you money."
    },
    {
      num: "02",
      title: "Design & Build",
      desc: "Our engineers build custom software and AI models specifically for your unique workflow."
    },
    {
      num: "03",
      title: "Deploy & Scale",
      desc: "We train your team, deploy the system, and provide ongoing support as you scale."
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Cursor spotlight that reveals the numbers */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: spot.visible ? 1 : 0,
        transition: 'opacity 0.3s ease',
        background: `radial-gradient(400px circle at ${spot.x}% ${spot.y}%, rgba(255, 255, 255, 0.04) 0%, transparent 70%)`
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h2 className="heading-lg text-center reveal" style={{ marginBottom: '4rem' }}>How We Transform Your Business</h2>
        <div className="grid grid-cols-3 gap-lg">
          {steps.map((step, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 3) + 1}`} style={{ position: 'relative' }}>
              <div style={{
                fontSize: '8rem',
                fontWeight: 800,
                position: 'absolute',
                top: '-50px',
                left: '-10px',
                zIndex: 0,
                color: 'transparent',
                WebkitTextStroke: '1px rgba(255,255,255,0.03)',
                background: `radial-gradient(300px circle at calc(${spot.x}vw - 100%) calc(${spot.y}vh - 100%), rgba(255,255,255,0.15), rgba(255,255,255,0.02) 60%)`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                transition: 'opacity 0.3s',
                opacity: spot.visible ? 1 : 0.3,
                lineHeight: 1,
                userSelect: 'none'
              }}>
                {step.num}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>{step.title}</h3>
              <p style={{ color: 'var(--color-text-muted)', position: 'relative', zIndex: 1 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
