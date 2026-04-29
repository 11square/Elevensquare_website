import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import EnquiryModal from '../components/EnquiryModal';
import '../styles/LandingPage.css';
import '../styles/EnquiryModal.css';

import heroImg from '../assets/landing/construction-management-software-onsite.webp';
import client0 from '../assets/landing/client.webp';
import client1 from '../assets/landing/client-1.webp';
import client2 from '../assets/landing/client-2.webp';
import client3 from '../assets/landing/client-3.webp';
import audience1 from '../assets/landing/Untitled-design-3.webp';
import audience2 from '../assets/landing/Untitled-design-11.webp';
import audience3 from '../assets/landing/Group-30.webp';
import module1 from '../assets/landing/website-assets-square-2025-new-1.webp';
import module2 from '../assets/landing/website-assets-square-2025-new-2.webp';
import module3 from '../assets/landing/website-assets-square-2025-new-3.webp';
import feat1 from '../assets/landing/website-assets-square-2025-new-1-1.webp';
import feat2 from '../assets/landing/website-assets-square-2025-new-2-1.webp';
import feat3 from '../assets/landing/website-assets-square-2025-new-3-1.webp';
import feat4 from '../assets/landing/website-assets-square-2025-new-4-1.webp';
import feat5 from '../assets/landing/Website-icons-banner-2025-2.webp';
import aiArt from '../assets/landing/Ads-2025-square-1-1.webp';
import appArt from '../assets/landing/Website-icons-banner-2025-4.webp';
import icon1 from '../assets/landing/svgviewer-output-1.svg';
import icon2 from '../assets/landing/svgviewer-output-2.svg';
import icon3 from '../assets/landing/svgviewer-output-10.svg';
import icon4 from '../assets/landing/svgviewer-output-15.svg';
import iconSchedule from '../assets/landing/Schedule.svg';

const clientLogos = [client0, client1, client2, client3];

// Icon map for mega-menu items (lucide-style stroked SVGs)
const ICONS = {
  Planning: 'M3 21V8l9-5 9 5v13M9 21V12h6v9',
  'Sales Management': 'M3 17l6-6 4 4 8-8M14 7h7v7',
  'Design Management': 'M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6',
  Budgeting: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
  'Progress Tracking': 'M3 12h4l3-9 4 18 3-9h4',
  'Quality Management': 'M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  'Procurement Management': 'M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0',
  'Production Management': 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  'Labour Management': 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
  'Subcon Management': 'M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M8.5 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6',
  'Asset & Equipment': 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z',
  'Material Management': 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM3.27 6.96L12 12.01l8.73-5.05M12 22.08V12',
  'Project P&L': 'M3 3v18h18M7 14l4-4 4 4 6-6',
  'Vendor Billing': 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8',
  'Client Invoicing': 'M21 4H3v16h18zM3 10h18',
  'Reports & Analytics': 'M18 20V10M12 20V4M6 20v-6',
  'Builders & Developers': 'M3 21V8l9-5 9 5v13M9 21V12h6v9',
  'Interior Companies': 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  'Infra Companies': 'M2 22h20M4 22V10l8-6 8 6v12M9 22v-6h6v6',
  'Civil Contractors': 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z',
  'EPC Companies': 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  About: 'M21 12a9 9 0 11-18 0 9 9 0 0118 0zM12 16v-4M12 8h.01',
  'Case Studies': 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6',
  "What's New": 'M11 3l-1 4h4l-1 4M5 21l1-4M19 21l-1-4M3 7l9 14 9-14',
  'Feature Comparisons': 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
  'Construction Calculators': 'M4 2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2zM8 6h8M8 10h2M12 10h2M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01',
  'Construction Terms': 'M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z',
};

const navMenu = [
  {
    label: 'Features',
    children: [
      {
        title: 'Pre-Construction',
        items: ['Planning', 'Sales Management', 'Design Management', 'Budgeting'],
      },
      {
        title: 'Project Execution',
        items: ['Progress Tracking', 'Quality Management', 'Procurement Management', 'Production Management'],
      },
      {
        title: 'Resource Management',
        items: ['Labour Management', 'Subcon Management', 'Asset & Equipment', 'Material Management'],
      },
      {
        title: 'Finance & Controls',
        items: ['Project P&L', 'Vendor Billing', 'Client Invoicing', 'Reports & Analytics'],
      },
    ],
  },
  {
    label: 'Solutions',
    children: [
      { title: 'Industries', items: ['Residential Interiors', 'Commercial Fit-outs', 'Modular Kitchen & Wardrobe', 'Turnkey Design-Build', 'Hospitality & Retail'] },
    ],
  },
  {
    label: 'Resources',
    children: [
      { title: 'Learn', items: ['About', 'Case Studies', "What's New", 'Feature Comparisons', 'Interior Calculators', 'Interior Glossary'] },
    ],
  },
];

const testimonials = [
  {
    name: 'Mr. Anvesh, Founder',
    company: 'Bhavya Interiors, India',
    quote:
      'Tracking BOQs, vendor POs and carpenter expenses across our residential interior projects used to be tough. ElevenSquare ERP makes it simple with BOQ-linked budgeting, real-time DPRs and integrated client invoicing — all in one platform.',
  },
  {
    name: 'Mr. Manish, Founding Member',
    company: 'Reidus Interiors, India',
    quote:
      'With ElevenSquare ERP, giving our clients complete transparency on every revision is now effortless. Photo DPRs, BOQ-based planning and live dashboards help us share accurate room-wise progress and maintain trust on every project.',
  },
  {
    name: 'Mr. Sharad Mahalunkar, CEO',
    company: 'Shivam Design Studio, India',
    quote:
      'Handling commercial fit-outs and luxury homes needs precision and ElevenSquare ERP delivers. With BOQ-based cost tracking, DPR automation and mobile-to-ERP connectivity, we stay on schedule and protect margins across every site.',
  },
  {
    name: 'Mr. Ali Afzal, Project Head',
    company: 'Dfine Homes, India',
    quote:
      'For a turnkey team handling interiors and small build projects, ElevenSquare ERP has been a game-changer. From digital DPRs to BOQ-linked planning, it keeps every task organised and ensures smooth coordination between studio and site.',
  },
  {
    name: 'Mr. Hemant Patel, Founder',
    company: 'HEM Modular & Interiors, India',
    quote:
      'ElevenSquare ERP helps us manage modular kitchen and full-home interior projects with ease. From BOQ-based planning to real-time cost tracking and DPR updates, it gives us complete control over project execution and margins.',
  },
  {
    name: 'Mr. Vikram, CEO',
    company: 'Cfolios Design & Construction, India',
    quote:
      'ElevenSquare ERP changed the way we manage projects. BOQ-based planning, real-time DPR tracking, and mobile-to-ERP connectivity make construction project management seamless for our building and interior works.',
  },
];

const faqs = [
  {
    q: 'What is Interior Design Management Software?',
    a: 'Interior Design Management Software is a digital platform that helps studios plan, execute and monitor interior projects from concept to handover. It manages BOQs, vendor POs, carpenter attendance, site progress and client billing in one place. ElevenSquare goes further as a true studio ERP that focuses on margin protection by integrating financial data with site activity.',
  },
  {
    q: 'What is the best interior design management software in India?',
    a: 'ElevenSquare is one of India’s leading interior design management platforms used by 500+ studios and turnkey firms for BOQ control, project tracking and accurate client billing. The website and app give your studio and site team flexibility to collaborate in real time with connected workflows.',
  },
  {
    q: 'How can ElevenSquare benefit interior design studios?',
    a: 'ElevenSquare ERP streamlines studio operations, making it effortless to handle multiple residential and commercial projects. It automates carpenter attendance and salary calculations, enables seamless studio-to-site collaboration, boosts productivity and protects project margins.',
  },
  {
    q: 'How does the software help reduce cost?',
    a: 'It prevents material wastage on site, tracks every PO against BOQ, automates client billing, and aligns studio and site teams — reducing project costs by 7–10% and protecting your margins.',
  },
  {
    q: 'How is ElevenSquare different from other interior or construction ERP systems?',
    a: 'Unlike traditional ERPs that are complex and time-consuming to deploy, ElevenSquare is built specifically for interior design studios and turnkey firms — with real-time site updates via mobile and BOQ-first planning on desktop.',
  },
  {
    q: 'Does ElevenSquare work on both mobile and desktop?',
    a: 'Yes. ElevenSquare is a hybrid platform with a user-friendly mobile app for real-time site tracking and a robust desktop ERP for BOQ planning, vendor management, analytics and financial control.',
  },
  {
    q: 'Does it integrate with accounting tools?',
    a: 'Yes. ElevenSquare integrates seamlessly with Tally and Zoho Books, ensuring vendor bills, client invoices and project expenses sync automatically with your accounts.',
  },
];

const LandingPage = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('es_enquiry_seen')) return;
    const t = setTimeout(() => {
      setEnquiryOpen(true);
      sessionStorage.setItem('es_enquiry_seen', '1');
    }, 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="lp-root">
      <SiteHeader />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
      <button
        type="button"
        className="lp-btn lp-btn-primary lp-fab-demo"
        onClick={() => setEnquiryOpen(true)}
        aria-label="Request a free demo"
      >
        Request Demo
      </button>
      {/* Legacy inline header kept (hidden) to avoid touching unrelated state. */}
      <header className="lp-header" style={{ display: 'none' }}>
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
                            <li key={sub}>
                              <a href="#features">
                                {ICONS[sub] && (
                                  <span className="lp-mega-ico" aria-hidden="true">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                      <path d={ICONS[sub]} />
                                    </svg>
                                  </span>
                                )}
                                <span>{sub}</span>
                              </a>
                            </li>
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

          <Link to="/contact" className="lp-btn lp-btn-primary lp-btn-sm">
            Get Product Demo
          </Link>

          <button
            className="lp-burger"
            aria-label="Menu"
            onClick={() => setMobileOpen((v) => !v)}
            type="button"
          >
            <span />
            <span />
            <span />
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
                        {col.items.map((sub) => (
                          <li key={sub}><a href="#features">{sub}</a></li>
                        ))}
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
        <section className="lp-hero lp-container">
          <div className="lp-hero-text">
            <p className="lp-eyebrow">Interior Design Project Management Software</p>
            <h1 className="lp-h1">Interior Design ERP Built to Protect Your Margins on Every Project</h1>
            <p className="lp-lead">
              Stop losing hours to WhatsApp approvals, mood-board chaos, and Excel BOQs that never
              match site reality. ElevenSquare is the all-in-one studio ERP that connects your
              designers, site supervisors, vendors, and accounts — giving you real-time control
              over moodboards, BOQs, vendor POs, site execution, and client billing.
            </p>

            <div className="lp-stats">
              <div><strong>2X</strong><span>Studio &lt;-&gt; Site<br />Coordination</span></div>
              <div><strong>25%</strong><span>Faster Project<br />Handover</span></div>
              <div><strong>10%</strong><span>Higher Project<br />Margins</span></div>
            </div>

            <div className="lp-hero-cta">
              <Link to="/contact" className="lp-btn lp-btn-primary lp-btn-lg">Get Free Demo</Link>
            </div>
          </div>
          <div className="lp-hero-image">
            <img src={heroImg} alt="ElevenSquare interior design ERP dashboard" className="lp-hero-pic" />
          </div>
        </section>

        {/* Trusted by */}
        <section className="lp-container">
          <div className="lp-trusted">
            <div>
              <h2>Trusted by 500+ Interior Design Studios & Turnkey Firms</h2>
              <p>
                Residential interior designers, commercial fit-out contractors, modular kitchen
                brands, and turnkey design-build firms across India and the Middle East trust
                ElevenSquare to replace WhatsApp, Excel, and Tally with one connected studio
                platform.
              </p>
            </div>
            <div className="lp-logo-rows">
              {clientLogos.map((src, i) => (
                <div key={i} className="lp-logo-cell">
                  <img src={src} alt="Trusted client logos" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Audience */}
        <section className="lp-container lp-section">
          <h2 className="lp-h2 center">Complete ERP Platform for Every Type of Interior Design Business</h2>
          <p className="lp-sub center">
            Whether you run a boutique residential studio, a commercial fit-out company, or a
            multi-city turnkey design-build firm, ElevenSquare adapts to your workflow.
          </p>
          <div className="lp-audience">
            {[
              {
                n: '01', t: 'Design Studios & Principals', img: audience1,
                d: 'Get complete visibility across moodboards, BOQs, vendor POs and client cash flow. Track every project room-by-room, monitor margins and stay in control from concept to handover.',
              },
              {
                n: '02', t: 'Turnkey & Design-Build Firms', img: audience2,
                d: 'Streamline design-to-execution workflows, manage RFQs to carpenters and modular vendors, and coordinate site supervisors from one system. Reduce delays and deliver projects faster.',
              },
              {
                n: '03', t: 'Fit-out & Site Execution Contractors', img: audience3,
                d: 'Manage daily site execution, track carpenter and labour productivity, materials and subcontractors with ease. Get real-time control over snag lists, costs and profitability.',
              },
            ].map((a) => (
              <div className="lp-audience-card" key={a.n}>
                <img src={a.img} alt={a.t} className="lp-audience-img" />
                <span className="lp-audience-num">{a.n}</span>
                <h3>{a.t}</h3>
                <p>{a.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Modules */}
        <section className="lp-container lp-section" id="features">
          <div className="lp-pill"><img src={iconSchedule} alt="" style={{ width: 14, height: 14, verticalAlign: 'middle', marginRight: 6 }} />ElevenSquare ERP</div>
          <h2 className="lp-h2 center">Everything You Need to Run Interior Design Projects in One Platform</h2>
          <p className="lp-sub center">
            Our cloud-based interior design management software unifies moodboards and BOQs,
            material and inventory control, carpenter and labour management, vendor coordination,
            project budgeting and client invoicing.
          </p>
          <div className="lp-modules">
            {[
              { t: 'Project & Site Management', img: module1, d: 'Manage tasks, schedules, room-wise progress, materials and labour with one connected platform.' },
              { t: 'Cost Control & Project Profitability', img: module2, d: 'Track BOQ vs actuals, vendor PO costs and labour spend to protect margins on every project.' },
              { t: 'Insights & Resource Tracking', img: module3, d: 'Real-time insights into timelines, costs, carpenters and material usage across multiple sites.' },
            ].map((m) => (
              <div className="lp-module-card" key={m.t}>
                <img src={m.img} alt={m.t} className="lp-module-thumb" />
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Control */}
        <section className="lp-section lp-bg-soft">
          <div className="lp-container">
            <h2 className="lp-h2 center">Take Complete Control of Your Interior Projects with ElevenSquare</h2>
            <p className="lp-sub center">
              Running interior projects means juggling client revisions, vendor lead times, site
              snags and tight budgets — often across multiple homes and offices at once.
              ElevenSquare gives you a unified platform to plan, execute and monitor everything
              from one place.
            </p>
            <div className="lp-grid-2">
              {[
                { t: 'Multi Level Approvals', icon: icon1, d: 'Every BOQ revision, vendor PO, carpenter payment and client invoice goes through a defined approval chain. Every approval is logged with approver name, timestamp and action.' },
                { t: 'Multi Site Visibility from One Dashboard', icon: icon2, d: 'Studio principals see project health, carpenter attendance, vendor PO status and financial performance across every active interior site from one dashboard.' },
                { t: 'BOQ vs Actuals in Real Time', icon: icon3, d: 'Every material receipt, carpenter wage, vendor bill and site expense updates project cost data the moment it is recorded at site.' },
                { t: 'Finance Connected to Design & Site', icon: icon4, d: 'A material delivery recorded at site flows into procurement, updates inventory, triggers bill matching and reflects in project P&L — without re-entering data.' },
              ].map((c) => (
                <div className="lp-feature-card" key={c.t}>
                  <img src={c.icon} alt="" className="lp-feature-icon" />
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature alternating sections */}
        <section className="lp-container lp-section">
          <h2 className="lp-h2 center">Core Features of ElevenSquare Interior Design Management Software</h2>
          <p className="lp-sub center">
            Stop juggling between WhatsApp, Excel, Tally and PDF BOQs. ElevenSquare is a complete
            studio platform that unifies every part of your operations — from design and BOQ
            approval to procurement, site execution and client billing.
          </p>

          {[
            {
              t: 'Project & BOQ Management', img: feat1,
              d: 'ElevenSquare connects your studio and site seamlessly. Track room-wise progress, manage tasks and update work from the mobile app, while the desktop platform powers BOQ planning, budgeting and detailed reporting.',
              bullets: ['Connect studio to site', 'Create DPRs in a click', 'Track snags & revisions in realtime'],
              flip: false,
            },
            {
              t: 'Material & Inventory Management', img: feat2,
              d: 'Track and control interior materials — plywood, laminates, hardware, lighting — in real time. Get full control over material flow, BOQ budgets and supplier balances across sites.',
              bullets: ['Automate RFQ – PO – GRN workflow', 'Control material budget with approval flow', 'Track supplier balances in real time'],
              flip: true,
            },
            {
              t: 'GPS Based Attendance & Carpenter Management', img: feat3,
              d: 'No more paper registers or guesswork. Get accurate attendance & payroll for carpenters, polishers and labour. Manage your workforce and payments with smart workforce management.',
              bullets: ['Monitor daily attendance using GPS', 'Manage carpenter costs & payments', 'Punch in & Punch out control'],
              flip: false,
            },
            {
              t: 'Client Billing & Expense Management', img: feat4,
              d: 'With robust financial tools, gain full visibility over project finances with real-time tracking to optimise cash flow and protect studio margins.',
              bullets: ['Track BOQ vs expenses', 'Track project-wise P&L updated in real time', 'Quick client invoices, faster collections'],
              flip: true,
            },
            {
              t: 'Vendors & Subcontractor Management', img: feat5,
              d: 'Manage carpenters, modular vendors, polishers and suppliers without the chaos. Establish clear expectations and accountability for reliable vendor delivery.',
              bullets: ['Create vendor & carpenter work orders', 'Monitor progress against order', 'Manage contracts, invoices & payments'],
              flip: false,
            },
          ].map((f) => (
            <div className={`lp-feature-row ${f.flip ? 'flip' : ''}`} key={f.t}>
              <div className="lp-feature-visual">
                <img src={f.img} alt={f.t} />
              </div>
              <div className="lp-feature-content">
                <h3 className="lp-h3">{f.t}</h3>
                <p>{f.d}</p>
                <ul className="lp-checks">
                  {f.bullets.map((b) => (
                    <li key={b}>
                      <span className="lp-check">✓</span> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        {/* AI */}
        <section className="lp-section lp-bg-dark">
          <div className="lp-container lp-ai">
            <div>
              <h2 className="lp-h2">Digitise Your Interior Design Studio with ElevenSquare AI</h2>
              <p>
                Every carpenter attendance entry, material receipt, site photo and revision your
                team logs daily becomes intelligence. ElevenSquare AI turns that verified site data
                into decisions — so principals, project managers, site supervisors and accounts
                always know what is happening on every project and what needs attention next.
              </p>
            </div>
            <div className="lp-ai-art">
              <img src={aiArt} alt="ElevenSquare AI" />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="lp-section lp-bg-tint">
          <div className="lp-container">
            <h2 className="lp-h2 center">What Interior Design Studios Say About ElevenSquare</h2>
            <p className="lp-sub center">
              Read user reviews and see how ElevenSquare has transformed these design studios and
              turnkey firms.
            </p>
            <div className="lp-testimonials">
              {testimonials.map((t) => (
                <div className="lp-test-card" key={t.name}>
                  <h4>{t.name}</h4>
                  <strong>{t.company}</strong>
                  <p>{t.quote}</p>
                  <div className="lp-quote-mark">”</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What makes different */}
        <section className="lp-section">
          <div className="lp-container">
            <h2 className="lp-h2 center">What Makes ElevenSquare Different</h2>
            <p className="lp-sub center">
              When studios use Excel for BOQs, WhatsApp for site updates, Tally for accounting and
              email for client approvals, every function operates in isolation. Running interior
              projects profitably requires integrated systems where every transaction connects
              across modules — without duplicate entry.
            </p>
            <div className="lp-grid-2">
              {[
                ['Built with Interior Design Experts, For Studios', 'Designed specifically for interior designers and turnkey firms — not just generic ERP users. We continuously evolve our features based on real studio and site input.'],
                ['Consistent Feature Enhancements', 'We release product updates regularly to reflect changing studio and on-site demands. Every release removes friction and boosts your team’s productivity.'],
              ].map(([t, d]) => (
                <div className="lp-feature-card" key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <div className="lp-grid-3">
              {[
                ['Templates Built for Interior Studios', 'Preloaded with ready-to-use templates for room-wise BOQs, vendor POs, carpenter billing, daily reports and client invoicing.'],
                ['Dashboards and Smart Reports', 'Track project progress, carpenter productivity, cost-to-completion and profit margins from centralised, interactive dashboards.'],
                ['Smooth Migration from Excel & Other Tools', 'We import your BOQs, contacts and project records to set you up on ElevenSquare fast and without hassle.'],
              ].map(([t, d]) => (
                <div className="lp-feature-card" key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="lp-section lp-bg-tint">
          <div className="lp-container lp-integrations">
            <div>
              <h2 className="lp-h2">Interior Design ERP That Integrates with Your Existing Tools</h2>
              <p>
                ElevenSquare connects seamlessly with the tools your studio already uses, so
                project data flows into one system without duplication or confusion. Integrates
                with accounting, communication and productivity tools like Tally, Zoho Books, SAP,
                WhatsApp and Excel.
              </p>
            </div>
            <div className="lp-integration-grid">
              {['Tally', 'Zoho', 'SAP', 'WhatsApp', 'Excel', 'Slack', 'Gmail', 'Drive', 'Teams'].map((i) => (
                <div key={i} className="lp-integration-cell">{i}</div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="lp-container lp-section">
          <h2 className="lp-h2">FAQs</h2>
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
        </section>

        {/* Final CTA */}
        <section className="lp-container lp-section" id="pricing">
          <div className="lp-cta-banner">
            <h2>You Focus on Designing Beautiful Spaces — Let ElevenSquare ERP Run the Studio</h2>
            <Link to="/pricing" className="lp-btn lp-btn-light lp-btn-lg">Check Pricing</Link>
          </div>
        </section>

        {/* Mobile App */}
        <section className="lp-section">
          <div className="lp-container lp-app-row">
            <div>
              <h2 className="lp-h2">Interior Design Project & Field Management App for Site Teams</h2>
              <p>
                Manage site work, track daily room-wise progress and update tasks from anywhere
                with the ElevenSquare field management app. Designed for site supervisors,
                carpenters and project managers, the app keeps work on track with real-time
                updates synced to your studio ERP.
              </p>
              <div className="lp-app-buttons">
                <a className="lp-btn lp-btn-dark" href="#ios">iOS App</a>
                <a className="lp-btn lp-btn-dark" href="#android">Android App</a>
              </div>
            </div>
            <div className="lp-app-art">
              <img src={appArt} alt="ElevenSquare mobile app" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default LandingPage;
