import React from 'react';

const Services = () => {
  const services = [
    {
      title: "Business Automation Systems",
      desc: "Stop relying on humans for repetitive tasks. We build pipelines that automatically sync data, generate reports, and trigger actions."
    },
    {
      title: "MES / Operations Management",
      desc: "Digital dashboards for the shop floor. Track inventory, production rates, and machine uptime in real-time."
    },
    {
      title: "Surveillance AI",
      desc: "Upgrade your standard CCTV into an intelligent system that detects unauthorized access, safety hazards, and operational anomalies."
    },
    {
      title: "Custom Dashboards",
      desc: "A single pane of glass for your entire business. Make decisions based on real-time data, not guesswork."
    }
  ];

  return (
    <section id="services" style={{ padding: '8rem 0', backgroundColor: 'transparent', color: '#fff', position: 'relative', overflow: 'hidden' }}>
      
      {/* Ambient Background Smoke/Glow (Animated without interaction) */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '30%',
        width: '60vw',
        height: '60vw',
        maxWidth: '800px',
        maxHeight: '800px',
        background: 'radial-gradient(circle, rgba(0, 112, 243, 0.15) 0%, rgba(16, 185, 129, 0.05) 40%, rgba(0,0,0,0) 70%)',
        filter: 'blur(60px)',
        zIndex: 0,
        pointerEvents: 'none',
        animation: 'smoke 15s ease-in-out infinite alternate'
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1100px' }}>
        <h2 className="reveal" style={{ 
          fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', 
          fontWeight: 600, 
          letterSpacing: '-0.03em',
          marginBottom: '4rem',
          textAlign: 'center'
        }}>
          Our Expertise
        </h2>
        
        <div className="grid grid-cols-2 gap-md">
          {services.map((s, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 2) + 1}`} style={{ 
              padding: '3rem 2.5rem',
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderTop: '1px solid rgba(255, 255, 255, 0.15)',
              borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '24px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.02)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 30px 50px rgba(0, 112, 243, 0.1), inset 0 0 20px rgba(255, 255, 255, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.02)';
            }}
            >
              <div style={{ width: '50px', height: '4px', backgroundColor: '#0070f3', marginBottom: '2rem', borderRadius: '2px', boxShadow: '0 0 10px rgba(0, 112, 243, 0.5)' }}></div>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', fontWeight: 600, letterSpacing: '-0.02em' }}>{s.title}</h3>
              <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
