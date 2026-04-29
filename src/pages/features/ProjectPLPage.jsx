import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './ProjectPLPage.css';

export default function ProjectPLPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="ppl-page">
      <SiteHeader />

      {/* HERO */}
      <section className="ppl-hero">
        <div className="container ppl-hero-grid">
          <div>
            <span className="ppl-pill"><span className="dot" /> Project P&amp;L · Financial Management</span>
            <h1 className="ppl-h1">
              Real-time project profitability for <span className="accent">construction teams.</span>
            </h1>
            <p className="ppl-sub">
              Complete construction financial management for contractors and builders.
              Monitor budget vs actual, track project costs in real-time, and protect
              profit margins with integrated P&amp;L reporting and cost control —
              from BOQ to RA bill to net margin, on one connected ledger.
            </p>
            <div className="ppl-cta">
              <Link to="/contact" className="ppl-btn primary">Get free demo →</Link>
              <Link to="/pricing" className="ppl-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="ppl-pl">
            <div className="ppl-pl-head">
              <div className="t">Aurum Heights · Tower B · April P&amp;L</div>
              <span className="s">▲ MARGIN HOLDING</span>
            </div>
            <div className="ppl-pl-summary">
              <div className="b rev"><div className="l">Billed Revenue</div><div className="v">₹4.82 Cr</div><div className="d">RA-7 raised</div></div>
              <div className="b cost"><div className="l">Actual Cost</div><div className="v">₹3.96 Cr</div><div className="d">82.1% of bill</div></div>
              <div className="b marg"><div className="l">Net Margin</div><div className="v">17.9%</div><div className="d">+1.4% vs plan</div></div>
            </div>
            <div className="ppl-pl-rows">
              <div className="ppl-pl-row"><div className="nm">Material<span className="sub">Cement, steel, blocks, finishes</span></div><div className="num">₹1.84 Cr</div><div className="num">38.2%</div><span className="var over">+4.2%</span></div>
              <div className="ppl-pl-row"><div className="nm">Subcontractors<span className="sub">RCC · MEP · Plastering</span></div><div className="num">₹1.42 Cr</div><div className="num">29.5%</div><span className="var under">−2.1%</span></div>
              <div className="ppl-pl-row"><div className="nm">Labour & wages<span className="sub">Daily attendance + PF</span></div><div className="num">₹38.4L</div><div className="num">8.0%</div><span className="var flat">On plan</span></div>
              <div className="ppl-pl-row"><div className="nm">Equipment & overheads<span className="sub">Hire, fuel, site office, petty</span></div><div className="num">₹31.2L</div><div className="num">6.5%</div><span className="var under">−0.8%</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="ppl-trust">
        <div className="container">
          <div className="lbl">Used by 10,000+ contractors, builders, EPC firms & interior companies</div>
          <div className="row">
            <span>BHAVYA DEVELOPERS</span>
            <span>REIDUS INFRA</span>
            <span>SHIVAM DEVELOPERS</span>
            <span>DFINE HOMES</span>
            <span>HEM ENGINEERS</span>
            <span>CFOLIOS</span>
          </div>
        </div>
      </section>

      {/* VERTICALS — 3 cards */}
      <section className="ppl-section">
        <div className="container">
          <span className="ppl-eyebrow">Built for construction teams that need financial control</span>
          <h2 className="ppl-h2">Designed for construction teams that need real-time visibility into project-wise profitability and costs</h2>
          <p className="ppl-lede">From developers tracking margins across multiple towers, to EPC firms monitoring high-value cost heads on multi-year infrastructure jobs, to interior firms running 50+ short-cycle projects in parallel — ElevenSquare gives every team a live project P&amp;L instead of a Tally extract that arrives 45 days late.</p>
          <div className="ppl-verts">
            <div className="ppl-vert"><div className="num">01</div><h3>Developers & Contractors</h3><p>Get real-time visibility into project profit margins, running costs, and billed vs unbilled amounts. Track job costing across multiple projects, identify cost overruns before they impact margins, and compare budget vs actual at activity level — every site, every tower, every floor.</p></div>
            <div className="ppl-vert"><div className="num">02</div><h3>Infra & EPC Firms</h3><p>Monitor high-value cost heads like materials, subcontractors, labour, and equipment across long-duration infrastructure projects. Track WIP reports, identify budget deviations early, and control large-scale overruns with real-time expense tracking across thousands of cost items on multi-year programs.</p></div>
            <div className="ppl-vert"><div className="num">03</div><h3>Interior & Industrial Projects</h3><p>Track profitability across multiple short-cycle or parallel projects simultaneously. Monitor project-wise P&amp;L in real-time, automate billing cycles, and maintain financial control across 10, 20, or 50+ concurrent projects without losing sight of margins in fast-paced execution.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 3 step strip */}
      <section className="ppl-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ppl-eyebrow">How it works</span>
          <h2 className="ppl-h2">Track every rupee from budget creation to final profit</h2>
          <p className="ppl-lede">ElevenSquare links BOQs, procurement, labour costs, and billing on one platform — eliminating manual reconciliation and cost leakage. The same transaction that updates inventory updates the project ledger updates the P&amp;L. No re-keying, no month-end surprises.</p>
          <div className="ppl-how">
            <div className="ppl-how-card"><div className="ic">📋</div><h4>BOQ-based budget setup</h4><p>Set up budgets with BOQ mapping and activity-wise cost allocation. Link material, labour, subcontractor, equipment & overhead heads at line-item level. Budgeting becomes a live control tool — not a one-time exercise.</p></div>
            <div className="ppl-how-card"><div className="ic">💳</div><h4>Real-time expense recording</h4><p>Every PO, GRN, vendor bill, attendance entry, and subcontractor payment flows into the project cost ledger automatically. All transactions carry project tags for accurate activity-level cost visibility — no manual journals.</p></div>
            <div className="ppl-how-card"><div className="ic">📈</div><h4>Live P&amp;L & variance analytics</h4><p>Project P&amp;L updates continuously as transactions occur. Compare budget vs actual at project, tower, activity, or category level — and export financial statements without waiting for month-end closing.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Approval workflows & RA Billing */}
      <section className="ppl-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="ppl-flow">
            <div>
              <span className="ppl-eyebrow">Flow 01 · Approval workflows & RA billing</span>
              <h3>Approvals by amount & role · RA bills auto-generated from approved progress</h3>
              <p>Multi-level approval workflows control material requests, purchase orders, vendor bills, and expenses based on amount thresholds and roles — nothing slips through unauthorised. Then generate RA bills directly from approved progress reports with automatic retention and advance adjustments. Create GST-compliant client invoices with quantity reconciliation linked to BOQ items and completed work, eliminating disputes and the typical 7–10 day lag between work-done and bill-raised.</p>
              <ul>
                <li>Approval thresholds by amount, category & role · audit trail on every step</li>
                <li>RA bills generated from approved DPRs · BOQ rate engine applied automatically</li>
                <li>Retention & mobilisation advance adjusted line-by-line · GST-compliant</li>
                <li>Every invoice links back to BOQ item + completed work — zero disputes</li>
              </ul>
            </div>
            <div className="ppl-flow-mock">
              <div className="ppl-ra">
                <div className="head"><div className="t">RA Bill #07 · Aurum Heights · Tower B</div><span className="ct">AUTO-GENERATED</span></div>
                <div className="ppl-ra-stats">
                  <div className="s"><div className="n">₹62.4L</div><div className="l">Gross this RA</div></div>
                  <div className="s"><div className="n">2 hrs</div><div className="l">Approval cycle</div></div>
                  <div className="s"><div className="n">0</div><div className="l">Disputes</div></div>
                </div>
                <div className="ppl-ra-card">
                  <div className="top"><div className="nm">RA-07 · Generated from DPR Apr 28</div><div className="id">CLIENT APPROVED ✓</div></div>
                  <div className="ppl-ra-rows">
                    <div className="ppl-ra-row"><div className="nm">RCC slab · Level 8<span className="sub">BOQ rate ₹4,200/cu.m · 38 cu.m executed</span></div><div className="num">38 cu.m</div><div className="amt">₹15,96,000</div></div>
                    <div className="ppl-ra-row"><div className="nm">Block work · Level 6–7<span className="sub">BOQ rate ₹980/sq.m · 240 sq.m</span></div><div className="num">240 sq.m</div><div className="amt">₹2,35,200</div></div>
                    <div className="ppl-ra-row"><div className="nm">Internal plaster · Level 5<span className="sub">BOQ rate ₹185/sq.m · 1,840 sq.m</span></div><div className="num">1,840 sq.m</div><div className="amt">₹3,40,400</div></div>
                  </div>
                </div>
                <div className="ppl-ra-foot">
                  <div className="b"><div className="l">Gross</div><div className="v">₹62.4L</div></div>
                  <div className="b"><div className="l">Retention 5%</div><div className="v">−₹3.12L</div></div>
                  <div className="b"><div className="l">Net Payable</div><div className="v" style={{color: '#16a34a'}}>₹59.28L</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Live P&L & variance */}
          <div className="ppl-flow flip">
            <div>
              <span className="ppl-eyebrow">Flow 02 · Live P&amp;L & budget vs actual analytics</span>
              <h3>Variance flagged at the activity that's leaking — not at month end</h3>
              <p>View project P&amp;L updated continuously as transactions occur. Compare budget vs actual at project, tower, activity, or cost category level — and analyze variance by material, labour, subcontractor, equipment, and overheads to spot leakage instantly. Receivables aging and payables tracking sit alongside, so cashflow status is always one click away. Access 50+ reports covering WIP analysis, cost ratios, and vendor performance — and export financial statements without waiting for month-end closing.</p>
              <ul>
                <li>Live budget vs actual at project · tower · activity · cost-head levels</li>
                <li>Variance flagged the moment a category crosses the threshold — not 30 days later</li>
                <li>50+ reports: WIP, cost ratios, vendor performance, budget utilisation</li>
                <li>Drill-down from net margin → cost head → activity → individual transaction</li>
              </ul>
            </div>
            <div className="ppl-flow-mock">
              <div className="ppl-var">
                <div className="head"><div className="t">Variance dashboard · Aurum Heights · April</div><span className="ct">2 OVERRUNS</span></div>
                <div className="ppl-var-rows">
                  <div className="ppl-var-row">
                    <div className="nm">Material<span className="sub">Budget ₹1.76 Cr · Actual ₹1.84 Cr</span></div>
                    <div className="v"><div className="pct over">+4.2%</div><div className="l">Over budget</div></div>
                    <div className="bar"><i className="over" style={{width: '92%'}} /></div>
                  </div>
                  <div className="ppl-var-row">
                    <div className="nm">Subcontractors<span className="sub">Budget ₹1.45 Cr · Actual ₹1.42 Cr</span></div>
                    <div className="v"><div className="pct ok">−2.1%</div><div className="l">Under budget</div></div>
                    <div className="bar"><i className="ok" style={{width: '78%'}} /></div>
                  </div>
                  <div className="ppl-var-row">
                    <div className="nm">Labour & wages<span className="sub">Budget ₹38.0L · Actual ₹38.4L</span></div>
                    <div className="v"><div className="pct warn">+1.0%</div><div className="l">On plan</div></div>
                    <div className="bar"><i className="warn" style={{width: '65%'}} /></div>
                  </div>
                  <div className="ppl-var-row">
                    <div className="nm">Equipment & overheads<span className="sub">Budget ₹31.5L · Actual ₹31.2L</span></div>
                    <div className="v"><div className="pct ok">−0.8%</div><div className="l">Under budget</div></div>
                    <div className="bar"><i className="ok" style={{width: '54%'}} /></div>
                  </div>
                </div>
                <div className="ppl-var-alert">
                  <span className="ic">🚨</span>
                  <div className="desc"><b>Material over-run alert</b> · Cement consumption Tower B is 4.2% above BOQ — auto-flagged to Project Manager</div>
                  <span className="tag">ACTION</span>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Cashflow & receivables */}
          <div className="ppl-flow">
            <div>
              <span className="ppl-eyebrow">Flow 03 · Cashflow, receivables & vendor payments</span>
              <h3>Receivables aging, vendor payables & cashflow on one screen</h3>
              <p>Monitor cashflow with receivables aging and payables tracking. Track project-wise and client-wise receivables with pending invoices, due dates, aging, partial payments, retention, and unbilled work — automated payment reminders go out the moment a bucket crosses 30 days. On the payables side, vendor payment requests link to POs, GRNs, and approved bills. Maintain a clear billing pipeline from draft to collection, and reconcile payments against invoices to keep cashflow status, advance adjustments, and retention releases always current.</p>
              <ul>
                <li>Receivables aging by project, client & RA bill — auto reminders at 30/60/90 days</li>
                <li>Vendor payables with PO + GRN + bill linkage · approval-gated payment release</li>
                <li>Retention release tracking — zero forgotten retentions at project closeout</li>
                <li>Cashflow forecast: expected receipts vs scheduled payments rolling 90 days</li>
              </ul>
            </div>
            <div className="ppl-flow-mock">
              <div className="ppl-cf">
                <div className="head"><div className="t">Receivables aging · all projects · April</div><span className="ct">₹2.84 CR OUTSTANDING</span></div>
                <div className="ppl-cf-stats">
                  <div className="s"><div className="n">₹1.62 Cr</div><div className="l">Current 0–30d</div></div>
                  <div className="s"><div className="n">₹84.6L</div><div className="l">31–60d</div></div>
                  <div className="s"><div className="n">₹37.8L</div><div className="l">60d+</div></div>
                </div>
                <div className="ppl-cf-rows">
                  <div className="ppl-cf-row"><div className="nm">Aurum Heights · RA-07<span className="sub">Veda Realty · Raised Apr 28 · Due May 28</span></div><div className="num">₹59.28L</div><span className="age cur">Current</span></div>
                  <div className="ppl-cf-row"><div className="nm">Skyline Towers · RA-04<span className="sub">Concord Builders · Raised Mar 14 · 46d</span></div><div className="num">₹38.40L</div><span className="age due">31–60d</span></div>
                  <div className="ppl-cf-row"><div className="nm">Westpark Phase II · RA-02<span className="sub">Westpark Devs · Raised Feb 02 · 87d</span></div><div className="num">₹22.16L</div><span className="age over">60d+</span></div>
                </div>
                <div className="ppl-cf-bar">
                  <div className="lbl"><span>Aging mix</span><span>₹2.84 Cr</span></div>
                  <div className="track">
                    <div className="seg cur" style={{width: '57%'}} />
                    <div className="seg due" style={{width: '30%'}} />
                    <div className="seg over" style={{width: '13%'}} />
                  </div>
                  <div className="legend"><span className="c">Current 57%</span><span className="d">31–60d 30%</span><span className="o">60d+ 13%</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark — 4 cards */}
      <section className="ppl-section dark">
        <div className="container">
          <span className="ppl-eyebrow">What happens without digital real-time financial control</span>
          <h2 className="ppl-h2">Materials, labour, and subcontractors form 60–80% of project costs. Without live tracking, margins shrink silently — with no early warning.</h2>
          <p className="ppl-lede">Most contractors rely on Tally or Excel where BOQs are made once and never tracked against actual spending. The result: 15–30% cost overruns surface only at month-end reconciliation, when corrective action is no longer possible.</p>
          <div className="ppl-probs">
            <div className="ppl-prob"><div className="ic">📉</div><h4>Budget deviations go unnoticed</h4><p>BOQs sit as static PDFs while site expenses flow untracked. Material consumption, labour costs, and subcontractor bills exceed planned amounts, but deviations surface only at month end — when margins have already eroded and the cement that ran 4% over has been poured weeks ago.</p></div>
            <div className="ppl-prob"><div className="ic">⏱</div><h4>Billing cycles delay collections</h4><p>RA bill generation takes days because progress tracking and billing systems stay disconnected. Retention tracking, advance adjustments, and milestone billing happen manually — choking cashflow and pushing payments 7–14 days later than they need to be on every single bill.</p></div>
            <div className="ppl-prob"><div className="ic">🕐</div><h4>Profit known too late</h4><p>Tally tracks company accounts but cannot show project-wise profitability. You cannot tell which projects make money and which burn cash until final reconciliation — at which point corrective action is impossible and the loss is permanent.</p></div>
            <div className="ppl-prob"><div className="ic">💸</div><h4>Cost leakage drains profits</h4><p>Without project-wise allocation, fuel costs, petty cash, equipment hire, and overheads get misallocated or lost entirely. Duplicate vendor bills clear approvals. Site expenses recorded on WhatsApp never reach your accounting system — silently eating 3–5% of margin every month.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="ppl-section">
        <div className="container">
          <div className="ppl-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"Tracking overall expenses and managing residential projects used to be tough. Our finance team would close project P&amp;L 45 days after month end — by which time any corrective action was meaningless. ElevenSquare made it simple with BOQ-linked budgeting, real-time DPRs, and integrated financial reports — all in one platform. We now see project margin live, the moment a vendor bill is approved or a daily report is signed off. Cost overruns get flagged the same week they start, and our average project margin is up by 3.2 points."</blockquote>
            <div className="ppl-quote-ba">
              <div className="ppl-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>BOQ in PDF · Tally for company accounts · project P&amp;L closed 45 days late · cost overruns discovered when nothing could be done about them.</p>
              </div>
              <div className="ppl-ba-arr">→</div>
              <div className="ppl-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>BOQ-linked live budget · same-week variance alerts · RA bills auto-generated from approved DPR · project margin up 3.2 points.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">AN</div>
              <div className="who">
                <b>Mr. Anvesh, Founder</b>
                <span>Bhavya Developers · Residential & Mixed-Use Projects · India</span>
              </div>
              <div className="stat">
                <div className="n">+3.2pp</div>
                <div className="l">project margin uplift</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE — 4 cards */}
      <section className="ppl-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ppl-eyebrow">Why companies choose ElevenSquare</span>
          <h2 className="ppl-h2">Four reasons finance teams switch from Tally + Excel to ElevenSquare</h2>
          <div className="ppl-grid4">
            <div className="ppl-why"><h4>Project-wise profitability — live</h4><p>Tally tells you company P&amp;L next month. ElevenSquare tells you Tower-B P&amp;L right now — drilled down to the activity that's leaking and the vendor invoice that drove it.</p></div>
            <div className="ppl-why"><h4>BOQ-linked budgets that move</h4><p>Budgets stop being PDFs the moment work begins. Every PO, GRN, and DPR updates the budget vs actual line — variance is automatic, not a month-end exercise.</p></div>
            <div className="ppl-why"><h4>RA bills in hours, not days</h4><p>Approved progress flows straight into RA-bill generation. Retention, advance adjustment, and GST applied automatically — collection cycles tighten by 7–14 days.</p></div>
            <div className="ppl-why"><h4>Audit-ready cost trails</h4><p>Every rupee of project cost links back to PO + GRN + bill + approval history. Finance disputes, vendor reconciliations, and tax audits go from weeks to hours.</p></div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES — 4 modules */}
      <section className="ppl-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ppl-eyebrow">Core feature modules</span>
          <h2 className="ppl-h2">Every aspect of construction finance — from BOQ-based budgeting to real-time profitability tracking</h2>
          <div className="ppl-modules">
            <div className="ppl-mod"><div className="ic">📊</div><h5>Budgeting & planning</h5><p>BOQ-linked budgets · activity-wise cost breakdown · planned vs actual with variance reports.</p></div>
            <div className="ppl-mod"><div className="ic">🛡️</div><h5>Cost control & approvals</h5><p>Project-wise PO, GRN & bill capture · multi-level approvals · audit-ready trails.</p></div>
            <div className="ppl-mod"><div className="ic">🧾</div><h5>Billing & cashflow</h5><p>Auto RA bills · retention & advance adjustment · receivables aging & reminders.</p></div>
            <div className="ppl-mod"><div className="ic">📈</div><h5>Reports & profitability</h5><p>Live budget vs actual dashboards · project-wise P&amp;L · 50+ financial reports.</p></div>
          </div>
        </div>
      </section>

      {/* ADDITIONAL FEATURES — 4 cards */}
      <section className="ppl-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ppl-eyebrow">Additional capabilities</span>
          <h2 className="ppl-h2">Features that strengthen cost & cashflow control</h2>
          <div className="ppl-modules">
            <div className="ppl-mod"><div className="ic">🔍</div><h5>Identify leakages early</h5><p>Category-wise variance tracking and budget threshold alerts catch leakage before it becomes margin loss.</p></div>
            <div className="ppl-mod"><div className="ic">🧩</div><h5>Task-level analytics</h5><p>Cost and progress at task level — pinpoint which activities, trades, or packages drive overruns.</p></div>
            <div className="ppl-mod"><div className="ic">💼</div><h5>Vendor payment requests</h5><p>Linked to PO, GRN, and approved bills with full payment history and pending-approval visibility.</p></div>
            <div className="ppl-mod"><div className="ic">📐</div><h5>Progress-based comparison</h5><p>Compare planned vs actual cost based on execution progress — not month-end assumptions.</p></div>
            <div className="ppl-mod"><div className="ic">📱</div><h5>Payment request from site</h5><p>Site teams raise requests against work done · finance approves only validated, documented requests.</p></div>
            <div className="ppl-mod"><div className="ic">📑</div><h5>Integrated billing</h5><p>RA bills & GST-compliant invoices direct from approved progress with retention & RA adjustments.</p></div>
            <div className="ppl-mod"><div className="ic">💰</div><h5>Petty expense tracking</h5><p>Site-level petty cash with category tags, supporting proof and clean audit trails.</p></div>
            <div className="ppl-mod"><div className="ic">🔄</div><h5>Tally / Zoho / QuickBooks sync</h5><p>One-click export of approved bills and invoices to your accounting platform — book closing in days, not weeks.</p></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="ppl-final">
          <h3>Bring real control to your construction finances.</h3>
          <p>Stop closing project P&amp;L 45 days late. Stop chasing variance you can't fix anymore. ElevenSquare connects BOQ → cost → bill → margin on one ledger, so finance decisions stay accurate, audit-ready, and ahead of the problem — every project, every month.</p>
          <div className="ppl-cta">
            <Link to="/contact" className="ppl-btn primary">Get free demo →</Link>
            <Link to="/pricing" className="ppl-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ppl-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ppl-eyebrow">FAQ</span>
          <h2 className="ppl-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="ppl-faqs">
            <details className="ppl-faq"><summary>Is this accounting software or project finance software?</summary><p>ElevenSquare is construction-specific financial management software. It includes accounting capabilities but goes beyond traditional accounting by integrating project budgets, BOQs, procurement, progress tracking, and billing into one system. Think of it as accounting software that understands construction workflows — every transaction carries a project tag and links back to a BOQ line.</p></details>
            <details className="ppl-faq"><summary>Can I track profitability per project, per tower, per floor?</summary><p>Yes. ElevenSquare supports multi-level cost allocation. You can track finances at company level, project level, tower / building level, floor level, and even activity level. This gives you granular visibility into where money is being spent and which sections are profitable — drill down from net margin to the individual transaction in three clicks.</p></details>
            <details className="ppl-faq"><summary>Can my CA / accountant use it easily?</summary><p>Yes. ElevenSquare is designed for both construction teams and finance professionals. Your accountant can access project-wise ledgers, trial balances, GST reports, and financial statements without needing to learn construction terminology. Tally, Zoho Books, and QuickBooks integrations are available for final book closing.</p></details>
            <details className="ppl-faq"><summary>Can I control approvals for expenses and bills?</summary><p>Yes. ElevenSquare supports multi-level approval workflows. You can define who needs to approve purchase orders, vendor bills, labour payments, and budget revisions based on amount thresholds and project hierarchies — nothing gets processed without proper authorisation, and every approval carries a timestamp.</p></details>
            <details className="ppl-faq"><summary>Can ElevenSquare integrate with my existing accounting software?</summary><p>Yes. ElevenSquare integrates with Tally, Zoho Books, and QuickBooks. You can also use ElevenSquare as a standalone construction accounting platform with complete financial management capabilities — from voucher entry to GST returns.</p></details>
            <details className="ppl-faq"><summary>What is budget vs actual tracking in construction?</summary><p>Budget vs actual tracking compares your planned project budget against actual expenses in real time. ElevenSquare highlights cost variances by category — material, labour, subcontractor, equipment, overheads — helping you identify overruns early and take corrective action while it can still protect margins.</p></details>
            <details className="ppl-faq"><summary>How does RA billing work in ElevenSquare?</summary><p>RA bills are auto-generated from approved progress reports. The platform pulls executed quantities from the DPR, applies BOQ rates, calculates retention and advance adjustments, and produces a GST-compliant invoice in minutes. Every line links back to BOQ + completed work, eliminating client disputes and trimming the typical billing cycle by 7–14 days.</p></details>
            <details className="ppl-faq"><summary>Can ElevenSquare track expenses in real time?</summary><p>Yes. Site teams record expenses, GRNs, and labour attendance directly from the mobile app as events occur. Project budgets update instantly, and managers receive notifications the moment any activity crosses its planned cost — instead of discovering the breach during a month-end review.</p></details>
            <details className="ppl-faq"><summary>How much does construction financial management software cost?</summary><p>ElevenSquare offers flexible pricing based on the number of users and projects, with all financial management features included in every plan. Visit the pricing page or book a demo for a tailored quote based on your project volume and team size.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
