import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './BudgetingPage.css';

export default function BudgetingPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-page">
      <SiteHeader />

      {/* HERO */}
      <section className="bg-hero">
        <div className="container bg-hero-grid">
          <div>
            <span className="bg-pill"><span className="dot" /> Budgeting & Cost Control</span>
            <h1 className="bg-h1">
              Plan your budget, track actuals & <span className="accent">protect every margin</span>
            </h1>
            <p className="bg-sub">
              ElevenSquare connects your project budget to actual site spending as it happens — so project
              managers see deviations at task level while corrective action is still possible. No more
              discovering overruns at the final account.
            </p>
            <div className="bg-cta">
              <Link to="/contact" className="bg-btn primary">Book a free demo →</Link>
              <Link to="/pricing" className="bg-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="bg-mock">
            <div className="bg-mock-head">
              <div className="bg-mock-title">Budget Builder · BOQ-linked v2</div>
              <span className="bg-mock-tag">BASELINE LOCKED</span>
            </div>
            <div className="bg-budget-total">
              <div className="num">₹ 84.6L</div>
              <div className="lbl">Total project budget · Horizon Towers Phase 2</div>
              <div className="meta">Approved baseline · v2 · Mar 18, 2026</div>
            </div>
            <div className="bg-cat-list">
              <div className="bg-cat-row"><div className="ci mat">M</div><div className="nm">Material</div><div className="vl">₹ 34.7L</div></div>
              <div className="bg-cat-row"><div className="ci lab">L</div><div className="nm">Labour</div><div className="vl">₹ 24.1L</div></div>
              <div className="bg-cat-row"><div className="ci sub">S</div><div className="nm">Subcontractor</div><div className="vl">₹ 16.8L</div></div>
              <div className="bg-cat-row"><div className="ci eq">E</div><div className="nm">Equipment</div><div className="vl">₹ 9.0L</div></div>
            </div>
            <div className="bg-mock-foot">
              <div><div className="k">Categories</div><div className="v">4 cost heads</div></div>
              <div><div className="k">Rate source</div><div className="v">BOQ + library</div></div>
              <div><div className="k">Status</div><div className="v">v2 locked</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="bg-trust">
        <div className="container">
          <div className="lbl">Trusted by construction & EPC teams</div>
          <div className="row">
            <span>BHAVYA DEVELOPERS</span>
            <span>SOBHA</span>
            <span>VASCON</span>
            <span>THEERAN AVANT</span>
            <span>ABEYAANTRIX</span>
            <span>INTERIA</span>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="bg-section">
        <div className="container">
          <span className="bg-eyebrow">Built for cost-conscious teams</span>
          <h2 className="bg-h2">Live cost visibility across every project type</h2>
          <p className="bg-lede">From contractors to EPC firms, interior fit-outs to industrial commissioning — anywhere actuals quietly drift away from plan, ElevenSquare gives you task-level visibility before the overrun is unrecoverable.</p>
          <div className="bg-verts">
            <div className="bg-vert"><div className="num">01</div><h3>Contractors & Developers</h3><p>One budget baseline linked to actual site spending — deviations surface during execution while there's still time to adjust.</p></div>
            <div className="bg-vert"><div className="num">02</div><h3>Infra & EPC</h3><p>Centralized budget visibility across packages and phases with actuals flowing in from procurement, labour, and billing.</p></div>
            <div className="bg-vert"><div className="num">03</div><h3>Interior & Fit-Out</h3><p>Task-level cost visibility updated from real site data — margin performance visible at every stage of a fast-moving project.</p></div>
            <div className="bg-vert"><div className="num">04</div><h3>Industrial Projects</h3><p>Costs compared against progress-based completion rather than calendar progress — accurate financial picture, not a misleading one.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Budget creation */}
      <section className="bg-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="bg-flow">
            <div>
              <span className="bg-eyebrow">Flow 01 · Budget creation</span>
              <h3>Build accurate budgets from BOQs or templates</h3>
              <p>Project budgets are built from BOQ line items, standard rate libraries, or reusable templates — not from memory or copied Excel files with outdated rates. Each budget is structured by cost category: material, labour, subcontractor, and equipment.</p>
              <ul>
                <li>Build budgets directly from BOQ quantities and rates</li>
                <li>Use rate libraries or reusable templates for consistent setup</li>
                <li>Lock approved baselines as the financial reference for variance tracking</li>
                <li>Save formal revisions when scope changes — original baseline stays intact</li>
              </ul>
            </div>
            <div className="bg-flow-mock">
              <div className="bg-mock">
                <div className="bg-mock-head">
                  <div className="bg-mock-title">Cost-head allocation</div>
                  <span className="bg-mock-tag">v2</span>
                </div>
                <div className="bg-cat-list">
                  <div className="bg-cat-row"><div className="ci mat">M</div><div className="nm">Material · Cement / Steel / Aggregate</div><div className="vl">41%</div></div>
                  <div className="bg-cat-row"><div className="ci lab">L</div><div className="nm">Labour · Mason / Steel-fixer / Helper</div><div className="vl">28%</div></div>
                  <div className="bg-cat-row"><div className="ci sub">S</div><div className="nm">Subcontractor · Plaster / Tiling</div><div className="vl">20%</div></div>
                  <div className="bg-cat-row"><div className="ci eq">E</div><div className="nm">Equipment · Lift / Mixer / Vibrator</div><div className="vl">11%</div></div>
                </div>
                <div className="bg-mock-foot">
                  <div><div className="k">BOQ items</div><div className="v">214 lines</div></div>
                  <div><div className="k">Rate library</div><div className="v">Mar 2026</div></div>
                  <div><div className="k">Approval</div><div className="v">PM + CFO</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Actuals capture */}
          <div className="bg-flow flip">
            <div>
              <span className="bg-eyebrow">Flow 02 · Actual cost capture</span>
              <h3>Costs flow in automatically from site activity</h3>
              <p>Purchase bills, material issue records, labour attendance costs, and subcontractor invoices flow into the budget automatically as they're recorded elsewhere in ElevenSquare — no manual re-entry, no separate month-end reconciliation.</p>
              <ul>
                <li>Approved vendor bills auto-post against budget lines</li>
                <li>Material issues from the site store reduce the remaining budget</li>
                <li>Labour costs from attendance & payroll link without manual entry</li>
                <li>Subcontractor invoices post against the relevant scope head</li>
              </ul>
            </div>
            <div className="bg-flow-mock">
              <div className="bg-actual-mock">
                <h4>Actual Cost Capture</h4>
                <div className="sm">4 sources · zero manual entry · no reconciliation</div>
                <div className="bg-sources">
                  <div className="bg-source"><div className="ic">📋</div><div className="nm">Procurement</div><div className="desc">Approved vendor bills</div><div className="auto">Auto-posts</div></div>
                  <div className="bg-source"><div className="ic">🏗️</div><div className="nm">Site Store</div><div className="desc">Material issue logs</div><div className="auto">Auto-posts</div></div>
                  <div className="bg-source"><div className="ic">👷</div><div className="nm">Payroll</div><div className="desc">Attendance & wages</div><div className="auto">Auto-posts</div></div>
                  <div className="bg-source"><div className="ic">📑</div><div className="nm">Billing</div><div className="desc">Subcontractor bills</div><div className="auto">Auto-posts</div></div>
                </div>
                <div className="bg-actuals-list">
                  <div className="hdr">BUDGET LINES — ACTUALS POSTED</div>
                  <div className="row"><span>Material</span><span className="v">₹ 18.4L</span></div>
                  <div className="row"><span>Labour</span><span className="v">₹ 9.2L</span></div>
                  <div className="row"><span>Subcontractor</span><span className="v">₹ 6.8L</span></div>
                  <div className="row"><span>Equipment</span><span className="v">₹ 2.1L</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Variance + leakage */}
          <div className="bg-flow">
            <div>
              <span className="bg-eyebrow">Flow 03 · Variance & leakage</span>
              <h3>Variances surface at task level — in real time</h3>
              <p>ElevenSquare calculates cost variance relative to work completed, not time elapsed, using DPR-verified executed quantities as the progress denominator. You see cost-per-unit metrics at task level — not just a total budget number that obscures where the leakage is.</p>
              <ul>
                <li>Compare actuals against progress-based completion using DPR quantities</li>
                <li>Cost-per-unit variance at task level for every tracked activity</li>
                <li>Automated alerts when any cost head crosses the threshold</li>
                <li>Pinpoint the activity, material, or scope driving the overrun</li>
              </ul>
            </div>
            <div className="bg-flow-mock">
              <div className="bg-var-mock">
                <div className="head">
                  <div className="t">Budget vs Actual · Horizon Towers</div>
                  <span className="alert">1 OVERRUN</span>
                </div>
                <div className="bg-progress">
                  <div className="lbl">68% spent · DPR-verified</div>
                  <div className="bar"><div className="fill" style={{width: '68%'}} /></div>
                  <div className="meta"><span>₹ 57.5L spent</span><span>₹ 27.1L remaining</span></div>
                </div>
                <div className="bg-task-rows">
                  <div className="bg-task-row over">
                    <div className="nm">Steel Fixing<span className="sub">Block A · L3 slab</span></div>
                    <div className="rate">₹ 5,420 / MT</div>
                    <div className="var bad">+18.4%</div>
                  </div>
                  <div className="bg-task-row">
                    <div className="nm">Concrete M30<span className="sub">Foundation raft</span></div>
                    <div className="rate">₹ 6,180 / m³</div>
                    <div className="var ok">−1.8%</div>
                  </div>
                  <div className="bg-task-row">
                    <div className="nm">Plastering<span className="sub">External walls</span></div>
                    <div className="rate">₹ 285 / m²</div>
                    <div className="var ok">+0.6%</div>
                  </div>
                </div>
              </div>
              <div className="bg-leak-mock" style={{marginTop: 18}}>
                <h4>🔥 COST LEAKAGES — surfaced this week</h4>
                <div className="bg-leak-list">
                  <div className="bg-leak-item"><div className="ic">⚠️</div><div><div className="nm">Steel rate revision unbilled</div><div className="desc">Vendor #VND-014 · 4.8 MT · billed at old rate</div></div><div className="amt">₹ 1.4L</div></div>
                  <div className="bg-leak-item"><div className="ic">⚠️</div><div><div className="nm">Plaster wastage above 8%</div><div className="desc">Block B · est. 14% wastage vs budgeted 8%</div></div><div className="amt">₹ 92K</div></div>
                  <div className="bg-leak-item"><div className="ic">⚠️</div><div><div className="nm">Mason headcount over-allocated</div><div className="desc">Day 142 · 18 deployed vs 12 planned</div></div><div className="amt">₹ 38K</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="bg-section dark">
        <div className="container">
          <span className="bg-eyebrow">Why budget control fails</span>
          <h2 className="bg-h2">Disconnected systems lose 15–30% of expected margin</h2>
          <p className="bg-lede">Construction budgets don't fail because contractors estimate poorly. They fail because the systems used to track costs were never connected to the budgets — so deviations accumulate invisibly until the project closes.</p>
          <div className="bg-probs">
            <div className="bg-prob"><h4>Budgets prepared once, never revisited</h4><p>The original budget stops being relevant within the first few weeks of site activity. Project managers make cost decisions mid-execution with no valid baseline.</p></div>
            <div className="bg-prob"><h4>Site expenses not linked to budget lines</h4><p>Bills, wages, and subcontractor invoices live in separate registers. By the time a monthly summary surfaces an overrun, it's already three to four weeks old.</p></div>
            <div className="bg-prob"><h4>Deviations invisible until project closes</h4><p>Material wastage, extra labour days, unapproved rate revisions erode margin silently. Companies discover 15–20% margin loss only when nothing can be done.</p></div>
            <div className="bg-prob"><h4>No cost visibility relative to progress</h4><p>A project 65% spent with 45% complete is in trouble — but spreadsheets compare cost against time, not work. The financial picture is consistently misleading.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-section">
        <div className="container">
          <span className="bg-eyebrow">How ElevenSquare works</span>
          <h2 className="bg-h2">From budget creation to cost variance — one connected workflow</h2>
          <p className="bg-lede">Construction overruns are rarely caused by a single large event. They accumulate through small deviations across dozens of cost lines. ElevenSquare closes the gap between when a cost decision is made and when management sees its impact.</p>
          <div className="bg-steps">
            <div className="bg-step"><h4>Set the budget</h4><p>Estimators build the project budget from the approved BOQ — confirm quantities, apply library rates, lock the baseline.</p></div>
            <div className="bg-step"><h4>Actuals flow in</h4><p>Vendor bills, material issues, attendance, and subcontractor invoices feed the budget as site work happens — no monthly reconciliation.</p></div>
            <div className="bg-step"><h4>Variances surface</h4><p>Cost-per-unit variance is calculated at every line. Alerts flag activities running above budget — with the exact head responsible.</p></div>
            <div className="bg-step"><h4>Management reviews</h4><p>Portfolio dashboard shows projected final cost and at-risk projects across every site — financial data, not verbal updates.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="bg-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"We finished a project and discovered we'd lost almost 18% of the expected margin. Nobody had flagged it during execution because our budget and our site expenses were in completely separate systems. With ElevenSquare, the budget and the actuals are on the same screen — our project managers now catch overruns in week two, not the last week."</blockquote>
            <div className="bg-quote-ba">
              <div className="bg-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>Budget and site expenses in separate systems · Overruns invisible during execution · Margin loss discovered only at project end.</p>
              </div>
              <div className="bg-ba-arr">→</div>
              <div className="bg-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Budget and actuals on the same screen · Overruns caught in week two · Project managers in control throughout execution.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">A</div>
              <div className="who">
                <b>Mr. Anvesh, Founder</b>
                <span>Bhavya Developers · Building Construction · India</span>
              </div>
              <div className="stat">
                <div className="n">18%</div>
                <div className="l">margin lost before switching</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES */}
      <section className="bg-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="bg-eyebrow">More cost-control capabilities</span>
          <h2 className="bg-h2">Everything you need from budget setup to final account</h2>
          <p className="bg-lede">Supplementary cost tracking, reporting, and analysis features that give project managers and finance teams complete financial visibility across the project lifecycle.</p>
          <div className="bg-grid6">
            <div className="bg-feat"><div className="ic">🔄</div><h4>Budget revision & version control</h4><p>Formal revisions saved as separate versions with change description and approval. Original baseline stays accessible for audit.</p></div>
            <div className="bg-feat"><div className="ic">📌</div><h4>Committed cost tracking</h4><p>POs raised but not yet billed, work orders issued but not invoiced — see your true financial exposure at any point.</p></div>
            <div className="bg-feat"><div className="ic">📊</div><h4>Category-wise budget reports</h4><p>Consumption broken down by material, labour, subcontractor, and equipment — see what remains and what's tracking ahead.</p></div>
            <div className="bg-feat"><div className="ic">🎯</div><h4>Cost-per-unit benchmarking</h4><p>Compare ₹/m³ concrete, ₹/m² plaster, ₹/RM pipe against budget and historical project benchmarks to validate future estimates.</p></div>
            <div className="bg-feat"><div className="ic">📂</div><h4>Multi-project budget dashboard</h4><p>Total budget, actuals to date, variance %, and projected final cost across every active project from one consolidated view.</p></div>
            <div className="bg-feat"><div className="ic">💵</div><h4>Cashflow impact reporting</h4><p>How actual spending translates into weekly and monthly cash outflows — plan fund allocation across active projects.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section className="bg-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="bg-eyebrow">Practical guidance</span>
          <h2 className="bg-h2">4 tips to improve budget control on construction projects</h2>
          <div className="bg-tips">
            <div className="bg-tip"><span className="badge">TIP 01</span><h4>Build the budget from the BOQ, not from a previous project</h4><p>Inherited budgets carry every assumption that made the previous project different. Build from the approved BOQ with rates verified against recent procurement data.</p></div>
            <div className="bg-tip"><span className="badge">TIP 02</span><h4>Connect every cost record to a budget line before approving payment</h4><p>Budget control works only when the people approving costs can see the budgeted allocation. Make budget-line linkage a firm process, not an optional step.</p></div>
            <div className="bg-tip"><span className="badge">TIP 03</span><h4>Treat a variance alert as an investigation trigger, not an acknowledgment</h4><p>Assign every alert a root cause and a response within 48 hours. Alerts that go unaddressed for a week have already cost more than the investigation would have taken.</p></div>
            <div className="bg-tip"><span className="badge">TIP 04</span><h4>Revise the budget formally when scope changes are approved</h4><p>An unrevised budget that's absorbed three scope changes is no longer a useful reference. Revise on the same day, not at the next monthly review.</p></div>
          </div>
        </div>
      </section>

      {/* STOP USING EXCEL */}
      <section className="bg-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="bg-stop">
            <div>
              <span className="bg-eyebrow">Why Excel can't do this</span>
              <h3>Excel was never built to deliver live budget control on a construction project</h3>
              <p>Excel has no connection to site activity, no automatic cost capture, and no mechanism to compare spending against work completion rather than time elapsed. Every comparison is manually compiled and already days old before anyone acts on it.</p>
              <p style={{marginTop: 12}}>ElevenSquare links the budget to live operational data — purchase bills, material consumption, attendance, and subcontractor invoices — so cost deviations surface as they develop.</p>
            </div>
            <div className="bg-stop-mock">
              <h5>HIDDEN MARGIN LEAKAGE — TYPICAL PROJECT</h5>
              <div className="bg-loss-list">
                <div className="bg-loss-row"><div className="nm">Steel rate revisions unbilled</div><div className="v">₹ 3.2L</div></div>
                <div className="bg-loss-row"><div className="nm">Material wastage above plan</div><div className="v">₹ 4.6L</div></div>
                <div className="bg-loss-row"><div className="nm">Extra labour days</div><div className="v">₹ 2.8L</div></div>
                <div className="bg-loss-row"><div className="nm">Subcontractor scope creep</div><div className="v">₹ 5.1L</div></div>
              </div>
              <div className="bg-loss-arr">↓ with ElevenSquare</div>
              <div className="bg-loss-final">
                <div className="v">Caught in week 2</div>
                <div className="l">Variance alerts fire before the overrun compounds</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="bg-final">
          <h3>Stop discovering cost overruns after the project closes</h3>
          <p>Construction projects lose 15–30% of expected margin not because the overruns were unpreventable, but because nobody saw them coming. Connect your budget to live site spending today.</p>
          <div className="bg-cta" style={{justifyContent: 'center'}}>
            <Link to="/contact" className="bg-btn primary">Book a free demo →</Link>
            <Link to="/pricing" className="bg-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="bg-eyebrow">FAQ</span>
          <h2 className="bg-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="bg-faqs">
            <details className="bg-faq"><summary>What is ElevenSquare construction budgeting software?</summary><p>A project cost management platform that helps contractors, developers, and EPC firms build BOQ-based project budgets, capture actual site costs automatically, and compare spending against work completed in real time — so cost deviations surface as they develop, not at project closure.</p></details>
            <details className="bg-faq"><summary>How does ElevenSquare help avoid cost overruns?</summary><p>By connecting the project budget to actual site spending as it occurs and comparing both against work completed rather than time elapsed. When spending on a cost head exceeds the budgeted rate for the work done, the variance is flagged automatically with the specific activity responsible.</p></details>
            <details className="bg-faq"><summary>How are budgets built from BOQs?</summary><p>BOQ line items import directly into the budget module — quantities and rates map to cost categories (material, labour, subcontractor, equipment). Budgets can also be built from rate library templates or reusable project templates. Once approved, the budget locks as the baseline.</p></details>
            <details className="bg-faq"><summary>How does ElevenSquare capture actual costs automatically?</summary><p>Actuals enter the budget from operational modules where costs are already being recorded — vendor bills from procurement, material issues from the site store, labour from attendance & payroll, subcontractor bills from billing. No manual data entry, no separate reconciliation.</p></details>
            <details className="bg-faq"><summary>What is progress-based budget comparison?</summary><p>It measures cost performance relative to work completed rather than time elapsed. ElevenSquare uses DPR-verified executed quantities as the progress measure, calculating cost-per-unit metrics at task level so the financial picture is tied to what the site has actually delivered.</p></details>
            <details className="bg-faq"><summary>Can I track budget vs actual across multiple projects?</summary><p>Yes — a portfolio-level budget dashboard shows total budget allocated, actuals to date, variance by category, and projected final cost for every active project. Projects where cost performance is deteriorating appear with the cost heads responsible.</p></details>
            <details className="bg-faq"><summary>How does ElevenSquare handle scope changes and budget revisions?</summary><p>Each scope change creates a formal budget revision saved as a separate version with description and approval. The original locked baseline remains, so variance analysis can compare actuals against both the original estimate and the current approved budget.</p></details>
            <details className="bg-faq"><summary>Does ElevenSquare track committed costs alongside actuals?</summary><p>Yes — POs raised but not yet billed and subcontractor work orders issued but not yet invoiced are tracked alongside recorded actuals. This gives project managers a true picture of total financial exposure, not just what's been billed.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
