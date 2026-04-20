import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MESPro = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { 
        if (entry.isIntersecting) entry.target.classList.add('active'); 
      });
    }, { threshold: 0.15 });
    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => observer.observe(el));
    return () => els.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <>
      <style>
        {`
          .split-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
          }
          @media (max-width: 900px) {
            .split-grid {
              grid-template-columns: 1fr;
              gap: 2.5rem;
            }
            .stack-order-1 { order: 1; }
            .stack-order-2 { order: 2; }
          }
        `}
      </style>

      <div style={{ backgroundColor: '#09090b', color: '#f8fafc', overflowX: 'hidden', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />

        <main style={{ flex: 1, paddingTop: '120px' }}>
          
          {/* ─── Hero Section (Massive Typography) ─── */}
          <section style={{
            minHeight: '70vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            padding: '4rem 1rem 0'
          }}>
            {/* Subtle background glow */}
            <div style={{
              position: 'absolute',
              top: '40%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '80vw',
              height: '50vw',
              background: 'radial-gradient(circle, rgba(0, 112, 243, 0.15) 0%, transparent 60%)',
              filter: 'blur(100px)',
              pointerEvents: 'none',
              zIndex: 0
            }} />

            <div className="container reveal" style={{ position: 'relative', zIndex: 1, textAlign: 'center', width: '100%' }}>
              <h1 style={{
                fontSize: 'clamp(3rem, 10vw, 10rem)',
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                textTransform: 'uppercase',
                color: '#fff',
                margin: '0 auto'
              }}>
                <span className="reveal reveal-delay-1" style={{ display: 'block' }}>A COMPLETELY</span>
                <span className="reveal reveal-delay-2" style={{ display: 'block' }}>REIMAGINED</span>
                <span className="reveal reveal-delay-3" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2vw' }}>
                  <span style={{ 
                    display: 'inline-block', 
                    width: 'clamp(60px, 15vw, 160px)', 
                    height: 'clamp(40px, 10vw, 100px)', 
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.3))', 
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '100px',
                    verticalAlign: 'middle',
                    boxShadow: '0 10px 30px rgba(0, 112, 243, 0.2)'
                  }} />
                  MES
                </span>
              </h1>
            </div>
          </section>

          {/* ─── Description Section ─── */}
          <section className="reveal" style={{ padding: '6rem 1rem 8rem', textAlign: 'center' }}>
            <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
              <p style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)',
                lineHeight: 1.6,
                color: '#d4d4d8',
                fontWeight: 400,
                marginBottom: '3.5rem'
              }}>
                MES Pro is built from the ground up to handle complex manufacturing arrangements, multi-entity operations, and global scale—whether you're managing raw inventory, project-based production, multi-party suppliers, or full-scale dispatch. Unlike legacy systems or patchwork solutions, MES Pro consolidates disconnected floor and operations systems into one platform.
              </p>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                <a href="#demo" style={{
                  backgroundColor: '#0070f3',
                  color: '#fff',
                  padding: '1rem 2.5rem',
                  borderRadius: '100px',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s',
                  border: 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 112, 243, 0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  Try MES Pro <span style={{ fontSize: '1.2rem' }}>→</span>
                </a>
                <a href="#features" style={{
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  textDecoration: 'underline',
                  textUnderlineOffset: '6px',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#0070f3'}
                onMouseLeave={e => e.currentTarget.style.color = '#fff'}
                >
                  About
                </a>
              </div>
            </div>
          </section>

          {/* ─── Transition Section ─── */}
          <section id="features" className="reveal" style={{ 
            padding: '8rem 1rem', 
            backgroundColor: '#050505', 
            borderTop: '1px solid rgba(255,255,255,0.05)', 
            borderBottom: '1px solid rgba(255,255,255,0.05)' 
          }}>
            <div className="container" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
              <div style={{ display: 'inline-block', width: '2px', height: '60px', backgroundColor: '#0070f3', marginBottom: '2rem' }} />
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 700, color: '#fff', marginBottom: '1.5rem', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                Manufacturing command, fully centralized.
              </h2>
              <p style={{ fontSize: '1.25rem', color: '#a1a1aa', lineHeight: 1.6 }}>
                Experience the fastest way to orchestrate thousands of manufacturing jobs simultaneously. Unifying your floor teams, suppliers, and sales pipelines without the traditional ERP bottlenecks.
              </p>
            </div>
          </section>

          {/* ─── Feature Split Cards ─── */}
          <section style={{ padding: '8rem 0' }}>
            
            {/* Feature 1 */}
            <div className="container reveal split-grid" style={{ maxWidth: '1200px', margin: '0 auto 10rem' }}>
              <div className="stack-order-1" style={{ maxWidth: '500px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <span style={{ color: '#ef4444', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '2px' }}>▲ 01</span>
                </div>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                  Order to Output
                </h2>
                <p style={{ fontSize: '1.2rem', color: '#a1a1aa', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                  Handle complex production arrangements—dynamic Bill of Materials, job scheduling, capacity planning, multiple factory routing, and custom fabrication terms—all in one visual workspace.
                </p>
                <a href="#demo" style={{
                  backgroundColor: '#ef4444',
                  color: '#fff',
                  padding: '0.9rem 2.2rem',
                  borderRadius: '100px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(239, 68, 68, 0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  Learn More <span>→</span>
                </a>
              </div>
              
              <div className="reveal reveal-delay-2 stack-order-2" style={{
                borderRadius: '24px',
                padding: '20px',
                background: 'linear-gradient(145deg, rgba(239, 68, 68, 0.1) 0%, rgba(239, 68, 68, 0.01) 100%)',
                position: 'relative'
              }}>
                <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}>
                  <img src="/src/assets/mes_dashboard_hero.png" alt="MES Dashboard Interface" style={{ width: '100%', display: 'block' }} />
                </div>
                {/* Backlight */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '70%', height: '70%', background: '#ef4444', filter: 'blur(120px)', opacity: 0.15, zIndex: -1 }} />
              </div>
            </div>

            {/* Feature 2 (Reversed) */}
            <div className="container reveal split-grid" style={{ maxWidth: '1200px', margin: '0 auto' }}>
              
              <div className="reveal reveal-delay-2 stack-order-2" style={{
                borderRadius: '24px',
                padding: '20px',
                background: 'linear-gradient(145deg, rgba(56, 189, 248, 0.1) 0%, rgba(56, 189, 248, 0.01) 100%)',
                position: 'relative'
              }}>
                <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}>
                  <img src="/src/assets/mes_inventory_view.png" alt="Inventory and Operations" style={{ width: '100%', display: 'block', filter: 'brightness(1.1)' }} />
                </div>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '70%', height: '70%', background: '#38bdf8', filter: 'blur(120px)', opacity: 0.15, zIndex: -1 }} />
              </div>

              <div className="stack-order-1" style={{ maxWidth: '500px', margin: '0 0 0 auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <span style={{ color: '#38bdf8', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '2px' }}>▲ 02</span>
                </div>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                  Live Inventory
                </h2>
                <p style={{ fontSize: '1.2rem', color: '#a1a1aa', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                  Track raw materials, machine maintenance parts, and finished goods across multiple warehouse locations. Leverage predictive restock alerts and zero-downtime auditing.
                </p>
                <a href="#demo" style={{
                  backgroundColor: '#38bdf8',
                  color: '#fff',
                  padding: '0.9rem 2.2rem',
                  borderRadius: '100px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(56, 189, 248, 0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  Learn More <span>→</span>
                </a>
              </div>
              
            </div>

          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default MESPro;
