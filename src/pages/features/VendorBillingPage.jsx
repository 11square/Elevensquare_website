import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './VendorBillingPage.css';

export default function VendorBillingPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="vb-page">
      <SiteHeader />

      {/* HERO */}
      <section className="vb-hero">
        <div className="container vb-hero-grid">
          <div>
            <span className="vb-pill"><span className="dot" /> Vendor Billing · 3-Way Match</span>
            <h1 className="vb-h1">
              Manage subcontractor, material & equipment bills <span className="accent">in one verified place.</span>
            </h1>
            <p className="vb-sub">
              Vendor overbilling slips through approval because the PO, the GRN, and the invoice
              never sit in the same place at the same time. ElevenSquare connects all three
              automatically — every material, subcontractor, and equipment bill is matched
              against verified site data <em>before</em> any approval begins, so discrepancies
              surface before payment, not during a post-payment audit.
            </p>
            <div className="vb-cta">
              <Link to="/contact" className="vb-btn primary">Get free demo →</Link>
              <Link to="/pricing" className="vb-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="vb-3way">
            <div className="vb-3way-head">
              <div className="t">Bill #B291 · Cement · Sai Traders · Apr 28</div>
              <span className="s">3 FLAGS BEFORE APPROVAL</span>
            </div>
            <div className="vb-3way-stats">
              <div className="s"><div className="n">24</div><div className="l">Matched</div></div>
              <div className="s flag"><div className="n">1</div><div className="l">Qty flag</div></div>
              <div className="s flag"><div className="n">1</div><div className="l">Rate flag</div></div>
              <div className="s flag"><div className="n">1</div><div className="l">Duplicate</div></div>
            </div>
            <div className="vb-bill-card">
              <div className="top"><div className="nm">Bill #B291 · OPC 53 Grade · ₹420/bag agreed</div><div className="id">3 FLAGS</div></div>
              <div className="vb-match-table">
                <div className="vb-match-row head"><span>Line item</span><span>PO</span><span>GRN</span><span>Invoice</span></div>
                <div className="vb-match-row">
                  <div className="lbl">OPC cement bags<span className="sub">53 Grade · per bag</span></div>
                  <div className="v">320</div>
                  <div className="v ok">318 ✓</div>
                  <div className="v bad">340 +22</div>
                </div>
                <div className="vb-match-row">
                  <div className="lbl">Delivery charges<span className="sub">Lump sum</span></div>
                  <div className="v">₹4,200</div>
                  <div className="v ok">₹4,200 ✓</div>
                  <div className="v bad">₹6,800 +₹2,600</div>
                </div>
              </div>
              <div className="vb-flag-list">
                <div className="vb-flag"><span className="ic">🚩</span><div className="desc"><b>Bill #B291</b> — 22 bags billed but not delivered · ₹9,240 overcharge</div><span className="tag">QTY</span></div>
                <div className="vb-flag"><span className="ic">📈</span><div className="desc"><b>Bill #B291</b> — delivery rate ₹6,800 vs agreed ₹4,200 · +₹2,600 rate creep</div><span className="tag">RATE</span></div>
                <div className="vb-flag"><span className="ic">🔁</span><div className="desc"><b>Bill #B287</b> — duplicate of B284 · same vendor · same amount · 8-day gap</div><span className="tag">DUP</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="vb-trust">
        <div className="container">
          <div className="lbl">Trusted by 10,000+ contractors, developers, EPC firms & PMC teams</div>
          <div className="row">
            <span>FORTIS CONSTRUCTIONS</span>
            <span>BHAVYA DEVELOPERS</span>
            <span>REIDUS INFRA</span>
            <span>SHIVAM DEVELOPERS</span>
            <span>HEM ENGINEERS</span>
            <span>CFOLIOS</span>
          </div>
        </div>
      </section>

      {/* VERTICALS — 4 cards */}
      <section className="vb-section">
        <div className="container">
          <span className="vb-eyebrow">Built for teams where overbilling slips through every month</span>
          <h2 className="vb-h2">Designed for procurement, project & finance teams managing high-volume vendor invoices across concurrent sites</h2>
          <p className="vb-lede">Manual verification breaks down at construction-volume invoice flow. ElevenSquare gives every team — contractor, EPC, fit-out, or PMC — automated three-way matching that compares each bill against its PO and GRN <em>before</em> routing to an approver, so overbilling is caught at the source rather than during a post-payment review.</p>
          <div className="vb-verts">
            <div className="vb-vert"><div className="num">01</div><h3>Contractors & developers</h3><p>Material bills, subcontractor RA bills, and equipment hire invoices across concurrent projects — automated 3-way matching catches quantity inflation, rate creep, and duplicates at the source rather than during post-payment reviews.</p></div>
            <div className="vb-vert"><div className="num">02</div><h3>Infra & EPC companies</h3><p>Large procurement volumes, subcontractor packages, and equipment hire across multi-site projects. Every invoice across every site is matched against its PO and GRN automatically before any payment authorisation decision.</p></div>
            <div className="vb-vert"><div className="num">03</div><h3>Interior & fit-out firms</h3><p>High supplier and trade subcontractor volume across parallel residential and commercial projects. Project-wise and vendor-wise tracking with delivery verification — discipline without administrative overhead.</p></div>
            <div className="vb-vert"><div className="num">04</div><h3>PMC & project consultants</h3><p>Independent visibility into vendor bill status, GRN records, PO comparisons and approval audit trails — certification decisions based on verified data instead of contractor assurances.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 4 step strip */}
      <section className="vb-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="vb-eyebrow">How it works</span>
          <h2 className="vb-h2">PO → GRN → invoice → matched → approved. One continuous workflow.</h2>
          <p className="vb-lede">ElevenSquare connects PO creation, GRN-based delivery verification, vendor invoice entry, automated three-way matching, and multi-level payment approval into a single workflow — so every vendor bill is validated against verified site data before any human approver sees it.</p>
          <div className="vb-how">
            <div className="vb-how-card"><div className="ic">📄</div><h4>PO with agreed quantities & rates</h4><p>Every commitment begins with a PO linked to a project, BOQ cost head, and the agreed quantities & rates — the commercial reference for everything that follows.</p></div>
            <div className="vb-how-card"><div className="ic">📦</div><h4>Mobile GRN at point of delivery</h4><p>Site engineer or storekeeper records received quantities against the PO line items at delivery — what actually arrived, not what the challan claims.</p></div>
            <div className="vb-how-card"><div className="ic">🔍</div><h4>Invoice enters · matching runs</h4><p>The vendor invoice enters against the PO. The system instantly compares quantities and rates against PO + GRN. Any discrepancy is flagged before any approver sees it.</p></div>
            <div className="vb-how-card"><div className="ic">✅</div><h4>Multi-level approval with audit trail</h4><p>Verified bills route through the approval hierarchy by value & type. Each approver sees the matching result, vendor history, and budget position at the point of decision.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Subcontractor validation */}
      <section className="vb-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="vb-flow">
            <div>
              <span className="vb-eyebrow">Flow 01 · Subcontractor bill validation against executed quantities</span>
              <h3>Pay subcontractors against verified execution — not against claimed completion %</h3>
              <p>Every subcontractor invoice in ElevenSquare is linked to the specific work order covering their scope. As work executes, progress is recorded against work order line items — creating a verified completion record. When the subcontractor submits a bill, the claimed amount is compared against this verified record, not against a project manager's general impression of how site looks. Bills claiming completion percentages above verified execution are flagged before approval. Retention deductions apply automatically per contract terms with full visibility into accumulated, released, and outstanding retention across every active subcontractor.</p>
              <ul>
                <li>Bills generated from verified executed quantities — not claimed percentages</li>
                <li>Automatic retention deduction per contract terms with balance tracking</li>
                <li>Bills exceeding verified progress flagged before any approval begins</li>
                <li>Progress evidence attached to every approval — approvers act on data</li>
              </ul>
            </div>
            <div className="vb-flow-mock">
              <div className="vb-sub-card">
                <div className="head"><div className="t">Subcontractor bill validation · 9 cleared · 1 flagged</div><span className="ct">VERIFIED EXECUTION</span></div>
                <div className="vb-sub-banner">
                  <div className="top">
                    <div className="nm">SC-Bill #044 · RK Civil Works<span className="sub">RCC column work · Block A · Floors 10–14</span></div>
                    <div className="id">EXCEEDS VERIFIED</div>
                  </div>
                  <div className="vb-sub-meter">
                    <div className="b"><div className="l">Claimed</div><div className="v">82%</div></div>
                    <div className="b"><div className="l">Verified DPR</div><div className="v">67%</div></div>
                    <div className="b gap"><div className="l">Gap blocked</div><div className="v">+15% · ₹2.4L</div></div>
                  </div>
                </div>
                <div className="vb-ret-title">Retention tracker · all active subcontractors</div>
                <div className="vb-ret-rows">
                  <div className="vb-ret-row"><div className="nm">RK Civil Works<span className="sub">RCC · 5% retention</span></div><div className="num">₹3.8L</div><div className="num">₹1.2L</div><div className="num bal">₹2.6L</div></div>
                  <div className="vb-ret-row"><div className="nm">Rajan Electricals<span className="sub">MEP · 5% retention</span></div><div className="num">₹1.9L</div><div className="num">₹0</div><div className="num bal">₹1.9L</div></div>
                  <div className="vb-ret-row"><div className="nm">Sharma Plumbing<span className="sub">MEP · 5% retention · released</span></div><div className="num">₹0.8L</div><div className="num">₹0.8L</div><div className="num bal">₹0</div></div>
                </div>
                <div className="vb-sub-foot">
                  <div className="b"><div className="v">9</div><div className="l">Bills verified</div></div>
                  <div className="b"><div className="v">1</div><div className="l">Claim flagged</div></div>
                  <div className="b"><div className="v" style={{color: 'var(--lp-accent)'}}>₹6.5L</div><div className="l">Retention held</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Equipment hire */}
          <div className="vb-flow flip">
            <div>
              <span className="vb-eyebrow">Flow 02 · Equipment hire validation against usage records</span>
              <h3>Hire bills validated against logged deployment — not vendor's stated period</h3>
              <p>Equipment hire invoices are validated against usage duration recorded during execution before billing amounts are calculated or approved. When equipment is deployed, daily usage is logged at site — so when the hire invoice arrives, the billed period can be compared against actual deployment. Discrepancies between billed days and recorded usage surface before approval rather than after payment. For projects with significant equipment hire, the cumulative overbilling that manual hire processing misses represents a consistent and preventable budget leak — typically 6–11% of total hire spend.</p>
              <ul>
                <li>Daily site deployment logs feed hire-bill validation automatically</li>
                <li>Billed vs recorded usage compared line-by-line before approval</li>
                <li>Idle days flagged separately — billed only if contract permits</li>
                <li>Demobilisation dates captured at site — no after-the-fact billing</li>
              </ul>
            </div>
            <div className="vb-flow-mock">
              <div className="vb-eq">
                <div className="head"><div className="t">Equipment hire validation · April</div><span className="ct">2 OVERBILLED</span></div>
                <div className="vb-eq-stats">
                  <div className="s"><div className="n">12</div><div className="l">Hire bills</div></div>
                  <div className="s"><div className="n">9</div><div className="l">Cleared</div></div>
                  <div className="s"><div className="n">₹2.84L</div><div className="l">Recovered</div></div>
                </div>
                <div className="vb-eq-rows">
                  <div className="vb-eq-row">
                    <div className="top"><div className="nm">Excavator JCB 3DX<span className="sub">Bharat Plant Hire · INV-EQ-118 · Site 2</span></div><div className="id bad">28 days billed</div></div>
                    <div className="compare">
                      <div className="b"><div className="l">Hire rate</div><div className="v">₹4,800/day</div></div>
                      <div className="b ok"><div className="l">Logged usage</div><div className="v">22 days</div></div>
                      <div className="b flag"><div className="l">Billed</div><div className="v">28 days</div></div>
                    </div>
                  </div>
                  <div className="vb-eq-row">
                    <div className="top"><div className="nm">Tower crane 6T<span className="sub">Maharashtra Lifters · INV-EQ-119 · Site 1</span></div><div className="id ok">Match ✓</div></div>
                    <div className="compare">
                      <div className="b"><div className="l">Hire rate</div><div className="v">₹2.4L/mo</div></div>
                      <div className="b ok"><div className="l">Logged usage</div><div className="v">30 days</div></div>
                      <div className="b ok"><div className="l">Billed</div><div className="v">30 days</div></div>
                    </div>
                  </div>
                </div>
                <div className="vb-eq-bar">
                  <span className="ic">🛑</span>
                  <div className="desc"><b>JCB 3DX over-billed by 6 days · ₹28,800 blocked</b> — vendor notified, supporting log attached</div>
                  <span className="tag">HOLD</span>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Multi-level approvals & budget visibility */}
          <div className="vb-flow">
            <div>
              <span className="vb-eyebrow">Flow 03 · Multi-level approvals with budget visibility</span>
              <h3>Approvers see the matching result, vendor history & remaining budget — at the point of decision</h3>
              <p>Vendor bills that pass three-way matching enter a multi-level approval workflow configured by bill value, bill type, and project role. Each approver sees the bill amount, the matching verification result, the vendor's payment history, and the remaining budget for the relevant cost head <em>before</em> authorising payment. Bills above defined thresholds escalate automatically. Every approval decision creates a timestamped audit trail showing who approved what bill, on what date, with what information available — so when a vendor payment is questioned later, the audit trail is the answer.</p>
              <ul>
                <li>Approval thresholds by amount, bill type & project role — fully configurable</li>
                <li>Real-time budget update as bills move through verification & approval</li>
                <li>Vendor payment history visible at point of approval — patterns surface</li>
                <li>Timestamped audit trail on every step — defensible against any dispute</li>
              </ul>
            </div>
            <div className="vb-flow-mock">
              <div className="vb-sub-card">
                <div className="head"><div className="t">Approval queue · Apr · Site 1 cement</div><span className="ct">BUDGET LIVE</span></div>
                <div className="vb-sub-banner" style={{background: '#f0fdf4', borderColor: '#a7f3d0'}}>
                  <div className="top">
                    <div className="nm" style={{color: 'var(--lp-deep)'}}>Bill #B291 · Sai Traders · ₹1.34L<span className="sub" style={{color: 'var(--lp-muted)'}}>3-way matched · 3 flags resolved · pending L2</span></div>
                    <div className="id" style={{background: 'var(--lp-good)'}}>VERIFIED</div>
                  </div>
                  <div className="vb-sub-meter">
                    <div className="b" style={{background: '#fff'}}><div className="l">Budget</div><div className="v">₹4.2 Cr</div></div>
                    <div className="b" style={{background: '#fff'}}><div className="l">Committed</div><div className="v">₹2.9 Cr</div></div>
                    <div className="b" style={{background: '#fff'}}><div className="l">Remaining</div><div className="v" style={{color: 'var(--lp-good)'}}>₹1.3 Cr</div></div>
                  </div>
                </div>
                <div className="vb-ret-title">Approval hierarchy · Bill #B291</div>
                <div className="vb-ret-rows">
                  <div className="vb-ret-row"><div className="nm">L1 · Site Engineer<span className="sub">Vikram K. · 9:14 AM</span></div><div className="num">3-way ✓</div><div className="num">3 min</div><div className="num bal" style={{color: 'var(--lp-good)'}}>Approved</div></div>
                  <div className="vb-ret-row"><div className="nm">L2 · Project Manager<span className="sub">Rajan M. · &lt; ₹2L threshold</span></div><div className="num">Pending</div><div className="num">—</div><div className="num bal">Current</div></div>
                  <div className="vb-ret-row"><div className="nm">L3 · Finance Director<span className="sub">Skip · under threshold</span></div><div className="num">N/A</div><div className="num">—</div><div className="num bal" style={{color: 'var(--lp-muted)'}}>Skipped</div></div>
                </div>
                <div className="vb-sub-foot">
                  <div className="b"><div className="v">2.4h</div><div className="l">Avg approval</div></div>
                  <div className="b"><div className="v">100%</div><div className="l">Audit trail</div></div>
                  <div className="b"><div className="v" style={{color: 'var(--lp-good)'}}>₹0</div><div className="l">Disputed</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark — 4 cards */}
      <section className="vb-section dark">
        <div className="container">
          <span className="vb-eyebrow">Why vendor overbilling passes through undetected</span>
          <h2 className="vb-h2">Most overbilling isn't dishonest vendors — it's approval processes with no mechanism to compare what was billed against what was delivered</h2>
          <p className="vb-lede">When the PO sits in procurement, the GRN sits at site, and the invoice sits in accounts — the three-way match that catches overbilling never happens. Four predictable failure patterns repeat on every project that runs vendor billing through email and spreadsheets.</p>
          <div className="vb-probs">
            <div className="vb-prob"><div className="ic">📋</div><h4>Bills approved against PO without checking delivery</h4><p>Invoice rate matches PO rate — bill goes for payment. Nobody checks billed quantity against the delivery record because the GRN is at site while the invoice is in accounts. The 3-way match that would catch quantity overbilling never happens. Vendors who bill slightly above delivered quantities know this gap exists and exploit it consistently.</p></div>
            <div className="vb-prob"><div className="ic">📐</div><h4>Subcontractor bills approved on impressions</h4><p>Subcontractors submit bills claiming a percentage of contract value as earned. The PM compares the claim against their general impression of how site looks and decides whether it seems "approximately right". Bills get approved because the amount feels consistent — not because anyone has measured the specific quantities being claimed.</p></div>
            <div className="vb-prob"><div className="ic">🚜</div><h4>Equipment hire accepted without verifying usage</h4><p>Hire invoices arrive showing a hire period and a daily/weekly rate. Accounts checks the rate matches the agreement and approves for the stated period. Nobody verifies whether the equipment was deployed and productive, sat idle on site, or was demobilised earlier than the invoice suggests — the most consistent and least frequently caught overbilling on Indian projects.</p></div>
            <div className="vb-prob"><div className="ic">📂</div><h4>No audit trail when disputes arise</h4><p>When vendor payment disputes arise, resolution depends on documentation showing what was ordered, delivered, and paid for. Manual processes produce three separate trails — PO files, paper delivery notes, accounts emails — that cannot be reconciled at the point of dispute. Most vendor disputes settle by negotiation rather than evidence, because the evidence was never organised in one place.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="vb-section">
        <div className="container">
          <div className="vb-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"Our accounts team was approving vendor bills without ever seeing the purchase order or the delivery record. The three documents were in three different places — one with procurement, one with the store, one with accounts — and nobody was comparing them. ElevenSquare brought all three together automatically. The moment a vendor bill is submitted, the system matches it against the PO rate and the GRN quantity before anyone even sees it. In the first quarter after we went live, we recovered over ₹4.2 lakhs in overbilled amounts that would have simply been paid."</blockquote>
            <div className="vb-quote-ba">
              <div className="vb-ba-card before">
                <div className="lbl">✕ BEFORE ELEVENSQUARE</div>
                <p>PO, GRN, and vendor bill in three separate places · accounts approving bills with no cross-check · overbilling paid without detection every month.</p>
              </div>
              <div className="vb-ba-arr">→</div>
              <div className="vb-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Automatic 3-way match before any approval begins · rate and quantity discrepancies flagged instantly · ₹4.2L recovered in the first three months.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">RB</div>
              <div className="who">
                <b>Mr. Ramesh Babu, Managing Director</b>
                <span>Fortis Constructions Pvt. Ltd. · Commercial & Industrial Projects · Hyderabad, Telangana</span>
              </div>
              <div className="stat">
                <div className="n">₹4.2L</div>
                <div className="l">overbilling recovered Q1</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE — 4 cards */}
      <section className="vb-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="vb-eyebrow">Why companies choose ElevenSquare</span>
          <h2 className="vb-h2">Four reasons finance teams switch from email-and-Excel approvals to ElevenSquare</h2>
          <div className="vb-grid4">
            <div className="vb-why"><h4>Catch overbilling before payment</h4><p>3-way matching runs the moment the invoice enters — quantity inflation, rate creep, and duplicates are flagged before any approver sees the bill. Recovery becomes prevention.</p></div>
            <div className="vb-why"><h4>Approve with full context, not faith</h4><p>Each approver sees matching result, vendor history, and remaining budget at the point of decision. Approvals stop being a formality — they become an informed call.</p></div>
            <div className="vb-why"><h4>Defensible audit trail on every payment</h4><p>Every PO, GRN, invoice, match result, and approval click is timestamped on one ledger. When a vendor disputes a payment, the trail is the answer — no more negotiation by exhaustion.</p></div>
            <div className="vb-why"><h4>Live vendor & project payment visibility</h4><p>Outstanding bills, vendor ledgers, and project-wise payable position update in real time — finance manages from a current view, not a Monday-morning spreadsheet compile.</p></div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES — 6 modules */}
      <section className="vb-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="vb-eyebrow">Additional capabilities</span>
          <h2 className="vb-h2">Strengthen vendor billing control across the full supplier lifecycle</h2>
          <div className="vb-modules">
            <div className="vb-mod"><div className="ic">📒</div><h5>Vendor ledger & balance</h5><p>Complete ledger per vendor — bills raised, approved, paid, and outstanding across every active project on one screen.</p></div>
            <div className="vb-mod"><div className="ic">🔁</div><h5>Duplicate invoice detection</h5><p>Auto-identifies invoices matching a previously processed number or PO+delivery combination — duplicates blocked at entry, not at audit.</p></div>
            <div className="vb-mod"><div className="ic">🧾</div><h5>GST & tax tracking</h5><p>GST amounts, HSN codes, and tax components recorded on every invoice — accurate ITC tracking and reconciliation with vendor GST filings.</p></div>
            <div className="vb-mod"><div className="ic">📊</div><h5>Vendor performance analytics</h5><p>Delivery accuracy, billing accuracy, dispute frequency by vendor — direct verification intensity to where the risk actually sits.</p></div>
            <div className="vb-mod"><div className="ic">🔄</div><h5>Tally & Zoho Books sync</h5><p>Approved bills sync automatically to Tally or Zoho Books — no manual re-entry, no parallel-system drift, books closed in days.</p></div>
            <div className="vb-mod"><div className="ic">📋</div><h5>Outstanding bills dashboard</h5><p>All pending bills across every active project on one consolidated view — submission date, verification status, approval stage, days outstanding.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS — 4 */}
      <section className="vb-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="vb-eyebrow">4 tips to manage vendor billing efficiently</span>
          <h2 className="vb-h2">The verification system only works if PO, GRN & invoice are created accurately and on time</h2>
          <div className="vb-tips">
            <div className="vb-tip"><div className="n">1</div><div><h5>Create the GRN at the point of delivery — not retrospectively</h5><p>A GRN created from memory the next morning reflects what the supervisor remembers. A GRN created at delivery by the person who counted reflects what actually arrived. The accuracy of 3-way matching depends entirely on the accuracy of the GRN feeding it.</p></div></div>
            <div className="vb-tip"><div className="n">2</div><div><h5>Never approve a vendor bill without a verified GRN reference</h5><p>Make the GRN reference a mandatory field at bill entry. Bills without a corresponding delivery record cannot enter the approval workflow at all — GRN creation happens because bill processing depends on it, not because someone remembers.</p></div></div>
            <div className="vb-tip"><div className="n">3</div><div><h5>Track rate changes across consecutive billing cycles</h5><p>Rate creep — invoice rates drifting slightly above PO rates in later cycles — is consistently missed in manual processes. Configure 3-way matching to flag any deviation from the PO rate. Rate variances should require formal PO amendment, not informal sign-off.</p></div></div>
            <div className="vb-tip"><div className="n">4</div><div><h5>Review vendor-wise payment analytics quarterly</h5><p>Quarterly analytics reveal patterns individual verification cannot. Which vendors consistently mismatch GRNs. Which submit rate variations. Direct verification intensity by historical risk — uniform scrutiny wastes finance team time.</p></div></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="vb-final">
          <h3>Stop paying for materials not delivered and work not completed.</h3>
          <p>Every vendor bill approved without 3-way matching against the PO and the delivery record is a bill that could contain overbilling the approval process has no mechanism to detect. ElevenSquare connects PO, GRN, and vendor invoice in one automated verification workflow — so discrepancies surface before payment is authorised, not after it has already been made.</p>
          <div className="vb-cta">
            <Link to="/contact" className="vb-btn primary">Get free demo →</Link>
            <Link to="/pricing" className="vb-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="vb-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="vb-eyebrow">FAQ</span>
          <h2 className="vb-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="vb-faqs">
            <details className="vb-faq"><summary>What is ElevenSquare vendor billing software?</summary><p>A structured digital system for validating material invoices, subcontractor bills, and equipment hire charges against purchase orders and site delivery records before any payment approval begins. Every bill passes through automated 3-way matching that compares the invoice against the PO and GRN simultaneously, flags discrepancies with specific details, and routes verified bills through a defined multi-level approval workflow with a complete audit trail from PO through delivery through authorisation.</p></details>
            <details className="vb-faq"><summary>How does ElevenSquare prevent vendor overbilling?</summary><p>Through automated 3-way matching that compares invoice quantity against PO quantity and GRN quantity before any approver sees the bill. When a vendor bills for more than was delivered, the discrepancy appears as a specific flag showing the exact quantity difference before payment is authorised. Rate variances from the agreed PO rate across billing cycles are similarly flagged. The matching happens automatically at the point of invoice entry — no manual cross-referencing required.</p></details>
            <details className="vb-faq"><summary>How does ElevenSquare validate subcontractor bills?</summary><p>Every subcontractor bill is linked to the specific work order covering their scope. As work executes, progress is recorded against work order line items — creating a verified completion record. When the subcontractor submits a bill, the claimed amount is compared against this verified record, not against a manager's general impression. Bills claiming completion above verified execution are flagged before approval. Retention deductions apply automatically per contract terms with full visibility into accumulated and released amounts.</p></details>
            <details className="vb-faq"><summary>Can ElevenSquare track equipment hire billing against actual usage?</summary><p>Yes. Equipment deployment and usage duration are recorded at site as equipment is assigned to project activities. When the hire invoice arrives, the billed period is compared against recorded usage from site logs. Discrepancies between billed days and recorded deployment are flagged before the invoice enters the approval workflow — preventing the consistent overbilling that occurs when hire invoices are approved against the vendor's stated period without reference to independently logged site usage.</p></details>
            <details className="vb-faq"><summary>What is 3-way matching and how does it work?</summary><p>Three-way matching compares three documents before any vendor payment is authorised: the PO specifying agreed quantities and rates, the GRN recording what was actually delivered, and the vendor invoice claiming payment. All three must agree on quantities and rates for the invoice to proceed to approval. When any two documents disagree, the invoice is held with a specific flag showing which document shows which figure. In ElevenSquare this comparison runs automatically at invoice entry — no manual cross-referencing across separately filed documents.</p></details>
            <details className="vb-faq"><summary>Does ElevenSquare integrate with Tally and Zoho Books?</summary><p>Yes. Approved vendor bills sync automatically to Tally or Zoho Books — no manual re-entry. Material bills, subcontractor bills, and equipment hire bills processed through ElevenSquare's verification and approval workflow update the accounting system as they are authorised, maintaining consistency between project-level financial data and the company's accounting records.</p></details>
            <details className="vb-faq"><summary>Can ElevenSquare track outstanding vendor bills across multiple projects?</summary><p>Yes. The outstanding bills dashboard shows all pending vendor bills across every active project from one consolidated view — bill amount, submission date, verification status, current approval stage, and days outstanding since submission. Finance teams can identify which bills are awaiting GRN verification, which are in the approval workflow at which level, and which have been approved but not yet paid.</p></details>
            <details className="vb-faq"><summary>How does the approval workflow work for vendor bills?</summary><p>Bills that pass 3-way matching enter a multi-level approval workflow configured by bill value, bill type, and project authority level. Bills below defined thresholds route to the project manager. Bills above thresholds route automatically to the finance director or company owner. Each approver sees the bill amount, the matching result, and the current budget position for the relevant project cost head before authorising. Every approval is timestamped in the audit trail showing who authorised which bill with which information available.</p></details>
            <details className="vb-faq"><summary>Is ElevenSquare suitable for infrastructure and EPC projects?</summary><p>Yes. EPC and infrastructure companies managing high procurement volumes across multiple sites with high-value material categories and significant subcontractor and equipment hire benefit most from automated 3-way matching — the volume of invoices makes manual verification structurally impossible at the detail level required to catch overbilling consistently. ElevenSquare handles vendor billing across materials, subcontractors, and equipment hire simultaneously with the same verification standard applied to every invoice regardless of volume.</p></details>
            <details className="vb-faq"><summary>How quickly can a company start using ElevenSquare vendor billing?</summary><p>ElevenSquare is designed for rapid implementation without extended technical setup. Companies that already use ElevenSquare for procurement have vendor billing active immediately as invoices arrive against existing POs. Companies implementing for vendor billing standalone configure their vendor list, PO templates, and approval hierarchies within days. Most companies have first vendor bills moving through 3-way matching and approval within 1–2 weeks of beginning implementation.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
