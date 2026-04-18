import React from 'react';

const Problem = () => {
  const problems = [
    {
      title: "Manual Workload",
      desc: "Your team spends hours entering data into Excel or paper registers, leading to burnout and high costs.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22S2 18 2 10V5l10-3 10 3v5c0 8-10 12-10 12z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 8v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
        </svg>
      )
    }
  ];

  return (
    <section id="problem" style={{ padding: '6rem 0', backgroundColor: 'transparent', color: '#fff' }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {problems.map((p, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 3) + 1}`} style={{ position: 'relative' }}>
              {/* Smoke Effect Behind Card */}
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
                animation: `smoke ${8 + i * 2}s ease-in-out infinite`
              }}></div>
              
              <div style={{ 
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
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 112, 243, 0.5)';
                e.currentTarget.style.boxShadow = '0 10px 40px -10px rgba(0, 112, 243, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#27272a';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
              
              {/* Top Icon Badge */}
              <div style={{ 
                width: '64px', 
                height: '64px', 
                backgroundColor: '#fff', 
                color: '#000', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: 'auto' // pushes the text to the bottom
              }}>
                {p.icon}
              </div>

              {/* Bottom Text Content */}
              <div style={{ marginTop: '2rem' }}>
                <h3 style={{ 
                  fontSize: '1.75rem', 
                  fontWeight: 500, 
                  letterSpacing: '-0.02em',
                  marginBottom: '0.75rem',
                  color: '#fff'
                }}>
                  {p.title}
                </h3>
                <p style={{ 
                  fontSize: '1.05rem', 
                  color: '#a1a1aa', 
                  lineHeight: 1.5
                }}>
                  {p.desc}
                </p>
              </div>

            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;
