import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './ProductionManagementPage.css';

export default function ProductionManagementPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="prd-page">
      <SiteHeader />

      {/* HERO */}
      <section className="prd-hero">
        <div className="container prd-hero-grid">
          <div>
            <span className="prd-pill"><span className="dot" /> Production Management</span>
            <h1 className="prd-h1">
              From mix definition to budget impact — <span className="accent">batch-level production control</span>
            </h1>
            <p className="prd-sub">
              Define approved mix proportions, record every batch at the point of production with
              actual inputs, and watch inventory and project cost update automatically — so material
              wastage and quality drift surface before the concrete sets, not at month-end.
            </p>
            <div className="prd-cta">
              <Link to="/contact" className="prd-btn primary">Book a free demo →</Link>
              <Link to="/pricing" className="prd-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="prd-batch">
            <div className="prd-batch-head">
              <div className="t">Active Batch · B-042 · M25 Concrete · Site 1</div>
              <span className="pill">IN PROGRESS</span>
            </div>
            <div className="prd-comp">
              <div className="prd-ring"><span>94%</span></div>
              <div className="lab">
                <b>Mix compliance</b>
                Batch enforced against M25 v2.1 recipe
                <div className="v">⚠ 1 minor variance — sand +2.3%</div>
              </div>
            </div>
            <div className="prd-mat-table">
              <div className="prd-mat-row head">
                <div>Material</div><div>Planned</div><div>Actual</div><div>Var.</div>
              </div>
              <div className="prd-mat-row"><div className="nm">🧱 Cement</div><div className="qty">320 kg</div><div className="qty">318 kg</div><div className="var ok">−0.6%</div></div>
              <div className="prd-mat-row"><div className="nm">🏺 Fine sand</div><div className="qty">640 kg</div><div className="qty">655 kg</div><div className="var warn">+2.3%</div></div>
              <div className="prd-mat-row"><div className="nm">🪨 Aggregate</div><div className="qty">1,280 kg</div><div className="qty">1,276 kg</div><div className="var ok">−0.3%</div></div>
              <div className="prd-mat-row"><div className="nm">💧 Water</div><div className="qty">160 L</div><div className="qty">161 L</div><div className="var ok">+0.6%</div></div>
            </div>
            <div className="prd-batch-foot">
              <div><div className="k">Batches today</div><div className="v">42 recorded</div></div>
              <div><div className="k">Inventory</div><div className="v">Auto-updated</div></div>
              <div><div className="k">Cost position</div><div className="v">Live</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="prd-trust">
        <div className="container">
          <div className="lbl">Trusted by production-driven contractors & batching plants</div>
          <div className="row">
            <span>CORNERSTONE BUILDCON</span>
            <span>L&amp;T CONSTRUCTION</span>
            <span>NCC LIMITED</span>
            <span>VASCON</span>
            <span>MEGHA ENGG.</span>
            <span>JMC PROJECTS</span>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="prd-section">
        <div className="container">
          <span className="prd-eyebrow">Built for in-house production teams</span>
          <h2 className="prd-h2">Where in-house production directly determines project quality and cost</h2>
          <p className="prd-lede">From infra firms running high-volume concrete batching to industrial contractors fabricating precast units — anywhere site-level material processing affects both quality and cost, ElevenSquare puts every batch under structured control with mix enforcement and real-time consumption tracking.</p>
          <div className="prd-verts">
            <div className="prd-vert"><div className="num">01</div><h3>Infra & EPC Companies</h3><p>Standardized mix definitions enforced at batch level for high-volume road, bridge, and civil concrete — consumption deviations surface before structurally compromised pours set.</p></div>
            <div className="prd-vert"><div className="num">02</div><h3>Industrial Contractors</h3><p>Batch records linked to specific project activities for precast and steel fabrication — every unit of raw material consumed traces directly to its cost head.</p></div>
            <div className="prd-vert"><div className="num">03</div><h3>Building Contractors</h3><p>Approved mix definitions and real-time batch recording for on-site concrete batching, mortar, and plaster — proportioning discipline replaces informal estimation.</p></div>
            <div className="prd-vert"><div className="num">04</div><h3>Precast & Batching Plants</h3><p>Plant-level batch recording with planned vs actual output and consumption per shift — automatic inventory updates at receiving project sites.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Mix library */}
      <section className="prd-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="prd-flow">
            <div>
              <span className="prd-eyebrow">Flow 01 · Approved mix library</span>
              <h3>Define and enforce mix proportions before the first batch is produced</h3>
              <p>Build a library of approved mix definitions in ElevenSquare for every production type the project requires — M10 through M30 concrete, mortar ratios, plaster mixes, fabrication specifications. Each definition specifies exact inputs per unit of output, acceptable tolerances, and approval authority. Production teams reference these definitions when initiating any batch — eliminating the proportion-by-memory drift that causes quality variation across crews.</p>
              <ul>
                <li>Approved mix definitions for all concrete grades, mortar, and plaster</li>
                <li>Exact proportions per unit of output with deviation tolerance</li>
                <li>Mix changes routed through approval with full version history</li>
                <li>Production teams initiate batches against approved recipes only</li>
              </ul>
            </div>
            <div className="prd-flow-mock">
              <div className="prd-mix">
                <div className="head"><div className="t">Mix Library · 12 recipes · v2.1 approved</div><span className="ct">8 ACTIVE</span></div>
                <div className="prd-mix-list">
                  <div className="prd-mix-item act"><div className="ic">M25</div><div className="nm">M25 Concrete Grade<span className="sub">1 : 1 : 2 · Slabs & beams · Site 1</span></div><div className="ver">v2.1</div><span className="badge appr">Active</span></div>
                  <div className="prd-mix-item"><div className="ic">M20</div><div className="nm">M20 Concrete Grade<span className="sub">1 : 1.5 : 3 · Columns · Site 1 & 2</span></div><div className="ver">v1.8</div><span className="badge appr">Approved</span></div>
                  <div className="prd-mix-item"><div className="ic">PL</div><div className="nm">External Plaster Mix<span className="sub">1 : 4 · Cement-sand · Walls</span></div><div className="ver">v1.2</div><span className="badge rev">Review</span></div>
                  <div className="prd-mix-item"><div className="ic">MR</div><div className="nm">Brickwork Mortar<span className="sub">1 : 6 · Masonry walls</span></div><div className="ver">v3.0</div><span className="badge appr">Approved</span></div>
                </div>
                <div className="prd-mix-detail">
                  <div className="t">M25 — INPUT PER 1 m³ OUTPUT · v2.1 APPROVED</div>
                  <div className="row"><span className="nm">Cement</span><span className="v">320 kg <small>±2%</small></span></div>
                  <div className="row"><span className="nm">Fine sand</span><span className="v">640 kg <small>±3%</small></span></div>
                  <div className="row"><span className="nm">Aggregate (20mm)</span><span className="v">1,280 kg <small>±2%</small></span></div>
                  <div className="row"><span className="nm">Water</span><span className="v">160 L <small>±1%</small></span></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Real-time batch deviation */}
          <div className="prd-flow flip">
            <div>
              <span className="prd-eyebrow">Flow 02 · Batch recording with deviation flagging</span>
              <h3>Catch consumption deviations at the batch — not at the weekly review</h3>
              <p>Production teams record each batch on the mobile app at the point of mixing — actual material inputs, output produced, mix definition referenced. ElevenSquare calculates the planned consumption for that output quantity, compares against actual entered, and flags deviations beyond tolerance immediately. The supervisor sees the variance while the run is still active, before the same proportioning error repeats across the next twenty batches.</p>
              <ul>
                <li>Mobile batch entry at the mixer — not from shift-end memory</li>
                <li>Auto-calculated planned vs actual consumption per batch</li>
                <li>Tolerance-breach deviations flagged in real time</li>
                <li>Investigation routed before the next batch begins</li>
              </ul>
            </div>
            <div className="prd-flow-mock">
              <div className="prd-dev">
                <div className="head"><div className="t">Batch B-038 · M25 Concrete · 14:22 · Site 1</div><span className="ct">DEVIATION FLAGGED</span></div>
                <div className="alert">
                  <div className="t">⚠ Cement consumption above tolerance</div>
                  <div className="desc">Planned 320 kg @ 1 m³ output. Actual 348 kg recorded at the mixer. Deviation +8.75% — outside ±2% tolerance for M25 v2.1.</div>
                  <div className="meta"><span>Crew: A-shift</span><span>Operator: Murugan R.</span><span>Investigate now</span></div>
                </div>
                <div className="compare-grid">
                  <div className="ccell"><div className="l">Planned</div><div className="v">320 kg</div><div className="sub">M25 v2.1 · ±2%</div></div>
                  <div className="ccell bad"><div className="l">Actual</div><div className="v">348 kg</div><div className="sub">+28 kg over</div></div>
                  <div className="ccell bad"><div className="l">Cost impact</div><div className="v">+₹196</div><div className="sub">per batch · ×42 = ₹8.2K</div></div>
                </div>
                <div className="actions">
                  <div className="ar"><span className="ic">🔔</span><div className="desc"><b>Site Engineer alerted</b> — Vikram K. notified at 14:22 to inspect proportion before B-039 is initiated</div></div>
                  <div className="ar"><span className="ic">🛑</span><div className="desc"><b>Next batch held</b> — B-039 cannot start until acknowledgment is recorded</div></div>
                  <div className="ar"><span className="ic">📊</span><div className="desc"><b>Deviation logged</b> for shift summary & wastage report — auto attaches to crew scorecard</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Inventory & cost auto-update */}
          <div className="prd-flow">
            <div>
              <span className="prd-eyebrow">Flow 03 · Auto inventory & project-cost linkage</span>
              <h3>Inventory deducts and project cost posts the moment the batch is recorded</h3>
              <p>Every batch ElevenSquare records automatically deducts consumed raw materials from site inventory and posts the corresponding cost to the project budget for the activity served. The storekeeper does not compile from batch sheets. Accounts does not wait for month-end. Procurement sees current stock against reorder points without manual updates. Project managers see live production cost while corrective action is still possible.</p>
              <ul>
                <li>Raw material stock deducted automatically on every batch save</li>
                <li>Production cost posts to project budget activity in real time</li>
                <li>Procurement reorder triggers fire from production-consumed thresholds</li>
                <li>Procurement & PM teams work from live data, no manual compilation</li>
              </ul>
            </div>
            <div className="prd-flow-mock">
              <div className="prd-inv">
                <div className="head"><div className="t">Inventory & Cost · Site 1 · Live</div><span className="ct">AUTO</span></div>
                <div className="prd-inv-row">
                  <div className="prd-inv-cell"><div className="l">Stock deducted</div><div className="v">−318 kg</div><div className="sub">▼ auto after B-044</div></div>
                  <div className="prd-inv-cell"><div className="l">Cost posted</div><div className="v">+₹12,400</div><div className="sub">▲ budget updated live</div></div>
                </div>
                <div className="prd-log-title">POST-PRODUCTION STOCK · 1 REORDER TRIGGERED</div>
                <div className="prd-stock-list">
                  <div className="prd-stock-row"><div className="nm">🧱 Cement (OPC 53)</div><div className="qty">196 bags</div><span className="badge ok">OK</span></div>
                  <div className="prd-stock-row warn"><div className="nm">🏺 Fine sand</div><div className="qty">3.2 brass</div><span className="badge re">▼ Reorder</span></div>
                  <div className="prd-stock-row"><div className="nm">🪨 Aggregate (20mm)</div><div className="qty">8.4 MT</div><span className="badge ok">OK</span></div>
                </div>
                <div className="prd-log-title">AUTO-UPDATE LOG · NO MANUAL STEPS</div>
                <div className="prd-log">
                  <div className="prd-log-row"><span className="ic">📦</span><div className="desc"><b>B-044</b> recorded — inventory deducted & cost posted</div><span className="ts">Now</span></div>
                  <div className="prd-log-row"><span className="ic">🚨</span><div className="desc"><b>Sand</b> below reorder point — procurement alerted</div><span className="ts">Now</span></div>
                  <div className="prd-log-row"><span className="ic">💰</span><div className="desc"><b>₹12,400</b> posted to Site 1 · Slab pour cost head</div><span className="ts">Now</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="prd-section dark">
        <div className="container">
          <span className="prd-eyebrow">Why production loses material & quality without a system</span>
          <h2 className="prd-h2">Most production failures are not caused by untrained crews — they are caused by systems that record nothing at the batch level</h2>
          <p className="prd-lede">When mix proportions exist in supervisors' heads, batch consumption is reconstructed at shift end from memory, and production cost reaches the budget only at month end — every step in the production chain becomes a control gap. The losses are quiet, recurring, and absorbed into the project as "site reality."</p>
          <div className="prd-probs">
            <div className="prd-prob"><h4>Inconsistent mixes producing variable quality</h4><p>An engineer using four bags of cement and a labourer using three-and-a-half produce structurally different concrete — both called M20. Variation compounds across dozens of batches before any quality issue becomes visible.</p></div>
            <div className="prd-prob"><h4>Batch recording from memory, not measurement</h4><p>Paper batch sheets completed at shift end reflect what the supervisor remembers about twelve hours of production. Consumption exceeding plan by 10–15% passes through as conforming until a stock count reveals the accumulated discrepancy.</p></div>
            <div className="prd-prob"><h4>Production consumption invisible to procurement</h4><p>Stock registers update only when storekeepers reconcile against batch sheets — periodically. In the gap, procurement teams reorder based on stock positions not yet reduced by material already consumed. Either deliveries arrive late or duplicate orders get placed.</p></div>
            <div className="prd-prob"><h4>Production cost disconnected until month end</h4><p>A concrete operation consuming 15% more cement per cubic metre than the BOQ rate budgeted runs for a full month before anyone with budget access knows. By the time the variance appears in the cost report, damage is already four weeks deep.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="prd-section">
        <div className="container">
          <span className="prd-eyebrow">How ElevenSquare production works</span>
          <h2 className="prd-h2">From approved mix to live budget impact — one connected production workflow</h2>
          <p className="prd-lede">Most production failures originate from the gap between where batches are mixed, where records are kept, and where costs are tracked. ElevenSquare closes all three gaps by connecting approved mix definitions, real-time batch recording, and automatic inventory and budget updates in one workflow.</p>
          <div className="prd-steps">
            <div className="prd-step"><h4>Define approved mixes</h4><p>Quality engineers create approved mix definitions in ElevenSquare for every production type before any batch is run — exact proportions, tolerances, approval authority captured.</p></div>
            <div className="prd-step"><h4>Record batches at point of mixing</h4><p>Production teams open the mobile app at the mixer — select activity & mix definition, enter actual inputs and output. Real-time entry replaces shift-end paper.</p></div>
            <div className="prd-step"><h4>Deviations surface immediately</h4><p>Tolerance breaches flag the supervisor and PM at the batch — material, planned vs actual, batch number — investigation happens before the next batch begins.</p></div>
            <div className="prd-step"><h4>Inventory & budget update automatically</h4><p>Raw material deducts from site stock. Production cost posts to the activity budget. Procurement and PM see live positions without anyone compiling the connection.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="prd-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="prd-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"Our batching was completely informal. The site engineer would estimate proportions by experience and record output at the end of the shift from memory. We had no idea how much raw material was actually going into each pour, and when structural defects appeared, we had nothing to trace back. ElevenSquare gave us approved mix definitions enforced at the batch level. Every production run now records actual inputs against planned proportions, and our material consumption links directly to the activity it served. We stopped estimating and started measuring."</blockquote>
            <div className="prd-quote-ba">
              <div className="prd-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>Batch proportions estimated from experience · Output recorded from memory at shift end · No material trace to activity · Defects with nothing to investigate.</p>
              </div>
              <div className="prd-ba-arr">→</div>
              <div className="prd-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Approved mix definitions enforced at batch level · Actual inputs recorded against plan · Every material unit traced to its project activity and cost head.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">DC</div>
              <div className="who">
                <b>Mr. Deepak Choudhary, Director</b>
                <span>Cornerstone Buildcon · Infrastructure & Civil Construction · Jodhpur, Rajasthan</span>
              </div>
              <div className="stat">
                <div className="n">100%</div>
                <div className="l">batches now reference approved mix</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES */}
      <section className="prd-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="prd-eyebrow">More production capabilities</span>
          <h2 className="prd-h2">Everything that strengthens production control across all active sites</h2>
          <p className="prd-lede">Beyond mix standardization, batch recording, and inventory integration, ElevenSquare provides production support tools that connect site production operations to quality management, procurement planning, and project financial reporting.</p>
          <div className="prd-grid6">
            <div className="prd-feat"><div className="ic">📊</div><h4>Shift-wise production summaries</h4><p>Total output and total consumption for each shift across all production points — consolidated view without manual compilation of individual batch records.</p></div>
            <div className="prd-feat"><div className="ic">📉</div><h4>Wastage detection & deviation reports</h4><p>Surface which batches, points, and crews show systematic over-consumption — targeted corrective action at the specific source generating the deviation.</p></div>
            <div className="prd-feat"><div className="ic">💰</div><h4>Production vs budget comparison</h4><p>Real-time consumed vs budgeted consumption per activity — early warning of cost overruns driven by production inefficiency before full budget is consumed.</p></div>
            <div className="prd-feat"><div className="ic">🌐</div><h4>Multi-site production tracking</h4><p>Output rates, consumption positions, and stock levels across all production points from one dashboard — no individual site reports requested.</p></div>
            <div className="prd-feat"><div className="ic">🔔</div><h4>Procurement trigger from consumption</h4><p>Reorder thresholds tied to production consumption rates — procurement fires automatically before stock reaches the level that would interrupt production.</p></div>
            <div className="prd-feat"><div className="ic">📁</div><h4>Production quality audit trail</h4><p>Every batch record showing mix used, inputs entered, output produced, deviations flagged — supports client quality reviews & structural certification.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section className="prd-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="prd-eyebrow">Practical guidance</span>
          <h2 className="prd-h2">4 tips to manage construction production more efficiently</h2>
          <div className="prd-tips">
            <div className="prd-tip"><span className="badge">TIP 01</span><h4>Define and approve mix proportions before the first batch is produced</h4><p>The most expensive failure happens in the first week — when the crew establishes informal proportioning habits that persist for the entire project. Define and circulate approved mix proportions before production begins. It costs nothing and prevents everything that inconsistent proportioning subsequently costs.</p></div>
            <div className="prd-tip"><span className="badge">TIP 02</span><h4>Record batch inputs at the point of mixing — not at the end of the shift</h4><p>A batch record created at shift end from supervisor recollection of twelve hours of production is reconstruction with an accuracy limit of memory. A record created at the mixer as each batch is prepared is a current measurement of what actually went into that specific batch. The accuracy difference is the difference between control and confirmation.</p></div>
            <div className="prd-tip"><span className="badge">TIP 03</span><h4>Investigate every deviation before the next batch begins</h4><p>A deviation investigated immediately can be traced to its source — a measurement error, a bag-count mistake, a proportioning habit differing from the recipe — and corrected before it repeats. A deviation reviewed at the weekly meeting has already repeated across every batch since the first occurrence.</p></div>
            <div className="prd-tip"><span className="badge">TIP 04</span><h4>Connect production consumption to project budget weekly</h4><p>Most production cost overruns are discovered at month-end reviews — when four weeks of over-consumption have already occurred. Reviewing weekly reduces the accumulation window from four weeks to one. A 15% cement overrun caught in week one is correctable. The same overrun caught at month end is already an unrecoverable budget loss.</p></div>
          </div>
        </div>
      </section>

      {/* STOP WHATSAPP */}
      <section className="prd-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="prd-stop">
            <div>
              <span className="prd-eyebrow">Why Excel & WhatsApp can't handle production</span>
              <h3>Excel records what someone enters. WhatsApp carries what someone sends. Neither can compare actual batch consumption against approved proportions in real time.</h3>
              <p>Excel batch sheets cannot enforce approved mix proportions at the point of production. A worker mixing the wrong proportion records whatever they used — the deviation from the approved mix is invisible unless someone separately checks the record against the definition.</p>
              <p style={{marginTop: 12}}>WhatsApp photos of production show that production happened but cannot record actual material inputs per batch, calculate planned vs actual variance, or update inventory and project cost positions automatically. Stock registers updated from batch-sheet summaries lag actual consumption by hours to days.</p>
            </div>
            <div className="prd-stop-mock">
              <h5>WHAT BREAKS WITH EXCEL & WHATSAPP</h5>
              <div className="prd-fail-list">
                <div className="prd-fail-row"><div className="ic">🧱</div><div><div className="nm">No mix enforcement at the mixer</div><div className="desc">Worker uses whatever proportion · deviation invisible</div></div><div className="tag">UNCONTROLLED</div></div>
                <div className="prd-fail-row"><div className="ic">📝</div><div><div className="nm">Shift-end records from memory</div><div className="desc">Twelve hours of batches reconstructed from recall</div></div><div className="tag">INACCURATE</div></div>
                <div className="prd-fail-row"><div className="ic">📦</div><div><div className="nm">Stock register lags consumption</div><div className="desc">Procurement reorders from stale positions</div></div><div className="tag">DELAYED</div></div>
                <div className="prd-fail-row"><div className="ic">📊</div><div><div className="nm">Cost reaches budget at month end</div><div className="desc">Four weeks of overrun before anyone sees it</div></div><div className="tag">TOO LATE</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="prd-final">
          <h3>Stop discovering material wastage and cost overruns after the concrete is already poured. Start managing with ElevenSquare.</h3>
          <p>Every batch produced without a documented mix reference, every shift-end record created from memory rather than measurement, and every production cost that reaches the project budget only at month end represents a production management gap ElevenSquare closes at the batch level from day one.</p>
          <div className="prd-cta" style={{justifyContent: 'center'}}>
            <Link to="/contact" className="prd-btn primary">Book a free demo →</Link>
            <Link to="/pricing" className="prd-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="prd-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="prd-eyebrow">FAQ</span>
          <h2 className="prd-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="prd-faqs">
            <details className="prd-faq"><summary>What is ElevenSquare construction production management software?</summary><p>A structured digital system for defining approved material mix proportions, recording batch production in real time with actual input and output quantities, comparing planned versus actual consumption at the batch level, automatically updating site inventory from production consumption, and connecting production material cost to project budgets as production occurs. It replaces paper batch sheets, memory-based shift-end records, and disconnected inventory and cost updates with one continuous workflow.</p></details>
            <details className="prd-faq"><summary>Which production types does it support?</summary><p>Any in-house construction production where material inputs are combined to produce an output at a defined proportion — concrete batching across all grades from M10 through M30, mortar and plaster mixing for masonry and finishing, in-house precast fabrication, structural steel production, and any other site-level material processing where approved mix proportions, batch-level consumption, and input vs output tracking are operationally relevant to quality control and material cost management.</p></details>
            <details className="prd-faq"><summary>How does it enforce approved material mix proportions on construction sites?</summary><p>By maintaining a library of approved mix definitions for every production type. Each definition specifies the exact inputs required per unit of output and the acceptable deviation tolerance. When a production team initiates a batch, they select the relevant mix definition so the approved proportions are the starting reference rather than an informal interpretation. Batch records reference the specific mix used, creating a documented link between approved proportion and actual production for every batch.</p></details>
            <details className="prd-faq"><summary>How does it detect material wastage in production?</summary><p>By comparing actual input consumption recorded per batch against the planned consumption calculated from the approved mix definition for the output produced. When actual consumption exceeds planned beyond tolerance, the system flags the specific batch — which material, how much was planned, how much was recorded — before the next batch begins. This batch-level real-time comparison surfaces systematic over-consumption that paper batch sheets recorded at shift end from supervisor memory are structurally incapable of detecting.</p></details>
            <details className="prd-faq"><summary>Does it update inventory automatically when a production batch is recorded?</summary><p>Yes. Every batch automatically deducts consumed raw materials from the site inventory at the time of recording — without a separate update entry from the storekeeper. Site stock reflects post-production consumption in real time so procurement makes reorder decisions from current positions rather than from registers not yet adjusted for consumption that occurred earlier the same day. Automatic deduction is what makes production-linked procurement planning practical at the volumes active sites generate.</p></details>
            <details className="prd-faq"><summary>Can it link production consumption to project budgets in real time?</summary><p>Yes. Every batch links to a specific project activity and BOQ cost head so material cost contributes to the project budget as production occurs rather than at month-end compilation. Project managers see current production cost against budgeted quantities for each activity without waiting for accounts to compile batch summaries. When an activity tracks above its budgeted material cost per unit of output, the overrun appears while corrective action is still available.</p></details>
            <details className="prd-faq"><summary>Is it suitable for concrete batching plants?</summary><p>Yes. Companies operating dedicated batching plants benefit from batch-level recording — every batch captures actual cement, aggregate, sand, and water against the approved concrete grade definition. Total plant output and consumption is visible across shifts. Plant inventory updates automatically. Output delivered to project sites updates the receiving site's inventory. The complete chain from raw material receipt at the plant to concrete placed at the site is traceable.</p></details>
            <details className="prd-faq"><summary>How quickly can a company start using ElevenSquare production management?</summary><p>Designed for rapid deployment without extended implementation. Configuration requires the approved mix definitions, the project activities linked to production, and the raw material categories — typically one to two days for a project with standard concrete grades and mortar mixes. Production teams begin recording batches through the mobile app from the first production day after configuration completes, without extended training because the interface is built for site-level users rather than software specialists.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
