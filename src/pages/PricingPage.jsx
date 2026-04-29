import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/LandingPage.css';
import '../styles/PricingPage.css';

const navMenu = [
  {
    label: 'Features',
    children: [
      { title: 'Pre-Construction', items: ['Planning', 'Sales Management', 'Design Management', 'Budgeting'] },
      { title: 'Project Execution', items: ['Progress Tracking', 'Quality Management', 'Procurement Management', 'Production Management'] },
      { title: 'Resource Management', items: ['Labour Management', 'Subcon Management', 'Asset & Equipment', 'Material Management'] },
      { title: 'Finance & Controls', items: ['Project P&L', 'Vendor Billing', 'Client Invoicing', 'Reports & Analytics'] },
    ],
  },
  {
    label: 'Solutions',
    children: [
      { title: 'Industries', items: ['Builders & Developers', 'Interior Companies', 'Infra Companies', 'Civil Contractors', 'EPC Companies'] },
    ],
  },
  {
    label: 'Resources',
    children: [
      { title: 'Learn', items: ['About', 'Case Studies', "What's New", 'Feature Comparisons', 'Construction Calculators', 'Construction Terms'] },
    ],
  },
];

const plansINR = [
  {
    name: 'Starter',
    desc: 'For small construction teams that need daily site control and execution clarity.',
    original: '₹15,600',
    price: '₹12,000',
    suffix: '+ GST',
    period: '/User/Year (Billed Annually)',
    minTag: 'Min. Billed ₹36,000/Year for 3 Users',
    sectionTitle: "WHAT'S INCLUDED",
    features: [
      'Payments & Expenses',
      'File Management',
      'Labour Attendance & Salary',
      'CRM — Leads & Quotation',
      'Material Request & Inventory',
      'Task & Sub-task Hierarchy',
      'Issue / Snag List (To-do)',
      'Subcontractor Work Orders & RA Billing',
      'Multiple Roles & Permissions',
    ],
    supportTitle: 'SUPPORT',
    supportNote: 'Complimentary with min 3 users',
    support: ['WhatsApp & Google Meet Support', 'Onboarding Support'],
    cta: 'Book a Free Demo',
    popular: false,
  },
  {
    name: 'Growth',
    desc: 'Advanced tools for mid-sized to large construction companies managing complex operations.',
    original: '₹19,500',
    price: '₹15,000',
    suffix: '+ GST',
    period: '/User/Year (Billed Annually)',
    minTag: 'Min. Billed ₹45,000/Year for 3 Users',
    sectionTitle: 'ADVANCED FEATURES',
    intro: 'Everything in Starter, plus:',
    features: [
      'Design Management',
      'Bill of Quantity (BOQ) & RA Bills',
      'Budget Control',
      'Central Warehouse',
      'RFQ (Request for Quotation)',
      'Purchase Orders',
      'Assets & Tools',
      'Equipment & Machinery',
      'Staff Payroll',
      'Site Inspection',
      'Multi-Level Approvals',
    ],
    supportTitle: 'SUPPORT',
    supportNote: 'Complimentary with min 3 users',
    support: ['Account Setup Support', 'Onboarding Support'],
    cta: 'Book a Free Demo',
    popular: true,
  },
  {
    name: 'Enterprise',
    desc: 'Custom solutions for large-scale enterprises managing complex, multi-site operations.',
    original: '',
    price: 'Custom',
    suffix: '',
    period: 'Starting from ₹12L+ / Year + GST',
    minTag: 'Unlimited Users',
    sectionTitle: 'ENTERPRISE FEATURES',
    intro: 'Everything in Growth, plus:',
    features: [
      'Unlimited Users',
      'GPS Attendance',
      'Custom Roles',
      'Custom Dashboard',
      'Accounting Integration (Zoho, Tally)',
      'Custom Requirements',
      'Vendor Portal',
      'Client Portal',
      'White Labelled Solution',
      'SAP Integration',
    ],
    supportTitle: 'SUPPORT',
    supportNote: 'Priority support',
    support: ['Dedicated Account Manager', 'Onboarding Support'],
    cta: 'Talk to Sales',
    popular: false,
  },
];

const plansUSD = [
  { ...plansINR[0], original: '$260', price: '$200', minTag: 'Min. Billed $600/Year for 3 Users' },
  { ...plansINR[1], original: '$325', price: '$250', minTag: 'Min. Billed $750/Year for 3 Users' },
  { ...plansINR[2], original: '', price: 'Custom', period: 'Starting from $14,000+ / Year' },
];

const addons = [
  { icon: '📍', name: 'GPS + Facial Recognition', price: '₹20,000/Year + GST', desc: 'Geo-tagged, fraud-proof attendance' },
  { icon: '🏢', name: 'Additional Company', price: '₹20,000/Year + GST', desc: 'Run multiple entities on one account' },
  { icon: '📊', name: 'Tally Integration', price: '₹20,000/Year + GST', desc: '+ ₹5,000/Year maintenance' },
  { icon: '🔗', name: 'Zoho Books Integration', price: '₹15,000/Year + GST', desc: 'Sync vendor bills & client invoices' },
  { icon: '💼', name: 'SAP Integration', price: 'Custom', desc: 'Enterprise-grade integration with SAP' },
  { icon: '👥', name: 'Additional Users', price: 'Plan rate', desc: 'Add more seats as your team grows' },
];

const compareGroups = [
  {
    title: 'PRE-CONSTRUCTION',
    rows: [
      ['CRM — Leads & Quotation', true, true, true],
      ['Bill of Quantity (BOQ)', false, true, true],
      ['Design Management', false, true, true],
      ['Budget Control', false, true, true],
    ],
  },
  {
    title: 'PROJECT EXECUTION',
    rows: [
      ['Task & Sub-task Management', true, true, true],
      ['Issue / Snag List', true, true, true],
      ['Site Inspection', false, true, true],
    ],
  },
  {
    title: 'RESOURCE MANAGEMENT',
    rows: [
      ['Labour Attendance & Salary', true, true, true],
      ['GPS + Facial Attendance', false, false, true],
      ['Material Request & Inventory', true, true, true],
      ['Central Warehouse', false, true, true],
      ['Assets & Equipment', false, true, true],
      ['Subcontractor Work Order & RA Billing', true, true, true],
    ],
  },
  {
    title: 'FINANCE & CONTROLS',
    rows: [
      ['Payments & Expenses', true, true, true],
      ['RFQ & Purchase Orders', false, true, true],
      ['Staff Payroll', false, true, true],
      ['Multi-Level Approvals', false, true, true],
      ['RA Bills & Client Invoicing', false, true, true],
    ],
  },
  {
    title: 'ENTERPRISE',
    rows: [
      ['Custom Roles', false, false, true],
      ['Vendor & Client Portal', false, false, true],
      ['White-Label Solution', false, false, true],
      ['Zoho / Tally / SAP Integration', false, false, true],
      ['Unlimited Users', false, false, true],
    ],
  },
];

const stories = [
  {
    initials: 'MK',
    name: 'Mr. Manish Kumar',
    role: 'Reidius Infra, Jaipur · Design & Build',
    quote:
      'With ElevenSquare, every progress update and cost figure sits in one place. Client conversations are smoother now because we share live site data instead of estimates.',
  },
  {
    initials: 'HP',
    name: 'Mr. Hiren Patel',
    role: 'DCC, Mumbai · Civil Construction',
    quote:
      'ElevenSquare lets us track spending at the activity level rather than discovering overruns after the fact. Financial visibility now sits right next to daily execution.',
  },
  {
    initials: 'MT',
    name: 'Mr. Mohammad Taqi',
    role: 'Hydro Master, Qatar · Interior & Building',
    quote:
      'We generate structured PDF reports straight from project data. As a construction reporting platform it has eliminated the gap between site logs and office numbers.',
  },
];

const faqs = [
  { q: 'Is there a free trial?', a: 'Yes — book a free guided demo with our team and we will set up a sandbox aligned to your projects so you can evaluate workflows on your own data.' },
  { q: 'Are there any setup or hidden fees?', a: 'No setup fees. Onboarding is included with annual subscriptions. You only pay the per-user license and any optional add-ons you choose.' },
  { q: 'Can I switch plans later?', a: 'Yes. You can upgrade from Starter to Growth or Enterprise at any time and the price difference is pro-rated. Downgrades take effect at the next renewal.' },
  { q: 'Do you support multi-currency billing?', a: 'Yes. Indian customers are billed in INR with GST. International customers can be billed in USD.' },
  { q: 'What does onboarding include?', a: 'A dedicated onboarding specialist helps you import existing data, configure approval flows, train your site & office teams, and go live across pilot projects.' },
];

const PricingPage = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currency, setCurrency] = useState('INR');
  const [openFaq, setOpenFaq] = useState(0);
  const plans = currency === 'INR' ? plansINR : plansUSD;

  return (
    <div className="lp-root">
      <header className="lp-header">
        <div className="lp-container lp-header-inner">
          <Link to="/" className="lp-logo">
            <span className="lp-logo-mark">11²</span>
            <span className="lp-logo-text">ElevenSquare</span>
          </Link>

          <nav className="lp-nav" aria-label="Primary">
            <ul>
              {navMenu.map((item) => (
                <li key={item.label} className="lp-nav-item">
                  <button className="lp-nav-link" type="button">
                    {item.label}
                    <svg width="10" height="10" viewBox="0 0 15 15" aria-hidden="true">
                      <path d="M2.1,3.2l5.4,5.4l5.4-5.4L15,4.3l-7.5,7.5L0,4.3L2.1,3.2z" />
                    </svg>
                  </button>
                  <div className="lp-mega">
                    {item.children.map((col) => (
                      <div key={col.title} className="lp-mega-col">
                        <h4>{col.title}</h4>
                        <ul>
                          {col.items.map((sub) => (
                            <li key={sub}><a href="/#features">{sub}</a></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
              <li className="lp-nav-item">
                <Link className="lp-nav-link" to="/pricing">Pricing</Link>
              </li>
              <li className="lp-nav-item">
                <Link className="lp-nav-link" to="/contact">Contact Us</Link>
              </li>
            </ul>
          </nav>

          <Link to="/contact" className="lp-btn lp-btn-primary lp-btn-sm">Get Product Demo</Link>

          <button className="lp-burger" aria-label="Menu" onClick={() => setMobileOpen((v) => !v)} type="button">
            <span /><span /><span />
          </button>
        </div>

        {mobileOpen && (
          <div className="lp-mobile-menu">
            {navMenu.map((item) => (
              <details key={item.label}>
                <summary>{item.label}</summary>
                <div>
                  {item.children.map((col) => (
                    <div key={col.title}>
                      <strong>{col.title}</strong>
                      <ul>
                        {col.items.map((sub) => (<li key={sub}><a href="/#features">{sub}</a></li>))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            ))}
            <Link to="/pricing">Pricing</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/contact" className="lp-btn lp-btn-primary">Get Product Demo</Link>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="pp-hero">
          <div className="lp-container pp-hero-inner">
            <span className="pp-eyebrow"><span className="pp-dot" /> TRANSPARENT PRICING</span>
            <h1 className="pp-h1">
              ElevenSquare ERP Pricing —<br />
              Simple plans for <em>real site control.</em>
            </h1>
            <p className="pp-sub">
              No hidden charges. No per-project fees. One flat rate per user — covering everything your construction
              team needs from BOQ to billing.
            </p>
            <ul className="pp-badges">
              {['No setup fee', 'Free onboarding', 'Cancel anytime', 'Mobile + Web'].map((b) => (
                <li key={b} className="pp-badge"><span className="pp-check">✓</span> {b}</li>
              ))}
            </ul>

            <div className="pp-toggle-wrap">
              <div className="pp-toggle">
                <button
                  type="button"
                  className={`pp-toggle-btn ${currency === 'INR' ? 'active' : ''}`}
                  onClick={() => setCurrency('INR')}
                >
                  🇮🇳 Indian Pricing (₹)
                </button>
                <button
                  type="button"
                  className={`pp-toggle-btn ${currency === 'USD' ? 'active' : ''}`}
                  onClick={() => setCurrency('USD')}
                >
                  🌎 International ($)
                </button>
                <span className="pp-save-tag">SAVE 23% vs MONTHLY</span>
              </div>
            </div>
          </div>
        </section>

        {/* Plans */}
        <section className="pp-plans-section">
          <div className="lp-container">
            <div className="pp-plans-head">
              <span className="pp-eyebrow pp-eyebrow-light"><span className="pp-dot" /> PLANS & PRICING</span>
              <h2 className="pp-h2">Choose the plan that fits <em>your projects.</em></h2>
            </div>

            <div className="pp-plans-grid">
              {plans.map((p) => (
                <div key={p.name} className={`pp-plan-card ${p.popular ? 'pp-plan-feat' : ''}`}>
                  {p.popular && <div className="pp-popular-tag">⭐ MOST POPULAR</div>}
                  <h3 className="pp-plan-name">{p.name}</h3>
                  <p className="pp-plan-desc">{p.desc}</p>

                  <div className="pp-price-block">
                    {p.original && <div className="pp-price-orig">{p.original}{p.period && '/User/Year'}</div>}
                    <div className="pp-price-main">
                      {p.price}
                      {p.suffix && <span className="pp-price-suffix">{p.suffix}</span>}
                    </div>
                    <div className="pp-price-period">{p.period}</div>
                    <div className="pp-min-tag">🏷 {p.minTag}</div>
                  </div>

                  {p.intro && <div className="pp-plan-intro">→ {p.intro}</div>}

                  <div className="pp-feat-head">{p.sectionTitle}</div>
                  <ul className="pp-feat-list">
                    {p.features.map((f) => (
                      <li key={f}><span className="pp-check">✓</span> {f}</li>
                    ))}
                  </ul>

                  <div className="pp-support">
                    <div className="pp-feat-head">{p.supportTitle}</div>
                    <div className="pp-support-note">{p.supportNote}</div>
                    <ul className="pp-support-list">
                      {p.support.map((s) => (<li key={s}>→ {s}</li>))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className={`lp-btn lp-btn-lg ${p.popular ? 'lp-btn-primary' : 'lp-btn-dark'} pp-cta`}
                  >
                    {p.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Add-ons */}
        <section className="pp-addons-section">
          <div className="lp-container">
            <div className="pp-plans-head">
              <span className="pp-eyebrow pp-eyebrow-light"><span className="pp-dot" /> POWER UP YOUR PLAN</span>
              <h2 className="pp-h2">Optional <em>add-ons</em> to extend your ERP.</h2>
            </div>
            <div className="pp-addons-grid">
              {addons.map((a) => (
                <div key={a.name} className="pp-addon-card">
                  <div className="pp-addon-icon">{a.icon}</div>
                  <h4>{a.name}</h4>
                  <div className="pp-addon-price">{a.price}</div>
                  <p>{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compare Plans */}
        <section className="pp-compare-section">
          <div className="lp-container">
            <div className="pp-plans-head">
              <span className="pp-eyebrow pp-eyebrow-light"><span className="pp-dot" /> COMPARE PLANS</span>
              <h2 className="pp-h2">Find the right fit for <em>your team.</em></h2>
            </div>

            <div className="pp-compare-wrap">
              <table className="pp-compare-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Starter</th>
                    <th className="pp-th-feat">Growth</th>
                    <th>Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {compareGroups.map((g) => (
                    <React.Fragment key={g.title}>
                      <tr className="pp-compare-group">
                        <td colSpan={4}>{g.title}</td>
                      </tr>
                      {g.rows.map((row) => (
                        <tr key={row[0]}>
                          <td>{row[0]}</td>
                          {row.slice(1).map((v, i) => (
                            <td key={i} className={v ? 'pp-tick' : 'pp-dash'}>
                              {v ? '✓' : '—'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Customer Stories */}
        <section className="pp-stories-section">
          <div className="lp-container">
            <div className="pp-plans-head">
              <span className="pp-eyebrow pp-eyebrow-light"><span className="pp-dot" /> CUSTOMER STORIES</span>
              <h2 className="pp-h2">Trusted by <em>500+ construction teams.</em></h2>
            </div>
            <div className="pp-stories-grid">
              {stories.map((s) => (
                <div key={s.name} className="pp-story-card">
                  <div className="pp-stars">★★★★★</div>
                  <p className="pp-quote">“{s.quote}”</p>
                  <div className="pp-author">
                    <div className="pp-avatar">{s.initials}</div>
                    <div>
                      <div className="pp-author-name">{s.name}</div>
                      <div className="pp-author-role">{s.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Start Today */}
        <section className="pp-start-section">
          <div className="lp-container pp-start-inner">
            <span className="pp-eyebrow"><span className="pp-dot" /> START TODAY</span>
            <h2 className="pp-h1 pp-start-h">
              Stop managing sites<br />on <em>WhatsApp.</em>
            </h2>
            <p className="pp-sub">
              Join 500+ construction teams using ElevenSquare to get real-time cost visibility,
              zero double entry, and complete site control — from BOQ to billing.
            </p>
            <div className="pp-start-ctas">
              <Link to="/contact" className="lp-btn lp-btn-primary lp-btn-lg">Book a Free Demo</Link>
              <Link to="/" className="lp-btn lp-btn-light lp-btn-lg">View All Features</Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="lp-section">
          <div className="lp-container">
            <h2 className="lp-h2 center">Pricing FAQs</h2>
            <div className="lp-faq">
              {faqs.map((f, i) => (
                <div className={`lp-faq-item ${openFaq === i ? 'open' : ''}`} key={f.q}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                    <span>{f.q}</span>
                    <span className="lp-faq-toggle">{openFaq === i ? '−' : '+'}</span>
                  </button>
                  {openFaq === i && <p>{f.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <footer className="lp-footer">
        <div className="lp-container lp-footer-grid">
          <div>
            <div className="lp-logo">
              <span className="lp-logo-mark">11²</span>
              <span className="lp-logo-text">ElevenSquare</span>
            </div>
            <p>
              ElevenSquare is a construction management software built to help construction companies run projects
              with clarity and control.
            </p>
          </div>
          <div>
            <h4>Our Products</h4>
            <ul>
              <li><a href="/#features">Financial Management</a></li>
              <li><a href="/#features">Labour Management</a></li>
              <li><a href="/#features">Material Management</a></li>
              <li><a href="/#features">Project Management</a></li>
              <li><a href="/#features">Contractor Management</a></li>
            </ul>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/#about">About Us</a></li>
              <li><Link to="/pricing">Check Pricing</Link></li>
              <li><a href="/#customers">Customer Stories</a></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Important Links</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms & Conditions</a></li>
              <li><a href="#partner">Channel Partner Program</a></li>
            </ul>
          </div>
        </div>
        <div className="lp-container lp-footer-bottom">
          <p>Copyright © {new Date().getFullYear()} ElevenSquare</p>
          <div className="lp-socials">
            <a href="#fb" aria-label="Facebook">f</a>
            <a href="#ig" aria-label="Instagram">i</a>
            <a href="#li" aria-label="LinkedIn">in</a>
            <a href="#yt" aria-label="YouTube">▶</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PricingPage;
