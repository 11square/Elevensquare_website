import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './LabourManagementPage.css';

export default function LabourManagementPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="lbm-page">
      <SiteHeader />

      {/* HERO */}
      <section className="lbm-hero">
        <div className="container lbm-hero-grid">
          <div>
            <span className="lbm-pill"><span className="dot" /> Labour Management</span>
            <h1 className="lbm-h1">
              Replace manual registers with <span className="accent">GPS attendance, face recognition & auto wage calc</span>
            </h1>
            <p className="lbm-sub">
              Capture geo-tagged, biometric attendance from every site, link each worker to the
              activity they are deployed on, validate contractor bills against verified data, and
              calculate wages automatically — so every labour payment rests on an independent record
              before any rupee leaves the company.
            </p>
            <div className="lbm-cta">
              <Link to="/contact" className="lbm-btn primary">Book a free demo →</Link>
              <Link to="/pricing" className="lbm-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="lbm-checkin">
            <div className="lbm-checkin-head">
              <div className="t">Live · Site 1 · Block A · Geo-verified</div>
              <span className="pill">FACE MATCHED ✓</span>
            </div>
            <div className="lbm-face">
              <div className="av">SK</div>
              <div className="lab">
                <b>Suresh Kumar — Mason</b>
                Punch In · 07:14 · Lat 12.9716, Lng 77.5946
                <div className="meta"><span>GPS verified</span><span>Face matched</span><span>RL Contractor</span></div>
              </div>
            </div>
            <div className="lbm-checkin-stats">
              <div><div className="n">18</div><div className="l">Present</div></div>
              <div><div className="n">2</div><div className="l">Absent</div></div>
              <div><div className="n">0</div><div className="l">Proxy</div></div>
              <div><div className="n">Auto</div><div className="l">Payroll</div></div>
            </div>
            <div className="lbm-punch-title">TODAY'S PUNCH LOG · 20 WORKERS</div>
            <div className="lbm-punch-list">
              <div className="lbm-punch-row"><div className="ic">SK</div><div className="nm">Suresh K.</div><div className="ts">07:14</div><span className="tag in">In</span></div>
              <div className="lbm-punch-row"><div className="ic">RM</div><div className="nm">Rajan M.</div><div className="ts">07:28</div><span className="tag in">In</span></div>
              <div className="lbm-punch-row"><div className="ic">VP</div><div className="nm">Vikram P.</div><div className="ts">07:02</div><span className="tag in">In</span></div>
              <div className="lbm-punch-row"><div className="ic">AD</div><div className="nm">Ahmed D.</div><div className="ts">—:—</div><span className="tag abs">Absent</span></div>
              <div className="lbm-punch-row"><div className="ic">PS</div><div className="nm">Priya S.</div><div className="ts">16:30</div><span className="tag out">Out</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="lbm-trust">
        <div className="container">
          <div className="lbl">Trusted by contractors, developers & EPC firms managing multi-site workforces</div>
          <div className="row">
            <span>VISTARA CONSTRUCTION</span>
            <span>SHAPOORJI PALLONJI</span>
            <span>L&amp;T CONSTRUCTION</span>
            <span>NCC LIMITED</span>
            <span>JMC PROJECTS</span>
            <span>BRIGADE GROUP</span>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="lbm-section">
        <div className="container">
          <span className="lbm-eyebrow">Built for large, mobile workforces across multiple sites</span>
          <h2 className="lbm-h2">Where verified attendance, productivity, and contractor accountability decide labour profitability</h2>
          <p className="lbm-lede">From contractors paying multiple labour suppliers across active sites to EPC firms reconciling hundreds of workers — anywhere wages are calculated from registers nobody cross-checked, ElevenSquare puts every check-in under GPS and biometric verification before any payment is approved.</p>
          <div className="lbm-verts">
            <div className="lbm-vert"><div className="num">01</div><h3>Contractors & Developers</h3><p>Manual registers let ghost workers and inflated headcounts pass into payroll. ElevenSquare gives GPS-verified, face-confirmed attendance across sites — so every wage payment rests on a record the site team generated at check-in, not after the fact.</p></div>
            <div className="lbm-vert"><div className="num">02</div><h3>Infra & EPC Companies</h3><p>At scale, manual headcount verification across hundreds of workers and multiple contractors is impossible. Get centralized attendance visibility per contractor, per zone, and per work package from one platform — overpayment caught before it accumulates.</p></div>
            <div className="lbm-vert"><div className="num">03</div><h3>Interior & Fit-Out Firms</h3><p>On tight-margin, short-cycle projects, a few unverified attendance days erase project profitability. Workers move between sites frequently — site presence is verified at the moment of check-in, with payment records maintained per project for clean cost allocation.</p></div>
            <div className="lbm-vert"><div className="num">04</div><h3>Industrial Project Teams</h3><p>BOCW compliance and statutory contract labour records must be accurate and available on demand for government audits. Maintain digital attendance with timestamps, GPS proof, and contractor linkage without a separate documentation exercise at inspection time.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Productivity by activity */}
      <section className="lbm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="lbm-flow">
            <div>
              <span className="lbm-eyebrow">Flow 01 · Activity-linked productivity</span>
              <h3>Track productivity per activity, crew, and project — not just headcount</h3>
              <p>Each worker's attendance links to the site activity they are deployed on, and supervisors record output alongside presence. Managers see not just how many workers were on site but what those workers accomplished against the planned productivity rate. Activities consuming more labour days than budgeted surface during execution — not after the project closes.</p>
              <ul>
                <li>Workers assigned to activities at shift start, output recorded against plan</li>
                <li>Cost per unit of output calculated per activity from verified attendance</li>
                <li>Activities over-consuming labour days flagged while correction is possible</li>
                <li>Trade-wise productivity benchmarks build for future labour estimating</li>
              </ul>
            </div>
            <div className="lbm-flow-mock">
              <div className="lbm-prod">
                <div className="head"><div className="t">Productivity vs plan · Site 1 · Today</div><span className="ct">4 ACTIVITIES</span></div>
                <div className="lbm-prod-rows">
                  <div className="lbm-prod-row">
                    <div className="top"><div className="nm">Slab rebar — Floor 3 <small>SK · 6 masons</small></div><div className="pct high">92%</div></div>
                    <div className="lbm-bar"><span style={{width: '92%'}} /></div>
                    <div className="ctx"><span>Plan: 2.4 t/day</span><span>Actual: 2.2 t</span><span>Cost ₹312/t</span></div>
                  </div>
                  <div className="lbm-prod-row">
                    <div className="top"><div className="nm">Plaster — Block B <small>RM · 4 masons</small></div><div className="pct high">78%</div></div>
                    <div className="lbm-bar"><span style={{width: '78%'}} /></div>
                    <div className="ctx"><span>Plan: 320 m²</span><span>Actual: 250 m²</span><span>Cost ₹68/m²</span></div>
                  </div>
                  <div className="lbm-prod-row">
                    <div className="top"><div className="nm">Brickwork — Tower 2 <small>VP · 5 masons</small></div><div className="pct mid">65%</div></div>
                    <div className="lbm-bar"><span className="warn" style={{width: '65%'}} /></div>
                    <div className="ctx"><span>Plan: 1,200 nos</span><span>Actual: 780</span><span>Cost ₹14/no</span></div>
                  </div>
                  <div className="lbm-prod-row">
                    <div className="top"><div className="nm">MEP rough-in — Block A <small>PS · 5 helpers</small></div><div className="pct low">44%</div></div>
                    <div className="lbm-bar"><span className="bad" style={{width: '44%'}} /></div>
                    <div className="ctx"><span>Plan: 18 points</span><span>Actual: 8</span><span>Investigate ⚠</span></div>
                  </div>
                </div>
                <div className="lbm-prod-foot"><span>Avg output per worker-day</span><b>0.91 of plan</b></div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Contractor bill validation */}
          <div className="lbm-flow flip">
            <div>
              <span className="lbm-eyebrow">Flow 02 · Contractor bill validation</span>
              <h3>Validate contractor bills against system-recorded attendance — not contractor timesheets</h3>
              <p>When labour contractors submit bills, the claimed worker-days are compared against the independently recorded check-in data for that period. Days where a contractor claims presence but no verified GPS check-in exists are flagged before the bill reaches payment approval. Contractors are paid for verified attendance only — the supply-side pressure to "approve and move on" no longer overrides the company's own data.</p>
              <ul>
                <li>Separate attendance & payment ledger maintained per contractor</li>
                <li>Claimed vs verified worker-days flagged before bill approval</li>
                <li>Contractor performance builds as a trackable record across cycles</li>
                <li>Supply, attendance accuracy & billing consistency all on one scorecard</li>
              </ul>
            </div>
            <div className="lbm-flow-mock">
              <div className="lbm-bill">
                <div className="head"><div className="t">RL Rajan Labour Contractors · Bill #RLC-042 · Aug</div><span className="ct">DISCREPANCY FOUND</span></div>
                <div className="alert">
                  <div className="t">⚠ 47 worker-days claimed without verified check-in</div>
                  <div className="desc">Contractor claims 540 worker-days for August at Site 1. ElevenSquare records 493 GPS-verified check-ins for the same period. Difference: 47 days · ₹14,100 at ₹300/day. Bill held pending contractor reconciliation.</div>
                </div>
                <div className="compare-grid">
                  <div className="ccell"><div className="l">Claimed</div><div className="v">540</div><div className="sub">worker-days</div></div>
                  <div className="ccell ok"><div className="l">Verified</div><div className="v">493</div><div className="sub">GPS check-ins</div></div>
                  <div className="ccell bad"><div className="l">Variance</div><div className="v">−47</div><div className="sub">−₹14,100</div></div>
                </div>
                <div className="actions">
                  <div className="ar"><span className="ic">🔍</span><div className="desc"><b>47 days flagged</b> — specific worker-IDs and dates listed for contractor reconciliation</div></div>
                  <div className="ar"><span className="ic">⛔</span><div className="desc"><b>Bill on hold</b> — payment approval blocked until reconciliation closes</div></div>
                  <div className="ar"><span className="ic">📊</span><div className="desc"><b>Contractor scorecard</b> updated — 91.3% billing accuracy this period</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Auto wage calculation */}
          <div className="lbm-flow">
            <div>
              <span className="lbm-eyebrow">Flow 03 · Automated wage calculation</span>
              <h3>Wages calculate automatically from verified attendance — no manual reconciliation</h3>
              <p>ElevenSquare applies configured daily rates, overtime rules, and advance deductions to each worker's verified attendance record and generates wages automatically. No manual calculation, no separate reconciliation, no disputes from records the worker and contractor cannot agree on. Payment summaries are generated per worker, per contractor, and per project with a full calculation trail visible to anyone with audit access.</p>
              <ul>
                <li>Daily rates, OT multipliers, advance balances applied automatically</li>
                <li>Per-worker, per-contractor, per-project payment summaries</li>
                <li>Full calculation trail — every entry traceable to a specific check-in</li>
                <li>Disputes resolved against the same record that produced the wage</li>
              </ul>
            </div>
            <div className="lbm-flow-mock">
              <div className="lbm-pay">
                <div className="head"><div className="t">Payroll · This week · 20 workers</div><span className="ct">AUTO-CALCULATED</span></div>
                <div className="total">
                  <div className="l">Total wages this week</div>
                  <div className="v">₹2,18,400</div>
                  <div className="sub">From 138 GPS-verified check-ins · Zero manual entry</div>
                </div>
                <div className="breakdown">
                  <div className="br-row"><div className="nm">Masons (6)<small>@ ₹520/day · 36 days verified</small></div><div className="amt">₹18,720</div><span className="badge">Auto</span></div>
                  <div className="br-row"><div className="nm">Carpenters (4)<small>@ ₹580/day · 24 days verified</small></div><div className="amt">₹13,920</div><span className="badge">Auto</span></div>
                  <div className="br-row"><div className="nm">Helpers (10)<small>@ ₹380/day · 60 days verified</small></div><div className="amt">₹22,800</div><span className="badge">Auto</span></div>
                  <div className="br-row"><div className="nm">Overtime (8 entries)<small>1.5× · auto from check-out times</small></div><div className="amt">₹4,260</div><span className="badge">Auto</span></div>
                </div>
                <div className="shield"><span className="ic">🛡️</span><span>No manual entry · Zero overbilling · Full audit trail</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="lbm-section dark">
        <div className="container">
          <span className="lbm-eyebrow">Why labour costs exceed budget without verified tracking</span>
          <h2 className="lbm-h2">Most labour leakage comes from attendance never verified, productivity never measured, and bills never cross-checked</h2>
          <p className="lbm-lede">Labour cost overruns are rarely caused by wage rate increases or workforce shortages. The leakage comes from registers maintained from supervisor memory, contractor timesheets accepted on trust, and wage calculations done in Excel by someone juggling four contractors and 150 workers. Each gap is small individually — collectively they erase margin.</p>
          <div className="lbm-probs">
            <div className="lbm-prob"><h4>Ghost workers & inflated attendance</h4><p>Manual registers maintained from supervisor memory or contractor verbal reports include workers who left early, never arrived, or exist only on paper. On busy sites, contractor-supplied bills routinely overstate actual attendance by 10–20% — and the company has no independent record to dispute.</p></div>
            <div className="lbm-prob"><h4>No visibility into labour productivity</h4><p>Attendance data tells you how many workers were on site. It says nothing about what they produced. Without linking attendance to activity and output, labour cost per unit cannot be calculated, the project account shows a total with no breakdown, and the next project's budget is built from the same guesses.</p></div>
            <div className="lbm-prob"><h4>Bills approved without independent verification</h4><p>Labour contractors submit timesheets and request payment. Without an independent attendance record, the only counter-evidence is the site register the contractor typically influenced. Payments get approved because refusing them without documented evidence creates supply problems on an active site.</p></div>
            <div className="lbm-prob"><h4>Wage disputes from manual errors</h4><p>Calculating wages for 150 workers across four contractors with different rates, advance balances, and overtime rules manually in Excel will produce errors. The question is not whether errors exist but whether they favour the company or the contractor — and resolving disputes requires tracing through registers that rarely agree.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="lbm-section">
        <div className="container">
          <span className="lbm-eyebrow">How ElevenSquare labour works</span>
          <h2 className="lbm-h2">From site check-in to wage payment — one verified labour workflow</h2>
          <p className="lbm-lede">Labour management failures happen at predictable points — when attendance is recorded without verification, when productivity is never measured, and when wage calculations happen manually from records nobody cross-checked. ElevenSquare addresses each of these gaps in sequence, on a single platform.</p>
          <div className="lbm-steps">
            <div className="lbm-step"><h4>Workers register & check in with verified digital attendance</h4><p>Each worker enrolled with personal details, contractor linkage, trade category, and face enrollment. Every check-in requires face match plus GPS confirmation — entries cannot be backdated, performed remotely, or done by another person.</p></div>
            <div className="lbm-step"><h4>Supervisors link attendance to activities & record output</h4><p>As workers check in, supervisors assign them to the day's activities and record completed work alongside manpower present — converting headcount into productivity: output per worker per activity against the planned rate.</p></div>
            <div className="lbm-step"><h4>Contractor bills validated against system attendance before payment</h4><p>When contractors submit bills, claimed worker-days are compared in ElevenSquare against independently recorded check-in data. Days claimed without verified check-in flag before payment — contractors are paid for verified attendance only.</p></div>
            <div className="lbm-step"><h4>Wages calculated automatically & payment summaries generated</h4><p>Configured rates, OT rules, and advance deductions apply to each worker's verified record automatically. Per-worker, per-contractor, per-project summaries produced with full calculation trail. Disputes resolved against the same record.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="lbm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="lbm-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"We were running attendance on paper registers across three sites. Our labour contractor would submit a headcount at month end and we had no way to verify it against what actually happened on site. We were paying for workers who may not have shown up. ElevenSquare's GPS-based attendance with face recognition stopped proxy entries completely. We now see daily attendance per site in real time, wages calculate automatically from verified records, and our monthly labour billing disputes have dropped to zero."</blockquote>
            <div className="lbm-quote-ba">
              <div className="lbm-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>Paper registers across 3 sites · Contractor headcount unverifiable · Paying for ghost workers · Monthly billing disputes a recurring exercise.</p>
              </div>
              <div className="lbm-ba-arr">→</div>
              <div className="lbm-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>GPS + face recognition attendance · Real-time daily headcount per site · Auto wage calculation from verified records · Zero billing disputes.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">HM</div>
              <div className="who">
                <b>Mr. Harish Menon, Managing Director</b>
                <span>Vistara Construction Group · Residential & Commercial Projects · Kochi, Kerala</span>
              </div>
              <div className="stat">
                <div className="n">Zero</div>
                <div className="l">labour billing disputes since switching</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES */}
      <section className="lbm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="lbm-eyebrow">More labour management capabilities</span>
          <h2 className="lbm-h2">Everything that strengthens workforce visibility, compliance, and project labour cost analysis</h2>
          <p className="lbm-lede">Beyond verified attendance, productivity tracking, and wage automation, ElevenSquare provides workforce tools that connect site labour operations to compliance reporting, project P&L, and contractor performance management.</p>
          <div className="lbm-grid6">
            <div className="lbm-feat"><div className="ic">💵</div><h4>Advance & deduction management</h4><p>Track cash advances paid to workers and contractors with deduction schedules applied automatically to subsequent wage calculations. Advance balances visible at payment time — no duplicate payments, net wages reflect actual entitlements.</p></div>
            <div className="lbm-feat"><div className="ic">👷</div><h4>Trade-wise headcount reporting</h4><p>Daily headcounts broken down by mason, carpenter, electrician, plumber, helper. Trade-wise data helps PMs verify the right skill mix is on site for the day's planned activities before execution begins.</p></div>
            <div className="lbm-feat"><div className="ic">📋</div><h4>BOCW & statutory compliance records</h4><p>Digital records of worker registration, contractor details, and attendance in formats required for BOCW compliance and contract-labour reporting — accessible on demand for government audits without manual register compilation.</p></div>
            <div className="lbm-feat"><div className="ic">📊</div><h4>Labour cost per project reporting</h4><p>Project-level labour cost reports showing total worker-days consumed, wages paid per trade, and contractor-wise summaries — supports project P&L analysis and gives estimators verified productivity benchmarks for future budgeting.</p></div>
            <div className="lbm-feat"><div className="ic">🌐</div><h4>Multi-site labour dashboard</h4><p>Attendance, headcounts, and labour cost data across all active sites from one consolidated dashboard. Identify attendance anomalies, productivity shortfalls, or contractor billing discrepancies without requesting individual site reports.</p></div>
            <div className="lbm-feat"><div className="ic">⏰</div><h4>Overtime & shift management</h4><p>Configure OT rules and shift schedules per project or contractor, with rate multipliers applied automatically from check-in/out records. Overtime calculations are traceable to the specific entries that triggered them.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section className="lbm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="lbm-eyebrow">Practical guidance</span>
          <h2 className="lbm-h2">4 tips to manage construction labour more efficiently</h2>
          <div className="lbm-tips">
            <div className="lbm-tip"><span className="badge">TIP 01</span><h4>Enforce check-in before work begins, not at the end of the day</h4><p>Batch attendance entry at day end defeats the entire purpose of GPS verification — it reintroduces the same manual recording step the system was adopted to eliminate. Train supervisors to treat the morning check-in as a non-negotiable site entry requirement. A worker without a confirmed check-in before work starts should not be assigned to site activities until the record is confirmed.</p></div>
            <div className="lbm-tip"><span className="badge">TIP 02</span><h4>Compare contractor-claimed attendance against records weekly</h4><p>Weekly reconciliation takes one hour and involves seven days of data while anomalies are still fresh. The same reconciliation at month-end bill time involves 30 days of data, explained anomalies, and a contractor ready with supporting paperwork. Make the weekly attendance review a fixed process assigned to a specific person.</p></div>
            <div className="lbm-tip"><span className="badge">TIP 03</span><h4>Link every worker to an activity, not just to a site</h4><p>Attendance at site level is headcount. Attendance linked to a specific activity — rebar on Floor 3, plastering in Block B — tells management what those workers produced and what it cost per unit. The extra step takes a supervisor two minutes at shift start and is the only basis for building accurate future labour estimates.</p></div>
            <div className="lbm-tip"><span className="badge">TIP 04</span><h4>Review productivity reports before monthly payroll is processed</h4><p>Reviewing productivity data before payroll approval forces investigation while the data is actionable. A plastering crew that consumed 40% more labour days than budgeted is a question that should be answered before wages are paid, not after — and this review occasionally catches attendance entries that need correction before wages are calculated.</p></div>
          </div>
        </div>
      </section>

      {/* STOP WHATSAPP */}
      <section className="lbm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="lbm-stop">
            <div>
              <span className="lbm-eyebrow">Why Excel & manual registers can't verify labour</span>
              <h3>A register records what a supervisor writes. A spreadsheet calculates what someone enters. Neither confirms a worker was physically present on site.</h3>
              <p>A manual register has no way to confirm a worker actually arrived. The same person whose claim is being disputed is the one who filled it. An Excel attendance sheet is data entry, not verification — there is no GPS stamp, no face match, and no way to detect a worker claimed on two contractor bills at once.</p>
              <p style={{marginTop: 12}}>Attendance without activity linkage is just headcount. Knowing 30 masons were present on Tuesday says nothing about what they built or what it cost per unit. And manual wage calculation across 150 workers, four contractors, and multiple advance balances will contain errors. The only question is whether they favour the company or the contractor.</p>
            </div>
            <div className="lbm-stop-mock">
              <h5>WHAT BREAKS WITH PAPER & EXCEL</h5>
              <div className="lbm-fail-list">
                <div className="lbm-fail-row"><div className="ic">👻</div><div><div className="nm">No identity verification</div><div className="desc">Proxy entries pass · ghost workers paid</div></div><div className="tag">UNVERIFIED</div></div>
                <div className="lbm-fail-row"><div className="ic">📍</div><div><div className="nm">No location proof</div><div className="desc">No GPS stamp · check-in could be from anywhere</div></div><div className="tag">UNCONFIRMED</div></div>
                <div className="lbm-fail-row"><div className="ic">📑</div><div><div className="nm">Bills accepted on trust</div><div className="desc">Contractor timesheets the only record</div></div><div className="tag">RISKY</div></div>
                <div className="lbm-fail-row"><div className="ic">🧮</div><div><div className="nm">Manual wage errors</div><div className="desc">150 workers × 4 contractors in Excel</div></div><div className="tag">ERROR-PRONE</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="lbm-final">
          <h3>Stop paying for labour that was never verified on site. Start tracking with ElevenSquare.</h3>
          <p>Every construction company using manual attendance registers is paying for some workers who were not there. The figure varies by site and contractor — but it is never zero. ElevenSquare gives every worker a GPS-verified, face-confirmed check-in that creates an independent attendance record before any wage is calculated or contractor bill approved.</p>
          <div className="lbm-cta" style={{justifyContent: 'center'}}>
            <Link to="/contact" className="lbm-btn primary">Book a free demo →</Link>
            <Link to="/pricing" className="lbm-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="lbm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="lbm-eyebrow">FAQ</span>
          <h2 className="lbm-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="lbm-faqs">
            <details className="lbm-faq"><summary>What is ElevenSquare construction labour management software?</summary><p>A digital workforce tracking platform built for contractors, developers, and EPC firms to capture GPS and face-verified attendance, track labour productivity against site activities, manage multiple labour contractors, and calculate wages automatically from verified records. It replaces manual attendance registers and contractor-submitted timesheets with an independent digital attendance record that management can reference when validating contractor bills and approving wage payments across all active projects and sites.</p></details>
            <details className="lbm-faq"><summary>How does GPS-based attendance prevent ghost workers on construction sites?</summary><p>GPS-based attendance requires each worker to check in from the physical site location before attendance is recorded. The system captures GPS coordinates at the moment of check-in, confirming that the worker is within the site boundary rather than checking in remotely or through a supervisor entering batch data later. Face recognition adds biometric identity confirmation so proxy attendance — one worker checking in for another — is detected and blocked. The combination of location verification and identity confirmation creates an attendance record that reflects physical site presence rather than a register entry.</p></details>
            <details className="lbm-faq"><summary>How does face recognition work in ElevenSquare labour attendance?</summary><p>Workers are enrolled with a face scan during registration. Every subsequent check-in requires a face match against the enrolled record before attendance is confirmed. The system compares the real-time image captured at check-in against the stored enrollment photo and confirms identity before marking the worker present. This biometric step prevents proxy attendance where a worker checks in for an absent colleague. Face recognition works alongside GPS verification — both location and identity must be confirmed for an attendance entry to be accepted as valid.</p></details>
            <details className="lbm-faq"><summary>Can ElevenSquare track labour productivity by activity and not just headcount?</summary><p>Yes. ElevenSquare links each worker's attendance to the site activity they are assigned to for that shift — concrete pouring, masonry, plastering, MEP work, or any activity configured for the project. Supervisors record the output completed for each activity alongside the manpower deployed, allowing the system to calculate productivity metrics like output per worker-day for each task. Project managers compare actual productivity rates against planned benchmarks, identify activities running below expected output, and make resource allocation decisions based on verified performance data rather than supervisor estimates.</p></details>
            <details className="lbm-faq"><summary>How does ElevenSquare validate labour contractor bills before payment?</summary><p>When a labour contractor submits a bill claiming a certain number of worker-days for the billing period, ElevenSquare compares the claimed attendance against the system's independently recorded check-in data for each worker during that period. Days where the contractor claims a worker as present but ElevenSquare has no verified GPS check-in are flagged as discrepancies before the bill reaches payment approval. Contractors receive payment only for attendance that the system independently confirmed — removing the need to accept contractor timesheets on trust.</p></details>
            <details className="lbm-faq"><summary>Can ElevenSquare manage multiple labour contractors across different projects?</summary><p>Yes. ElevenSquare maintains a separate profile for each labour contractor — worker roster, trade-wise rates, daily deployment records, advance payment history, and billing ledger — all linked to the specific projects and sites where that contractor supplies workers. Management views contractor-wise attendance, productivity, and payment data across all active projects from one dashboard. Contractor performance builds up as a trackable record over time, giving objective data on supply reliability, attendance accuracy, and billing consistency that informs contractor retention and rate negotiation decisions on future projects.</p></details>
            <details className="lbm-faq"><summary>How does ElevenSquare calculate wages automatically from attendance data?</summary><p>ElevenSquare calculates wages by applying the configured daily rate for each worker's trade category to their verified attendance record for the billing period — accounting for full days, half days, overtime hours, and any deductions for advances already paid. The calculation runs automatically from the attendance data without manual input from a payroll team. Payment summaries are generated per worker, per contractor, and per project, showing gross wages, all deductions, and net amounts due. The calculation trail is visible for each worker, showing exactly which attendance entries and which rates produced the final figure.</p></details>
            <details className="lbm-faq"><summary>Does ElevenSquare support BOCW compliance and statutory labour record keeping?</summary><p>Yes. ElevenSquare maintains digital records of worker registration, contractor details, daily attendance with timestamps and GPS proof, and payment history in formats that support BOCW compliance and contract labour statutory reporting requirements. These records are accessible on demand for government audits without requiring manual compilation from site registers — which are typically incomplete, inconsistently formatted, and difficult to produce quickly when an inspection occurs. Digital records maintained continuously through normal attendance operations are inherently more audit-ready than registers compiled retrospectively.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
