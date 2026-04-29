import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import './ARCProPage.css';

/* ---------- Mockups ---------- */

function HeroMockup() {
  return (
    <div className="arc-mock arc-mock-hero">
      <div className="arc-mock-grid">
        <div className="arc-mock-card">
          <div className="arc-mock-label">Project Budget</div>
          <div className="arc-mock-value">₹2.4 Cr</div>
          <div className="arc-mock-sub">3 active towers</div>
          <ul className="arc-mock-list">
            <li><span>Apartment 12B</span><strong>78%</strong></li>
            <li><span>Office Interiors</span><strong>62%</strong></li>
            <li><span>Retail Showroom</span><strong>44%</strong></li>
          </ul>
        </div>
        <div className="arc-mock-card">
          <div className="arc-mock-label">Site Progress</div>
          <ul className="arc-mock-stack">
            <li>
              <span className="arc-emoji">🛋</span>
              <div><strong>Apartment 12B</strong><em>Joinery · Living + Kitchen</em></div>
              <span className="arc-pct">78%</span>
            </li>
            <li>
              <span className="arc-emoji">🏢</span>
              <div><strong>Office Interiors</strong><em>Acoustic ceiling · Floor 6</em></div>
              <span className="arc-pct">62%</span>
            </li>
            <li>
              <span className="arc-emoji">🛍</span>
              <div><strong>Retail Showroom</strong><em>MEP &amp; flooring</em></div>
              <span className="arc-pct">44%</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="arc-mock-row">
        <div className="arc-pill arc-pill-warn">Veneer cost 12% over budget</div>
        <div className="arc-pill arc-pill-info"><strong>42</strong> site team members · attendance verified</div>
        <div className="arc-pill arc-pill-good">+₹4.2L gross margin · Apartment 12B</div>
      </div>
    </div>
  );
}

function ProblemMock({ kind }) {
  if (kind === 'cost') {
    return (
      <div className="arc-mini">
        <div className="arc-mini-head"><span>Apartment 12B — Cost Tracker</span><em>Excel · Apr</em></div>
        <ul className="arc-mini-rows">
          <li><span>Joinery</span><b>₹18L</b><em className="arc-bad">₹24L</em></li>
          <li><span>False Ceiling</span><b>₹6L</b><em className="arc-bad">₹8.4L</em></li>
          <li><span>Polishing</span><b>₹3L</b><em className="arc-bad">₹4.1L</em></li>
          <li className="arc-mini-total"><span>Overrun</span><em className="arc-bad">₹9.5L</em></li>
        </ul>
      </div>
    );
  }
  if (kind === 'client') {
    return (
      <div className="arc-mini">
        <div className="arc-mini-head"><span>📞 Anil Mehta — Client</span><em>12 missed calls</em></div>
        <ul className="arc-mini-chat">
          <li>How is the joinery coming along? <em>Unanswered</em></li>
          <li>When is handover? <em>9:42 AM</em></li>
          <li>Send me site photos <em className="arc-bad">3 days late</em></li>
          <li className="arc-mini-reply">Will update you soon</li>
        </ul>
      </div>
    );
  }
  if (kind === 'subcon') {
    return (
      <div className="arc-mini">
        <div className="arc-mini-head"><span>Bill — Ramesh Joinery</span><em className="arc-bad">No verification</em></div>
        <ul className="arc-mini-rows">
          <li><span>Claimed</span><b>1,180 sqft</b><em>Unverified</em></li>
          <li><span>Actual on site</span><b>—</b><em>Unknown</em></li>
          <li><span>Approved &amp; paid</span><b>₹3.24L</b></li>
          <li className="arc-mini-total"><span>Overbilled</span><em className="arc-bad">~280 sqft</em></li>
        </ul>
      </div>
    );
  }
  if (kind === 'labour') {
    return (
      <div className="arc-mini">
        <div className="arc-mini-head"><span>Site Register — Office Interiors, Day 18</span><em>Manual</em></div>
        <ul className="arc-mini-rows">
          <li><span>Rajesh — Carpenter</span><em className="arc-bad">Off-site</em></li>
          <li><span>Suresh — Helper</span><em className="arc-bad">Not verified</em></li>
          <li><span>Ahmed — Polisher</span><em className="arc-bad">Marked absent</em></li>
          <li className="arc-mini-total"><span>Payroll auto-calculated</span><em className="arc-bad">Wrong data</em></li>
        </ul>
      </div>
    );
  }
  // pnl
  return (
    <div className="arc-mini">
      <div className="arc-mini-head"><span>Project Cost — Apartment 12B Fit-out</span><em className="arc-bad">₹9.5L undetected</em></div>
      <div className="arc-spark">
        {[12,18,22,28,35,44,52,60].map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="arc-mini-foot"><span>Apr</span><span>Nov</span></div>
    </div>
  );
}

function SolutionMock({ kind }) {
  if (kind === 'budget') {
    return (
      <div className="arc-mini arc-mini-good">
        <div className="arc-mini-head"><span>Live Budget — Apartment 12B</span><em className="arc-good">On track</em></div>
        <ul className="arc-mini-rows">
          <li><span>Joinery</span><b>₹17L</b><em className="arc-good">−2%</em></li>
          <li><span>False Ceiling</span><b>₹5.4L</b><em className="arc-good">−7%</em></li>
          <li><span>Site Team</span><b>₹2.8L</b><em className="arc-good">−5%</em></li>
          <li className="arc-mini-total"><span>Saved this week</span><em className="arc-good">₹1.2L</em></li>
        </ul>
      </div>
    );
  }
  if (kind === 'client') {
    return (
      <div className="arc-mini arc-mini-good">
        <div className="arc-mini-head"><span>Client Portal — Mehta Apartment Fit-out</span><em className="arc-good">Auto shared</em></div>
        <ul className="arc-mini-stack">
          <li><strong>Site Demolition</strong><em>14 Feb · 8 photos</em><span className="arc-pct arc-good">Done</span></li>
          <li><strong>Joinery Installation</strong><em>78% complete</em><span className="arc-pct">78%</span></li>
          <li><strong>Polishing &amp; Handover</strong><em>Target Mar 2026</em><span className="arc-pct">Mar 26</span></li>
        </ul>
      </div>
    );
  }
  if (kind === 'subcon') {
    return (
      <div className="arc-mini arc-mini-good">
        <div className="arc-mini-head"><span>Bill Match — Ramesh Joinery</span><em className="arc-good">₹78K saved</em></div>
        <ul className="arc-mini-rows">
          <li><span>Claimed</span><b>1,180 sqft</b><em>Unverified</em></li>
          <li><span>Measured</span><b>900 sqft</b><em className="arc-good">Verified</em></li>
          <li className="arc-mini-total"><span>Approved</span><em className="arc-good">₹2.46L</em></li>
        </ul>
      </div>
    );
  }
  // labour
  return (
    <div className="arc-mini arc-mini-good">
      <div className="arc-mini-head"><span>Site Team — All Projects</span><em className="arc-good">42 verified</em></div>
      <ul className="arc-mini-stack">
        <li><strong>Rajesh K.</strong><em>Apartment 12B · 8:04 AM</em><span className="arc-pct arc-good">In</span></li>
        <li><strong>Suresh H.</strong><em>Office Interiors · 8:11 AM</em><span className="arc-pct arc-good">In</span></li>
        <li><strong>Ahmed P.</strong><em>Apartment 12B · 8:22 AM</em><span className="arc-pct arc-good">In</span></li>
      </ul>
    </div>
  );
}

function FeatureMock({ kind }) {
  if (kind === 'execution') {
    return (
      <div className="arc-mini arc-mini-lg">
        <div className="arc-mini-head"><span>Site Activity — Apartment 12B, Living Room</span><em className="arc-good">Live</em></div>
        <div className="arc-stat-row">
          <div><strong>78%</strong><em>Overall</em></div>
          <div><strong>4</strong><em>DPR Today</em></div>
          <div><strong>2</strong><em>Issues Open</em></div>
        </div>
        <ul className="arc-mini-stack">
          <li><strong>Wardrobe Joinery</strong><em>Due 12 Apr · Ramesh Team</em><span className="arc-pct">88%</span></li>
          <li><strong>Lighting &amp; Wiring</strong><em>Due 18 Apr · Suresh Elec</em><span className="arc-pct">68%</span></li>
          <li><strong>Wall Paneling — Bedroom</strong><em className="arc-bad">Delayed 3 days</em><span className="arc-pct arc-bad">45%</span></li>
        </ul>
        <div className="arc-alert">⚠️ Delay flagged — veneer delivery delayed 2 days</div>
      </div>
    );
  }
  if (kind === 'client') {
    return (
      <div className="arc-mini arc-mini-lg">
        <div className="arc-mini-head"><span>Client Report — Mehta Apartment Fit-out</span><em className="arc-good">Shared</em></div>
        <div className="arc-stat-row">
          <div><strong>3</strong><em>Done</em></div>
          <div><strong>2</strong><em>In Progress</em></div>
          <div><strong>1</strong><em>Upcoming</em></div>
        </div>
        <ul className="arc-mini-stack">
          <li><strong>Site Demolition</strong><em>14 Feb · 8 photos</em><span className="arc-pct arc-good">Done</span></li>
          <li><strong>Joinery Installation</strong><em>In progress · 78%</em><span className="arc-pct">78%</span></li>
          <li><strong>Polishing &amp; Handover</strong><em>Target Mar 2026</em><span className="arc-pct">Mar 26</span></li>
        </ul>
        <div className="arc-alert arc-alert-good">📷 14 photos · Living room veneer installed · 2 hrs ago</div>
      </div>
    );
  }
  if (kind === 'subcon') {
    return (
      <div className="arc-mini arc-mini-lg">
        <div className="arc-mini-head"><span>Subcontractor Console</span><em className="arc-good">Live</em></div>
        <div className="arc-stat-row">
          <div><strong>6</strong><em>Active</em></div>
          <div><strong>2</strong><em>Bills Pending</em></div>
          <div><strong>₹4.2L</strong><em>Saved</em></div>
        </div>
        <ul className="arc-mini-stack">
          <li><strong>Ramesh Joinery — Wardrobes</strong><em>WO #14 · Apartment 12B · Measured</em><span className="arc-pct">74%</span></li>
          <li><strong>Suresh Lighting — Wiring</strong><em>WO #09 · Office Interiors</em><span className="arc-pct">55%</span></li>
          <li><strong>Ahmed Polishing — Veneer</strong><em className="arc-bad">Bill awaiting verification</em><span className="arc-pct arc-bad">Pending</span></li>
        </ul>
      </div>
    );
  }
  // resources
  return (
    <div className="arc-mini arc-mini-lg">
      <div className="arc-mini-head"><span>Site Team &amp; Material — All Projects</span><em className="arc-good">Live</em></div>
      <div className="arc-stat-row">
        <div><strong>42</strong><em>Present</em></div>
        <div><strong>3</strong><em>Absent</em></div>
        <div><strong>₹84K</strong><em>Payroll Wk</em></div>
      </div>
      <ul className="arc-mini-stack">
        <li><strong>Rajesh Kumar</strong><em>Apartment 12B · 8:04 AM</em><span className="arc-pct arc-good">In</span></li>
        <li><strong>Suresh Helper</strong><em>Office Interiors · 8:11 AM</em><span className="arc-pct arc-good">In</span></li>
        <li><strong>Ahmed Polisher</strong><em className="arc-bad">Not punched in</em><span className="arc-pct arc-bad">Absent</span></li>
      </ul>
      <div className="arc-mini-foot arc-mini-foot-grid">
        <span>Teak Veneer · 24 sheets</span>
        <span className="arc-bad">MDF Boards · Low stock</span>
        <span>Marble Slabs · 8 lots</span>
      </div>
    </div>
  );
}

/* ---------- Page Data ---------- */

const problems = [
  { n: '01', tag: 'Cost Leakage', title: 'Budget overruns surface only after handover', desc: 'BOQs are built once and rarely refreshed. By the time the overrun is visible on a fit-out, the project is already done — there is nothing left to fix.', mock: 'cost' },
  { n: '02', tag: 'Operations', title: 'Clients call every day for the same updates', desc: 'Homeowners and clients have no visibility into site activity. Every update needs a call, a photo hunt, and a manual summary.', mock: 'client' },
  { n: '03', tag: 'Cost Leakage', title: 'Vendor bills exceed actual work done', desc: 'Without measured quantities tied to bills, joinery and finishing vendors overbill quietly. Disputes only happen after payment is already out.', mock: 'subcon' },
  { n: '04', tag: 'Operations', title: 'Site team attendance is unverified across projects', desc: 'Manual registers count team members who never showed up. Payroll disputes follow every month — after wages are paid.', mock: 'labour' },
  { n: '05', tag: 'Visibility', title: 'No live P&L view across phases and projects', desc: 'Project cost is visible only after every bill arrives — usually post-handover. By then, overruns are history, not decisions.', mock: 'pnl' },
];

const solutions = [
  { title: 'A single, live project budget', desc: 'Every PO, vendor bill and DPR flows into one BOQ-linked budget that updates as work happens. Cost slippage on a fit-out is visible the same day, not at handover.', mock: 'budget' },
  { title: 'Client portal with auto-shared updates', desc: 'Homeowners and clients see milestones, photos and progress without a single phone call. Designers stay focused on site, not on follow-ups.', mock: 'client' },
  { title: 'Vendor bills matched to measured quantities', desc: 'Site supervisors log measured joinery and finishing work; bills are auto-checked against quantity before approval. Overbilling is caught before money moves.', mock: 'subcon' },
  { title: 'Attendance tracking', desc: 'Carpenters, polishers and helpers mark attendance from a single check-in app. Payroll runs on verified data — ghost workers and disputes disappear.', mock: 'labour' },
];

const features = [
  {
    icon: '⏲',
    eyebrow: 'Project Execution',
    title: 'Deliver every fit-out on time and within budget',
    desc: 'ARC Pro turns your project schedule into a live execution plan. Track joinery, ceiling, flooring and finishing tasks, dependencies and DPRs in one view, with early alerts when any activity starts slipping.',
    bullets: ['Instant site updates from mobile', 'Photo-backed daily progress reports', 'Activity and milestone tracking with delay alerts'],
    mock: 'execution',
  },
  {
    icon: '📣',
    eyebrow: 'Client Transparency',
    title: 'Give clients real updates without daily phone calls',
    desc: 'Homeowners, principals and stakeholders see real progress through a clean client portal — milestones, geo-tagged photos and timelines, all updated automatically.',
    bullets: ['Real-time progress shared automatically', 'Geo-tagged, time-stamped site photos', 'Milestone tracking visible to every stakeholder'],
    mock: 'client',
  },
  {
    icon: '🪚',
    eyebrow: 'Vendor Management',
    title: 'Stop joinery and finishing bills from running away from work',
    desc: 'Issue work orders to your vendors, track progress and verify every bill against measured quantities — before approval, not after a dispute.',
    bullets: ['Issue and track work orders by trade', 'Measured-quantity bill verification', 'Vendor performance scorecards'],
    mock: 'subcon',
  },
  {
    icon: '🛋',
    eyebrow: 'Resource Management',
    title: 'Verified site team and live material visibility',
    desc: 'See how many team members are on every project today and what veneer, MDF or marble is in or out of stores — payroll and procurement run on real numbers.',
    bullets: ['Attendance tracking for site teams', 'Auto payroll on verified attendance', 'Material in/out tracking with low-stock alerts'],
    mock: 'resources',
  },
];

const integrations = ['Tally', 'Attendance', 'WhatsApp', 'Zoho Books', 'Excel', 'PDF Reports'];

const stats = [
  { k: '6+', v: 'Tools ARC Pro replaces or connects' },
  { k: '500+', v: 'Interior & architecture firms running on ARC Pro' },
  { k: '3 days', v: 'Average time to go live' },
];

const ratings = [
  { label: 'Budget Visibility', score: '4.9' },
  { label: 'Client Reporting', score: '4.8' },
  { label: 'Site Team Tracking', score: '4.9' },
  { label: 'Vendor Control', score: '4.8' },
];

const testimonials = [
  {
    initial: 'M', name: 'Mr. Manish Kumar', org: 'Reidius Interiors, Jaipur · Interior Design & Build',
    title: 'Client discussions got easier the moment we stopped guessing',
    body: 'We needed a way to share clear fit-out updates with clients. With ARC Pro, all the progress and cost details sit in one place. Discussions became smoother because we were talking with site data, not estimates.',
    tags: ['Client Updates', 'Budget Visibility', 'Progress Tracking'],
  },
  {
    initial: 'H', name: 'Mr. Hiren Patel', org: 'DCC Interiors, Mumbai · Interior Fit-out',
    title: 'We stopped finding overruns after handover',
    body: 'We needed a system to track expenses and control project cost on every fit-out. ARC Pro helps us monitor spending at activity level instead of discovering overruns later. Financial visibility now sits next to daily execution.',
    tags: ['Cost Control', 'Activity Tracking', 'Budget vs Actual'],
  },
  {
    initial: 'M', name: 'Mr. Mohammad Taqi', org: 'Hydro Master, Qatar · Architecture & Interiors',
    title: 'Reports that actually match what happened on site',
    body: 'Sharing reports with clients used to take hours. With ARC Pro we generate structured PDF reports straight from project data — no confusion between site and studio numbers.',
    tags: ['PDF Reports', 'Site to Studio', 'Client Sharing'],
  },
  {
    initial: 'A', name: 'Mr. Anvesh', org: 'Bhavya Design Studio, Andhra Pradesh · Architecture',
    title: 'Decisions based on real execution, not reconciled spreadsheets',
    body: 'We wanted reports that match site activity. With ARC Pro, project data and cost records stay consistent. Analysis is clearer and decisions are based on real execution.',
    tags: ['Data Accuracy', 'Project Reporting', 'Cost Records'],
  },
];

const faqs = [
  { q: 'Does ARC Pro work for multi-site and multi-phase fit-outs?', a: 'Yes. ARC Pro is built for interior and architecture firms running multiple sites and phases — each with its own BOQ, schedule and live P&L, rolled up into a studio-wide view.' },
  { q: 'How does ARC Pro prevent vendor overbilling?', a: 'Every joinery, ceiling and finishing bill is matched to measured quantities entered by site supervisors before approval. Overbilling is caught before payment, not after a dispute.' },
  { q: 'Can homeowners and clients see project progress?', a: 'Yes. Each fit-out has a client portal with milestones, photos and updates auto-shared — no daily phone calls needed.' },
  { q: 'Does ARC Pro integrate with Tally and Zoho Books?', a: 'Yes. ARC Pro connects with common accounting tools so your finance team keeps a single source of truth.' },
  { q: 'How long does it take to go live on ARC Pro?', a: 'Most studios go live in under three days with a dedicated onboarding manager — including BOQ import and team training.' },
  { q: 'Does ARC Pro work on mobile at the project site?', a: 'Yes. Site supervisors update DPRs, photos and attendance from a mobile app designed for daily site use.' },
  { q: 'Can I track project P&L in real time across all sites?', a: 'Yes. Every cost entry feeds a live P&L per project, per phase and across the studio — refreshed in real time.' },
  { q: 'What is the pricing for interior & architecture firms?', a: 'See our pricing page for current plans. Most studio accounts are priced per active project with unlimited site users.' },
];

const beforeWith = [
  {
    before: 'Vendor bills come in and get paid. Nobody checks whether the work was actually done or whether it matches the PO. Disputes only show up after money has moved.',
    after: 'Every vendor bill is matched to a PO and a measured-quantity record before approval. Multi-level sign-offs mean nothing is paid until the right person signs.',
  },
  {
    before: 'Scope grows through WhatsApp messages and verbal “please manage it” conversations. By the time you total the project, you are over budget with no record to bill the client.',
    after: 'BOQs, scope items and change orders are tracked digitally from day one. Every change is timestamped and client approval is captured in the system, not in a chat thread.',
  },
  {
    before: 'Site team attendance is marked manually by a supervisor. Payroll is calculated at month end from a register that may or may not reflect what actually happened on site.',
    after: 'Carpenters, polishers and helpers mark attendance through a single check-in app. Payroll runs from verified data — no manual reconciliation, no monthly disputes.',
  },
  {
    before: 'You discover the project lost money only after handover, when every bill is in. There is no way to spot margin erosion mid-project while there is still time to fix it.',
    after: 'Live project P&L updates as bills come in and work progresses. You see margin erosion the week it happens — with time left to act on it.',
  },
];

const manualRows = [
  { tag: 'Vendor Bills', text: 'Bills approved over WhatsApp. Nobody checks if the work was done or matches the PO. The loss surfaces only at the end.' },
  { tag: 'Project Cost', text: 'Total cost is visible only after handover, when every bill is finally in. Overruns have already happened.' },
  { tag: 'Scope Changes', text: 'Clients ask for changes verbally. Nothing is written. At billing time, the extra amount is disputed because there is no record.' },
  { tag: 'Attendance', text: 'Supervisor marks a register. Payroll is calculated manually. Workers who were absent still get counted — disputes follow every month.' },
  { tag: 'Material Tracking', text: 'Materials ordered on a phone call, tracked loosely. Leftover stock is discovered after handover — the over-ordering loss is already done.' },
  { tag: 'Client Updates', text: 'WhatsApp photos with no standard format. Different clients get different information. Confidence drops fast.' },
];

const digitalRows = [
  { tag: 'Vendor Bills', text: 'Every bill matched to a PO and delivery record before approval. Digital sign-offs and a full audit trail. Nothing paid without the right person signing.' },
  { tag: 'Project Cost', text: 'Live P&L updates as bills come in. See margin erosion the week it happens — with time left to act on it.' },
  { tag: 'Scope Changes', text: 'Every change is logged with a timestamp and client approval is captured inside ARC Pro. Billing disputes become rare.' },
  { tag: 'Attendance', text: 'A single check-in app captures who was actually on site. Payroll runs from verified data — no reconciliation, no ghost workers.' },
  { tag: 'Material Tracking', text: 'Requests linked to project budget. Deliveries matched to POs. Stock updates in real time — no over-ordering, no end-of-project surprises.' },
  { tag: 'Client Updates', text: 'Structured PDF reports generated from live project data. Same format every time — actual progress percentages and costs, not just photos.' },
];

/* ---------- Page ---------- */

export default function ARCProPage() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="arc-page">
      <SiteHeader />

      {/* Hero */}
      <section className="arc-hero">
        <div className="lp-container arc-hero-grid">
          <div className="arc-hero-copy">
            <span className="arc-eyebrow">ARC Pro · ERP for Interior Designers &amp; Architects</span>
            <h1>Interior &amp; Architecture Project Management, built for the way you actually work.</h1>
            <p>Track progress across every site, control fit-out budgets before overruns happen, and give clients real updates — all from one platform built for interior designers and architecture firms.</p>
            <div className="arc-cta-row">
              <Link to="/contact" className="arc-btn arc-btn-primary">Request Free Demo</Link>
              <Link to="/pricing" className="arc-btn arc-btn-ghost">View Pricing</Link>
            </div>
            <div className="arc-rating">
              <span className="arc-stars">★★★★★</span>
              <span>4.8/5 rated by 10,000+ interior &amp; architecture firms</span>
            </div>
          </div>
          <div className="arc-hero-mock"><HeroMockup /></div>
        </div>
      </section>

      {/* Problems */}
      <section className="arc-section arc-section-dark">
        <div className="lp-container">
          <header className="arc-head">
            <span className="arc-eyebrow">The Problem</span>
            <h2>Why interior projects lose money</h2>
            <p>Every interior and architecture firm runs into the same problems. Most accept them as normal. They are not.</p>
          </header>
          <div className="arc-problem-grid">
            {problems.map((p) => (
              <article key={p.n} className="arc-problem">
                <div className="arc-problem-copy">
                  <span className="arc-num">{p.n}</span>
                  <span className="arc-chip">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
                <div className="arc-problem-mock"><ProblemMock kind={p.mock} /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions overview */}
      <section className="arc-section arc-section-alt">
        <div className="lp-container">
          <header className="arc-head">
            <span className="arc-eyebrow">Why ARC Pro</span>
            <h2>How interior firms run tighter projects with ARC Pro</h2>
            <p>Interior work is fast, messy and client-facing. Here is what changes when you move from spreadsheets and WhatsApp to ARC Pro.</p>
          </header>
          <div className="arc-bw-grid">
            {beforeWith.map((row, i) => (
              <article key={i} className="arc-bw-row">
                <div className="arc-bw-col arc-bw-before">
                  <span className="arc-bw-tag arc-bw-tag-bad">Before</span>
                  <p>{row.before}</p>
                </div>
                <div className="arc-bw-col arc-bw-after">
                  <span className="arc-bw-tag arc-bw-tag-good">With ARC Pro</span>
                  <p>{row.after}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Manual vs Digital */}
      <section className="arc-section">
        <div className="lp-container">
          <header className="arc-head">
            <span className="arc-eyebrow">Manual vs Digital</span>
            <h2>WhatsApp and Excel cannot run an interior project</h2>
            <p>They work fine for one project. The moment you have three running, six vendors to pay and a client asking for an update, they stop working.</p>
          </header>
          <div className="arc-mvd-grid">
            <div className="arc-mvd-col arc-mvd-bad">
              <header className="arc-mvd-head">
                <span className="arc-mvd-icon">✕</span>
                <div>
                  <strong>WhatsApp + Excel + Registers</strong>
                  <em>How most interior firms run today</em>
                </div>
              </header>
              <ul>
                {manualRows.map((r) => (
                  <li key={r.tag}>
                    <span className="arc-mvd-row-tag">{r.tag}</span>
                    <p>{r.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="arc-mvd-col arc-mvd-good">
              <header className="arc-mvd-head">
                <span className="arc-mvd-icon arc-mvd-icon-good">✓</span>
                <div>
                  <strong>ARC Pro for interior firms</strong>
                  <em>Full visibility, from quote to handover</em>
                </div>
              </header>
              <ul>
                {digitalRows.map((r) => (
                  <li key={r.tag}>
                    <span className="arc-mvd-row-tag arc-mvd-row-tag-good">{r.tag}</span>
                    <p>{r.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="arc-cta-row arc-cta-center">
            <Link to="/contact" className="arc-btn arc-btn-primary">Book a Free Demo</Link>
            <Link to="/pricing" className="arc-btn arc-btn-ghost">See Pricing</Link>
          </div>
        </div>
      </section>

      {/* Solutions overview */}
      <section className="arc-section">
        <div className="lp-container">
          <header className="arc-head">
            <span className="arc-eyebrow">How ARC Pro solves it</span>
            <h2>One platform. Every problem fixed.</h2>
            <p>Budget, progress, vendors, site team and finance — connected in one system so nothing slips through on a fit-out.</p>
          </header>
          <div className="arc-solutions">
            {solutions.map((s) => (
              <article key={s.title} className="arc-solution">
                <div className="arc-solution-mock"><SolutionMock kind={s.mock} /></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features deep-dive */}
      <section className="arc-section arc-section-alt">
        <div className="lp-container">
          <header className="arc-head">
            <span className="arc-eyebrow">Platform Features</span>
            <h2>Everything interior firms need. One platform.</h2>
            <p>The four modules below cover where interior and architecture projects lose money — execution, client visibility, vendor billing and unverified site teams.</p>
          </header>
          <div className="arc-features">
            {features.map((f, i) => (
              <article key={f.title} className={`arc-feature ${i % 2 ? 'arc-feature-rev' : ''}`}>
                <div className="arc-feature-copy">
                  <div className="arc-feature-eye"><span className="arc-feature-icon">{f.icon}</span><span>{f.eyebrow}</span></div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <ul className="arc-bullets">
                    {f.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <Link to="/contact" className="arc-link">See this in a demo →</Link>
                </div>
                <div className="arc-feature-mock"><FeatureMock kind={f.mock} /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations + stats */}
      <section className="arc-section">
        <div className="lp-container">
          <header className="arc-head">
            <span className="arc-eyebrow">Works with your tools</span>
            <h2>Replace 6 tools with one.</h2>
            <p>Tally, WhatsApp, Excel, Attendance — ARC Pro connects with what your studio already uses and replaces what was slowing you down.</p>
          </header>
          <div className="arc-integrations">
            <div className="arc-int-center">ARC&nbsp;Pro</div>
            {integrations.map((t, i) => (
              <span key={t} className={`arc-int arc-int-${i}`}>{t}</span>
            ))}
          </div>
          <div className="arc-stats">
            {stats.map((s) => (
              <div key={s.v} className="arc-stat">
                <strong>{s.k}</strong>
                <span>{s.v}</span>
              </div>
            ))}
          </div>
          <div className="arc-cta-row arc-cta-center">
            <Link to="/contact" className="arc-btn arc-btn-primary">Request Free Demo</Link>
            <Link to="/pricing" className="arc-btn arc-btn-ghost">View Pricing</Link>
          </div>
        </div>
      </section>

      {/* Ratings + testimonials */}
      <section className="arc-section arc-section-alt">
        <div className="lp-container arc-trust-grid">
          <aside className="arc-trust-side">
            <div className="arc-score">4.8</div>
            <div className="arc-stars-lg">★★★★★</div>
            <p>Based on 10,000+ interior &amp; architecture firms</p>
            <ul className="arc-rating-list">
              {ratings.map((r) => (
                <li key={r.label}>
                  <span>{r.label}</span>
                  <strong>{r.score}</strong>
                </li>
              ))}
            </ul>
            <p className="arc-trust-foot">Rated by interior &amp; architecture firms across India and the Middle East</p>
          </aside>
          <div className="arc-tlist">
            {testimonials.map((t) => (
              <article key={t.name} className="arc-tcard">
                <header>
                  <span className="arc-avatar">{t.initial}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <em>{t.org}</em>
                  </div>
                  <span className="arc-stars">★★★★★</span>
                </header>
                <h4>{t.title}</h4>
                <p>{t.body}</p>
                <div className="arc-tags">
                  {t.tags.map((tg) => <span key={tg}>{tg}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="arc-section">
        <div className="lp-container arc-faq-wrap">
          <header className="arc-head">
            <span className="arc-eyebrow">FAQ</span>
            <h2>Questions interior firms ask before starting</h2>
          </header>
          <div className="arc-faq">
            {faqs.map((f, i) => (
              <div key={f.q} className={`arc-faq-item ${openFaq === i ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="arc-faq-q"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{f.q}</span>
                  <span className="arc-faq-icon">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <div className="arc-faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="arc-final">
        <div className="lp-container arc-final-inner">
          <span className="arc-eyebrow arc-eyebrow-light">Get Started Today</span>
          <h2>You focus on scaling.<br/>Let ARC Pro do the hard work.</h2>
          <p>Join 500+ interior &amp; architecture firms running their projects on ARC Pro. Go live in under 3 days with a dedicated onboarding manager.</p>
          <div className="arc-cta-row arc-cta-center">
            <Link to="/contact" className="arc-btn arc-btn-light">Request Free Demo</Link>
            <Link to="/pricing" className="arc-btn arc-btn-outline">Check Pricing</Link>
          </div>
          <small>No credit card required · Go live in under 3 days · Dedicated onboarding manager</small>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
