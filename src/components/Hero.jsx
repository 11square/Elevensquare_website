import React from 'react';
import ProcessorBackground from './ProcessorBackground';

const Hero = () => {
  return (
    <section style={{ 
      paddingTop: '8rem', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      backgroundColor: 'transparent',
      color: '#fff',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* Processor Background scoped only to Hero */}
      <ProcessorBackground />

      <div className="container flex-col items-center text-center animate-fade-up" style={{ zIndex: 1, maxWidth: '900px', marginBottom: '4rem' }}>
        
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
          <a href="#contact" style={{ 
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
          </a>
          <button style={{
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
          </button>
        </div>
      </div>

      {/* Dashboard Mockup */}
      <div style={{ 
        width: '100%', 
        maxWidth: '1200px', 
        padding: '0 1rem',
        zIndex: 1,
        position: 'relative'
      }}>
        {/* Lower Glow */}
        <div style={{ position: 'absolute', bottom: '-20%', left: '50%', transform: 'translateX(-50%)', width: '60vw', height: '400px', background: 'radial-gradient(ellipse at bottom, rgba(0, 112, 243, 0.4) 0%, rgba(0,0,0,0) 70%)', zIndex: -1, pointerEvents: 'none' }}></div>
        
        <div style={{ 
          backgroundColor: '#09090b', 
          border: '1px solid #27272a', 
          borderRadius: '16px 16px 0 0', 
          borderBottom: 'none',
          boxShadow: '0 -20px 60px rgba(0, 112, 243, 0.1)',
          display: 'flex',
          overflow: 'hidden',
          minHeight: '500px'
        }}>
          {/* Sidebar */}
          <div style={{ width: '240px', borderRight: '1px solid #27272a', padding: '1.5rem 1rem', display: 'none', '@media(min-width: 768px)': { display: 'block' } }}>
             <div style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '2rem', paddingLeft: '0.5rem' }}>ELEVENSQUARE</div>
             <div style={{ fontSize: '0.7rem', color: '#71717a', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '1rem', paddingLeft: '0.5rem' }}>MAIN</div>
             <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {['Overview', 'Leaderboard', 'Spreadsheets', 'Administration', 'Sales', 'Schedule'].map((item, i) => (
                   <li key={i} style={{ padding: '0.5rem', borderRadius: '8px', backgroundColor: i === 0 ? 'rgba(255,255,255,0.05)' : 'transparent', color: i === 0 ? '#fff' : '#a1a1aa', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '16px', height: '16px', border: '1px solid currentColor', borderRadius: '4px' }}></div>
                      {item}
                   </li>
                ))}
             </ul>
          </div>
          
          {/* Main Content Area */}
          <div style={{ flex: 1, padding: '2rem' }}>
             {/* Header */}
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                   <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Overview</h2>
                   <span style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>Show: <strong style={{ color: '#fff' }}>All Projects ▼</strong></span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                   <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#27272a' }}></div>
                   <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Elevensquare Admin</div>
                      <div style={{ fontSize: '0.7rem', color: '#a1a1aa' }}>Marketing Administrator</div>
                   </div>
                   <button style={{ backgroundColor: '#0070f3', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600, marginLeft: '1rem' }}>
                      Generate Report
                   </button>
                </div>
             </div>
             
             {/* Stats Cards */}
             <div className="grid grid-cols-4 gap-md" style={{ marginBottom: '3rem' }}>
                {[
                   { label: 'Savings', value: '₹1.5L', change: '+2.5%', isPos: true },
                   { label: 'Efficiency', value: '85%', change: '+12%', isPos: true },
                   { label: 'Downtime', value: '1.2h', change: '-45%', isPos: true },
                   { label: 'ROI', value: '320%', change: '+15%', isPos: true }
                ].map((stat, i) => (
                   <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <div style={{ fontSize: '0.85rem', color: '#a1a1aa', fontWeight: 500 }}>{stat.label}</div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                         <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{stat.value}</div>
                         <div style={{ fontSize: '0.75rem', color: stat.isPos ? '#10b981' : '#ef4444', fontWeight: 600 }}>{stat.change} ↑</div>
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#71717a' }}>Compared to last month</div>
                   </div>
                ))}
             </div>
             
             {/* Chart Area */}
             <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                   <div style={{ fontSize: '1rem', fontWeight: 600 }}>Performance Metrics</div>
                   <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#a1a1aa' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0070f3' }}></div> Automation</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></div> Manual</span>
                   </div>
                </div>
                
                {/* CSS Chart Representation */}
                <div style={{ height: '200px', position: 'relative', borderBottom: '1px solid #27272a' }}>
                   {/* Grid lines */}
                   <div style={{ position: 'absolute', top: '0', width: '100%', borderTop: '1px dashed #27272a' }}></div>
                   <div style={{ position: 'absolute', top: '50%', width: '100%', borderTop: '1px dashed #27272a' }}></div>
                   
                   {/* Abstract Wavy Lines (using SVG) */}
                   <svg width="100%" height="100%" viewBox="0 0 800 200" preserveAspectRatio="none" style={{ position: 'absolute', top: 0, left: 0 }}>
                      <path d="M0,150 C100,100 200,180 300,100 C400,20 500,160 600,80 C700,0 800,100 800,100" fill="none" stroke="#0070f3" strokeWidth="4" />
                      <path d="M0,180 C150,150 250,190 350,160 C450,130 550,180 650,140 C750,100 800,160 800,160" fill="none" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
                   </svg>
                   
                   {/* Data Points */}
                   <div style={{ position: 'absolute', top: '100px', left: '300px', width: '12px', height: '12px', backgroundColor: '#0070f3', borderRadius: '50%', border: '2px solid #09090b', boxShadow: '0 0 10px #0070f3' }}></div>
                   <div style={{ position: 'absolute', top: '80px', left: '600px', width: '12px', height: '12px', backgroundColor: '#0070f3', borderRadius: '50%', border: '2px solid #09090b', boxShadow: '0 0 10px #0070f3' }}></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
