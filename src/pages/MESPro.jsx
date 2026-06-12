import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import useReveal from '../hooks/useReveal';
import mesDashboard from '../assets/mes_dashboard_hero.png';
import mesInventory from '../assets/mes_inventory_view.png';

const problems = [
  {
    icon: '⏱️',
    title: 'Invisible Downtime',
    desc: 'Machines sit idle 20–40 minutes a shift and nobody notices until the monthly report. That lost time is your profit margin, gone quietly.',
  },
  {
    icon: '🎲',
    title: 'Guesswork Planning',
    desc: 'Production plans built on gut feel, WhatsApp updates, and day-old Excel. Delays are discovered too late to do anything about them.',
  },
  {
    icon: '❌',
    title: 'Rework & Rejection',
    desc: 'Quality issues get caught at dispatch instead of at the source. Every rejected batch burns raw material, labour, and delivery penalties.',
  },
];

const features = [
  {
    icon: '📡',
    title: 'Live Production Tracking',
    desc: 'Every machine, job, and operator on one live dashboard. See exactly what each line is running, what\'s queued, and what\'s stuck — in real time, not at end of shift.',
  },
  {
    icon: '📉',
    title: 'OEE & Downtime Analytics',
    desc: 'OEE calculated automatically per machine, line, and shift. Operators log downtime reasons in one tap, so you know not just how much time was lost — but why.',
  },
  {
    icon: '🛡️',
    title: 'Quality & Rejection Control',
    desc: 'Rejects logged at the source with reason codes. Scrap and rework trends by product, machine, and operator — so quality issues get fixed where they start.',
  },
  {
    icon: '🗓️',
    title: 'Planning & Scheduling',
    desc: 'Digital work orders with routing, job scheduling, and a live capacity view. Know what every line can take on before you commit a delivery date.',
  },
  {
    icon: '📦',
    title: 'Inventory & Dispatch',
    desc: 'Raw material, work-in-progress, and finished goods tracked across locations, with restock alerts and dispatch workflows tied to your orders.',
  },
  {
    icon: '🤖',
    title: 'AI Alerts & Auto Reports',
    desc: 'The AI layer flags lines at risk of breaking SLA, detects anomalies in output and quality, and sends automatic shift summaries to WhatsApp and email.',
  },
];

const audiences = [
  {
    title: 'Owners & Directors',
    desc: 'A truthful, live picture of capacity, utilization, and losses — without waiting for someone to compile a report.',
  },
  {
    title: 'Production Heads',
    desc: 'Plan-versus-actual for every order, bottleneck visibility, and the data to commit delivery dates with confidence.',
  },
  {
    title: 'Supervisors',
    desc: 'A shift dashboard that flags problems as they happen, so issues are handled before the shift ends — not after.',
  },
  {
    title: 'Quality Teams',
    desc: 'Rejection and rework analytics by source, with trends that show exactly where to focus improvement efforts.',
  },
];

const rollout = [
  { num: '01', title: 'Audit & Configure', desc: 'We walk your floor (or review remotely), map your products, machines, and shifts, and configure MES Pro to match.' },
  { num: '02', title: 'Pilot Line Live', desc: 'One line goes live first. No rip-and-replace — MES Pro works with your existing machines, ERP, and operators.' },
  { num: '03', title: 'Train & Roll Out', desc: 'Role-based training for operators, supervisors, and managers, then a phased rollout line by line.' },
  { num: '04', title: 'Tune & Support', desc: 'We tune the AI against your real production data and stay on as your support partner. You own your data.' },
];

const stats = [
  { value: '15–30%', label: 'hidden capacity typically recovered' },
  { value: '+22%', label: 'OEE lift within 90 days' },
  { value: '−30%', label: 'unplanned downtime' },
  { value: '4–6 wks', label: 'from kickoff to live pilot line' },
];

const MESPro = () => {
  useReveal();

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        {/* ── Hero ── */}
        <section className="page-hero text-center">
          <div className="hero-glow"></div>
          <div className="container animate-fade-up" style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <span className="tag tag-blue">Product — Manufacturing Execution System</span>
            <h1>
              MES Pro<span className="text-accent">.</span> Your entire factory, one live screen.
            </h1>
            <p className="section-sub" style={{ margin: '0 auto 2.5rem' }}>
              MES Pro tracks every machine, order, operator, and reject on your shop
              floor in real time — then adds an AI layer that flags problems before they
              cost you money. Built for Indian manufacturers, deployed without
              disrupting how your team already works.
            </p>
            <div className="flex justify-center gap-sm flex-wrap">
              <Link to="/contact" className="btn btn-blue">Request a Demo →</Link>
              <a
                href="https://wa.me/918610713197?text=Hi%20Elevensquare%2C%20I%27d%20like%20a%20demo%20of%20MES%20Pro"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>

        {/* ── Dashboard showcase ── */}
        <section className="reveal" style={{ padding: '2rem 0 5rem' }}>
          <div className="container" style={{ maxWidth: '1100px' }}>
            <div className="img-frame">
              <img src={mesDashboard} alt="MES Pro live production dashboard" />
            </div>
          </div>
        </section>

        {/* ── Problems it solves ── */}
        <section className="section section-alt">
          <div className="container">
            <div className="section-head text-center reveal">
              <span className="eyebrow">The Problem</span>
              <h2 className="section-title">Where factories quietly lose money</h2>
              <p className="section-sub">
                Most manufacturers lose 15–30% of their capacity to problems they can't
                see. MES Pro is built to make those losses visible — and fixable.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-md">
              {problems.map((p, i) => (
                <div key={p.title} className={`card reveal reveal-delay-${(i % 3) + 1}`}>
                  <div className="card-icon" aria-hidden="true">{p.icon}</div>
                  <h3 style={{ fontSize: '1.3rem' }}>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="section">
          <div className="container">
            <div className="section-head text-center reveal">
              <span className="eyebrow">What You Get</span>
              <h2 className="section-title">Everything inside MES Pro</h2>
              <p className="section-sub">
                Six core capabilities that cover the full production cycle — from the
                moment an order lands to the moment it ships.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-md">
              {features.map((f, i) => (
                <div key={f.title} className={`card reveal reveal-delay-${(i % 3) + 1}`}>
                  <div className="card-icon" aria-hidden="true">{f.icon}</div>
                  <h3 style={{ fontSize: '1.25rem' }}>{f.title}</h3>
                  <p style={{ fontSize: '0.97rem' }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Inventory split ── */}
        <section className="section section-alt">
          <div className="container split-grid">
            <div className="reveal order-first">
              <div className="img-frame">
                <img src={mesInventory} alt="MES Pro inventory and operations view" />
              </div>
            </div>
            <div className="reveal reveal-delay-1">
              <span className="eyebrow">Inventory In Focus</span>
              <h2 className="section-title">Stock you can trust, without stock-taking marathons.</h2>
              <p className="section-sub" style={{ marginBottom: '1.75rem' }}>
                Because inventory moves with production in MES Pro, your stock numbers
                update as work happens — not when someone remembers to update a sheet.
              </p>
              <ul className="check-list blue">
                <li>Raw material, WIP &amp; finished goods across multiple locations</li>
                <li>Automatic consumption against work orders</li>
                <li>Predictive restock alerts before material runs out</li>
                <li>Dispatch records tied to orders and invoicing</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── Who it's for ── */}
        <section className="section">
          <div className="container">
            <div className="section-head text-center reveal">
              <span className="eyebrow">Who Uses It</span>
              <h2 className="section-title">One system, a clear view for every role</h2>
            </div>
            <div className="grid grid-cols-4 gap-sm">
              {audiences.map((a, i) => (
                <div key={a.title} className={`card reveal reveal-delay-${(i % 3) + 1}`} style={{ padding: '1.75rem' }}>
                  <h4 style={{ fontSize: '1.1rem' }}>{a.title}</h4>
                  <p style={{ fontSize: '0.95rem' }}>{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Rollout ── */}
        <section className="section section-alt">
          <div className="container">
            <div className="section-head text-center reveal">
              <span className="eyebrow">Implementation</span>
              <h2 className="section-title">Live on your floor in 4–6 weeks</h2>
              <p className="section-sub">
                No rip-and-replace, no production stoppage. We start small, prove it on
                one line, and scale from there.
              </p>
            </div>
            <div className="grid grid-cols-4 gap-sm">
              {rollout.map((step, i) => (
                <div key={step.num} className={`step-card reveal reveal-delay-${(i % 3) + 1}`}>
                  <span className="step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-sm reveal" style={{ marginTop: '3.5rem' }}>
              {stats.map((s) => (
                <div key={s.label} className="stat-card">
                  <div className="stat-value text-accent">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="section text-center">
          <div className="container reveal" style={{ maxWidth: '700px' }}>
            <h2 className="section-title">See MES Pro on your own production data.</h2>
            <p className="section-sub" style={{ margin: '0 auto 2.5rem' }}>
              Book a free demo and we'll show you exactly how MES Pro would look running
              your lines, your orders, and your shifts.
            </p>
            <div className="flex justify-center gap-sm flex-wrap">
              <Link to="/contact" className="btn btn-blue">Request a Demo →</Link>
              <Link to="/products/arc-pro" className="btn btn-outline">Looking for ARC Pro?</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default MESPro;
