import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import useReveal from '../hooks/useReveal';
import mesDashboard from '../assets/mes_dashboard_hero.png';
import arcDashboard from '../assets/arc_dashboard_web.png';

const included = [
  {
    icon: '🌐',
    title: 'Web + Mobile Access',
    desc: 'A full web platform for the office and a mobile app for the field, always in sync.',
  },
  {
    icon: '🔐',
    title: 'Role-Based Access',
    desc: 'Owners, managers, supervisors, and operators each see exactly what they need.',
  },
  {
    icon: '📊',
    title: 'Reports & Exports',
    desc: 'Dashboards, KPI reports, and PDF / spreadsheet exports built into every module.',
  },
  {
    icon: '🛟',
    title: 'Onboarding & Support',
    desc: 'Configuration, data migration, training, and ongoing support from our own team.',
  },
];

const ProductsPage = () => {
  useReveal();

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        {/* ── Page Hero ── */}
        <section className="page-hero text-center">
          <div className="hero-glow"></div>
          <div className="container animate-fade-up" style={{ position: 'relative', zIndex: 1, maxWidth: '860px' }}>
            <span className="eyebrow">Our Products</span>
            <h1>Built for the way your industry actually works.</h1>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              Generic tools force your team to adapt to the software. Our products do the
              opposite — each one models the real, day-to-day workflows of a specific
              industry, in detail.
            </p>
          </div>
        </section>

        {/* ── MES Pro ── */}
        <section className="section">
          <div className="container split-grid">
            <div className="reveal">
              <span className="tag tag-blue">Manufacturing</span>
              <h2 className="section-title" style={{ margin: '1.25rem 0 0.35rem' }}>MES Pro</h2>
              <p style={{ color: 'var(--color-text-muted)', fontWeight: 500, marginBottom: '1.25rem' }}>
                Manufacturing Execution System
              </p>
              <p className="section-sub" style={{ marginBottom: '1.75rem' }}>
                Most factories lose 15–30% of their capacity to downtime, rework, and
                guesswork they simply can't see. MES Pro puts your entire shop floor on
                one live screen — every machine, every order, every reject, as it
                happens — so problems get fixed in the same shift, not in next month's
                report.
              </p>
              <ul className="check-list blue" style={{ marginBottom: '2.25rem' }}>
                <li>Live machine, job &amp; operator tracking across every line</li>
                <li>Automatic OEE, downtime reasons &amp; rejection analytics</li>
                <li>Digital work orders, scheduling &amp; capacity planning</li>
                <li>Raw material, WIP &amp; finished-goods inventory with dispatch</li>
                <li>AI alerts before a line breaks SLA + auto shift reports</li>
              </ul>
              <div className="flex gap-sm flex-wrap">
                <Link to="/products/mes-pro" className="btn btn-blue">Full MES Pro Details →</Link>
                <Link to="/contact" className="btn btn-outline">Request a Demo</Link>
              </div>
            </div>
            <div className="reveal reveal-delay-1">
              <div className="img-frame">
                <img src={mesDashboard} alt="MES Pro live production dashboard" />
              </div>
            </div>
          </div>
        </section>

        {/* ── ARC Pro ── */}
        <section className="section section-alt">
          <div className="container split-grid">
            <div className="reveal order-first">
              <div className="img-frame">
                <img src={arcDashboard} alt="ARC Pro web dashboard for interior design projects" />
              </div>
            </div>
            <div className="reveal reveal-delay-1">
              <span className="tag tag-amber">Interior Design &amp; Architecture</span>
              <h2 className="section-title" style={{ margin: '1.25rem 0 0.35rem' }}>ARC Pro</h2>
              <p style={{ color: 'var(--color-text-muted)', fontWeight: 500, marginBottom: '1.25rem' }}>
                ERP for Interior Design Firms &amp; Architectural Studios
              </p>
              <p className="section-sub" style={{ marginBottom: '1.75rem' }}>
                Interior projects juggle designers, vendors, site teams, and clients —
                and most firms hold it together with spreadsheets and chat groups. ARC
                Pro runs the entire project lifecycle in one system: from first lead and
                design approval to BOQ, procurement, site execution, and final billing.
              </p>
              <ul className="check-list amber" style={{ marginBottom: '2.25rem' }}>
                <li>Project, task &amp; phase management with design-approval workflows</li>
                <li>Automated BOQ generation, master libraries &amp; templates</li>
                <li>Vendor procurement, materials, stock &amp; logistics tracking</li>
                <li>Site supervision mobile app — attendance, photos, issue reporting</li>
                <li>CRM, quotations, invoicing, payments &amp; financial reports</li>
              </ul>
              <div className="flex gap-sm flex-wrap">
                <Link to="/products/arc-pro" className="btn btn-amber">Full ARC Pro Details →</Link>
                <Link to="/contact" className="btn btn-outline">Request a Demo</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Included with every product ── */}
        <section className="section">
          <div className="container">
            <div className="section-head text-center reveal">
              <span className="eyebrow">Standard With Every Product</span>
              <h2 className="section-title">Included, not extra</h2>
            </div>
            <div className="grid grid-cols-4 gap-sm">
              {included.map((item, i) => (
                <div key={item.title} className={`card reveal reveal-delay-${(i % 3) + 1}`} style={{ padding: '1.75rem' }}>
                  <div className="card-icon" aria-hidden="true">{item.icon}</div>
                  <h4 style={{ fontSize: '1.05rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.93rem' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="section section-alt text-center">
          <div className="container reveal" style={{ maxWidth: '700px' }}>
            <h2 className="section-title">Not sure which product fits?</h2>
            <p className="section-sub" style={{ margin: '0 auto 2.5rem' }}>
              Tell us what your business does and we'll walk you through the right
              product on a short call — no commitment.
            </p>
            <div className="flex justify-center gap-sm flex-wrap">
              <Link to="/contact" className="btn btn-light">Talk to Us →</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default ProductsPage;
