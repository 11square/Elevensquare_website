import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './SubconManagementPage.css';

export default function SubconManagementPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="scm-page">
      <SiteHeader />

      {/* HERO */}
      <section className="scm-hero">
        <div className="container scm-hero-grid">
          <div>
            <span className="scm-pill"><span className="dot" /> Subcontractor Management</span>
            <h1 className="scm-h1">
              Stop paying for promises. <span className="accent">Start paying for verified progress.</span>
            </h1>
            <p className="scm-sub">
              Subcontractors handle 40–60% of project execution — yet most bills get approved
              without verified quantities. ElevenSquare links digital work orders to executed
              quantities, milestone progress, and contract retention so every running bill clears
              only against site-recorded work.
            </p>
            <div className="scm-cta">
              <Link to="/contact" className="scm-btn primary">Book a free demo →</Link>
              <Link to="/pricing" className="scm-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="scm-bill">
            <div className="scm-bill-head">
              <div className="t">RA Bill #04 · WO-117 · Steel Reinforcement</div>
              <span className="pill">VERIFIED ✓</span>
            </div>
            <div className="scm-wo">
              <div className="lab">
                <b>Vendor: Sahyadri Steel Works</b>
                Tower A · Slabs 1–6 · Milestone 4 of 7
                <div className="ctx"><span>BOQ linked</span><span>QS approved</span><span>Photos ✓</span></div>
              </div>
              <div className="amt">
                <div className="v">₹12,84,500</div>
                <div className="l">RA Bill Gross</div>
              </div>
            </div>
            <div className="scm-bill-table">
              <div className="scm-bill-row head">
                <div>BOQ Item</div><div>WO Qty</div><div>Executed</div><div>Status</div>
              </div>
              <div className="scm-bill-row"><div className="nm">Fe-500 cut & bend</div><div className="qty">42 t</div><div className="qty">38 t</div><span className="stat ok">Pass</span></div>
              <div className="scm-bill-row"><div className="nm">Tying & placing</div><div className="qty">42 t</div><div className="qty">36 t</div><span className="stat ok">Pass</span></div>
              <div className="scm-bill-row"><div className="nm">Cover blocks fix</div><div className="qty">8,400</div><div className="qty">6,200</div><span className="stat hold">Hold</span></div>
            </div>
            <div className="scm-bill-foot">
              <div><div className="k">Bill gross</div><div className="v">₹12.84L</div></div>
              <div><div className="k">Retention 5%</div><div className="v ret">−₹64,225</div></div>
              <div><div className="k">Net payable</div><div className="v pay">₹12.20L</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="scm-trust">
        <div className="container">
          <div className="lbl">Trusted by contractors, developers & EPC firms running multi-vendor execution</div>
          <div className="row">
            <span>ASTRA INFRASTRUCTURE</span>
            <span>SHAPOORJI PALLONJI</span>
            <span>L&amp;T CONSTRUCTION</span>
            <span>NCC LIMITED</span>
            <span>PNC INFRATECH</span>
            <span>JMC PROJECTS</span>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="scm-section">
        <div className="container">
          <span className="scm-eyebrow">Built for structured subcontractor control</span>
          <h2 className="scm-h2">Where work orders, executed quantities, and milestone billing decide project margin</h2>
          <p className="scm-lede">From developers running 20 active vendors per tower to EPC firms with milestone-billed infrastructure scopes — anywhere subcontractor payments outrun verified site progress, ElevenSquare puts every RA bill under quantity-validation before approval.</p>
          <div className="scm-verts">
            <div className="scm-vert"><div className="num">01</div><h3>Developers & Contractors</h3><p>Control subcontractor work orders, executed quantities, and billing across multiple projects. Verify every bill against actual progress before approval — reduce disputes and prevent cost leakage through quantity-based payment validation.</p></div>
            <div className="scm-vert"><div className="num">02</div><h3>Infra & EPC Firms</h3><p>Manage milestone-based subcontracting across long-duration infra projects. Track executed quantities, validate progress at each stage, and approve bills only when work completion aligns with contract scope and defined milestones.</p></div>
            <div className="scm-vert"><div className="num">03</div><h3>Interior & Industrial Projects</h3><p>Handle scope-specific subcontracting with frequent coordination needs. Ensure timely execution, accurate progressive billing, and proper retention tracking to avoid payment conflicts and project delays.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Digital work orders */}
      <section className="scm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="scm-flow">
            <div>
              <span className="scm-eyebrow">Flow 01 · Digital work orders with budget control</span>
              <h3>Define scope, BOQ items, rates, and timelines before execution begins</h3>
              <p>Create scope-based work orders linked to BOQ line items, agreed quantities, rates, and project budgets. Define materials, labour, equipment, quality standards, and completion timelines digitally — so verbal commitments and informal additions cannot creep into billing later. Every work order maps to budget allocations with committed-cost tracking against available budget in real time.</p>
              <ul>
                <li>Scope-based work orders with clear deliverables & quality terms</li>
                <li>Linked to BOQ items and live project budget allocations</li>
                <li>Quantities, rates, timelines and retention % captured upfront</li>
                <li>Scope additions blocked without change-order approval</li>
              </ul>
            </div>
            <div className="scm-flow-mock">
              <div className="scm-wo-mock">
                <div className="head"><div className="t">Active Work Orders · Tower A · 4 vendors</div><span className="ct">7 OPEN</span></div>
                <div className="scm-wo-card">
                  <div className="top">
                    <div className="nm">WO-117 · Steel Reinforcement<span className="sub">Sahyadri Steel Works · Slabs 1–6</span></div>
                    <div className="id">WO-117</div>
                  </div>
                  <div className="grid3">
                    <div className="cell"><div className="l">WO Value</div><div className="v">₹38.4L</div></div>
                    <div className="cell"><div className="l">Retention</div><div className="v">5%</div></div>
                    <div className="cell"><div className="l">Milestones</div><div className="v">7</div></div>
                  </div>
                </div>
                <div className="scm-boq-list">
                  <div className="scm-boq-row"><div className="ic">B1</div><div className="nm">Fe-500 cut & bend<span className="sub">126 t · ₹68,400/t</span></div><div className="qty">126 t</div><div className="rate">₹86.18L</div></div>
                  <div className="scm-boq-row"><div className="ic">B2</div><div className="nm">Tying & placing<span className="sub">126 t · ₹4,800/t</span></div><div className="qty">126 t</div><div className="rate">₹6.04L</div></div>
                  <div className="scm-boq-row"><div className="ic">B3</div><div className="nm">Cover blocks<span className="sub">25,200 nos · ₹4.20/no</span></div><div className="qty">25,200</div><div className="rate">₹1.05L</div></div>
                </div>
                <div className="scm-budget-bar">
                  <div className="top"><span className="l">Committed vs budget · Tower A · Steel</span><span className="v">₹38.4L of ₹42L · 91%</span></div>
                  <div className="bar"><span style={{width: '91%'}} /></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Progress & milestone validation */}
          <div className="scm-flow flip">
            <div>
              <span className="scm-eyebrow">Flow 02 · Progress & milestone validation</span>
              <h3>Validate executed quantities & milestone completion before any bill is approved</h3>
              <p>Site teams record subcontractor progress daily or per milestone with executed quantity entries against the assigned work order. Photos, location stamps, and QS measurement records accompany every progress update. Bills cannot clear approval unless the claimed quantity is matched against verified execution — overbilling stops at the source rather than getting absorbed into project cost.</p>
              <ul>
                <li>Daily / milestone progress recorded against work-order quantities</li>
                <li>Photo + location proof on every progress entry</li>
                <li>Bills validated only against site-verified execution</li>
                <li>Delays, scope deviations & quality issues flagged before billing</li>
              </ul>
            </div>
            <div className="scm-flow-mock">
              <div className="scm-prog">
                <div className="head"><div className="t">WO-117 · Steel · Tower A · Live progress</div><span className="ct">M4 OF 7 IN PROGRESS</span></div>
                <div className="scm-mile">
                  <div className="top"><div className="nm">Milestone 4 — Slab 4 reinforcement complete</div><div className="pct">76%</div></div>
                  <div className="bar"><span style={{width: '76%'}} /></div>
                </div>
                <div className="qrows">
                  <div className="qrow"><div className="nm">Cut & bend</div><div className="of">/ 42 t</div><div className="actual">38 t</div><span className="stat ok">90%</span></div>
                  <div className="qrow"><div className="nm">Tying & placing</div><div className="of">/ 42 t</div><div className="actual">36 t</div><span className="stat ok">86%</span></div>
                  <div className="qrow"><div className="nm">Cover blocks fix</div><div className="of">/ 8,400</div><div className="actual">6,200</div><span className="stat pn">74%</span></div>
                  <div className="qrow"><div className="nm">QA inspection</div><div className="of">/ 1</div><div className="actual">Pending</div><span className="stat pn">Hold</span></div>
                </div>
                <div className="photo">
                  <span className="ic">📸</span>
                  <div className="desc"><b>14 site photos</b> uploaded from Tower A · Slab 4 · GPS verified · Last entry 16:42</div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Retention & approval */}
          <div className="scm-flow">
            <div>
              <span className="scm-eyebrow">Flow 03 · Progressive billing, retention & approval workflow</span>
              <h3>Auto-calculate retention, route bills through approval, release on milestone — no spreadsheets</h3>
              <p>RA bills generate from approved progress with BOQ-based quantity and rate calculations. Retention deducts automatically per contract %, accumulates bill-wise and vendor-wise, and releases as milestones complete or after final quality sign-off. Multi-level approval hierarchies route every bill through QS, PM, and finance with full audit trails — payment decisions stop happening on email chains.</p>
              <ul>
                <li>Auto retention deduction per contract % on every RA bill</li>
                <li>Bill-wise & vendor-wise retention balances always reconciled</li>
                <li>Multi-level approval (QS → PM → Finance) with audit trail</li>
                <li>Retention release tied to milestones, defect rectification & handover</li>
              </ul>
            </div>
            <div className="scm-flow-mock">
              <div className="scm-ret">
                <div className="head"><div className="t">Retention ledger · Tower A · 4 vendors</div><span className="ct">₹4.82L HELD</span></div>
                <div className="stack">
                  <div className="l">Total retention held</div>
                  <div className="v">₹4,82,300</div>
                  <div className="sub">Across 4 vendors · 18 RA bills · Auto-tracked</div>
                </div>
                <div className="scm-ret-rows">
                  <div className="scm-ret-row"><div className="nm">Sahyadri Steel Works<small>WO-117 · 5% · 4 RA bills</small></div><div className="amt">₹1,92,250</div><span className="badge held">Held</span></div>
                  <div className="scm-ret-row"><div className="nm">PrimePlast Finishes<small>WO-122 · 7.5% · 6 RA bills</small></div><div className="amt">₹1,46,800</div><span className="badge held">Held</span></div>
                  <div className="scm-ret-row"><div className="nm">Apex Form-Work<small>WO-114 · 5% · 5 RA bills</small></div><div className="amt">₹98,500</div><span className="badge due">M5 Due</span></div>
                  <div className="scm-ret-row"><div className="nm">Sigma MEP Contractors<small>WO-119 · 10% · 3 RA bills</small></div><div className="amt">₹44,750</div><span className="badge held">Held</span></div>
                </div>
                <div className="scm-ret-log-title">AUTO RELEASE & APPROVAL LOG</div>
                <div className="scm-ret-log">
                  <div className="scm-ret-log-row"><span className="ic">✅</span><div className="desc"><b>Apex Form-Work</b> · M5 reached → ₹49,250 release scheduled</div><span className="ts">Now</span></div>
                  <div className="scm-ret-log-row"><span className="ic">📝</span><div className="desc"><b>RA-04 Sahyadri</b> · QS approved · routed to PM</div><span className="ts">2h</span></div>
                  <div className="scm-ret-log-row"><span className="ic">⚠</span><div className="desc"><b>RA-06 PrimePlast</b> · 1 line held — quantity variance &gt; 5%</div><span className="ts">5h</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="scm-section dark">
        <div className="container">
          <span className="scm-eyebrow">Why subcontractor control must be digital</span>
          <h2 className="scm-h2">Subcontractors handle 40–60% of execution, yet most companies track their work through verbal commitments and Excel sheets</h2>
          <p className="scm-lede">Without structured control, overbilling, retention loss, and payment disputes become inevitable. Each gap looks small individually — informal scope, time-based bills, spreadsheet retention, scattered performance data — but together they account for the largest preventable category of project cost leakage.</p>
          <div className="scm-probs">
            <div className="scm-prob"><h4>Informal work orders</h4><p>Without digital work orders, engagements start with verbal agreements or informal documents. Scope, quantities, rates, and timelines stay vague. When billing begins, disputes arise over what was agreed versus what gets claimed — and scope creep happens silently as additional work gets added without approvals or budget revisions.</p></div>
            <div className="scm-prob"><h4>Unverified progress billing</h4><p>Manual progress tracking cannot validate executed quantities against assigned work. Subcontractors submit bills based on time elapsed rather than measurable completion. Approval teams lack visibility into actual site progress — bills get processed without quantity verification, leading to payments that exceed completed work by 10–20% across projects.</p></div>
            <div className="scm-prob"><h4>Retention tracking failures</h4><p>Spreadsheet-based retention management produces inconsistent deductions and missed releases. Retention percentages get calculated manually with frequent errors. Release schedules disappear in email chains. When projects close, recovering retention becomes contentious because documentation is incomplete or disputed — causing cashflow strain and relationship damage.</p></div>
            <div className="scm-prob"><h4>No performance visibility</h4><p>Without centralized tracking, you cannot identify which subcontractors deliver quality work on time and which consistently overbill or delay. Performance data stays anecdotal and scattered across project teams. Future selection relies on memory and relationships rather than execution records, productivity metrics, and billing accuracy data.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="scm-section">
        <div className="container">
          <span className="scm-eyebrow">How ElevenSquare subcontractor management works</span>
          <h2 className="scm-h2">From work order to retention release — one verified payment workflow</h2>
          <p className="scm-lede">Subcontractor leakage happens at four predictable points — vague scope, unverified quantities, manual retention, and informal approvals. ElevenSquare closes each gap on a single platform so payments align with site-verified work, not assumptions.</p>
          <div className="scm-steps">
            <div className="scm-step"><h4>Centralized BOQ & work order setup</h4><p>BOQ-linked digital work orders with scope, quantities, rates, milestones, and retention % captured before execution begins. Every WO maps to project budget with committed-cost tracking — verbal additions blocked.</p></div>
            <div className="scm-step"><h4>Real-time progress tracking on site</h4><p>Site teams record daily executed quantities against work orders with photos and location stamps. Office sees what's done, what's pending, and who's responsible — RA bills generate directly from verified entries.</p></div>
            <div className="scm-step"><h4>Error-free RA billing & retention auto-calc</h4><p>Bills auto-calculated from approved progress with BOQ rates applied. Retention deducts per contract terms automatically and accumulates per vendor — no spreadsheets, no missed deductions, no disputes from inconsistent percentages.</p></div>
            <div className="scm-step"><h4>Multi-level approval & payment tracking</h4><p>Bills route through QS → PM → Finance with audit trail. Payment status, partial payments, and retention release tracked per vendor — paid, pending, and held amounts always reconciled.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="scm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="scm-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"We were paying subcontractors based on time, not actual work completed. ElevenSquare makes site engineers record executed quantities before bills get processed. This simple change prevented 12–15% overbilling on our infrastructure projects — and our retention recovery, which used to disappear in email chains, is now reconciled vendor-wise on one screen. Disputes that used to take weeks of paperwork close in a single review."</blockquote>
            <div className="scm-quote-ba">
              <div className="scm-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>Subcontractors paid on time elapsed · No quantity verification before billing · 12–15% overbilling absorbed into project cost · Retention recovery lost in email chains.</p>
              </div>
              <div className="scm-ba-arr">→</div>
              <div className="scm-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Executed quantities recorded by site engineers · Bills processed only against verified work · Overbilling eliminated at source · Retention reconciled per vendor on one screen.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">VS</div>
              <div className="who">
                <b>Mr. Vikram Shenoy, CEO</b>
                <span>Astra Infrastructure Pvt. Ltd. · Infrastructure & EPC Projects · Bengaluru, Karnataka</span>
              </div>
              <div className="stat">
                <div className="n">12–15%</div>
                <div className="l">overbilling prevented across projects</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES */}
      <section className="scm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="scm-eyebrow">More subcontractor management capabilities</span>
          <h2 className="scm-h2">Everything that strengthens scope, billing, retention, and performance control</h2>
          <p className="scm-lede">Beyond work orders, progress validation, and retention tracking, ElevenSquare provides supporting tools that connect subcontractor execution to compliance documentation, performance analytics, and multi-project visibility.</p>
          <div className="scm-grid6">
            <div className="scm-feat"><div className="ic">💼</div><h4>Bill-wise retention tracking</h4><p>Detailed retention records per RA bill with accumulated amounts, release schedules, and contractual milestone linkage. Balances per vendor and per project always reconciled — no missed deductions, no disputed recovery at handover.</p></div>
            <div className="scm-feat"><div className="ic">📝</div><h4>Work order amendments</h4><p>Manage WO revisions with version control and approval trails when scope, quantities, rates, or timelines change mid-execution. Original, amended, and current active versions all retained for audit and dispute resolution.</p></div>
            <div className="scm-feat"><div className="ic">📅</div><h4>Payment schedule management</h4><p>Define and track milestone-based payment schedules with advances, RA cycles, and final settlement terms. Monitor upcoming payment obligations and committed-vs-released amounts across all active subcontractors.</p></div>
            <div className="scm-feat"><div className="ic">🛡️</div><h4>Quality inspection integration</h4><p>Link QA inspection results to subcontractor progress validation and bill approvals. Hold payments for work failing quality standards until defects are rectified — release retention only after final quality sign-off and handover.</p></div>
            <div className="scm-feat"><div className="ic">📁</div><h4>Subcontractor document repository</h4><p>Central store for contracts, work orders, insurance certificates, safety compliance, and tax documentation. Access complete vendor files during bill approval, retention release, or performance evaluation without searching emails.</p></div>
            <div className="scm-feat"><div className="ic">📊</div><h4>Comparative subcontractor analysis</h4><p>Compare vendors on cost efficiency, execution speed, quality performance, and billing accuracy. Identify best performers per work type and make data-driven decisions for selection on future projects.</p></div>
            <div className="scm-feat"><div className="ic">🔄</div><h4>Scope change management</h4><p>Track scope variations and change orders with approval workflows and budget impact. Document additional work requests, revised quantities, and rate adjustments before execution — preventing unauthorized additions.</p></div>
            <div className="scm-feat"><div className="ic">🌐</div><h4>Multi-project subcontractor tracking</h4><p>Monitor each subcontractor's assigned work, progress, pending bills, and outstanding payments across the entire project portfolio from one dashboard — no switching between systems.</p></div>
            <div className="scm-feat"><div className="ic">📈</div><h4>Performance analytics & scorecards</h4><p>On-time completion rate, quality compliance score, billing accuracy, milestone adherence — historical execution data builds vendor scorecards for retention, rate negotiation, and award decisions.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section className="scm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="scm-eyebrow">Practical guidance</span>
          <h2 className="scm-h2">4 tips to manage subcontractors more efficiently</h2>
          <div className="scm-tips">
            <div className="scm-tip"><span className="badge">TIP 01</span><h4>Set clear goals and scope before any execution begins</h4><p>Subcontractor disputes almost always trace back to ambiguous scope. Issue digital work orders that capture quantities, rates, timelines, retention %, and quality acceptance criteria before the first invoice or first day on site. The cost of writing a tight WO is one hour. The cost of resolving a disputed RA bill against an informal scope is weeks.</p></div>
            <div className="scm-tip"><span className="badge">TIP 02</span><h4>Address scope and quality issues at the milestone, not at handover</h4><p>Site issues — weather impact, labour disputes, quality rejections, scope deviations — surface during execution, not at project closure. Address each one at the milestone where it appears, with documented response and revised plan. Issues left unaddressed compound into payment refusals and contractor walkouts at handover.</p></div>
            <div className="scm-tip"><span className="badge">TIP 03</span><h4>Maintain Daily Progress Reports with photos and location stamps</h4><p>A documented Daily Progress Report from each subcontractor — quantities executed today, photos uploaded, location verified — is the only evidence that survives a dispute six months later. Without DPR discipline, retention recovery, scope-change billing, and quality call-backs all become arguments without evidence.</p></div>
            <div className="scm-tip"><span className="badge">TIP 04</span><h4>Run weekly transparency reviews — not month-end reconciliations</h4><p>Weekly progress and billing reviews with the subcontractor surface variances while the data is current and the work is fresh in everyone's memory. Month-end reconciliation involves 30 days of disputed data and a contractor ready with paperwork. The same review weekly takes 30 minutes and avoids the dispute entirely.</p></div>
          </div>
        </div>
      </section>

      {/* STOP WHATSAPP */}
      <section className="scm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="scm-stop">
            <div>
              <span className="scm-eyebrow">Why Excel & WhatsApp can't handle subcontractor control</span>
              <h3>Spreadsheets can't validate bills against executed quantities. WhatsApp can't enforce approval hierarchies or track retention.</h3>
              <p>Excel requires manual data entry that produces errors and missed updates. There is no real-time visibility across teams and tasks, no automated billing or retention tracking, and no audit trail when payment disputes arise. WhatsApp threads carry messages but information gets buried — there is no transparency in approvals and no accountability when multiple subcontractors are involved.</p>
              <p style={{marginTop: 12}}>The result is the pattern every contractor recognises: bills approved on relationship pressure, retention disappearing from spreadsheets, scope creep absorbed silently, and the same vendor making the same mistakes on the next project because nothing was measured.</p>
            </div>
            <div className="scm-stop-mock">
              <h5>WHAT BREAKS WITH EXCEL & WHATSAPP</h5>
              <div className="scm-fail-list">
                <div className="scm-fail-row"><div className="ic">📋</div><div><div className="nm">No quantity validation</div><div className="desc">Bills approved on time, not on executed work</div></div><div className="tag">UNVERIFIED</div></div>
                <div className="scm-fail-row"><div className="ic">💰</div><div><div className="nm">Retention lost in spreadsheets</div><div className="desc">Inconsistent % · missed releases · disputes</div></div><div className="tag">LEAKAGE</div></div>
                <div className="scm-fail-row"><div className="ic">💬</div><div><div className="nm">Approvals on WhatsApp</div><div className="desc">No hierarchy · no audit trail · no accountability</div></div><div className="tag">UNCONTROLLED</div></div>
                <div className="scm-fail-row"><div className="ic">📈</div><div><div className="nm">No vendor performance data</div><div className="desc">Selection based on memory, not execution record</div></div><div className="tag">BLIND</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="scm-final">
          <h3>Stop paying for promises. Start paying for progress.</h3>
          <p>Stop losing money to overbilling and missed retention. ElevenSquare connects work orders, progress tracking, and payment approvals so every subcontractor bill gets validated against actual execution. Eliminate disputes, recover retention on schedule, and maintain complete audit trails — without manual reconciliation.</p>
          <div className="scm-cta" style={{justifyContent: 'center'}}>
            <Link to="/contact" className="scm-btn primary">Book a free demo →</Link>
            <Link to="/pricing" className="scm-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="scm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="scm-eyebrow">FAQ</span>
          <h2 className="scm-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="scm-faqs">
            <details className="scm-faq"><summary>What is subcontractor management software in construction?</summary><p>A digital system that helps construction companies manage work orders, progress tracking, billing validation, and retention recovery in one platform. ElevenSquare acts as a centralized subcontractor management workflow that ensures payments align with verified work completion — not verbal commitments or time estimates.</p></details>
            <details className="scm-faq"><summary>How is ElevenSquare different from Excel or WhatsApp for managing subcontractors?</summary><p>Excel and WhatsApp cannot validate bills against executed quantities or track retention automatically. ElevenSquare links digital work orders to progress milestones and bill approvals — preventing overbilling and retention loss. Every transaction carries audit trails showing who approved what and when, which spreadsheets and chat threads cannot provide.</p></details>
            <details className="scm-faq"><summary>How does ElevenSquare prevent subcontractor overbilling?</summary><p>Every subcontractor bill links to assigned work orders, executed quantities, and milestone completion. Bills cannot clear approvals unless progress is recorded and validated against contract scope. This creates the strongest control against overbilling — payment is always backed by site-verified execution data, not contractor-submitted timesheets.</p></details>
            <details className="scm-faq"><summary>Can I manage multiple subcontractors across different projects?</summary><p>Yes. ElevenSquare tracks work orders, progress status, billing history, and retention balances across all subcontractors and projects simultaneously. View vendor performance project-wise or consolidated across the entire portfolio from one dashboard — no system switching, no manual reconciliation.</p></details>
            <details className="scm-faq"><summary>How does retention tracking work in ElevenSquare?</summary><p>Retention calculates automatically while processing progressive bills based on contract percentages. Retention amounts get tracked bill-wise and subcontractor-wise with complete visibility into accumulated balances, release schedules, and milestone linkage. Release happens automatically as contractual conditions are met, or manually after quality sign-off and handover.</p></details>
            <details className="scm-faq"><summary>Does ElevenSquare support multi-level approval workflows for subcontractor bills?</summary><p>Yes. Configure multi-level approval hierarchies where subcontractor bills get reviewed against work progress, executed quantities, and budget limits before payment approval. This ensures accountability and creates audit-ready records — essential for professional subcontractor management on regulated and audited projects.</p></details>
            <details className="scm-faq"><summary>Can subcontractor work orders be linked to project budgets?</summary><p>Absolutely. Every work order maps to project budgets with committed-cost tracking. Monitor how subcontractor assignments impact available budgets and prevent scope additions without proper change orders and budget revisions. This budget linkage is the critical control that prevents committed costs from outrunning sanctioned budget.</p></details>
            <details className="scm-faq"><summary>How do I monitor subcontractors on site with ElevenSquare?</summary><p>Site teams record daily progress or milestone completion directly in the mobile app with executed quantity tracking, photo documentation, and location stamps. Office teams view real-time progress updates and validate work before approving bills — complete visibility from site to payment approval, with no information lost in email or chat.</p></details>
            <details className="scm-faq"><summary>Can I track subcontractor performance over time?</summary><p>Yes. ElevenSquare provides analytics on completed quantities, billing accuracy, on-time delivery rates, quality compliance, and payment cycles per subcontractor. Use historical execution data to evaluate reliability and make informed decisions for future project assignments — instead of relying on memory and relationships.</p></details>
            <details className="scm-faq"><summary>Can ElevenSquare handle scope changes and variations?</summary><p>Yes. Track scope variations and change orders with approval workflows, budget impact analysis, and work order amendments. Document additional work requests, revised quantities, and rate changes before execution to prevent unauthorized scope additions and the billing disputes that follow them.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
