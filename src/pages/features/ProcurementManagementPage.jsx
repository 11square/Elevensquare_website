import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './ProcurementManagementPage.css';

export default function ProcurementManagementPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="pcm-page">
      <SiteHeader />

      {/* HERO */}
      <section className="pcm-hero">
        <div className="container pcm-hero-grid">
          <div>
            <span className="pcm-pill"><span className="dot" /> Procurement Management</span>
            <h1 className="pcm-h1">
              From RFQ to GRN — <span className="accent">one connected procurement workflow</span>
            </h1>
            <p className="pcm-sub">
              Replace verbal vendor calls and after-the-fact purchase orders with a structured
              digital flow: every request is documented, every quotation compared, every PO
              approved against budget, and every delivery verified before payment is committed.
            </p>
            <div className="pcm-cta">
              <Link to="/contact" className="pcm-btn primary">Book a free demo →</Link>
              <Link to="/pricing" className="pcm-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="pcm-pipe">
            <div className="pcm-pipe-head">
              <div className="t">Procurement Pipeline · Today</div>
              <span className="pill">LIVE</span>
            </div>
            <div className="pcm-stages-bar">
              <div className="pcm-stage-cell"><div className="n">12</div><div className="l">RFQ</div></div>
              <div className="pcm-stage-cell act"><div className="n">8</div><div className="l">Compare</div></div>
              <div className="pcm-stage-cell"><div className="n">5</div><div className="l">PO Appr.</div></div>
              <div className="pcm-stage-cell"><div className="n">14</div><div className="l">GRN Pend.</div></div>
            </div>
            <div className="pcm-rfq-list">
              <div className="pcm-rfq"><div className="ic steel">St</div><div className="nm">TMT Steel 16mm — 12 MT<span className="sub">RFQ-2026-088 · Site 1 · Block A</span></div><div className="vl">3 vendors</div><span className="badge cmp">Compare</span></div>
              <div className="pcm-rfq"><div className="ic cement">Cm</div><div className="nm">OPC 53 Cement — 240 bags<span className="sub">PO-2026-204 · Site 1 · Floor 3</span></div><div className="vl">₹1.22L</div><span className="badge po">PO Appr.</span></div>
              <div className="pcm-rfq"><div className="ic brick">Br</div><div className="nm">Wirecut Bricks — 18,000 nos.<span className="sub">RFQ-2026-091 · Site 2 · Wall pack</span></div><div className="vl">4 vendors</div><span className="badge rfq">Quoting</span></div>
              <div className="pcm-rfq"><div className="ic tiles">Tl</div><div className="nm">Vitrified Tiles 600×600 — 1,200 sqft<span className="sub">PO-2026-198 · Site 3 · Lobby</span></div><div className="vl">12 MT recv.</div><span className="badge grn">GRN Wait</span></div>
            </div>
            <div className="pcm-pipe-foot">
              <div><div className="k">Active RFQs</div><div className="v">12 in flight</div></div>
              <div><div className="k">Avg. cycle</div><div className="v">3.2 days</div></div>
              <div><div className="k">Audit trail</div><div className="v">Complete</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="pcm-trust">
        <div className="container">
          <div className="lbl">Trusted by procurement teams running structured buying</div>
          <div className="row">
            <span>PINNACLE INFRACON</span>
            <span>DCC BUILDERS</span>
            <span>SHAPOORJI PALLONJI</span>
            <span>VASCON</span>
            <span>ARJUN STEEL</span>
            <span>METRO METALS</span>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="pcm-section">
        <div className="container">
          <span className="pcm-eyebrow">Built for teams that buy across multiple sites</span>
          <h2 className="pcm-h2">Every company that compares vendors and links every PO to an approved budget</h2>
          <p className="pcm-lede">From contractors juggling quotations across three concurrent sites to PMC firms defending procurement decisions in client audits — anywhere material purchases happen at scale, ElevenSquare gives procurement managers a single workflow from request to verified delivery.</p>
          <div className="pcm-verts">
            <div className="pcm-vert"><div className="num">01</div><h3>Contractors & Developers</h3><p>Standardized RFQ flow across all active sites with budget linkage at PO creation — consistent pricing, no duplicate purchases, no month-end procurement-cost surprises.</p></div>
            <div className="pcm-vert"><div className="num">02</div><h3>Infra & EPC Firms</h3><p>Multi-level approval workflows for high-value purchase orders across long procurement cycles — defined comparison processes for every vendor and full budget linkage before release.</p></div>
            <div className="pcm-vert"><div className="num">03</div><h3>Interior & Fit-Out Firms</h3><p>Fast RFQ-to-PO workflow that maintains rate comparison and budget linkage even under timeline pressure — speed of buying without losing rate discipline.</p></div>
            <div className="pcm-vert"><div className="num">04</div><h3>Project Management Consultants</h3><p>Verifiable record of every purchase decision — vendors compared, rates approved, authorizations recorded, deliveries verified — defensible during every client audit.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — RFQ + comparison */}
      <section className="pcm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="pcm-flow">
            <div>
              <span className="pcm-eyebrow">Flow 01 · RFQ & Vendor Comparison</span>
              <h3>Compare vendor quotations side by side — and record the decision rationale</h3>
              <p>When a site team raises a material request against a BOQ line item, ElevenSquare converts it into a structured RFQ sent to multiple pre-approved vendors simultaneously. Responses populate a single comparison view — rate, delivery timeline, vendor performance history — without cross-referencing email threads, WhatsApp messages, or scattered spreadsheets.</p>
              <ul>
                <li>Material request raised against BOQ line item & project budget</li>
                <li>Structured RFQ sent to multiple vendors from one screen</li>
                <li>Side-by-side comparison on rate, delivery, & past performance</li>
                <li>Decision rationale recorded before the PO is issued</li>
              </ul>
            </div>
            <div className="pcm-flow-mock">
              <div className="pcm-cmp">
                <div className="head"><div className="t">Vendor Comparison · RFQ-2026-088</div><span className="ct">3 RESPONSES</span></div>
                <div className="ref">📋 <b>TMT Steel 16mm</b> · 12 MT · BOQ 3.2 · Site 1 — Block A · Required by Jun 22</div>
                <div className="pcm-cmp-table">
                  <div className="pcm-cmp-row head">
                    <div>Vendor</div><div>Rate / MT</div><div>Delivery</div><div>Perf.</div><div>Pick</div>
                  </div>
                  <div className="pcm-cmp-row win">
                    <div className="v-name">Arjun Steel Co.<span className="sub">Pune · Preferred · 12 past orders</span></div>
                    <div className="rate">₹60,500</div>
                    <div>4 days</div>
                    <div className="perf">★★★★★</div>
                    <div className="pick sel">SELECTED</div>
                  </div>
                  <div className="pcm-cmp-row">
                    <div className="v-name">Metro Metals<span className="sub">Mumbai · 6 past orders</span></div>
                    <div className="rate">₹62,000</div>
                    <div>6 days</div>
                    <div className="perf">★★★★</div>
                    <div className="pick no">—</div>
                  </div>
                  <div className="pcm-cmp-row">
                    <div className="v-name">Shiv Suppliers<span className="sub">Nashik · New vendor</span></div>
                    <div className="rate">₹63,800</div>
                    <div>5 days</div>
                    <div className="perf">★★★</div>
                    <div className="pick no">—</div>
                  </div>
                </div>
                <div className="pcm-cmp-rationale">
                  <b>Decision rationale recorded ✓</b>
                  Arjun Steel: best rate ₹60.5K/MT (₹1,800/MT lower than next), 5-star delivery record from 12 past orders, 4-day lead time meets schedule.
                </div>
                <div className="pcm-cmp-foot">
                  <div><div className="n">3</div><div className="l">Vendors compared</div></div>
                  <div><div className="n">₹60.5K</div><div className="l">Best rate / MT</div></div>
                  <div><div className="n">0</div><div className="l">Spreadsheets used</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — PO with budget */}
          <div className="pcm-flow flip">
            <div>
              <span className="pcm-eyebrow">Flow 02 · PO with budget linkage</span>
              <h3>Issue purchase orders only after approval — with live budget impact visible</h3>
              <p>Once a vendor is selected, ElevenSquare generates a formal PO linked to the project budget, BOQ line item, and cost category. Multi-level approval workflows route the PO based on order value before release. Procurement managers see committed costs and remaining budget at the moment the PO is created — not after the invoice arrives.</p>
              <ul>
                <li>POs auto-linked to BOQ, cost category, and project budget</li>
                <li>Multi-level approval routed by order value & project role</li>
                <li>Committed cost & remaining budget visible at PO creation</li>
                <li>POs cannot be released to vendor until approval chain is complete</li>
              </ul>
            </div>
            <div className="pcm-flow-mock">
              <div className="pcm-po">
                <div className="head">
                  <div>
                    <h5>PO-2026-204 · TMT Steel 16mm</h5>
                    <div className="meta">Vendor: Arjun Steel Co. · 12 MT @ ₹60,500/MT · Pay: 30 days</div>
                  </div>
                  <div className="amt">
                    <div className="v">₹7.26L</div>
                    <div className="l">Order value</div>
                  </div>
                </div>
                <div className="pcm-budget">
                  <div className="row"><span>Site 1 · Structural Steel cost category</span><b>₹84.2L / ₹100L</b></div>
                  <div className="track"><div className="fill" style={{width: '84%'}} /></div>
                  <div className="note">✓ ₹15.8L remaining — order fits within approved budget</div>
                </div>
                <div className="pcm-approve">
                  <div className="pcm-approve-row done"><div className="av">SE</div><div className="nm">Site Engineer raised request<span className="sub">Vikram K. · BOQ verified</span></div><div className="ts">09:14 AM</div></div>
                  <div className="pcm-approve-row done"><div className="av">PM</div><div className="nm">Project Manager approved<span className="sub">Anand R. · vendor comparison reviewed</span></div><div className="ts">11:42 AM</div></div>
                  <div className="pcm-approve-row now"><div className="av">FH</div><div className="nm">Finance Head approval pending<span className="sub">Order &gt; ₹5L threshold · awaiting sign-off</span></div><div className="ts">Now</div></div>
                  <div className="pcm-approve-row todo"><div className="av">→</div><div className="nm">Release to vendor<span className="sub">PO mailed once finance approves</span></div><div className="ts">—</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — GRN three-way match */}
          <div className="pcm-flow">
            <div>
              <span className="pcm-eyebrow">Flow 03 · Digital GRN & three-way matching</span>
              <h3>No vendor bill is paid until the GRN confirms what was actually delivered</h3>
              <p>When material arrives, the site team records a Goods Receipt Note in the mobile app — quantity, condition, challan, timestamped gate photos. ElevenSquare automatically compares received quantity against the PO and flags discrepancies before the GRN closes. The vendor invoice cannot reach the payment queue until PO, GRN, and invoice all match.</p>
              <ul>
                <li>Mobile GRN with quantity, condition, challan, & gate photos</li>
                <li>Auto-match against PO with discrepancy flagging at the gate</li>
                <li>Three-way PO–GRN–invoice match enforced before payment</li>
                <li>Photos & timestamps stored as audit evidence</li>
              </ul>
            </div>
            <div className="pcm-flow-mock">
              <div className="pcm-grn">
                <div className="gate">
                  <div className="ph">📦</div>
                  <div>
                    <div className="nm">PO-2026-198 · Vitrified Tiles delivered</div>
                    <div className="meta">Vendor: Surya Ceramics · Challan #SC-4421 · 09:18 AM · Site 3 gate · 4 photos</div>
                  </div>
                  <div className="stat"><div className="v">1,150</div><div className="l">sqft recv.</div></div>
                </div>
                <div className="pcm-match-title">3-WAY MATCH · PO ↔ GRN ↔ INVOICE</div>
                <div className="pcm-match-grid">
                  <div className="pcm-match-cell"><div className="l">Purchase Order</div><div className="v">1,200 sqft</div><div className="sub">@ ₹68 / sqft</div></div>
                  <div className="pcm-match-cell bad"><div className="l">GRN Recorded</div><div className="v">1,150 sqft</div><div className="sub">−50 sqft short</div></div>
                  <div className="pcm-match-cell bad"><div className="l">Vendor Invoice</div><div className="v">1,200 sqft</div><div className="sub">claims full PO qty</div></div>
                </div>
                <div className="pcm-match-result">
                  <b>⚠ Mismatch flagged — invoice held for review</b>
                  Vendor invoice claims 1,200 sqft @ ₹68 = ₹81,600. GRN confirms only 1,150 sqft received (−₹3,400).
                  <span>Payment cannot proceed until either (a) vendor reissues invoice for received qty, or (b) supplementary delivery closes the gap.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="pcm-section dark">
        <div className="container">
          <span className="pcm-eyebrow">Why procurement loses money without structure</span>
          <h2 className="pcm-h2">Procurement losses rarely come from fraud — they come from informal buying nobody can verify</h2>
          <p className="pcm-lede">When buying decisions are made on phone calls, approvals happen after the fact, and gate registers nobody reconciles act as the only delivery check — every step in the procurement chain becomes a control gap. The losses are quiet, recurring, and absorbed into the project cost as "market reality."</p>
          <div className="pcm-probs">
            <div className="pcm-prob"><h4>Verbal orders & verbal rate agreements</h4><p>Site managers call vendors for quick deliveries with rates agreed on phone. When a higher invoice arrives, there is no written record to dispute. The team either pays or stalls the next delivery in a back-and-forth nobody wins.</p></div>
            <div className="pcm-prob"><h4>No vendor rate comparison before ordering</h4><p>Most orders go to the first vendor who picks up the phone. With no RFQ, teams cannot tell whether the rate paid is competitive — a Rs 35/bag difference on cement compounds across 240 bags, repeated every week.</p></div>
            <div className="pcm-prob"><h4>Deliveries accepted without verification</h4><p>Gate registers record whatever the driver's challan states. Short and over deliveries get accepted at full PO quantity. Discrepancies surface only when someone reconciles the register against POs — long after payment.</p></div>
            <div className="pcm-prob"><h4>Purchase orders raised after the fact</h4><p>POs in many companies are a finance formality created to support a verbal purchase already committed. A retrospective PO documents a decision — it does not control it. Procurement discipline requires the PO to precede the buy.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="pcm-section">
        <div className="container">
          <span className="pcm-eyebrow">How ElevenSquare procurement works</span>
          <h2 className="pcm-h2">From the first material request to the verified delivery — every step in one workflow</h2>
          <p className="pcm-lede">Most procurement failures happen not at the buying decision but at the steps before and after it — where requests are informal, approvals are bypassed, and deliveries are accepted without checking what was ordered. ElevenSquare structures every one of those steps into a single connected flow.</p>
          <div className="pcm-steps">
            <div className="pcm-step"><h4>Site teams raise formal requests</h4><p>Engineers raise material requests against BOQ line items with quantity, delivery location & required-by date — replacing WhatsApp & phone calls with a documented record before any vendor is contacted.</p></div>
            <div className="pcm-step"><h4>Procurement collects RFQs</h4><p>The approved request converts into an RFQ sent to pre-approved vendors. Responses populate a comparison view; selection rationale is recorded before the PO is generated.</p></div>
            <div className="pcm-step"><h4>POs go through approval</h4><p>Each PO routes through site manager → project manager → finance based on order value. POs cannot release to the vendor until the chain completes — urgency escalates within the workflow, never bypasses it.</p></div>
            <div className="pcm-step"><h4>Deliveries verified before payment</h4><p>GRNs at the gate auto-match received quantity against the PO. Vendor invoices reach payment approval only when PO, GRN, and invoice agree — payment rests on verified site data, not on the challan alone.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="pcm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="pcm-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"Our site teams were calling vendors directly and ordering material without any formal purchase order. By the time the bills arrived, there was no way to verify whether the rate or quantity matched what was agreed. ElevenSquare made every purchase start with an RFQ and end with a GRN. The first month we ran procurement through the system, we identified three vendor invoices that did not match the delivered quantities."</blockquote>
            <div className="pcm-quote-ba">
              <div className="pcm-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>Verbal vendor orders with no PO trail · Bills impossible to verify against agreed rates · Overbilling going undetected for weeks at a time.</p>
              </div>
              <div className="pcm-ba-arr">→</div>
              <div className="pcm-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Every purchase starts with RFQ and ends with GRN · Invoice mismatches flagged automatically · Full procurement audit trail from request to payment.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">SR</div>
              <div className="who">
                <b>Mr. Suresh Reddy, Founder</b>
                <span>Pinnacle Infracon · Building Construction · Andhra Pradesh, India</span>
              </div>
              <div className="stat">
                <div className="n">3</div>
                <div className="l">mismatched invoices caught in month 1</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES */}
      <section className="pcm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="pcm-eyebrow">More procurement capabilities</span>
          <h2 className="pcm-h2">Everything that strengthens procurement control across all active projects</h2>
          <p className="pcm-lede">Beyond the core RFQ-to-GRN flow, ElevenSquare provides supplementary vendor management, reporting, and budget visibility capabilities that give procurement managers and project owners complete control over purchasing decisions across the full portfolio.</p>
          <div className="pcm-grid6">
            <div className="pcm-feat"><div className="ic">📊</div><h4>Vendor performance tracking</h4><p>Performance records updated automatically from GRN data — delivery accuracy, on-time fulfilment, rate consistency, & material quality across every past order.</p></div>
            <div className="pcm-feat"><div className="ic">💰</div><h4>Procurement budget visibility</h4><p>Remaining budget for each cost category & BOQ line item visible at PO creation — preventing overruns from individually small but collectively significant unplanned purchases.</p></div>
            <div className="pcm-feat"><div className="ic">📥</div><h4>Material request workflow</h4><p>Site teams raise structured requests with BOQ linkage, quantity, delivery location & timeline — giving procurement complete context for every RFQ without follow-up calls.</p></div>
            <div className="pcm-feat"><div className="ic">🔄</div><h4>PO amendment tracking</h4><p>Amendments to quantity, rate, or delivery routed through approval. Original PO terms remain visible alongside the current version for dispute resolution and audit.</p></div>
            <div className="pcm-feat"><div className="ic">🌐</div><h4>Multi-project procurement dashboard</h4><p>RFQs, POs, deliveries, and bills across every active project in one view — bottlenecks, pending approvals, & overdue deliveries visible portfolio-wide.</p></div>
            <div className="pcm-feat"><div className="ic">📁</div><h4>Procurement-to-payment audit trail</h4><p>Complete record of every transaction — request, RFQ, comparison, PO approval, GRN, invoice, payment — with named owners at every step.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section className="pcm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="pcm-eyebrow">Practical guidance</span>
          <h2 className="pcm-h2">4 tips to improve procurement control on construction projects</h2>
          <div className="pcm-tips">
            <div className="pcm-tip"><span className="badge">TIP 01</span><h4>Never allow a purchase to begin without a formal material request in the system</h4><p>The most common way procurement discipline breaks is at the very first step — when a site manager calls a vendor directly for quick delivery. Build a firm policy: no vendor contact without an approved request in ElevenSquare. Urgency expedites the process, it doesn't bypass it.</p></div>
            <div className="pcm-tip"><span className="badge">TIP 02</span><h4>Maintain the vendor database with performance data after every delivery</h4><p>A vendor comparison is only as useful as the performance data behind it. Update vendor records after every GRN — on-time, full-quantity, quality-met. Over three to four cycles this data becomes the most reliable input for vendor selection and rate negotiation.</p></div>
            <div className="pcm-tip"><span className="badge">TIP 03</span><h4>Set budget thresholds that trigger additional approval levels for high-value POs</h4><p>A ₹15,000 consumables order and a ₹15L structural steel order both need approval — but not the same review depth. Configure value-based approval thresholds so routine orders move quickly while high-value purchases require finance & procurement-head sign-off.</p></div>
            <div className="pcm-tip"><span className="badge">TIP 04</span><h4>Close every GRN on the day of delivery, not at month end</h4><p>A GRN recorded a week after delivery reflects what the store manager remembers, with shortages absorbed into site consumption. Train gate teams to record GRNs the same day, with photos at receipt. This single discipline determines whether three-way matching catches discrepancies or just confirms what was already paid.</p></div>
          </div>
        </div>
      </section>

      {/* STOP WHATSAPP */}
      <section className="pcm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="pcm-stop">
            <div>
              <span className="pcm-eyebrow">Why Excel & WhatsApp can't enforce procurement discipline</span>
              <h3>Excel stores data. WhatsApp sends messages. Neither can run an RFQ workflow, route POs through approvals, or three-way-match deliveries.</h3>
              <p>WhatsApp-based procurement produces no enforceable purchase record before the vendor commits to a rate. Excel cannot run an RFQ that collects, compares, and records vendor quotations as a single auditable workflow.</p>
              <p style={{marginTop: 12}}>Neither tool can route a purchase order through approvals before release to the vendor. And no spreadsheet can automatically match received quantities against POs and flag discrepancies at the gate before payment runs.</p>
            </div>
            <div className="pcm-stop-mock">
              <h5>WHAT BREAKS WITH WHATSAPP & EXCEL</h5>
              <div className="pcm-fail-list">
                <div className="pcm-fail-row"><div className="ic">📞</div><div><div className="nm">No record before rate is agreed</div><div className="desc">Vendor commits on call · no enforceable PO behind it</div></div><div className="tag">UNVERIFIABLE</div></div>
                <div className="pcm-fail-row"><div className="ic">📊</div><div><div className="nm">No structured RFQ comparison</div><div className="desc">Quotes scattered across emails & chats</div></div><div className="tag">UNCOMPARABLE</div></div>
                <div className="pcm-fail-row"><div className="ic">🛑</div><div><div className="nm">No PO approval routing</div><div className="desc">Approvals happen verbally or post-payment</div></div><div className="tag">UNCONTROLLED</div></div>
                <div className="pcm-fail-row"><div className="ic">⚖️</div><div><div className="nm">No 3-way matching</div><div className="desc">Invoices paid without GRN reconciliation</div></div><div className="tag">OVERBILLED</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="pcm-final">
          <h3>Stop buying on WhatsApp and verbal agreements. Start every purchase with ElevenSquare.</h3>
          <p>Every construction purchase made without a formal RFQ, an approved PO, and a verified GRN is a purchase the company cannot control, contest, or audit when delivery or invoice goes wrong. ElevenSquare gives procurement teams the complete workflow — from material request to vendor payment — with comparison records, approval trails, and delivery verification built into every transaction.</p>
          <div className="pcm-cta" style={{justifyContent: 'center'}}>
            <Link to="/contact" className="pcm-btn primary">Book a free demo →</Link>
            <Link to="/pricing" className="pcm-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pcm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="pcm-eyebrow">FAQ</span>
          <h2 className="pcm-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="pcm-faqs">
            <details className="pcm-faq"><summary>What is ElevenSquare construction procurement management software?</summary><p>A digital procurement platform built for contractors, developers, and EPC firms to manage material requests, vendor RFQs, purchase order approvals, and delivery verification in one connected system. It replaces informal WhatsApp-based buying and retrospective POs with a structured workflow where every purchase is requested, compared, approved, and verified before payment is processed.</p></details>
            <details className="pcm-faq"><summary>How does it prevent informal or verbal procurement on construction sites?</summary><p>By making the material request the mandatory starting point for every purchase. Site teams raise requests against BOQ line items — the request converts into an RFQ, the RFQ response converts into a PO that goes through approvals, and the PO is the document the vendor delivers against. No step in this chain can be skipped, so a vendor call made outside the workflow produces no approved PO and no payment-eligible invoice.</p></details>
            <details className="pcm-faq"><summary>How does vendor comparison work?</summary><p>RFQ responses populate a side-by-side comparison showing rate per unit, total order value, delivery timeline, payment terms, and vendor performance history from past orders. Procurement managers review the comparison in one screen — without cross-referencing emails, chats, or spreadsheets. The selected vendor and decision rationale are recorded before the PO is issued, creating an auditable record of why a particular vendor was chosen at a particular rate.</p></details>
            <details className="pcm-faq"><summary>How does ElevenSquare link purchase orders to project budgets?</summary><p>Every PO is linked to a project, cost category, and BOQ line item. At the moment of creation, ElevenSquare displays the remaining budget for that cost category and the committed cost the new order will add. If the PO would exceed the remaining budget, the system flags the overrun before the order is released — making every procurement decision a financially visible one rather than a surprise finance discovers at month end.</p></details>
            <details className="pcm-faq"><summary>What is three-way matching and how do you use it?</summary><p>Three-way matching is the process of comparing PO, GRN, and vendor invoice to confirm that quantity, rate, and specifications are consistent across all three before payment is approved. ElevenSquare enforces it automatically — when a vendor invoice is submitted, the system checks it against the approved PO rate and the GRN-confirmed quantity. Discrepancies between any two of the three documents flag the invoice for review before it reaches the payment queue.</p></details>
            <details className="pcm-faq"><summary>How does digital GRN recording work?</summary><p>Site teams record GRNs in the mobile app at the point of delivery — selecting the relevant PO, entering received quantity, noting condition, capturing the supplier challan number, and taking timestamped gate photos. Submission triggers automatic comparison against the PO, with quantity mismatches flagged for procurement review before the GRN closes. Photos and challan details are stored as documentary evidence available during bill approval and audits.</p></details>
            <details className="pcm-faq"><summary>Can it manage procurement across multiple projects simultaneously?</summary><p>Yes. Each project has its own budget, BOQ, vendor assignments, and approval workflows — all managed from one centralized system. Procurement managers view all active RFQs, pending POs, expected deliveries, and outstanding GRNs across every project from a single dashboard. Senior management sees portfolio-level activity — total committed costs, pending approvals, and budget consumption by project — to make resource and cash-flow decisions on live procurement data.</p></details>
            <details className="pcm-faq"><summary>How does it help reduce material procurement costs?</summary><p>Through structured RFQ processes that collect multiple quotations for every purchase — making rate comparison mandatory rather than optional. The vendor comparison view surfaces the rate difference between available options on every RFQ — a difference that compounds across the dozens of procurement decisions on a single project. Additionally, GRN-based verification prevents payment for quantities not delivered, and PO-to-budget linkage prevents unplanned purchases pushing project costs above the approved baseline.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
