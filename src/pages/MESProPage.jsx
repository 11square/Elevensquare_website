import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import './MESProPage.css';

/* ---------- Hero stat cards ---------- */

function HeroMockA() {
  return (
    <div className="mes-hcard">
      <div className="mes-hcard-head">
        <span className="mes-hcard-eye">OEE — TODAY</span>
        <span className="mes-hcard-tag mes-hcard-tag-good">Live</span>
      </div>
      <div className="mes-hcard-value">82.4%</div>
      <div className="mes-hcard-sub">3 lines · 2 shifts · refreshed live</div>
      <ul className="mes-hcard-bars">
        <li><span>Line A</span><div className="mes-bar"><i style={{ width: '88%' }} /></div><strong>88%</strong></li>
        <li><span>Line B</span><div className="mes-bar"><i style={{ width: '76%' }} /></div><strong>76%</strong></li>
        <li><span>Assembly</span><div className="mes-bar"><i style={{ width: '83%' }} /></div><strong>83%</strong></li>
      </ul>
      <div className="mes-hcard-foot">
        <span className="mes-hcard-pill mes-hcard-pill-good">FPY 98.1%</span>
        <span className="mes-hcard-pill mes-hcard-pill-warn">CNC-3 down 22m</span>
      </div>
    </div>
  );
}

function HeroMockB() {
  return (
    <div className="mes-hcard">
      <div className="mes-hcard-head">
        <span className="mes-hcard-eye">PRODUCTION PLAN</span>
        <span className="mes-hcard-tag">Today</span>
      </div>
      <ul className="mes-hcard-stack">
        <li>
          <span className="mes-hcard-icon">🛠</span>
          <div><strong>WO #4821 — Bracket</strong><em>Line A · 1,200 / 1,500</em></div>
          <span className="mes-hcard-pct">80%</span>
        </li>
        <li>
          <span className="mes-hcard-icon">⚙️</span>
          <div><strong>WO #4822 — Housing</strong><em>Line B · 640 / 1,000</em></div>
          <span className="mes-hcard-pct">64%</span>
        </li>
        <li>
          <span className="mes-hcard-icon">🔩</span>
          <div><strong>WO #4823 — Sub-assembly</strong><em>Assy · 220 / 500</em></div>
          <span className="mes-hcard-pct mes-hcard-pct-warn">44%</span>
        </li>
      </ul>
      <div className="mes-hcard-foot">
        <span className="mes-hcard-pill mes-hcard-pill-info"><strong>96</strong> operators clocked in</span>
      </div>
    </div>
  );
}

/* ---------- Modules ---------- */

const modules = [
  { icon: '�', name: 'Leads Management', desc: 'Capture enquiries from web, WhatsApp and trade shows in one inbox. Assign to sales reps, track follow-ups and convert to quotations without re-keying.', chips: ['Enquiry inbox', 'Pipeline', 'Follow-ups', 'Quote convert'] },
  { icon: '�🏭', name: 'Production', desc: 'Plan, release and track every work order across lines and shifts. Live OEE, downtime and yield per machine.', chips: ['Work orders', 'OEE', 'Downtime', 'Routing'] },
  { icon: '📦', name: 'Inventory', desc: 'Raw material, WIP and finished goods tracked by batch, bin and location. Issue against work orders, not against memory.', chips: ['Batch & lot', 'Multi-bin', 'WIP', 'FG'] },
  { icon: '🧮', name: 'Stock Management', desc: 'Min/max reorder points, ABC analysis and stock ageing. Catch dead stock and low-stock crises before they hit the line.', chips: ['Reorder', 'Ageing', 'ABC', 'Cycle count'] },
  { icon: '👷', name: 'Staff Management', desc: 'Operator and helper rosters, shift assignments and verified attendance. Payroll runs on real shop-floor hours.', chips: ['Roster', 'Shifts', 'Attendance', 'Payroll'] },
  { icon: '🧾', name: 'Billing', desc: 'GST-ready invoices generated from dispatch entries. E-invoice, e-way bill and receivables tracked in one place.', chips: ['GST invoice', 'E-way bill', 'Credit note', 'AR ageing'] },
  { icon: '📝', name: 'Quotation', desc: 'Build quotations from product BOMs with live material cost. Convert to sales order with one click — no re-keying.', chips: ['BOM-priced', 'Versions', 'Approvals', 'SO convert'] },
  { icon: '🤝', name: 'Vendor', desc: 'POs, GRNs and three-way matching. Vendor scorecards based on on-time delivery, quality and price variance.', chips: ['PO/GRN', 'Match', 'Scorecards', 'Payments'] },
  { icon: '👥', name: 'Client', desc: 'One ledger per client across orders, dispatches, invoices and payments. Outstanding visible the moment you call.', chips: ['Sales orders', 'Dispatches', 'Statements', 'AR'] },
  { icon: '💰', name: 'Finance', desc: 'Daybook, ledgers, cashflow and plant-wise P&L. Sync to Tally or run native — your CA gets clean books either way.', chips: ['P&L', 'Cashflow', 'Tally sync', 'GST returns'] },
];

/* ---------- Workflow ---------- */

const workflow = [
  { tag: '01', title: 'Lead Capture', desc: 'Enquiries from web, WhatsApp and exhibitions in one inbox.' },
  { tag: '02', title: 'Quotation', desc: 'Quote from BOM with live material cost.' },
  { tag: '03', title: 'Sales Order', desc: 'One-click convert. Client + delivery date locked.' },
  { tag: '04', title: 'Production Plan', desc: 'WOs released to lines with routing & operators.' },
  { tag: '05', title: 'Material Issue', desc: 'Raw material issued to WO from inventory.' },
  { tag: '06', title: 'Shop Floor', desc: 'Operators log output, downtime and rejects live.' },
  { tag: '07', title: 'Quality & FG', desc: 'QC sign-off. Finished goods to FG store.' },
  { tag: '08', title: 'Dispatch', desc: 'Pack, e-way bill, gate pass — all in one flow.' },
  { tag: '09', title: 'Billing & Payment', desc: 'GST invoice + receivables tracked to close.' },
];

/* ---------- Tabs ---------- */

const tabs = [
  { key: 'leads', label: 'Leads', title: 'Every enquiry tracked from first touch to closed sale',
    desc: 'Pull enquiries from your website, WhatsApp Business and trade shows into one pipeline. Assign owners, set follow-up reminders and convert hot leads to quotations in one click.',
    bullets: ['Web, WhatsApp and exhibition leads in one inbox', 'Pipeline stages with owner and SLA', 'One-click conversion to quotation'] },
  { key: 'production', label: 'Production', title: 'A live shop-floor view of every work order',
    desc: 'Release work orders to lines, watch OEE update in real time, and catch slipping jobs the same shift — not at the next review.',
    bullets: ['Tablet logging at the operator station', 'Live OEE per machine, line and plant', 'Downtime and slowdown alerts in real time'] },
  { key: 'inventory', label: 'Inventory & Stock', title: 'Raw material, WIP and FG always reconciled',
    desc: 'Issue material against work orders, not against memory. Reorder before stock-outs hit the line and write off dead stock with evidence.',
    bullets: ['Batch, lot and bin-level tracking', 'Min/max reorder with auto PO trigger', 'Stock ageing and ABC for write-offs'] },
  { key: 'staff', label: 'Staff & Payroll', title: 'Verified shop-floor attendance, clean payroll',
    desc: 'Operators check in once at the shop floor. Roster, attendance and overtime feed payroll directly — no shift-register reconciliation.',
    bullets: ['Shift-wise roster and operator skill matrix', 'Attendance tracking with one check-in app', 'Auto payroll, OT and labour cost per WO'] },
  { key: 'billing', label: 'Billing & Quotation', title: 'From quote to GST invoice without retyping',
    desc: 'Build quotes from BOMs with live cost, convert to SO, then to dispatch and finally to GST invoice — one chain, no broken links.',
    bullets: ['BOM-priced quotes with version control', 'GST invoice + e-way bill from dispatch', 'AR ageing and payment follow-up reminders'] },
  { key: 'vendor', label: 'Vendor & Client', title: 'Three-way matching for vendors, single ledger for clients',
    desc: 'Match every vendor bill to PO and GRN before payment. Track every client across orders, dispatches and invoices in one ledger.',
    bullets: ['PO → GRN → Bill three-way match', 'Vendor scorecards on OTD, quality, price', 'Client ledger with live outstanding'] },
  { key: 'finance', label: 'Finance', title: 'Plant-wise P&L without spreadsheet stitching',
    desc: 'Daybook, ledgers, cashflow and plant-wise profit roll up automatically from production, dispatch and payment data.',
    bullets: ['Daybook, ledgers and trial balance', 'Plant-wise and product-wise P&L', 'Tally sync for CA and statutory filings'] },
];

/* ---------- Comparison rows ---------- */

const compareRows = [
  { area: 'Leads', manual: 'Enquiries scattered across email, WhatsApp and a sales rep’s notebook. Hot leads slip through.', mes: 'Single pipeline with owner, stage and SLA. Hot leads convert to quotation in one click.' },
  { area: 'Production', manual: 'Output reported next morning from the shift register. OEE is a guess.', mes: 'Live OEE per machine. Slipping work orders flagged inside the same shift.' },
  { area: 'Inventory & Stock', manual: 'Material issued on a phone call. Stock-outs and dead stock surface at audit.', mes: 'Batch-level issue against WO. Reorder triggers raise PO before stock-out.' },
  { area: 'Staff Management', manual: 'Supervisor marks a register. Payroll calculated from disputed numbers.', mes: 'Single check-in app feeds roster, attendance and payroll.' },
  { area: 'Quotation & Billing', manual: 'Quotes typed in Word. Invoices retyped in Tally. Numbers drift.', mes: 'Quote → SO → Dispatch → GST invoice on one chain. No retyping.' },
  { area: 'Vendor', manual: 'Bills paid before checking GRN. Overbilling caught months later.', mes: 'Three-way match (PO, GRN, Bill) before payment. Scorecards per vendor.' },
  { area: 'Client', manual: 'Outstanding chased from memory. Statements take a day to compile.', mes: 'Live AR per client. Statement generated in two clicks.' },
  { area: 'Finance', manual: 'P&L stitched in Excel from 4 sources. Plant-wise profit is unknown.', mes: 'Plant-wise P&L and cashflow roll up from production and dispatch.' },
];

/* ---------- Stats / Integrations / Testimonials / FAQ ---------- */

const stats = [
  { k: '10', v: 'Connected modules' },
  { k: '500+', v: 'Manufacturing plants live' },
  { k: '3 days', v: 'Average go-live time' },
  { k: '6+', v: 'Tools replaced per plant' },
];

const integrations = ['Tally', 'SAP', 'Zoho Books', 'WhatsApp', 'PLC / IoT', 'PDF Reports', 'GST Portal', 'E-way Bill'];

const testimonials = [
  { initial: 'M', name: 'Mr. Manish Kumar', org: 'Reidius Industries, Jaipur · Sheet Metal', title: 'Plant reviews got easier the moment we stopped guessing', body: 'OEE and WIP now sit in one place. Reviews became sharper because we were talking with shop-floor data, not estimates.' },
  { initial: 'H', name: 'Mr. Hiren Patel', org: 'DCC Engineering, Mumbai · Components', title: 'We stopped finding overruns after the work order closed', body: 'Cost per unit while the line is running. Margin slippage shows up the same shift, not next month.' },
  { initial: 'M', name: 'Mr. Mohammad Taqi', org: 'Hydro Master, Qatar · Process', title: 'Reports that match what happened on the floor', body: 'Structured PDF reports straight from production data. No confusion between shop-floor and office numbers.' },
  { initial: 'A', name: 'Mr. Anvesh', org: 'Bhavya Industries, AP · Assembly', title: 'Decisions based on real production', body: 'Production data and cost records stay consistent. Analysis is clearer and decisions are based on real execution.' },
];

const faqs = [
  { q: 'Does MES Pro cover both shop-floor execution and finance?', a: 'Yes. Production, inventory, staff, quotation, billing, vendor, client and finance run as connected modules — no separate ERP needed.' },
  { q: 'Can I run multi-plant and multi-line operations?', a: 'Yes. Each plant has its own production plan, inventory, payroll and P&L, with a group-level rollup for management.' },
  { q: 'How does three-way matching work for vendor bills?', a: 'Every bill is matched to its PO and GRN before approval. Quantity, rate and tax differences are flagged automatically.' },
  { q: 'Can finance still run on Tally?', a: 'Yes. MES Pro syncs vouchers, invoices and ledgers to Tally. You can also use the native finance module end-to-end.' },
  { q: 'Does it handle GST invoice and e-way bill?', a: 'Yes. GST invoice, e-way bill and credit notes are generated directly from dispatch entries.' },
  { q: 'Will operators on the shop floor be able to use it?', a: 'Yes. Operators log production, downtime and rejects from a rugged tablet — the UI is built for shop-floor use.' },
  { q: 'How long does onboarding take?', a: 'Most plants go live in under 3 days, including BOM import, first work order and operator training.' },
  { q: 'How is staff attendance verified?', a: 'A single check-in app captures shop-floor attendance. Roster, OT and payroll are calculated from verified data.' },
];

/* ---------- Page ---------- */

export default function MESProPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeTab, setActiveTab] = useState('leads');

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const tab = tabs.find((t) => t.key === activeTab) || tabs[0];

  return (
    <div className="mes-page">
      <SiteHeader />

      {/* Hero */}
      <section className="mes-hero">
        <div className="lp-container mes-hero-inner">
          <span className="mes-hero-pill"><i className="mes-hero-dot" /> MES PRO · MANUFACTURING EXECUTION SYSTEM</span>
          <h1 className="mes-hero-h1">
            <span>Manufacturing Execution</span>
            <span className="mes-hero-h1-accent">Software for Plants</span>
          </h1>
          <p className="mes-hero-sub">Production, inventory, staff, billing, vendor and finance — every part of your plant in one connected system, built for the way Indian manufacturing actually runs.</p>
          <div className="mes-cta-row mes-cta-center">
            <Link to="/contact" className="mes-btn mes-btn-primary">Request Free Demo</Link>
            <Link to="/pricing" className="mes-btn mes-btn-ghost">View Pricing</Link>
          </div>
          <div className="mes-rating mes-rating-center">
            <span className="mes-stars">★★★★★</span>
            <span>4.8/5 rated by 10,000+ manufacturing plants</span>
          </div>
          <div className="mes-hero-cards">
            <HeroMockA />
            <HeroMockB />
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="mes-stats-strip">
        <div className="lp-container mes-stats-strip-grid">
          {stats.map((s) => (
            <div key={s.v} className="mes-stat-cell">
              <strong>{s.k}</strong>
              <span>{s.v}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Modules grid */}
      <section className="mes-section">
        <div className="lp-container">
          <header className="mes-head">
            <span className="mes-eyebrow">Connected Modules</span>
            <h2>One system. Ten modules. Zero spreadsheets.</h2>
            <p>From the first lead to the final payment — every workflow in your plant runs on one platform with one source of truth.</p>
          </header>
          <div className="mes-modules">
            {modules.map((m) => (
              <article key={m.name} className="mes-module">
                <span className="mes-module-icon">{m.icon}</span>
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
                <div className="mes-module-chips">
                  {m.chips.map((c) => <span key={c}>{c}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow pipeline */}
      <section className="mes-section mes-section-dark">
        <div className="lp-container">
          <header className="mes-head">
            <span className="mes-eyebrow">End-to-End Workflow</span>
            <h2>From lead to payment — one connected chain</h2>
            <p>Every step is linked to the next. Data entered once flows through production, dispatch and billing without re-keying.</p>
          </header>
          <ol className="mes-flow">
            {workflow.map((w) => (
              <li key={w.tag} className="mes-flow-step">
                <div className="mes-flow-num">{w.tag}</div>
                <h4>{w.title}</h4>
                <p>{w.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tabbed deep-dive */}
      <section className="mes-section mes-section-alt">
        <div className="lp-container">
          <header className="mes-head">
            <span className="mes-eyebrow">Capabilities Deep-Dive</span>
            <h2>Pick a workflow. See exactly what changes.</h2>
            <p>Seven core capability areas, every one of them designed around how a working manufacturing plant operates.</p>
          </header>
          <div className="mes-tabs">
            <div className="mes-tabs-bar" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={activeTab === t.key}
                  className={`mes-tab ${activeTab === t.key ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="mes-tab-panel">
              <div className="mes-tab-copy">
                <h3>{tab.title}</h3>
                <p>{tab.desc}</p>
                <ul className="mes-bullets">
                  {tab.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <Link to="/contact" className="mes-link">Request a demo of this module →</Link>
              </div>
              <div className="mes-tab-side">
                <div className="mes-tab-side-head">
                  <span>{tab.label}</span>
                  <em>Live preview</em>
                </div>
                <ul className="mes-tab-side-list">
                  {tab.bullets.map((b, i) => (
                    <li key={i}><span className="mes-tab-bullet">✓</span>{b}</li>
                  ))}
                </ul>
                <div className="mes-tab-side-foot">
                  <span>Connected to: Production · Inventory · Finance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="mes-section">
        <div className="lp-container">
          <header className="mes-head">
            <span className="mes-eyebrow">Manual vs MES Pro</span>
            <h2>WhatsApp and Excel can&apos;t run a plant past one line</h2>
            <p>How daily plant operations look on the old way of working — and how they look on MES Pro.</p>
          </header>
          <div className="mes-table-wrap">
            <table className="mes-table">
              <thead>
                <tr>
                  <th className="mes-th-area">Area</th>
                  <th className="mes-th-bad">WhatsApp + Excel + Registers</th>
                  <th className="mes-th-good">MES Pro</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.area}>
                    <td className="mes-td-area"><strong>{r.area}</strong></td>
                    <td className="mes-td-bad">{r.manual}</td>
                    <td className="mes-td-good">{r.mes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Integrations strip */}
      <section className="mes-int-section">
        <div className="lp-container mes-int-inner">
          <div className="mes-int-copy">
            <span className="mes-eyebrow">Works with your tools</span>
            <h2>Plug into Tally, SAP, GST and your shop-floor PLCs</h2>
            <p>Keep your accounting, statutory and IoT tools. MES Pro becomes the connective layer for all of them.</p>
          </div>
          <div className="mes-int-strip">
            {integrations.map((t) => (
              <span key={t} className="mes-int-chip">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials — featured + grid */}
      <section className="mes-section mes-section-alt">
        <div className="lp-container">
          <header className="mes-head">
            <span className="mes-eyebrow">From the shop floor</span>
            <h2>Manufacturers running on MES Pro</h2>
          </header>
          <div className="mes-tgrid">
            <article className="mes-tfeatured">
              <span className="mes-stars">★★★★★</span>
              <h3>{testimonials[0].title}</h3>
              <p>{testimonials[0].body}</p>
              <footer>
                <span className="mes-avatar">{testimonials[0].initial}</span>
                <div>
                  <strong>{testimonials[0].name}</strong>
                  <em>{testimonials[0].org}</em>
                </div>
              </footer>
            </article>
            <div className="mes-tcards">
              {testimonials.slice(1).map((t) => (
                <article key={t.name} className="mes-tcard-sm">
                  <span className="mes-stars">★★★★★</span>
                  <h4>{t.title}</h4>
                  <p>{t.body}</p>
                  <footer>
                    <span className="mes-avatar mes-avatar-sm">{t.initial}</span>
                    <div>
                      <strong>{t.name}</strong>
                      <em>{t.org}</em>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — 2 column */}
      <section className="mes-section">
        <div className="lp-container">
          <header className="mes-head">
            <span className="mes-eyebrow">FAQ</span>
            <h2>Questions plants ask before starting</h2>
          </header>
          <div className="mes-faq-2col">
            {faqs.map((f, i) => (
              <div key={f.q} className={`mes-faq-item ${openFaq === i ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="mes-faq-q"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{f.q}</span>
                  <span className="mes-faq-icon">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <div className="mes-faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA — split panel */}
      <section className="mes-final-split">
        <div className="lp-container mes-final-grid">
          <div className="mes-final-copy">
            <span className="mes-eyebrow mes-eyebrow-light">Get started</span>
            <h2>You focus on scaling. Let MES Pro do the hard work.</h2>
            <p>Join 500+ manufacturing plants running on MES Pro. Go live in under 3 days with a dedicated onboarding manager.</p>
            <div className="mes-cta-row">
              <Link to="/contact" className="mes-btn mes-btn-light">Request Free Demo</Link>
              <Link to="/pricing" className="mes-btn mes-btn-outline">Check Pricing</Link>
            </div>
            <small>No credit card required · Go live in under 3 days · Dedicated onboarding manager</small>
          </div>
          <ul className="mes-final-list">
            <li><span>✓</span> 10 connected modules — leads to finance</li>
            <li><span>✓</span> Tablet-friendly UI built for the shop floor</li>
            <li><span>✓</span> Tally, SAP, GST and PLC integrations</li>
            <li><span>✓</span> Multi-plant, multi-shift rollups</li>
            <li><span>✓</span> Onboarding in days, not quarters</li>
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
