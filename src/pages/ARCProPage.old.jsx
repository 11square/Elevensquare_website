import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ARCProPage = () => {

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
          .sticky-container {
            position: relative;
            min-height: 300vh;
          }
          .sticky-content {
            position: sticky;
            top: 20vh;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 4rem;
          }
          .pillar-card {
            background: linear-gradient(145deg, rgba(245, 158, 11, 0.05) 0%, rgba(245, 158, 11, 0.01) 100%);
            border: 1px solid rgba(255,255,255,0.05);
            border-radius: 24px;
            padding: 2.5rem;
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            backdrop-filter: blur(10px);
            opacity: 0.5;
            transform: scale(0.95);
          }
          .pillar-card.active-pillar {
            opacity: 1;
            transform: scale(1);
            border-color: rgba(245, 158, 11, 0.3);
            box-shadow: 0 20px 40px rgba(245, 158, 11, 0.1);
          }
          
          /* For the scroll-snap container if used, but sticking to intersection observer */
        `}
      </style>

      <div style={{ backgroundColor: '#09090b', color: '#f8fafc', overflowX: 'hidden', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />

        <main style={{ flex: 1, paddingTop: '120px' }}>
          
          {/* ─── Hero Section ─── */}
          <section style={{
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            padding: '4rem 1rem 0',
            overflow: 'hidden'
          }}>
            {/* Glowing orb background */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '70vw',
              height: '50vw',
              background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, transparent 60%)',
              filter: 'blur(100px)',
              pointerEvents: 'none',
              zIndex: 0
            }} />

            <div className="container reveal" style={{ position: 'relative', zIndex: 1, textAlign: 'center', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
              <div style={{
                display: 'inline-block',
                padding: '0.5rem 1.5rem',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: '100px',
                color: '#f59e0b',
                fontWeight: 600,
                letterSpacing: '2px',
                marginBottom: '2rem',
                textTransform: 'uppercase',
                fontSize: '0.85rem',
                background: 'rgba(245, 158, 11, 0.1)'
              }}>
                Interior Design ERP
              </div>
              <h1 style={{
                fontSize: 'clamp(3rem, 8vw, 7rem)',
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: '-0.04em',
                color: '#fff',
                marginBottom: '1.5rem'
              }}>
                <span className="reveal reveal-delay-1" style={{ display: 'block' }}>DESIGN. BUILD.</span>
                <span className="reveal reveal-delay-2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2vw', color: '#f59e0b' }}>
                  DELIVER.
                </span>
              </h1>
              <p className="reveal reveal-delay-3" style={{
                fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
                lineHeight: 1.6,
                color: '#d4d4d8',
                maxWidth: '800px',
                margin: '0 auto 3.5rem'
              }}>
                ARC Pro is the definitive operating system for interior design firms and architectural studios. From initial 3D concepting and BOQ generation to on-site workforce tracking and multi-party procurement, orchestrate everything in one premium environment.
              </p>

              <div className="reveal reveal-delay-3">
                <a href="#request-demo" style={{
                  backgroundColor: '#f59e0b',
                  color: '#000',
                  padding: '1.2rem 3rem',
                  borderRadius: '100px',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.3s ease',
                  border: 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(245, 158, 11, 0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  Experience ARC Pro <span style={{ fontSize: '1.2rem' }}>→</span>
                </a>
              </div>
            </div>
          </section>

          {/* ─── Hero Image Showcase ─── */}
          <section className="reveal" style={{ padding: '0 1rem 8rem', position: 'relative', zIndex: 2 }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <div style={{
                borderRadius: '24px',
                padding: '16px',
                background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)',
                boxShadow: '0 40px 80px rgba(0,0,0,0.8)',
                position: 'relative'
              }}>
                <img src="/src/assets/arc_dashboard_web.png" alt="ARC Pro Web Dashboard" style={{ width: '100%', borderRadius: '12px', display: 'block' }} />
              </div>
            </div>
          </section>

          {/* ─── Why It Stands Out ─── */}
          <section className="reveal" style={{ padding: '2rem 1rem 6rem' }}>
            <div className="container" style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
               <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem' }}>Why It Stands Out</h2>
               <p style={{ fontSize: '1.35rem', color: '#d4d4d8', lineHeight: 1.6 }}>
                 ARC Pro is <strong>not a generic task tracker</strong>. It is purpose-built for interior execution workflows, strictly including design-to-production steps such as masking, cutting list generation, quality checks, and handover. That domain-specific depth makes it practical for real operations, not just simple reporting.
               </p>
            </div>
          </section>

          {/* ─── What ARC Pro Delivers ─── */}
          <section className="reveal" style={{ padding: '6rem 1rem', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr', gap: '4rem', alignItems: 'center' }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 800, color: '#fff', lineHeight: 1.1, marginBottom: '1.5rem' }}>What ARC Pro Delivers</h2>
                <p style={{ color: '#a1a1aa', fontSize: '1.2rem', lineHeight: 1.6, maxWidth: '800px', margin: '0 auto' }}>Instead of juggling spreadsheets, chats, and separate tools, your team can run operations through a single system across web and mobile.</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                <div className="reveal" style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.1)' }}>
                  <div style={{ color: '#f59e0b', fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
                  <h4 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Faster Turnaround</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.5 }}>Through highly structured and automated routing workflows.</p>
                </div>
                <div className="reveal reveal-delay-1" style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.1)' }}>
                  <div style={{ color: '#f59e0b', fontSize: '2rem', marginBottom: '1rem' }}>🤝</div>
                  <h4 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Better Coordination</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.5 }}>Uniting design, procurement, site, and finance teams.</p>
                </div>
                <div className="reveal reveal-delay-2" style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.1)' }}>
                  <div style={{ color: '#f59e0b', fontSize: '2rem', marginBottom: '1rem' }}>🛡️</div>
                  <h4 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Reduced Errors</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.5 }}>Enforced by role-based access and precise process controls.</p>
                </div>
                <div className="reveal" style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.1)' }}>
                  <div style={{ color: '#f59e0b', fontSize: '2rem', marginBottom: '1rem' }}>💰</div>
                  <h4 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Improved Cash Flow</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.5 }}>With connected quotes, invoices, receipts, and trackers.</p>
                </div>
                <div className="reveal reveal-delay-1" style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.1)' }}>
                  <div style={{ color: '#f59e0b', fontSize: '2rem', marginBottom: '1rem' }}>⭐</div>
                  <h4 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Higher Client Trust</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.5 }}>Delivered through proactive communication and transparency.</p>
                </div>
                <div className="reveal reveal-delay-2" style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.1)' }}>
                  <div style={{ color: '#f59e0b', fontSize: '2rem', marginBottom: '1rem' }}>🚀</div>
                  <h4 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Scalable OS</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.5 }}>A complete operating system for growing interior businesses.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ─── Who Uses ARC Pro ─── */}
          <section className="reveal" style={{ padding: '8rem 1rem' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 800, color: '#fff', marginBottom: '4rem', lineHeight: 1.1 }}>
                Who Uses ARC Pro
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
                <div style={{ padding: '2rem', borderBottom: '2px solid #f59e0b', background: 'rgba(255,255,255,0.02)', borderRadius: '12px 12px 0 0' }}>
                  <h4 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Admins</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.1rem' }}>For overall control, master data management, and financial governance.</p>
                </div>
                <div style={{ padding: '2rem', borderBottom: '2px solid #f59e0b', background: 'rgba(255,255,255,0.02)', borderRadius: '12px 12px 0 0' }}>
                  <h4 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Managers</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.1rem' }}>For high-level project planning, approvals, and execution oversight.</p>
                </div>
                <div style={{ padding: '2rem', borderBottom: '2px solid #f59e0b', background: 'rgba(255,255,255,0.02)', borderRadius: '12px 12px 0 0' }}>
                  <h4 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Supervisors</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.1rem' }}>For daily site orchestration, material handling, and team coordination.</p>
                </div>
                <div style={{ padding: '2rem', borderBottom: '2px solid #f59e0b', background: 'rgba(255,255,255,0.02)', borderRadius: '12px 12px 0 0' }}>
                  <h4 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Clients</h4>
                  <p style={{ color: '#a1a1aa', fontSize: '1.1rem' }}>For transparent project timelines, approvals, and clear billing visibility.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ─── End-to-End Features Grid ─── */}
          <section className="reveal" style={{ padding: '8rem 1rem', borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: '#000' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 800, color: '#fff', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                  End-to-End Orchestration
                </h2>
                <p style={{ fontSize: '1.2rem', color: '#a1a1aa', maxWidth: '700px', margin: '0 auto' }}>
                  From the first lead capture to the final payment, ARC Pro handles the entire project lifecycle seamlessly for interior design and construction.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2rem'
              }}>
                {/* 1 */}
                <div className="reveal" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Dashboards & Reporting</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Role-based landing pages</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>KPI reporting for projects & finance</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Comprehensive operational summaries</li>
                  </ul>
                </div>

                {/* 2 */}
                <div className="reveal reveal-delay-1" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Project Management</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Task, subtask & timeline tracking</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Team-related project workflows</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Phase-based execution modules</li>
                  </ul>
                </div>

                {/* 3 */}
                <div className="reveal reveal-delay-2" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Design Collaboration</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Design versioning & annotations</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Revision & approval workflows</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Direct masking integration</li>
                  </ul>
                </div>

                {/* 4 */}
                <div className="reveal" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Production Modules</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Masking & Cutting lists</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Quality check & handover pipelines</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>End-to-end production routing</li>
                  </ul>
                </div>

                {/* 5 */}
                <div className="reveal reveal-delay-1" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>CRM & Sales</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Leads capturing & activity logs</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Lead-to-project conversion</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Dedicated sales pipeline</li>
                  </ul>
                </div>

                {/* 6 */}
                <div className="reveal reveal-delay-2" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Billing & Finance</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Quotation & Invoice templates</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Client billing visibility</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Bank accounts & payment requests</li>
                  </ul>
                </div>

                {/* 7 */}
                <div className="reveal" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>BOQ System</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Automated BOQ generation</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>BOQ master library</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Pre-configured templates</li>
                  </ul>
                </div>

                {/* 8 */}
                <div className="reveal reveal-delay-1" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Materials & Logistics</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Real-time material stock tracking</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Dispatch detail workflows</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Transport module pages</li>
                  </ul>
                </div>

                {/* 9 */}
                <div className="reveal reveal-delay-2" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Vendors & Procurement</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Vendors directory & profiles</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Supplier purchase orders</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Subcontractor assignment</li>
                  </ul>
                </div>

                {/* 10 */}
                <div className="reveal" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Workforce & HR</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Staff & labour attendance</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Timesheets & payroll settings</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Worker-task assignment</li>
                  </ul>
                </div>

                {/* 11 */}
                <div className="reveal reveal-delay-1" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Communication</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Real-time Socket.io chat</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>To-do registries & unread tracking</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Extensive activity logging</li>
                  </ul>
                </div>

                {/* 12 */}
                <div className="reveal reveal-delay-2" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '1rem' }}>✦</div>
                  <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Reports & Analytics</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.8 }}>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Financial & project reporting</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>Web & mobile dashboards</li>
                    <li><span style={{ color: '#f59e0b', marginRight: '8px' }}>✓</span>PDF & spreadsheet exports</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ─── The Three Pillars Sticky Scroll ─── */}
          <section style={{ padding: '8rem 1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', marginBottom: '6rem' }}>
               <h2 className="reveal" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                  The Omnichannel Architecture
               </h2>
               <p className="reveal" style={{ fontSize: '1.25rem', color: '#a1a1aa', marginTop: '1.5rem', maxWidth: '700px', margin: '1.5rem auto 0' }}>
                  A unified ecosystem designed for the modern studio—whether you are at your desk, on the road, or managing finances.
               </p>
            </div>

            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
              {/* Feature 1 */}
              <div className="reveal split-grid" style={{ marginBottom: '10rem' }}>
                <div className="stack-order-1">
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>01 / Web Platform</div>
                  <h3 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem' }}>The Studio Command Center</h3>
                  <p style={{ fontSize: '1.15rem', color: '#a1a1aa', lineHeight: 1.6, marginBottom: '2rem' }}>
                    Access high-fidelity architectural timelines, collaborate on CAD rendering feedback, and oversee total project health in an interface that looks as good as the spaces you design.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#d4d4d8', fontSize: '1.1rem', lineHeight: 2 }}>
                    <li>✓ Interactive Gannt charts for site scheduling</li>
                    <li>✓ Client portal for milestone approvals</li>
                    <li>✓ Multi-layered permission environments</li>
                  </ul>
                </div>
                <div className="stack-order-2" style={{ perspective: '1000px' }}>
                  <img src="/src/assets/arc_dashboard_web.png" alt="Command Center" style={{ width: '100%', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', transform: 'rotateY(-5deg) scale(1.05)' }} />
                </div>
              </div>

              {/* Feature 2 */}
              <div className="reveal split-grid" style={{ marginBottom: '10rem' }}>
                <div className="stack-order-2">
                  <img src="/src/assets/arc_mobile_app.png" alt="Mobile Fleet App" style={{ width: '80%', maxWidth: '400px', margin: '0 auto', display: 'block', borderRadius: '24px', boxShadow: '0 30px 60px rgba(245,158,11,0.2)' }} />
                </div>
                <div className="stack-order-1">
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>02 / Mobile App</div>
                  <h3 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem' }}>On-Site Supervisor Fleet</h3>
                  <p style={{ fontSize: '1.15rem', color: '#a1a1aa', lineHeight: 1.6, marginBottom: '2rem' }}>
                    Put the power of ARC Pro in the hands of your site supervisors. Built with Flutter for flawless native performance on iOS and Android. Labor tracking has never been easier.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#d4d4d8', fontSize: '1.1rem', lineHeight: 2 }}>
                    <li>✓ Geofenced labor check-ins</li>
                    <li>✓ Real-time progress photo uploads</li>
                    <li>✓ Instant issue reporting & resolution</li>
                  </ul>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="reveal split-grid">
                <div className="stack-order-1">
                  <div style={{ color: '#f59e0b', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>03 / Procurement Engine</div>
                  <h3 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem' }}>BOQ & Finance Orchestration</h3>
                  <p style={{ fontSize: '1.15rem', color: '#a1a1aa', lineHeight: 1.6, marginBottom: '2rem' }}>
                    Generate complex Bills of Quantity with a single click. Manage multi-vendor procurement pipelines, automatically matching POs with site deliveries and vendor invoices to maintain airtight margins.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#d4d4d8', fontSize: '1.1rem', lineHeight: 2 }}>
                    <li>✓ Dynamic material cost calculations</li>
                    <li>✓ Vendor bid management portal</li>
                    <li>✓ Live profitability dashboard</li>
                  </ul>
                </div>
                <div className="stack-order-2">
                  <img src="/src/assets/arc_boq_finance.png" alt="BOQ Finance Dashboard" style={{ width: '100%', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
                </div>
              </div>

            </div>
          </section>

          {/* ─── Final CTA ─── */}
          <section className="reveal" style={{ padding: '8rem 1rem', background: '#000', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
            <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800, color: '#fff', marginBottom: '1.5rem' }}>
                Ready to elevate your studio?
              </h2>
              <p style={{ fontSize: '1.25rem', color: '#a1a1aa', marginBottom: '3rem' }}>
                Join the visionary firms standardizing their operations on ARC Pro.
              </p>
              <Link to="/contact" style={{
                backgroundColor: '#f59e0b',
                color: '#000',
                padding: '1.2rem 3rem',
                borderRadius: '100px',
                fontWeight: 700,
                fontSize: '1.1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                textDecoration: 'none',
              }}>
                Contact Sales
              </Link>
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </>
  );
};

export default ARCProPage;
