import React, { useCallback, useRef, useState } from 'react';

const ProblemCard = ({ problem, index }) => {
  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    e.currentTarget.style.setProperty('--glow-opacity', '1');
  }, []);

  const handleMouseLeave = useCallback((e) => {
    e.currentTarget.style.setProperty('--glow-opacity', '0');
    e.currentTarget.style.borderColor = '#27272a';
    e.currentTarget.style.boxShadow = 'none';
  }, []);

  return (
    <div className={`reveal reveal-delay-${(index % 3) + 1}`} style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute',
        top: '-5%',
        left: '-5%',
        width: '110%',
        height: '110%',
        background: 'radial-gradient(ellipse at center, rgba(0, 112, 243, 0.15) 0%, rgba(0,0,0,0) 70%)',
        filter: 'blur(20px)',
        zIndex: 0,
        pointerEvents: 'none',
        animation: `smoke ${8 + index * 2}s ease-in-out infinite`
      }}></div>

      <div
        style={{
          '--mx': '50%',
          '--my': '50%',
          '--glow-opacity': '0',
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '340px',
          padding: '2.5rem',
          backgroundColor: '#050505',
          border: '1px solid #27272a',
          borderRadius: '24px',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
          cursor: 'default',
          overflow: 'hidden'
        }}
        onMouseMove={(e) => {
          handleMouseMove(e);
          e.currentTarget.style.borderColor = 'rgba(0, 112, 243, 0.5)';
          e.currentTarget.style.boxShadow = '0 10px 40px -10px rgba(0, 112, 243, 0.2)';
        }}
        onMouseLeave={handleMouseLeave}
      >
        {/* Cursor spotlight glow inside card */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(300px circle at var(--mx) var(--my), rgba(0, 112, 243, 0.15), transparent 70%)',
          opacity: 'var(--glow-opacity)',
          transition: 'opacity 0.3s ease',
          pointerEvents: 'none',
          zIndex: 0
        }}></div>

        <div style={{
          width: '64px',
          height: '64px',
          backgroundColor: '#fff',
          color: '#000',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 'auto',
          position: 'relative',
          zIndex: 1
        }}>
          {problem.icon}
        </div>

        <div style={{ marginTop: '2rem', position: 'relative', zIndex: 1 }}>
          <h3 style={{
            fontSize: '1.75rem',
            fontWeight: 500,
            letterSpacing: '-0.02em',
            marginBottom: '0.75rem',
            color: '#fff'
          }}>
            {problem.title}
          </h3>
          <p style={{
            fontSize: '1.05rem',
            color: '#a1a1aa',
            lineHeight: 1.5
          }}>
            {problem.desc}
          </p>
        </div>
      </div>
    </div>
  );
};

const Problem = () => {
  const sectionRef = useRef(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, visible: false });

  const handleSectionMouseMove = useCallback((e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlow({ x, y, visible: true });
  }, []);

  const handleSectionMouseLeave = useCallback(() => {
    setGlow((prev) => ({ ...prev, visible: false }));
  }, []);

  const problems = [
    {
      title: "Manual Workload",
      desc: "Your team spends hours entering data into Excel or paper registers, leading to burnout and high costs.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="2 12 12 17 22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="2 17 12 22 22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "No Real-Time Tracking",
      desc: "You can't see what's happening on the shop floor until end-of-day reports are manually compiled.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3"/>
          <circle cx="12" cy="12" r="2" fill="currentColor"/>
          <path d="M12 12L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      title: "Errors & Inefficiency",
      desc: "Human errors in tracking inventory or production are silently costing your company lakhs every year.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 22S2 18 2 10V5l10-3 10 3v5c0 8-10 12-10 12z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 8v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
        </svg>
      )
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="problem"
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      style={{ padding: '6rem 0', backgroundColor: 'transparent', color: '#fff', position: 'relative', overflow: 'hidden' }}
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
        transition: 'opacity 0.3s ease',
        background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(0, 112, 243, 0.12) 0%, transparent 70%)`
      }}></div>
      <div className="container" style={{ maxWidth: '1200px', position: 'relative', zIndex: 1 }}>
        
        {/* Section Header */}
        <div className="text-center reveal" style={{ marginBottom: '5rem' }}>
          <h2 style={{ 
            fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', 
            fontWeight: 600, 
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
            color: '#fff'
          }}>
            The Hidden Costs of Traditional Operations.
          </h2>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#a1a1aa', 
            maxWidth: '800px', 
            margin: '0 auto',
            lineHeight: 1.5
          }}>
            If your business still relies on WhatsApp messages, Excel sheets, and paper trails, you are losing money every single day.
          </p>
        </div>
        
        {/* Cards Grid */}
        <div className="grid grid-cols-3 gap-md">
          {problems.map((p, i) => (
            <ProblemCard key={i} problem={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;
