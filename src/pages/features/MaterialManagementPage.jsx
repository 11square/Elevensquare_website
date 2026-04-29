import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './MaterialManagementPage.css';

export default function MaterialManagementPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="mm-page">
      <SiteHeader />

      {/* HERO */}
      <section className="mm-hero">
        <div className="container mm-hero-grid">
          <div>
            <span className="mm-pill"><span className="dot" /> Material & Inventory Management</span>
            <h1 className="mm-h1">
              Stop wasting materials. <span className="accent">Start maximising profits.</span>
            </h1>
            <p className="mm-sub">
              Handle everything from indent to delivery to vendor billing without manual headaches.
              ElevenSquare connects material planning, procurement, inventory, and bill validation
              into one construction inventory system — so site teams raise budget-linked indents,
              office teams see live stock across every site, and accounts pay only for materials that were actually delivered.
            </p>
            <div className="mm-cta">
              <Link to="/contact" className="mm-btn primary">Book a free demo →</Link>
              <Link to="/pricing" className="mm-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="mm-indents">
            <div className="mm-indents-head">
              <div className="t">Material indent board · Budget-linked · Approval-driven</div>
              <span className="s">16 INDENTS · 100% LINKED</span>
            </div>
            <div className="mm-stats3">
              <div className="stat"><div className="n">16</div><div className="l">Indents this month</div></div>
              <div className="stat"><div className="n">0</div><div className="l">Informal requests</div></div>
              <div className="stat"><div className="n">100%</div><div className="l">Budget-linked</div></div>
            </div>
            <div className="mm-indent-list">
              <div className="mm-indent-row">
                <div className="ic">🧱</div>
                <div className="nm">OPC Cement 53 Grade<span className="sub">Vikram K. · Site 1 · Block A RCC · Due Jun 16</span></div>
                <div className="qty"><div className="v">240 bags</div><div className="l">₹1.24L</div></div>
                <span className="badge app">Approved</span>
              </div>
              <div className="mm-indent-row">
                <div className="ic">🔩</div>
                <div className="nm">TMT Steel Fe-500 · 16mm<span className="sub">Rajan M. · Site 2 · Column reinforcement · Due Jun 18</span></div>
                <div className="qty"><div className="v">4.0 MT</div><div className="l">₹2.48L</div></div>
                <span className="badge pen">Pending</span>
              </div>
              <div className="mm-indent-row">
                <div className="ic">🪟</div>
                <div className="nm">UPVC Window Frames · 5×4 ft<span className="sub">Anita D. · Site 1 · Level 2 interior · Due Jun 22</span></div>
                <div className="qty"><div className="v">18 units</div><div className="l">₹54,000</div></div>
                <span className="badge rev">In review</span>
              </div>
              <div className="mm-indent-row">
                <div className="ic">🪨</div>
                <div className="nm">M-Sand & 20mm Aggregate<span className="sub">Suresh L. · Site 3 · Footing concrete · Due Jun 19</span></div>
                <div className="qty"><div className="v">42 cu.m</div><div className="l">₹78,400</div></div>
                <span className="badge app">Approved</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="mm-trust">
        <div className="container">
          <div className="lbl">Built for construction teams managing materials, inventory & costs across multiple sites</div>
          <div className="row">
            <span>GREENFIELD CONSTRUCTIONS</span>
            <span>L&amp;T CONSTRUCTION</span>
            <span>SHAPOORJI PALLONJI</span>
            <span>CASAGRAND</span>
            <span>PURAVANKARA</span>
            <span>BRIGADE GROUP</span>
          </div>
        </div>
      </section>

      {/* VERTICALS — 4 cards */}
      <section className="mm-section">
        <div className="container">
          <span className="mm-eyebrow">Ideal for construction teams managing materials, inventory & costs</span>
          <h2 className="mm-h2">A practical inventory system for teams that need real-time visibility, approval control & cost discipline</h2>
          <p className="mm-lede">From developers tracking cement and steel across multiple towers, to EPC firms running centralised procurement for high-value bulk purchases, to industrial yards monitoring movement between plants, to interior firms managing fast-moving deliveries — ElevenSquare gives one inventory dashboard everyone references.</p>
          <div className="mm-verts">
            <div className="mm-vert"><div className="num">01</div><h3>Developers & Contractors</h3><p>Track materials across multiple sites using a centralised inventory platform — ensuring budget adherence, minimal wastage, and zero duplicate purchases for the same material across active towers.</p></div>
            <div className="mm-vert"><div className="num">02</div><h3>Infra & EPC Firms</h3><p>Manage high-value bulk purchases, centralised procurement, and site-wise inventory using a scalable construction inventory system that handles long lead-time imports and multi-vendor supply.</p></div>
            <div className="mm-vert"><div className="num">03</div><h3>Industrial & Fabrication</h3><p>Monitor inventory levels, consumption, and stock movement across plants and yards with accurate inventory software — including raw stock, semi-finished, and despatched material categories.</p></div>
            <div className="mm-vert"><div className="num">04</div><h3>Interior Firms</h3><p>Control fast-moving materials, frequent deliveries, and vendor coordination using a lightweight yet powerful inventory system — daily site issues tracked against installation schedules.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 4 step strip */}
      <section className="mm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="mm-eyebrow">How it works</span>
          <h2 className="mm-h2">Indent → approval → PO & delivery → bill validation. One connected loop.</h2>
          <p className="mm-lede">ElevenSquare connects material planning, procurement, inventory, and billing into a single workflow — giving teams end-to-end visibility from request to site usage to vendor payment.</p>
          <div className="mm-how">
            <div className="mm-how-card"><div className="ic">📝</div><h4>Budget-linked material requests</h4><p>Site teams raise indents directly mapped to project budgets — every requirement is planned and justified before it reaches procurement.</p></div>
            <div className="mm-how-card"><div className="ic">✅</div><h4>Approval-driven procurement</h4><p>Configurable hierarchies speed up decisions while maintaining cost control — eliminating informal or duplicate orders from the system entirely.</p></div>
            <div className="mm-how-card"><div className="ic">📦</div><h4>POs, delivery & live inventory</h4><p>Generate digital POs, track delivered quantities, maintain real-time site inventory — stock levels and usage always visible across every site.</p></div>
            <div className="mm-how-card"><div className="ic">🛡️</div><h4>Bill validation against receipts</h4><p>Vendor bills validated against PO + GRN before approval — preventing overbilling, mismatches, and disputed payments at month end.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Indent / approval & PO */}
      <section className="mm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="mm-flow">
            <div>
              <span className="mm-eyebrow">Flow 01 · Approve, order & track materials without delays</span>
              <h3>Multi-level approvals · auto PO · zero duplicate orders</h3>
              <p>Speed up approvals and convert requests into purchase orders seamlessly. Configurable approval hierarchies ensure faster decisions without compromising cost control. Approved indents move directly into PO creation — duplicate-order checks run automatically against active POs across all sites, so the same cement order doesn't get raised twice from two different teams.</p>
              <ul>
                <li>Multi-level approval workflows by value & role</li>
                <li>Digital purchase orders generated from approved indents</li>
                <li>Duplicate-order check runs across all sites & active POs</li>
                <li>Average approval time tracked and visible to all stakeholders</li>
              </ul>
            </div>
            <div className="mm-flow-mock">
              <div className="mm-po">
                <div className="head"><div className="t">PO #2024-088 · OPC Cement · ₹1.24L</div><span className="ct">2.4H AVG APPROVAL</span></div>
                <div className="mm-approval-title">APPROVAL HIERARCHY</div>
                <div className="mm-approval">
                  <div className="mm-approval-step"><span className="ic ok">✓</span><div className="nm">Site Engineer L1<span className="sub">&lt; ₹50K · 7:14 AM</span></div><span className="ts">3 min</span><span className="stat done">Done</span></div>
                  <div className="mm-approval-step"><span className="ic ok">✓</span><div className="nm">Project Manager L2<span className="sub">&lt; ₹5L · 9:02 AM</span></div><span className="ts">1.7 h</span><span className="stat done">Done</span></div>
                  <div className="mm-approval-step"><span className="ic cur">●</span><div className="nm">Procurement L3<span className="sub">Final review · 9:45 AM</span></div><span className="ts">Now</span><span className="stat cur">Current</span></div>
                </div>
                <div className="mm-po-card">
                  <div className="top"><div className="nm">PO #2024-088 · Auto-generated</div><div className="id">DISPATCHED ✓</div></div>
                  <div className="mm-po-rows">
                    <div className="mm-po-row"><span className="ic">🧱</span><div className="nm">OPC Cement 53 Grade<span className="sub">Sai Traders · Site 1 · Delivery Jun 16</span></div><div className="qty">240 bags</div><div className="amt">₹1,24,800</div></div>
                    <div className="mm-po-row"><span className="ic">🔩</span><div className="nm">TMT Steel Fe-500 · 16mm<span className="sub">Sharma Steel · Site 2 · Delivery Jun 18</span></div><div className="qty">4.0 MT</div><div className="amt">₹2,48,000</div></div>
                  </div>
                </div>
                <div className="mm-po-foot"><span className="ic">🛡</span> Duplicate-order check passed — no overlap with active POs</div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Inventory & deliveries */}
          <div className="mm-flow flip">
            <div>
              <span className="mm-eyebrow">Flow 02 · Track deliveries, inventory & usage in real time</span>
              <h3>Live site-wise stock — every receipt, every issue, every transfer recorded</h3>
              <p>Ensure every delivered material is received, recorded, and consumed correctly. ElevenSquare tracks deliveries against POs, updates site inventory the moment a GRN is created, and records material usage against activities — giving live visibility into stock movement and stopping leakage at the source rather than discovering it during a month-end physical count.</p>
              <ul>
                <li>Match received quantities against the originating PO line items</li>
                <li>Live site-wise inventory levels updated on every receipt and issue</li>
                <li>Inter-site transfers logged with sender, receiver & condition</li>
                <li>Reduces theft, wastage, and billing mismatches at source</li>
              </ul>
            </div>
            <div className="mm-flow-mock">
              <div className="mm-inv">
                <div className="head"><div className="t">Live inventory · 4 sites · 38 active SKUs</div><span className="ct">3 LOW · 1 CRITICAL</span></div>
                <div className="mm-inv-stats">
                  <div className="s"><div className="n">₹68.4L</div><div className="l">Stock value</div></div>
                  <div className="s"><div className="n">38</div><div className="l">Active SKUs</div></div>
                  <div className="s"><div className="n">22%</div><div className="l">Wastage ↓ MoM</div></div>
                </div>
                <div className="mm-inv-rows">
                  <div className="mm-inv-row"><span className="ic">🧱</span><div className="nm">OPC Cement 53<span className="sub">Site 1 · 240 received · 84 issued</span></div><div className="stk">156<span className="l">bags</span></div><span className="badge ok">OK</span></div>
                  <div className="mm-inv-row"><span className="ic">🔩</span><div className="nm">TMT Fe-500 · 16mm<span className="sub">Site 2 · 4 MT received · 2.4 MT used</span></div><div className="stk">1.6<span className="l">MT</span></div><span className="badge low">Low</span></div>
                  <div className="mm-inv-row"><span className="ic">🪨</span><div className="nm">M-Sand<span className="sub">Site 3 · 42 received · 38 issued</span></div><div className="stk">4<span className="l">cu.m</span></div><span className="badge crit">Critical</span></div>
                  <div className="mm-inv-row"><span className="ic">🧰</span><div className="nm">Plywood Shuttering<span className="sub">Site 1 · 86 received · 32 issued</span></div><div className="stk">54<span className="l">sheets</span></div><span className="badge ok">OK</span></div>
                </div>
                <div className="mm-inv-mvmt">
                  <div className="row"><span className="ic">📥</span><div className="desc"><b>GRN-2418</b> · Sai Traders · 240 bags cement received Site 1</div><span className="ts">2h</span></div>
                  <div className="row"><span className="ic">↗</span><div className="desc"><b>Transfer</b> · 8 MT cement Site 1 → Site 4 · prevented duplicate hire</div><span className="ts">5h</span></div>
                  <div className="row"><span className="ic">📤</span><div className="desc"><b>Issue</b> · 84 bags cement → Slab 4 RCC · DPR linked</div><span className="ts">7h</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Bill validation 3-way match */}
          <div className="mm-flow">
            <div>
              <span className="mm-eyebrow">Flow 03 · Bill validation against actual receipts</span>
              <h3>3-way match: PO vs GRN vs vendor invoice — overbilling stops at receipt</h3>
              <p>Vendor bills are validated against the originating PO and the actual GRN before they reach payment approval. Every line is matched on quantity, rate, and unit — and any variance against received quantities is flagged with the supporting receipt evidence. Disputes that used to surface during month-end reconciliation are caught at the bill-entry stage, before the payment cycle begins.</p>
              <ul>
                <li>3-way match: PO line ↔ GRN receipt ↔ vendor invoice line</li>
                <li>Quantity, rate, and unit-rate variance flagged automatically</li>
                <li>Approval blocked until vendor responds to flagged variances</li>
                <li>Tally / Zoho Books sync once bill is fully matched & approved</li>
              </ul>
            </div>
            <div className="mm-flow-mock">
              <div className="mm-bv">
                <div className="head"><div className="t">Vendor bill #INV-7724 · Sharma Steel · Jun 2024</div><span className="ct">2 VARIANCES</span></div>
                <div className="mm-3way">
                  <div className="col"><div className="l">PO Value</div><div className="v">₹2,48,000</div><div className="d">PO #2024-088</div></div>
                  <div className="col"><div className="l">GRN Received</div><div className="v">₹2,32,500</div><div className="d">3.75 MT actual</div></div>
                  <div className="col flag"><div className="l">Bill Claim</div><div className="v">₹2,48,000</div><div className="d">4.0 MT claimed</div></div>
                </div>
                <div className="mm-bv-rows">
                  <div className="mm-bv-row"><div className="nm">TMT Fe-500 · 16mm<span className="sub">Quantity</span></div><div className="num">4.0 MT</div><div className="num">3.75 MT</div><div className="num">4.0 MT</div><span className="stat var">Variance</span></div>
                  <div className="mm-bv-row"><div className="nm">TMT Fe-500 · 16mm<span className="sub">Unit rate</span></div><div className="num">₹62K</div><div className="num">₹62K</div><div className="num">₹64K</div><span className="stat var">Variance</span></div>
                  <div className="mm-bv-row"><div className="nm">Loading & freight<span className="sub">Per contract</span></div><div className="num">₹4,500</div><div className="num">₹4,500</div><div className="num">₹4,500</div><span className="stat match">Match</span></div>
                </div>
                <div className="mm-bv-foot">
                  <span className="ic">🛑</span>
                  <div className="desc"><b>Approval held</b> — ₹15,500 variance · 0.25 MT short receipt + ₹2K/MT rate excess · vendor notified</div>
                  <span className="tag">HOLD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark — 4 cards */}
      <section className="mm-section dark">
        <div className="container">
          <span className="mm-eyebrow">Why material tracking must be digital</span>
          <h2 className="mm-h2">Materials are the backbone of every project — and the least controlled cost head when managed manually</h2>
          <p className="mm-lede">When companies rely on paper-based logs, WhatsApp threads, or spreadsheets instead of a connected material system, four predictable failures show up on every site. Each one looks small individually — together they account for the largest preventable category of cost leakage in construction.</p>
          <div className="mm-probs">
            <div className="mm-prob"><div className="ic">📋</div><h4>Inaccurate stock records</h4><p>Without a structured inventory platform, manual entries lead to errors tracking cement, steel, aggregates and other high-value materials. Stock levels become unreliable across sites — site A reports a shortage while site B has the same material idle for three weeks. Physical counts at month-end always disagree with the spreadsheet.</p></div>
            <div className="mm-prob"><div className="ic">⏳</div><h4>Delayed procurement</h4><p>Without a structured indent workflow, material requests move informally between site and office. Approval delays stall procurement, causing idle labour, disrupted schedules, and last-minute emergency purchases at premium rates. The cement that should have been ordered on a 5-day cycle gets bought at a 2-day rush — at 8–12% higher price.</p></div>
            <div className="mm-prob"><div className="ic">🚨</div><h4>Material wastage & theft</h4><p>Without a tracking system, pilferage and misuse go unnoticed. Excess issuance, off-site removal, and quiet wastage stay invisible until a project P&amp;L variance surfaces them — by which time the damage is irreversible. Wastage silently increases project cost and erodes profitability without ever appearing on a single line item.</p></div>
            <div className="mm-prob"><div className="ic">🔌</div><h4>Disconnected procurement, site & accounts</h4><p>Without a connected platform, procurement teams, site engineers, and accounts work on disconnected data. The PO sits in one system, the GRN on a paper register, the bill in an email — reconciliation happens at month-end and disputes drag for weeks. Decisions get delayed because no two teams reference the same numbers.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="mm-section">
        <div className="container">
          <div className="mm-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"We were ordering material based on estimates from site engineers who had no visibility into what was already in stock. One site had excess cement sitting for three weeks while another raised an emergency purchase for the same material. Theft and wastage were invisible until we did a physical count at month end. ElevenSquare gave us a live inventory position across every site, updated the moment a delivery was received or an issue was recorded. We eliminated duplicate orders entirely in the first two months and our material wastage dropped by over 20 percent."</blockquote>
            <div className="mm-quote-ba">
              <div className="mm-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>Orders placed without checking existing stock · Same material sitting idle on one site while another bought it fresh · Wastage invisible until month-end physical count.</p>
              </div>
              <div className="mm-ba-arr">→</div>
              <div className="mm-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Live inventory across all sites updated on every receipt and issue · Duplicate orders eliminated · Material wastage reduced by 20%+ in two months.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">SI</div>
              <div className="who">
                <b>Mr. Sanjay Iyer, Founder</b>
                <span>Greenfield Constructions · Residential & Villa Projects · Coimbatore, Tamil Nadu</span>
              </div>
              <div className="stat">
                <div className="n">20%+</div>
                <div className="l">material wastage reduction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE — 4 cards */}
      <section className="mm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="mm-eyebrow">Why companies choose ElevenSquare</span>
          <h2 className="mm-h2">Four reasons material teams switch from spreadsheets to ElevenSquare</h2>
          <div className="mm-grid4">
            <div className="mm-why"><h4>Stop hidden material leakages</h4><p>Most construction losses happen silently — through over-ordering, untracked stock, or mismatched bills. The inventory tracking system ensures every request, delivery, and usage is recorded and auditable on the same timeline.</p></div>
            <div className="mm-why"><h4>Centralise material requests & approvals</h4><p>Unorganised requests cause delays and budget overruns. Approval-based workflows ensure every indent follows budget and authority rules — and the audit trail closes the loop on who approved what and when.</p></div>
            <div className="mm-why"><h4>Ensure vendor billing accuracy</h4><p>Vendor bills are often approved without matching against actual deliveries. ElevenSquare validates bills against received quantities, rates, and PO terms — preventing overbilling and disputes before payment is released.</p></div>
            <div className="mm-why"><h4>Real-time inventory visibility across sites</h4><p>Without a centralised system, site inventory remains invisible to management. ElevenSquare gives real-time visibility into stock levels, consumption patterns, and pending requirements — across every active project.</p></div>
          </div>
        </div>
      </section>

      {/* MODULES OVERVIEW — 5 icon cards */}
      <section className="mm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="mm-eyebrow">Modules overview</span>
          <h2 className="mm-h2">Everything material teams need — in one connected platform</h2>
          <div className="mm-modules">
            <div className="mm-mod"><div className="ic">📋</div><h5>Purchase orders</h5><p>Approval-based POs with audit trail · supplier collaboration · zero duplicates.</p></div>
            <div className="mm-mod"><div className="ic">📦</div><h5>Inventory tracking</h5><p>Live site-wise stock · GRN to issue trail · transfers logged with condition.</p></div>
            <div className="mm-mod"><div className="ic">📊</div><h5>Reports & analytics</h5><p>Stock value, wastage, vendor performance, and consumption per project / activity.</p></div>
            <div className="mm-mod"><div className="ic">📝</div><h5>Material requests</h5><p>Budget-linked indents · BOQ-mapped quantities · approval hierarchy enforced.</p></div>
            <div className="mm-mod"><div className="ic">🏭</div><h5>Warehouse management</h5><p>Central yards & site stores · bin / location tracking · batch & expiry management.</p></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="mm-final">
          <h3>Stop paying material bills nobody verified. Start running every site on live inventory.</h3>
          <p>Stop ordering blind, paying for receipts you can't prove, and discovering wastage at month end. ElevenSquare connects indents, POs, GRNs, inventory, and bills so every material rupee is auditable from the moment it is requested to the moment the vendor is paid — across every site, every project, every month.</p>
          <div className="mm-cta">
            <Link to="/contact" className="mm-btn primary">Book a free demo →</Link>
            <Link to="/pricing" className="mm-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="mm-eyebrow">FAQ</span>
          <h2 className="mm-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="mm-faqs">
            <details className="mm-faq"><summary>What is construction material management software?</summary><p>A digital platform that helps contractors and builders plan, track, and control materials across multiple sites. ElevenSquare's material management module simplifies everything from indent and inventory tracking to vendor billing and accounting integration — reducing wastage, delays, and over-procurement across the project portfolio.</p></details>
            <details className="mm-faq"><summary>How does ElevenSquare material management work?</summary><p>ElevenSquare offers a complete material management workflow with mobile and web access. Site teams raise material indents through the app, managers approve in real time, POs are generated digitally, GRNs update inventory automatically, and stock levels reflect across all locations. Bills are validated against receipts and synced with accounting systems like Tally and Zoho Books.</p></details>
            <details className="mm-faq"><summary>Why do construction companies need digital material tracking?</summary><p>Manual tracking leads to stock shortages, wastage, and uncontrolled costs. A digital tracking system gives real-time visibility into stock levels, consumption, and vendor deliveries — ensuring efficient procurement, budget control, and reduced material loss across every active project.</p></details>
            <details className="mm-faq"><summary>Does ElevenSquare provide BOQ-based material management?</summary><p>Yes. Material indents and consumption link directly to the project BOQ, enabling accurate planning and real-time budget-versus-actual tracking. This ensures procurement aligns with approved quantities and project cost estimates — and surfaces variance the moment it appears, not at month-end.</p></details>
            <details className="mm-faq"><summary>Can ElevenSquare integrate with accounting software for material billing?</summary><p>Yes. ElevenSquare syncs with Tally and Zoho Books, making it easy to reconcile vendor bills and project expenses. This eliminates manual entry errors and accelerates financial approvals — every approved bill flows to accounts with the matched PO and GRN attached.</p></details>
            <details className="mm-faq"><summary>How does ElevenSquare ensure data security for material management?</summary><p>ElevenSquare uses cloud hosting with data encryption and daily backups to protect sensitive information. Role-based access control ensures only authorised users can view or edit financial and inventory data — with full audit trails of every change.</p></details>
            <details className="mm-faq"><summary>Can I track materials across multiple construction sites?</summary><p>Yes. ElevenSquare provides a consolidated dashboard for inventory across all projects. This ensures centralised control for owners and enables efficient redistribution of materials between sites — preventing the common pattern of one site hiring what another site has sitting idle.</p></details>
            <details className="mm-faq"><summary>Does ElevenSquare help prevent material wastage and theft?</summary><p>Yes. With real-time material tracking and DPR-linked consumption records, ElevenSquare improves transparency and accountability. Issues are recorded against activities, transfers carry sender and receiver, and physical counts reconcile against the system trail — typical wastage drops 15–25% in the first quarter of structured tracking.</p></details>
            <details className="mm-faq"><summary>How does the 3-way bill validation work?</summary><p>Every vendor bill is matched against the originating PO and the GRN that recorded the actual receipt. Quantity, rate, and unit are checked line by line — variances are flagged with the supporting receipt evidence and approval is blocked until the vendor responds. Disputes that used to surface at month-end get caught at bill entry.</p></details>
            <details className="mm-faq"><summary>How quickly can ElevenSquare material management be implemented?</summary><p>Unlike traditional ERPs that take months, ElevenSquare can be implemented in just 1–2 weeks. The platform provides mobile and web access, making it easy for site supervisors to adopt without lengthy training. Most teams are running indents, POs, and GRNs through the system from week two.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
