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
            <li><span>Tower A</span><strong>78%</strong></li>
            <li><span>Tower B</span><strong>62%</strong></li>
            <li><span>Clubhouse</span><strong>44%</strong></li>
          </ul>
        </div>
        <div className="arc-mock-card">
          <div className="arc-mock-label">Site Progress</div>
          <ul className="arc-mock-stack">
            <li>
              <span className="arc-emoji">🏗</span>
              <div><strong>Tower A — G+12</strong><em>Slab work · Floor 9</em></div>
              <span className="arc-pct">78%</span>
            </li>
            <li>
              <span className="arc-emoji">🏢</span>
              <div><strong>Tower B — G+10</strong><em>Finishing · Floor 6</em></div>
              <span className="arc-pct">62%</span>
            </li>
            <li>
              <span className="arc-emoji">🏛</span>
              <div><strong>Clubhouse Block</strong><em>Civil · Foundation</em></div>
              <span className="arc-pct">44%</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="arc-mock-row">
        <div className="arc-pill arc-pill-warn">Steel cost 12% over budget</div>
        <div className="arc-pill arc-pill-info"><strong>247</strong> workers on site · GPS verified</div>
        <div className="arc-pill arc-pill-good">+₹18.4L gross margin · Tower A</div>
      </div>
    </div>
  );
}

function ProblemMock({ kind }) {
  if (kind === 'cost') {
    return (
      <div className="arc-mini">
        <div className="arc-mini-head"><span>Tower A — Cost Tracker</span><em>Excel · Apr</em></div>
        <ul className="arc-mini-rows">
          <li><span>Civil Work</span><b>₹80L</b><em className="arc-bad">₹1.04Cr</em></li>
          <li><span>Finishing</span><b>₹42L</b><em className="arc-bad">₹61L</em></li>
          <li><span>Labour</span><b>₹36L</b><em className="arc-bad">₹44L</em></li>
          <li className="arc-mini-total"><span>Overrun</span><em className="arc-bad">₹47L</em></li>
        </ul>
      </div>
    );
  }
  if (kind === 'client') {
    return (
      <div className="arc-mini">
        <div className="arc-mini-head"><span>📞 Anil Sharma — Client</span><em>12 missed calls</em></div>
        <ul className="arc-mini-chat">
          <li>What is the slab status? <em>Unanswered</em></li>
          <li>When is handover? <em>9:42 AM</em></li>
          <li>Send me progress photos <em className="arc-bad">3 days late</em></li>
          <li className="arc-mini-reply">Will update you soon</li>
        </ul>
      </div>
    );
  }
  if (kind === 'subcon') {
    return (
      <div className="arc-mini">
        <div className="arc-mini-head"><span>Bill — Ramesh Civil</span><em className="arc-bad">No verification</em></div>
        <ul className="arc-mini-rows">
          <li><span>Claimed</span><b>4,200 sqft</b><em>Unverified</em></li>
          <li><span>Actual on site</span><b>—</b><em>Unknown</em></li>
          <li><span>Approved &amp; paid</span><b>₹2.94L</b></li>
          <li className="arc-mini-total"><span>Overbilled</span><em className="arc-bad">~1,060 sqft</em></li>
        </ul>
      </div>
    );
  }
  if (kind === 'labour') {
    return (
      <div className="arc-mini">
        <div className="arc-mini-head"><span>Site Register — Tower B, Day 18</span><em>Manual</em></div>
        <ul className="arc-mini-rows">
          <li><span>Rajesh — Mason</span><em className="arc-bad">Off-site</em></li>
          <li><span>Suresh Helper</span><em className="arc-bad">Not verified</em></li>
          <li><span>Ahmed Painter</span><em className="arc-bad">Marked absent</em></li>
          <li className="arc-mini-total"><span>Payroll auto-calculated</span><em className="arc-bad">Wrong data</em></li>
        </ul>
      </div>
    );
  }
  // pnl
  return (
    <div className="arc-mini">
      <div className="arc-mini-head"><span>Project Cost — NH-48 Package</span><em className="arc-bad">₹38L undetected</em></div>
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
        <div className="arc-mini-head"><span>Live Budget — Tower A</span><em className="arc-good">On track</em></div>
        <ul className="arc-mini-rows">
          <li><span>Civil</span><b>₹78L</b><em className="arc-good">−2%</em></li>
          <li><span>Finishing</span><b>₹39L</b><em className="arc-good">−7%</em></li>
          <li><span>Labour</span><b>₹34L</b><em className="arc-good">−5%</em></li>
          <li className="arc-mini-total"><span>Saved this week</span><em className="arc-good">₹3.6L</em></li>
        </ul>
      </div>
    );
  }
  if (kind === 'client') {
    return (
      <div className="arc-mini arc-mini-good">
        <div className="arc-mini-head"><span>Client Portal — Sharma Residency</span><em className="arc-good">Auto shared</em></div>
        <ul className="arc-mini-stack">
          <li><strong>Foundation</strong><em>14 Feb · 8 photos</em><span className="arc-pct arc-good">Done</span></li>
          <li><strong>Structure G+9</strong><em>78% complete</em><span className="arc-pct">78%</span></li>
          <li><strong>Finishing</strong><em>Target Mar 2026</em><span className="arc-pct">Mar 26</span></li>
        </ul>
      </div>
    );
  }
  if (kind === 'subcon') {
    return (
      <div className="arc-mini arc-mini-good">
        <div className="arc-mini-head"><span>Bill Match — Ramesh Civil</span><em className="arc-good">₹2.1L saved</em></div>
        <ul className="arc-mini-rows">
          <li><span>Claimed</span><b>4,200 sqft</b><em>Unverified</em></li>
          <li><span>Measured</span><b>3,140 sqft</b><em className="arc-good">Verified</em></li>
          <li className="arc-mini-total"><span>Approved</span><em className="arc-good">₹2.20L</em></li>
        </ul>
      </div>
    );
  }
  // labour
  return (
    <div className="arc-mini arc-mini-good">
      <div className="arc-mini-head"><span>Workforce — All Sites</span><em className="arc-good">247 verified</em></div>
      <ul className="arc-mini-stack">
        <li><strong>Rajesh K.</strong><em>Tower A · 8:04 AM</em><span className="arc-pct arc-good">GPS</span></li>
        <li><strong>Suresh H.</strong><em>Tower B · 8:11 AM</em><span className="arc-pct arc-good">Face ID</span></li>
        <li><strong>Ahmed P.</strong><em>Tower A · 8:22 AM</em><span className="arc-pct arc-good">GPS</span></li>
      </ul>
    </div>
  );
}

function FeatureMock({ kind }) {
  if (kind === 'execution') {
    return (
      <div className="arc-mini arc-mini-lg">
        <div className="arc-mini-head"><span>Site Activity — Tower A, G+9</span><em className="arc-good">Live</em></div>
        <div className="arc-stat-row">
          <div><strong>78%</strong><em>Overall</em></div>
          <div><strong>4</strong><em>DPR Today</em></div>
          <div><strong>2</strong><em>Issues Open</em></div>
        </div>
        <ul className="arc-mini-stack">
          <li><strong>RCC Slab — Floor 9</strong><em>Due 12 Apr · Ramesh Team</em><span className="arc-pct">88%</span></li>
          <li><strong>Electrical Conduit</strong><em>Due 18 Apr · Suresh Elec</em><span className="arc-pct">68%</span></li>
          <li><strong>Brickwork — Level 3</strong><em className="arc-bad">Delayed 3 days</em><span className="arc-pct arc-bad">45%</span></li>
        </ul>
        <div className="arc-alert">⚠️ Delay flagged — RCC slab pour delayed 2 days</div>
      </div>
    );
  }
  if (kind === 'client') {
    return (
      <div className="arc-mini arc-mini-lg">
        <div className="arc-mini-head"><span>Client Report — Sharma Residency</span><em className="arc-good">Shared</em></div>
        <div className="arc-stat-row">
          <div><strong>3</strong><em>Done</em></div>
          <div><strong>2</strong><em>In Progress</em></div>
          <div><strong>1</strong><em>Upcoming</em></div>
        </div>
        <ul className="arc-mini-stack">
          <li><strong>Foundation Complete</strong><em>14 Feb · 8 photos</em><span className="arc-pct arc-good">Done</span></li>
          <li><strong>Structure G+9</strong><em>In progress · 78%</em><span className="arc-pct">78%</span></li>
          <li><strong>Finishing &amp; Handover</strong><em>Target Mar 2026</em><span className="arc-pct">Mar 26</span></li>
        </ul>
        <div className="arc-alert arc-alert-good">📷 14 photos · Floor 9 slab poured · 2 hrs ago</div>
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
          <li><strong>Ramesh Civil — Brickwork</strong><em>WO #14 · Tower A · Measured</em><span className="arc-pct">74%</span></li>
          <li><strong>Suresh Elec — Wiring</strong><em>WO #09 · Tower B</em><span className="arc-pct">55%</span></li>
          <li><strong>Ahmed Paint — Finishing</strong><em className="arc-bad">Bill awaiting verification</em><span className="arc-pct arc-bad">Pending</span></li>
        </ul>
      </div>
    );
  }
  // resources
  return (
    <div className="arc-mini arc-mini-lg">
      <div className="arc-mini-head"><span>Workforce &amp; Material — All Sites</span><em className="arc-good">Live</em></div>
      <div className="arc-stat-row">
        <div><strong>247</strong><em>Present</em></div>
        <div><strong>12</strong><em>Absent</em></div>
        <div><strong>₹2.1L</strong><em>Payroll Wk</em></div>
      </div>
      <ul className="arc-mini-stack">
        <li><strong>Rajesh Kumar</strong><em>Tower A · 8:04 AM</em><span className="arc-pct arc-good">GPS</span></li>
        <li><strong>Suresh Helper</strong><em>Tower B · 8:11 AM</em><span className="arc-pct arc-good">Face ID</span></li>
        <li><strong>Ahmed Painter</strong><em className="arc-bad">Not punched in</em><span className="arc-pct arc-bad">Absent</span></li>
      </ul>
      <div className="arc-mini-foot arc-mini-foot-grid">
        <span>TMT Bars 12mm · 4.2 MT</span>
        <span className="arc-bad">Cement · Low stock</span>
        <span>River Sand · 18 loads</span>
      </div>
    </div>
  );
}

/* ---------- Page Data ---------- */

const problems = [
  { n: '01', tag: 'Cost Leakage', title: 'Budget overruns surface only after handover', desc: 'Budgets are built once and rarely refreshed. By the time the overrun is visible, the project is already done — there is nothing left to fix.', mock: 'cost' },
  { n: '02', tag: 'Operations', title: 'Clients call every day for the same updates', desc: 'Buyers and investors have no visibility into site activity. Every update needs a call, a photo hunt, and a manual summary.', mock: 'client' },
  { n: '03', tag: 'Cost Leakage', title: 'Subcontractor bills exceed actual work done', desc: 'Without quantities tied to bills, overbilling slips through. Disputes only happen after payment is already out.', mock: 'subcon' },
  { n: '04', tag: 'Operations', title: 'Labour attendance is unverified across towers', desc: 'Manual registers count workers who never showed up. Payroll disputes follow every month — after wages are paid.', mock: 'labour' },
  { n: '05', tag: 'Visibility', title: 'No live P&L view across phases and towers', desc: 'Project cost is visible only after every bill arrives — usually post-handover. By then, overruns are history, not decisions.', mock: 'pnl' },
];

const solutions = [
  { title: 'A single, live project budget', desc: 'Every PO, bill and DPR flows into one budget that updates as work happens. Cost slippage is visible the same day, not at handover.', mock: 'budget' },
  { title: 'Client portal with auto-shared updates', desc: 'Stakeholders see milestones, photos and progress without a single phone call. PMs stay focused on site, not on follow-ups.', mock: 'client' },
  { title: 'Bills matched to measured quantities', desc: 'Site engineers log measured work; bills are auto-checked against quantity before approval. Overbilling is caught before money moves.', mock: 'subcon' },
  { title: 'GPS + Face ID verified attendance', desc: 'Workers punch in with GPS or face recognition. Payroll runs on verified data — ghost workers and disputes disappear.', mock: 'labour' },
];

const features = [
  {
    icon: '⏲',
    eyebrow: 'Project Execution',
    title: 'Deliver every tower on time and within budget',
    desc: 'ARC Pro turns your project schedule into a live execution plan. Track tasks, dependencies and DPRs in one view, and get early alerts when any activity starts slipping.',
    bullets: ['Instant site updates from mobile', 'Photo-backed daily progress reports', 'Activity and milestone tracking with delay alerts'],
    mock: 'execution',
  },
  {
    icon: '📣',
    eyebrow: 'Client Transparency',
    title: 'Give clients real updates without daily phone calls',
    desc: 'Buyers, investors and stakeholders see real progress through a clean client portal — milestones, geo-tagged photos and timelines, all updated automatically.',
    bullets: ['Real-time progress shared automatically', 'Geo-tagged, time-stamped site photos', 'Milestone tracking visible to every stakeholder'],
    mock: 'client',
  },
  {
    icon: '👷',
    eyebrow: 'Subcontractor Management',
    title: 'Stop subcontractor bills from running away from work',
    desc: 'Issue work orders, track progress and verify every bill against measured quantities — before approval, not after a dispute.',
    bullets: ['Issue and track work orders by trade', 'Measured-quantity bill verification', 'Subcontractor performance scorecards'],
    mock: 'subcon',
  },
  {
    icon: '🏛',
    eyebrow: 'Resource Management',
    title: 'Verified labour and live material visibility',
    desc: 'See how many workers are on every site today and what material is in or out of the warehouse — payroll and procurement run on real numbers.',
    bullets: ['GPS and Face ID attendance', 'Auto payroll on verified attendance', 'Material in/out tracking with low-stock alerts'],
    mock: 'resources',
  },
];

const integrations = ['Tally', 'GPS', 'WhatsApp', 'Zoho Books', 'Face ID', 'PDF Reports'];

const stats = [
  { k: '6+', v: 'Tools ARC Pro replaces or connects' },
  { k: '500+', v: 'Construction firms running on ARC Pro' },
  { k: '3 days', v: 'Average time to go live' },
];

const ratings = [
  { label: 'Budget Visibility', score: '4.9' },
  { label: 'Client Reporting', score: '4.8' },
  { label: 'Labour Tracking', score: '4.9' },
  { label: 'Subcon Control', score: '4.8' },
];

const testimonials = [
  {
    initial: 'M', name: 'Mr. Manish Kumar', org: 'Reidius Infra, Jaipur · Design and Build',
    title: 'Client discussions got easier the moment we stopped guessing',
    body: 'We needed a way to share clear project updates with clients. With ARC Pro, all the progress and cost details sit in one place. Discussions became smoother because we were talking with site data, not estimates.',
    tags: ['Client Updates', 'Budget Visibility', 'Progress Tracking'],
  },
  {
    initial: 'H', name: 'Mr. Hiren Patel', org: 'DCC, Mumbai · Civil Construction',
    title: 'We stopped finding overruns after handover',
    body: 'We needed a system to track expenses and control project cost. ARC Pro helps us monitor spending at activity level instead of discovering overruns later. Financial visibility now sits next to daily execution.',
    tags: ['Cost Control', 'Activity Tracking', 'Budget vs Actual'],
  },
  {
    initial: 'M', name: 'Mr. Mohammad Taqi', org: 'Hydro Master, Qatar · Building Construction',
    title: 'Reports that actually match what happened on site',
    body: 'Sharing reports with clients used to take hours. With ARC Pro we generate structured PDF reports straight from project data — no confusion between site and office numbers.',
    tags: ['PDF Reports', 'Site to Office', 'Client Sharing'],
  },
  {
    initial: 'A', name: 'Mr. Anvesh', org: 'Bhavya Developers, Andhra Pradesh · Building',
    title: 'Decisions based on real execution, not reconciled spreadsheets',
    body: 'We wanted reports that match site activity. With ARC Pro, project data and cost records stay consistent. Analysis is clearer and decisions are based on real execution.',
    tags: ['Data Accuracy', 'Project Reporting', 'Cost Records'],
  },
];

const faqs = [
  { q: 'Does ARC Pro work for multi-tower and multi-phase projects?', a: 'Yes. ARC Pro is built for builders running multiple towers, blocks and phases — each with its own budget, schedule and live P&L, rolled up into a portfolio view.' },
  { q: 'How does ARC Pro prevent subcontractor overbilling?', a: 'Every bill is matched to measured quantities entered by site engineers before approval. Overbilling is caught before payment, not after a dispute.' },
  { q: 'Can property buyers and investors see project progress?', a: 'Yes. Each project has a client portal with milestones, photos and updates auto-shared — no daily phone calls needed.' },
  { q: 'Does ARC Pro integrate with Tally and Zoho Books?', a: 'Yes. ARC Pro connects with common accounting tools so your finance team keeps a single source of truth.' },
  { q: 'How long does it take to go live on ARC Pro?', a: 'Most builders go live in under three days with a dedicated onboarding manager — including BOQ import and team training.' },
  { q: 'Does ARC Pro work on mobile at the construction site?', a: 'Yes. Site supervisors update DPRs, photos and attendance from a mobile app designed for daily site use.' },
  { q: 'Can I track project P&L in real time across all towers?', a: 'Yes. Every cost entry feeds a live P&L per tower, per phase and across the project — refreshed in real time.' },
  { q: 'What is the pricing for builders and developers?', a: 'See our pricing page for current plans. Most builder accounts are priced per active project with unlimited site users.' },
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
            <span className="arc-eyebrow">ARC Pro · ERP for Builders &amp; Developers</span>
            <h1>Building Project Management, built for the way you actually work.</h1>
            <p>Track progress across every tower, control budgets before overruns happen, and give clients real updates — all from one platform built for builders and developers.</p>
            <div className="arc-cta-row">
              <Link to="/contact" className="arc-btn arc-btn-primary">Request Free Demo</Link>
              <Link to="/pricing" className="arc-btn arc-btn-ghost">View Pricing</Link>
            </div>
            <div className="arc-rating">
              <span className="arc-stars">★★★★★</span>
              <span>4.8/5 rated by 10,000+ construction companies</span>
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
            <h2>Why builder projects lose money</h2>
            <p>Every builder runs into the same problems. Most accept them as normal. They are not.</p>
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
      <section className="arc-section">
        <div className="lp-container">
          <header className="arc-head">
            <span className="arc-eyebrow">How ARC Pro solves it</span>
            <h2>One platform. Every problem fixed.</h2>
            <p>Budget, progress, subcontractors, labour and finance — connected in one system so nothing slips through.</p>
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
            <h2>Everything builders need. One platform.</h2>
            <p>The four modules below cover where builder projects lose money — execution, client visibility, subcontractor billing and unverified labour.</p>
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
            <p>Tally, WhatsApp, Excel, GPS — ARC Pro connects with what you already use and replaces what was slowing you down.</p>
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
            <p>Based on 10,000+ construction companies</p>
            <ul className="arc-rating-list">
              {ratings.map((r) => (
                <li key={r.label}>
                  <span>{r.label}</span>
                  <strong>{r.score}</strong>
                </li>
              ))}
            </ul>
            <p className="arc-trust-foot">Rated by builders across India and the Middle East</p>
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
            <h2>Questions builders ask before starting</h2>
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
          <p>Join 500+ construction firms running their projects on ARC Pro. Go live in under 3 days with a dedicated onboarding manager.</p>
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
