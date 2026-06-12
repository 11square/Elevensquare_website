import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import useReveal from '../hooks/useReveal';
import arcDashboard from '../assets/arc_dashboard_web.png';
import arcMobile from '../assets/arc_mobile_app.png';
import arcBoq from '../assets/arc_boq_finance.png';

const benefits = [
  { icon: '⚡', title: 'Faster Turnaround', desc: 'Structured, automated routing workflows move projects from design to handover without things falling through the cracks.' },
  { icon: '🤝', title: 'Better Coordination', desc: 'Design, procurement, site, and finance teams all work from the same live project — no more chasing updates across chat groups.' },
  { icon: '🛡️', title: 'Reduced Errors', desc: 'Role-based access and precise process controls mean the right person does the right step, every time.' },
  { icon: '💰', title: 'Improved Cash Flow', desc: 'Quotes, invoices, receipts, and payment trackers are connected — so billing never lags behind site progress.' },
  { icon: '⭐', title: 'Higher Client Trust', desc: 'Clients see transparent timelines, approvals, and billing — proactive communication without extra effort.' },
  { icon: '🚀', title: 'Built to Scale', desc: 'A complete operating system that grows with your firm, from a small studio to a multi-project enterprise.' },
];

const modules = [
  { title: 'Dashboards & Reporting', items: ['Role-based landing pages', 'KPI reporting for projects & finance', 'Comprehensive operational summaries'] },
  { title: 'Project Management', items: ['Task, subtask & timeline tracking', 'Team-based project workflows', 'Phase-based execution modules'] },
  { title: 'Design Collaboration', items: ['Design versioning & annotations', 'Revision & approval workflows', 'Direct masking integration'] },
  { title: 'Production Modules', items: ['Masking & cutting lists', 'Quality check & handover pipelines', 'End-to-end production routing'] },
  { title: 'CRM & Sales', items: ['Lead capture & activity logs', 'Lead-to-project conversion', 'Dedicated sales pipeline'] },
  { title: 'Billing & Finance', items: ['Quotation & invoice templates', 'Client billing visibility', 'Bank accounts & payment requests'] },
  { title: 'BOQ System', items: ['Automated BOQ generation', 'BOQ master library', 'Pre-configured templates'] },
  { title: 'Materials & Logistics', items: ['Real-time material stock tracking', 'Dispatch detail workflows', 'Transport management'] },
  { title: 'Vendors & Procurement', items: ['Vendor directory & profiles', 'Supplier purchase orders', 'Subcontractor assignment'] },
  { title: 'Workforce & HR', items: ['Staff & labour attendance', 'Timesheets & payroll settings', 'Worker-task assignment'] },
  { title: 'Communication', items: ['Real-time in-app chat', 'To-do registries & unread tracking', 'Extensive activity logging'] },
  { title: 'Reports & Analytics', items: ['Financial & project reporting', 'Web & mobile dashboards', 'PDF & spreadsheet exports'] },
];

const audiences = [
  { title: 'Admins', desc: 'Overall control, master data management, and financial governance.' },
  { title: 'Managers', desc: 'High-level project planning, approvals, and execution oversight.' },
  { title: 'Supervisors', desc: 'Daily site orchestration, material handling, and team coordination.' },
  { title: 'Clients', desc: 'Transparent timelines, approvals, and clear billing visibility.' },
];

const ARCProPage = () => {
  useReveal();

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        {/* ── Hero ── */}
        <section className="page-hero text-center">
          <div className="hero-glow amber"></div>
          <div className="container animate-fade-up" style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
            <span className="tag tag-amber">Product — Interior Design &amp; Architecture ERP</span>
            <h1>
              ARC Pro<span className="text-amber">.</span> Design. Build. Deliver.
            </h1>
            <p className="section-sub" style={{ margin: '0 auto 2.5rem' }}>
              The operating system for interior design firms and architectural studios.
              ARC Pro runs your entire project lifecycle — from first lead and design
              approvals to BOQs, procurement, site execution, workforce, and billing —
              in one connected platform across web and mobile.
            </p>
            <div className="flex justify-center gap-sm flex-wrap">
              <Link to="/contact" className="btn btn-amber">Request a Demo →</Link>
              <a
                href="https://wa.me/918610713197?text=Hi%20Elevensquare%2C%20I%27d%20like%20a%20demo%20of%20ARC%20Pro"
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
              <img src={arcDashboard} alt="ARC Pro web dashboard" />
            </div>
          </div>
        </section>

        {/* ── Why it stands out ── */}
        <section className="section section-alt">
          <div className="container text-center" style={{ maxWidth: '860px' }}>
            <div className="reveal">
              <span className="eyebrow amber">Why It Stands Out</span>
              <h2 className="section-title">Not a generic task tracker.</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>
                ARC Pro is purpose-built for interior execution workflows — including
                design-to-production steps like masking, cutting-list generation,
                quality checks, and handover. That domain-specific depth makes it
                practical for real operations, not just status reporting. If your firm
                designs it, procures it, builds it, and bills it, ARC Pro has a module
                for it.
              </p>
            </div>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="section">
          <div className="container">
            <div className="section-head text-center reveal">
              <span className="eyebrow amber">The Outcome</span>
              <h2 className="section-title">What ARC Pro delivers</h2>
              <p className="section-sub">
                Instead of juggling spreadsheets, chats, and separate tools, your team
                runs the whole operation through one system — and it shows.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-md">
              {benefits.map((b, i) => (
                <div key={b.title} className={`card reveal reveal-delay-${(i % 3) + 1}`}>
                  <div className="card-icon amber" aria-hidden="true">{b.icon}</div>
                  <h3 style={{ fontSize: '1.25rem' }}>{b.title}</h3>
                  <p style={{ fontSize: '0.97rem' }}>{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Modules ── */}
        <section className="section section-alt">
          <div className="container">
            <div className="section-head text-center reveal">
              <span className="eyebrow amber">Inside The Product</span>
              <h2 className="section-title">Twelve modules, end to end</h2>
              <p className="section-sub">
                From the first lead capture to the final payment, every stage of an
                interior project has a dedicated, connected module.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-sm">
              {modules.map((m, i) => (
                <div key={m.title} className={`card reveal reveal-delay-${(i % 3) + 1}`} style={{ padding: '1.75rem' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                    <span className="text-amber" style={{ marginRight: '0.5rem' }}>✦</span>
                    {m.title}
                  </h4>
                  <ul className="check-list amber" style={{ gap: '0.5rem' }}>
                    {m.items.map((item) => (
                      <li key={item} style={{ fontSize: '0.93rem' }}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Platform: Web ── */}
        <section className="section">
          <div className="container split-grid" style={{ marginBottom: '6rem' }}>
            <div className="reveal">
              <span className="eyebrow amber">01 / Web Platform</span>
              <h2 className="section-title">The studio command center</h2>
              <p className="section-sub" style={{ marginBottom: '1.75rem' }}>
                Manage project timelines, collaborate on design feedback, and oversee
                total project health in an interface that looks as good as the spaces
                you design.
              </p>
              <ul className="check-list amber">
                <li>Interactive Gantt charts for site scheduling</li>
                <li>Client portal for milestone approvals</li>
                <li>Multi-layered permission environments</li>
              </ul>
            </div>
            <div className="reveal reveal-delay-1">
              <div className="img-frame">
                <img src={arcDashboard} alt="ARC Pro studio command center" />
              </div>
            </div>
          </div>

          {/* ── Platform: Mobile ── */}
          <div className="container split-grid" style={{ marginBottom: '6rem' }}>
            <div className="reveal order-first" style={{ textAlign: 'center' }}>
              <img
                src={arcMobile}
                alt="ARC Pro mobile app for site supervisors"
                style={{ width: '75%', maxWidth: '360px', margin: '0 auto', borderRadius: 'var(--radius-xl)', boxShadow: '0 30px 60px rgba(245, 158, 11, 0.15)' }}
              />
            </div>
            <div className="reveal reveal-delay-1">
              <span className="eyebrow amber">02 / Mobile App</span>
              <h2 className="section-title">ARC Pro in your supervisor's pocket</h2>
              <p className="section-sub" style={{ marginBottom: '1.75rem' }}>
                Site supervisors run their day from a fast native app on iOS and
                Android — attendance, progress, and issues flow back to the office in
                real time.
              </p>
              <ul className="check-list amber">
                <li>Geofenced labour check-ins &amp; attendance</li>
                <li>Real-time progress photo uploads</li>
                <li>Instant issue reporting &amp; resolution</li>
              </ul>
            </div>
          </div>

          {/* ── Platform: BOQ & Finance ── */}
          <div className="container split-grid">
            <div className="reveal">
              <span className="eyebrow amber">03 / BOQ &amp; Finance Engine</span>
              <h2 className="section-title">Procurement and money, airtight</h2>
              <p className="section-sub" style={{ marginBottom: '1.75rem' }}>
                Generate detailed Bills of Quantity in clicks, run multi-vendor
                procurement pipelines, and match purchase orders against site deliveries
                and vendor invoices — so margins stay protected on every project.
              </p>
              <ul className="check-list amber">
                <li>Dynamic material cost calculations</li>
                <li>Vendor &amp; purchase order management</li>
                <li>Live project profitability dashboard</li>
              </ul>
            </div>
            <div className="reveal reveal-delay-1">
              <div className="img-frame">
                <img src={arcBoq} alt="ARC Pro BOQ and finance dashboard" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Who uses it ── */}
        <section className="section section-alt">
          <div className="container">
            <div className="section-head text-center reveal">
              <span className="eyebrow amber">Who Uses It</span>
              <h2 className="section-title">One platform, four perspectives</h2>
            </div>
            <div className="grid grid-cols-4 gap-sm">
              {audiences.map((a, i) => (
                <div key={a.title} className={`card reveal reveal-delay-${(i % 3) + 1}`} style={{ padding: '1.75rem', borderBottom: '2px solid var(--color-amber)' }}>
                  <h4 style={{ fontSize: '1.15rem' }}>{a.title}</h4>
                  <p style={{ fontSize: '0.95rem' }}>{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="section text-center">
          <div className="container reveal" style={{ maxWidth: '700px' }}>
            <h2 className="section-title">Ready to elevate your studio?</h2>
            <p className="section-sub" style={{ margin: '0 auto 2.5rem' }}>
              Book a free walkthrough and see ARC Pro running a project like yours —
              from lead to handover.
            </p>
            <div className="flex justify-center gap-sm flex-wrap">
              <Link to="/contact" className="btn btn-amber">Request a Demo →</Link>
              <Link to="/products/mes-pro" className="btn btn-outline">Looking for MES Pro?</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default ARCProPage;
