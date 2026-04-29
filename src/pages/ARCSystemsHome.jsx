import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useInView,
} from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/SiteFooter';
import ProcessorBackground from '../components/ProcessorBackground';

/* ─────────── Reusable motion primitives ─────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: i * 0.1,
      ease: [0.165, 0.84, 0.44, 1],
    },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.165, 0.84, 0.44, 1] } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.165, 0.84, 0.44, 1] } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  show: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      delay: i * 0.08,
      ease: [0.165, 0.84, 0.44, 1],
    },
  }),
};

const containerStagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

/* ─────────── Animated Card wrapper ─────────── */

const MotionCard = ({ children, variant = fadeUp, custom = 0, style, accent = '#60a5fa' }) => (
  <motion.div
    variants={variant}
    custom={custom}
    whileHover={{
      y: -8,
      boxShadow: `0 25px 50px -12px ${accent}33`,
      borderColor: `${accent}66`,
      transition: { duration: 0.3, ease: 'easeOut' },
    }}
    style={{
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '16px',
      padding: '2rem',
      ...style,
    }}
  >
    {children}
  </motion.div>
);

/* ─────────── Section wrapper that triggers stagger on view ─────────── */

const Section = ({ children, className, style }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      ref={ref}
      className={className}
      style={style}
      variants={containerStagger}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
    >
      {children}
    </motion.section>
  );
};

/* ─────────── Page ─────────── */

const ARCSystemsHome = () => {
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);
  const heroGlowY = useTransform(heroProgress, [0, 1], [0, 100]);
  const heroGlowScale = useTransform(heroProgress, [0, 1], [1, 1.4]);

  // pointer-driven tilt for hero glow
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useTransform(my, [-200, 200], [10, -10]);
  const tiltY = useTransform(mx, [-200, 200], [-10, 10]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <style>{`
        .arc-progress-bar {
          position: fixed; top: 0; left: 0; right: 0; height: 3px; transform-origin: 0%;
          background: linear-gradient(90deg, #60a5fa, #f59e0b, #10b981);
          z-index: 9999; box-shadow: 0 0 12px rgba(96,165,250,0.5);
        }

        .sec-hero { background:
          radial-gradient(ellipse at 50% 10%, rgba(0,112,243,0.18) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 90%, rgba(124,58,237,0.12) 0%, transparent 55%); }

        .sec-products { background:
          linear-gradient(90deg, rgba(245,158,11,0.06) 0%, transparent 35%, transparent 65%, rgba(16,185,129,0.06) 100%),
          linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0.85));
          position: relative; }
        .sec-products::before { content:""; position:absolute; inset:0; pointer-events:none; opacity:.35;
          background-image: linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
          -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%); }

        .sec-philosophy { background:
          radial-gradient(circle at 50% 50%, rgba(96,165,250,0.10) 0%, transparent 60%),
          linear-gradient(180deg, rgba(15,23,42,0.55), rgba(15,23,42,0.7));
          position: relative; }
        .sec-philosophy::before { content:""; position:absolute; inset:0; pointer-events:none; opacity:.45;
          background-image: radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px);
          background-size: 24px 24px;
          mask-image: radial-gradient(ellipse at center, #000 20%, transparent 70%);
          -webkit-mask-image: radial-gradient(ellipse at center, #000 20%, transparent 70%); }

        .sec-beyond { background:
          linear-gradient(135deg, rgba(99,102,241,0.12) 0%, transparent 50%),
          linear-gradient(315deg, rgba(236,72,153,0.08) 0%, transparent 55%),
          linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0.8));
          position: relative; }
        .sec-beyond::before { content:""; position:absolute; inset:0; pointer-events:none; opacity:.18;
          background: repeating-linear-gradient(45deg, rgba(255,255,255,.05) 0 1px, transparent 1px 22px); }

        .sec-process { background: linear-gradient(180deg, rgba(2,6,23,0.55) 0%, rgba(2,6,23,0.75) 100%);
          position: relative; }
        .sec-process::before { content:""; position:absolute; left:50%; top:14%; bottom:14%; width:2px; transform:translateX(-50%);
          background: linear-gradient(180deg, transparent, rgba(96,165,250,.5) 20%, rgba(245,158,11,.5) 50%, rgba(16,185,129,.5) 80%, transparent);
          pointer-events:none; }
        @media (max-width: 900px) { .sec-process::before { display:none; } }

        @keyframes meshShift {
          0%,100% { background-position: 0% 0%, 100% 0%, 50% 100%; }
          50% { background-position: 100% 50%, 0% 80%, 80% 20%; }
        }
        .sec-cta { background:
          radial-gradient(circle at 20% 20%, rgba(0,112,243,.25) 0%, transparent 40%),
          radial-gradient(circle at 80% 30%, rgba(245,158,11,.18) 0%, transparent 45%),
          radial-gradient(circle at 50% 90%, rgba(16,185,129,.18) 0%, transparent 45%), #000;
          background-size: 200% 200%, 200% 200%, 200% 200%, auto;
          animation: meshShift 18s ease-in-out infinite; }

        .sec-products > *, .sec-philosophy > *, .sec-beyond > *,
        .sec-process > *, .sec-cta > *, .sec-hero > * { position: relative; z-index: 1; }
      `}</style>

      {/* Scroll progress bar (framer-motion) */}
      <motion.div className="arc-progress-bar" style={{ scaleX: progressScaleX }} />

      {/* Fixed neural-network background for entire page */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          background: '#000',
        }}
      >
        <ProcessorBackground />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 100%)',
          }}
        />
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          color: '#f8fafc',
          overflowX: 'hidden',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Navbar />

        <main style={{ flex: 1 }}>
          {/* ─── Hero ─── */}
          <section
            ref={heroRef}
            className="sec-hero"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set(e.clientX - r.left - r.width / 2);
              my.set(e.clientY - r.top - r.height / 2);
            }}
            style={{
              minHeight: '100vh',
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              padding: '4rem 1rem',
              overflow: 'hidden',
            }}
          >
            <motion.div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '70vw',
                height: '50vw',
                background:
                  'radial-gradient(circle, rgba(0, 112, 243, 0.15) 0%, transparent 60%)',
                filter: 'blur(100px)',
                pointerEvents: 'none',
                x: '-50%',
                y: heroGlowY,
                translateY: '-50%',
                scale: heroGlowScale,
                rotateX: tiltX,
                rotateY: tiltY,
              }}
            />

            <motion.div
              variants={containerStagger}
              initial="hidden"
              animate="show"
              style={{
                position: 'relative',
                zIndex: 1,
                textAlign: 'center',
                maxWidth: '1100px',
                margin: '0 auto',
                y: heroY,
                opacity: heroOpacity,
              }}
              className="container"
            >
              <motion.div
                variants={fadeUp}
                style={{
                  display: 'inline-block',
                  padding: '0.5rem 1.5rem',
                  border: '1px solid rgba(0, 112, 243, 0.3)',
                  borderRadius: '100px',
                  color: '#60a5fa',
                  fontWeight: 600,
                  letterSpacing: '2px',
                  marginBottom: '2rem',
                  textTransform: 'uppercase',
                  fontSize: '0.85rem',
                  background: 'rgba(0, 112, 243, 0.08)',
                }}
              >
                ARC PRO Systems
              </motion.div>

              <motion.h1
                variants={fadeUp}
                style={{
                  fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                  color: '#fff',
                  marginBottom: '1.5rem',
                }}
              >
                Built for Businesses That{' '}
                <motion.span
                  initial={{ backgroundSize: '0% 100%' }}
                  animate={{ backgroundSize: '100% 100%' }}
                  transition={{ delay: 0.6, duration: 0.9, ease: 'easeOut' }}
                  style={{
                    color: '#60a5fa',
                    backgroundImage: 'linear-gradient(transparent 70%, rgba(96,165,250,0.18) 70%)',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '0% 100%',
                  }}
                >
                  Run on Execution
                </motion.span>
              </motion.h1>

              <motion.h2
                variants={fadeUp}
                style={{
                  fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                  fontWeight: 500,
                  color: '#d4d4d8',
                  marginBottom: '1.5rem',
                }}
              >
                Two Products. One Goal — Total Operational Control.
              </motion.h2>

              <motion.p
                variants={fadeUp}
                style={{
                  fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
                  lineHeight: 1.6,
                  color: '#a1a1aa',
                  maxWidth: '780px',
                  margin: '0 auto 3rem',
                }}
              >
                Whether you're managing multi-site project execution or
                high-volume production, our systems eliminate delays, manual
                tracking, and disconnected workflows.
              </motion.p>

              <motion.div
                variants={fadeUp}
                style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
              >
                <motion.a
                  href="#products"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    backgroundColor: '#fff',
                    color: '#000',
                    padding: '1rem 2.25rem',
                    borderRadius: '100px',
                    fontWeight: 700,
                    fontSize: '1rem',
                  }}
                >
                  Explore Products ↓
                </motion.a>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/contact"
                    style={{
                      display: 'inline-block',
                      backgroundColor: 'transparent',
                      color: '#fff',
                      padding: '1rem 2.25rem',
                      borderRadius: '100px',
                      fontWeight: 600,
                      fontSize: '1rem',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  >
                    Book Free Audit →
                  </Link>
                </motion.div>
              </motion.div>

              {/* Hint scroll indicator */}
              <motion.div
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: [0.3, 1, 0.3], y: [0, 10, 0] }}
                transition={{ delay: 1.4, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  marginTop: '4rem',
                  color: '#a1a1aa',
                  fontSize: '0.8rem',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                }}
              >
                Scroll ↓
              </motion.div>
            </motion.div>
          </section>

          {/* ─── Our Products ─── */}
          <Section
            className="sec-products"
            style={{
              padding: '6rem 1rem',
              borderTop: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <p
                  style={{
                    color: '#60a5fa',
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    marginBottom: '1rem',
                  }}
                >
                  Our Products
                </p>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#fff' }}>
                  Two Systems. Built for Operators.
                </h2>
              </motion.div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
                  gap: '2rem',
                }}
              >
                {/* ARC PRO ERP */}
                <MotionCard
                  variant={fadeLeft}
                  accent="#f59e0b"
                  style={{
                    background:
                      'linear-gradient(145deg, rgba(245,158,11,0.06) 0%, rgba(245,158,11,0.01) 100%)',
                    borderColor: 'rgba(245,158,11,0.2)',
                  }}
                >
                  <div style={{ color: '#f59e0b', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    ▲ ARC PRO ERP
                  </div>
                  <h3 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: 700, marginBottom: '1rem' }}>
                    Execution, Billing & Workflow — Fully Streamlined
                  </h3>
                  <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    For teams managing projects, sites, clients, materials, and task flow — where
                    coordination and billing accuracy drive profitability.
                  </p>
                  <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem' }}>What it solves:</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#d4d4d8', fontSize: '1rem', lineHeight: 1.9, marginBottom: '1.5rem' }}>
                    <li>• Scattered task tracking across calls & chats</li>
                    <li>• Delayed or missed billing cycles</li>
                    <li>• No visibility across active sites</li>
                    <li>• Material wastage and mismanagement</li>
                  </ul>
                  <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem' }}>Core capabilities:</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#d4d4d8', fontSize: '1rem', lineHeight: 1.9, marginBottom: '2rem' }}>
                    {[
                      'Project & task tracking across sites',
                      'Stage-based billing & payment tracking',
                      'Material planning & usage monitoring',
                      'Real-time team coordination',
                    ].map((t) => (
                      <li key={t}><span style={{ color: '#f59e0b', marginRight: 8 }}>✓</span>{t}</li>
                    ))}
                  </ul>
                  <Link
                    to="/products/arc-pro"
                    style={{
                      color: '#f59e0b',
                      fontWeight: 700,
                      fontSize: '1rem',
                      borderBottom: '1px solid rgba(245,158,11,0.4)',
                      paddingBottom: '2px',
                    }}
                  >
                    Explore ARC PRO →
                  </Link>
                </MotionCard>

                {/* MES PRO */}
                <MotionCard
                  variant={fadeRight}
                  accent="#10b981"
                  style={{
                    background:
                      'linear-gradient(145deg, rgba(16,185,129,0.06) 0%, rgba(16,185,129,0.01) 100%)',
                    borderColor: 'rgba(16,185,129,0.2)',
                  }}
                >
                  <div style={{ color: '#10b981', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    ▲ MES PRO
                  </div>
                  <h3 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: 700, marginBottom: '1rem' }}>
                    Production, Inventory & Operations — Fully Centralized
                  </h3>
                  <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    For operations handling manufacturing, inventory, suppliers, and dispatch at scale.
                  </p>
                  <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem' }}>What it solves:</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#d4d4d8', fontSize: '1rem', lineHeight: 1.9, marginBottom: '1.5rem' }}>
                    <li>• Hidden downtime and production inefficiencies</li>
                    <li>• Disconnected inventory across warehouses</li>
                    <li>• Manual production planning</li>
                    <li>• Lack of real-time floor visibility</li>
                  </ul>
                  <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem' }}>Core capabilities:</h4>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#d4d4d8', fontSize: '1rem', lineHeight: 1.9, marginBottom: '2rem' }}>
                    {[
                      'Order-to-output production control',
                      'Live inventory across locations',
                      'Machine & downtime tracking',
                      'Predictive alerts & reporting',
                    ].map((t) => (
                      <li key={t}><span style={{ color: '#10b981', marginRight: 8 }}>✓</span>{t}</li>
                    ))}
                  </ul>
                  <Link
                    to="/products/mes-pro"
                    style={{
                      color: '#10b981',
                      fontWeight: 700,
                      fontSize: '1rem',
                      borderBottom: '1px solid rgba(16,185,129,0.4)',
                      paddingBottom: '2px',
                    }}
                  >
                    Explore MES PRO →
                  </Link>
                </MotionCard>
              </div>
            </div>
          </Section>

          {/* ─── One Philosophy ─── */}
          <Section
            className="sec-philosophy"
            style={{
              padding: '6rem 1rem',
              borderTop: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
              <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <h2
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontWeight: 800,
                    color: '#fff',
                    marginBottom: '1rem',
                  }}
                >
                  One Philosophy Across Both
                </h2>
                <p style={{ color: '#a1a1aa', fontSize: '1.15rem' }}>
                  No matter which system you use:
                </p>
              </motion.div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '1.5rem',
                }}
              >
                {[
                  ['Everything is live', 'No outdated reports'],
                  ['No extra admin work', 'Built for real teams'],
                  ['No system switching', 'One source of truth'],
                  ['No guesswork', 'Only actionable data'],
                ].map(([title, sub], i) => (
                  <MotionCard key={title} variant={scaleIn} custom={i}>
                    <h4 style={{ color: '#fff', fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                      {title}
                    </h4>
                    <p style={{ color: '#a1a1aa', fontSize: '0.95rem' }}>{sub}</p>
                  </MotionCard>
                ))}
              </div>
            </div>
          </Section>

          {/* ─── Beyond Products ─── */}
          <Section
            className="sec-beyond"
            style={{
              padding: '6rem 1rem',
              borderTop: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#fff' }}>
                  Beyond Products — We Build What Others Can't
                </h2>
              </motion.div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '2rem',
                }}
              >
                {[
                  { icon: '⚙️', title: 'Custom Software Development', body: 'When your workflow is unique, we build systems around it — not the other way around.' },
                  { icon: '🌐', title: 'Web Platforms & Business Systems', body: 'High-performance websites, dashboards, and internal tools — built for speed, clarity, and scale.' },
                  { icon: '🔗', title: 'System Integration', body: 'We connect your existing tools into one unified workflow — without disrupting operations.' },
                ].map((s, i) => (
                  <MotionCard key={s.title} variant={fadeUp} custom={i}>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ fontSize: '2rem', marginBottom: '1rem' }}
                    >
                      {s.icon}
                    </motion.div>
                    <h4 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                      {s.title}
                    </h4>
                    <p style={{ color: '#a1a1aa', fontSize: '1rem', lineHeight: 1.6 }}>{s.body}</p>
                  </MotionCard>
                ))}
              </div>
            </div>
          </Section>

          {/* ─── From Audit to Live System ─── */}
          <Section
            className="sec-process"
            style={{
              padding: '6rem 1rem',
              borderTop: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
              <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#fff' }}>
                  From Audit to Live System
                </h2>
              </motion.div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '2rem',
                }}
              >
                {[
                  { step: '01', title: 'Free Audit', body: 'We analyze your workflow or production setup and identify inefficiencies.' },
                  { step: '02', title: 'Deploy', body: 'Launch ARC PRO ERP or MES PRO tailored to your operations.' },
                  { step: '03', title: 'Scale', body: 'Expand across teams, sites, or production lines with continuous optimization.' },
                ].map((s, i) => (
                  <MotionCard key={s.step} variant={fadeUp} custom={i}>
                    <div style={{ color: '#60a5fa', fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                      {s.step} —
                    </div>
                    <h4 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                      {s.title}
                    </h4>
                    <p style={{ color: '#a1a1aa', fontSize: '1rem', lineHeight: 1.6 }}>{s.body}</p>
                  </MotionCard>
                ))}
              </div>
            </div>
          </Section>

          {/* ─── Final CTA ─── */}
          <Section
            className="sec-cta"
            style={{
              padding: '7rem 1rem',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              textAlign: 'center',
            }}
          >
            <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <motion.div
                variants={scaleIn}
                style={{
                  display: 'inline-block',
                  padding: '0.4rem 1.2rem',
                  borderRadius: '100px',
                  background: 'rgba(245,158,11,0.1)',
                  color: '#f59e0b',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  letterSpacing: '1px',
                  marginBottom: '1.5rem',
                }}
              >
                ⚡ Free Audit — No Commitment
              </motion.div>
              <motion.h2
                variants={fadeUp}
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 800,
                  color: '#fff',
                  marginBottom: '1rem',
                  lineHeight: 1.15,
                }}
              >
                Every delay, missed task, or idle machine is lost revenue.
              </motion.h2>
              <motion.p
                variants={fadeUp}
                style={{ fontSize: '1.2rem', color: '#a1a1aa', marginBottom: '2.5rem' }}
              >
                Book a free session. We'll show you exactly where you're losing time and money.
              </motion.p>
              <motion.div
                variants={fadeUp}
                style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
              >
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/contact"
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#fff',
                      color: '#000',
                      padding: '1.1rem 2.5rem',
                      borderRadius: '100px',
                      fontWeight: 700,
                      fontSize: '1rem',
                    }}
                  >
                    Get Free Audit →
                  </Link>
                </motion.div>
                <motion.a
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href="https://wa.me/919999999999?text=Hi%20ARC%20PRO%2C%20I%27d%20like%20a%20free%20audit"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: '#25D366',
                    color: '#fff',
                    padding: '1.1rem 2.5rem',
                    borderRadius: '100px',
                    fontWeight: 700,
                    fontSize: '1rem',
                  }}
                >
                  WhatsApp Us
                </motion.a>
              </motion.div>
              <motion.p
                variants={fadeUp}
                style={{
                  marginTop: '3rem',
                  color: '#71717a',
                  fontSize: '0.9rem',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                }}
              >
                ARC PRO Systems
              </motion.p>
              <motion.p
                variants={fadeUp}
                style={{ color: '#a1a1aa', fontSize: '1rem', marginTop: '0.5rem' }}
              >
                Built for businesses that need clarity, speed, and control — across projects and production.
              </motion.p>
            </div>
          </Section>
        </main>

        <Footer />
      </div>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/919999999999?text=Hi%20ARC%20PRO%2C%20I%27m%20interested%20in%20your%20systems"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.15, rotate: 8 }}
        whileTap={{ scale: 0.92 }}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          backgroundColor: '#25D366',
          color: '#fff',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 14px 0 rgba(37, 211, 102, 0.39)',
          zIndex: 100,
        }}
      >
        <svg
          style={{ width: '30px', height: '30px' }}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.082 21.166c-1.493 0-2.909-.387-4.152-1.082l-4.631 1.214 1.236-4.516c-.786-1.288-1.236-2.793-1.236-4.408 0-4.963 4.037-9 9-9s9 4.037 9 9-4.037 9-9 9z" />
        </svg>
      </motion.a>
    </>
  );
};

export default ARCSystemsHome;
