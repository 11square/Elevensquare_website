import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './AssetEquipmentPage.css';

export default function AssetEquipmentPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="aem-page">
      <SiteHeader />

      {/* HERO */}
      <section className="aem-hero">
        <div className="container aem-hero-grid">
          <div>
            <span className="aem-pill"><span className="dot" /> Asset & Equipment Management</span>
            <h1 className="aem-h1">
              Track every asset, every hour, <span className="accent">across every site.</span>
            </h1>
            <p className="aem-sub">
              Construction companies lose money on equipment from two directions at once — owned
              assets sitting idle at finished sites while the same machines are hired from outside
              on active ones, and hired equipment bills arriving for hours the machine was never
              running. ElevenSquare tracks every asset across all sites, logs usage hours and fuel
              against projects, and verifies hired-equipment invoices before a single payment is approved.
            </p>
            <div className="aem-cta">
              <Link to="/contact" className="aem-btn primary">Book a free demo →</Link>
              <Link to="/pricing" className="aem-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="aem-board">
            <div className="aem-board-head">
              <div className="t">Live fleet · 4 sites · Owned + Hired</div>
              <span className="s">12 ACTIVE · ₹7.6L/MO</span>
            </div>
            <div className="aem-stats">
              <div className="stat"><div className="n">88%</div><div className="l">Avg utilisation</div></div>
              <div className="stat"><div className="n">₹7.6L</div><div className="l">Monthly cost</div></div>
              <div className="stat"><div className="n">0</div><div className="l">Unaccounted hrs</div></div>
            </div>
            <div className="aem-fleet">
              <div className="aem-fleet-row">
                <div className="ic">🚜</div>
                <div className="nm">JCB 3DX Backhoe<span className="sub">Site 1 · Rajan K. · Owned · ₹18,400/day</span></div>
                <div className="util"><div className="v">88%</div><div className="l">Util</div></div>
                <span className="badge ok">Active</span>
              </div>
              <div className="aem-fleet-row">
                <div className="ic">🏗</div>
                <div className="nm">Tower Crane TC-48<span className="sub">Site 2 · Ahmed D. · Owned · ₹32,000/day</span></div>
                <div className="util"><div className="v">92%</div><div className="l">Util</div></div>
                <span className="badge ok">Active</span>
              </div>
              <div className="aem-fleet-row">
                <div className="ic">🚛</div>
                <div className="nm">Tipper Truck TN-04<span className="sub">Site 1 · Suresh M. · Hired · Due Jun 28</span></div>
                <div className="util"><div className="v">31%</div><div className="l">Util</div></div>
                <span className="badge idle">Idle</span>
              </div>
              <div className="aem-fleet-row">
                <div className="ic">🪚</div>
                <div className="nm">Concrete Pump CP-22<span className="sub">Site 3 · 248 hrs since service</span></div>
                <div className="util"><div className="v">72%</div><div className="l">Util</div></div>
                <span className="badge maint">Service due</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="aem-trust">
        <div className="container">
          <div className="lbl">Built for companies operating heavy fleets across multiple sites & project types</div>
          <div className="row">
            <span>LANDMARK INFRA</span>
            <span>L&amp;T CONSTRUCTION</span>
            <span>NCC LIMITED</span>
            <span>SHAPOORJI PALLONJI</span>
            <span>DILIP BUILDCON</span>
            <span>JKUMAR INFRA</span>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="aem-section">
        <div className="container">
          <span className="aem-eyebrow">Built for construction teams managing equipment across multiple sites</span>
          <h2 className="aem-h2">Every company that operates owned assets, hires machinery, and needs verified usage before approving costs</h2>
          <p className="aem-lede">From infra firms running heavy fleets across long-duration projects to building contractors moving assets between sites, and interior firms managing tools issued to teams — ElevenSquare gives a single equipment dashboard so allocation, utilisation, and billing decisions all reference the same verified data.</p>
          <div className="aem-verts">
            <div className="aem-vert"><div className="num">01</div><h3>Infra & EPC Companies</h3><p>Track heavy construction equipment across large project sites — excavators, cranes, pavers, batching plants. Monitor usage, maintenance schedules, and live location to reduce downtime and improve asset utilisation across long-duration EPC contracts.</p></div>
            <div className="aem-vert"><div className="num">02</div><h3>Building Contractors</h3><p>Manage site-to-site equipment movement, eliminate idle assets, and maintain clear records of allocation and usage across multiple residential, commercial, and mixed-use construction projects from a single fleet dashboard.</p></div>
            <div className="aem-vert"><div className="num">03</div><h3>Interior & Industrial Firms</h3><p>Control tools and small equipment issued to teams, maintain operator accountability, and prevent losses or unnecessary replacements during fast-moving interior fit-outs and industrial installation projects.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Register & Allocate */}
      <section className="aem-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="aem-flow">
            <div>
              <span className="aem-eyebrow">Flow 01 · Register & allocate to projects and sites</span>
              <h3>Every owned & hired asset registered, allocated, and tracked from one dashboard</h3>
              <p>Every piece of equipment — owned or hired — is registered with type, ownership, hire party (if rented), daily cost rate, registration documents, and operator. Allocation to a project, site, and named operator is recorded with start date and expected duration. When equipment moves between sites, the transfer is logged with receiving site, handover date, and condition at transfer — management sees the current allocation status of every asset without calling site managers.</p>
              <ul>
                <li>Owned & hired equipment registered in one fleet system</li>
                <li>Daily rate, depreciation, hire party & contract terms captured</li>
                <li>Allocation to project, site, operator with start date & duration</li>
                <li>Transfer log with receiving site, handover date & condition photos</li>
              </ul>
            </div>
            <div className="aem-flow-mock">
              <div className="aem-reg">
                <div className="head"><div className="t">Equipment register · 12 active assets</div><span className="ct">+ NEW</span></div>
                <div className="aem-reg-card">
                  <div className="top">
                    <div>
                      <div className="nm"><span className="ic">🚜</span> JCB 3DX Backhoe Loader</div>
                      <div className="sub">Reg KA-05-AB-2418 · Owned since 2022</div>
                    </div>
                    <div className="id">EQP-117</div>
                  </div>
                  <div className="grid4">
                    <div className="cell"><div className="l">Allocated to</div><div className="v">Site 1 · Tower A</div></div>
                    <div className="cell"><div className="l">Operator</div><div className="v">Rajan Krishnan</div></div>
                    <div className="cell"><div className="l">Daily cost</div><div className="v">₹18,400</div></div>
                    <div className="cell"><div className="l">Since</div><div className="v">12 May 2024</div></div>
                  </div>
                </div>
                <div className="aem-transfer-title">RECENT TRANSFERS · LAST 14 DAYS</div>
                <div className="aem-transfer">
                  <div className="aem-transfer-row"><span className="arr">→</span><div className="desc"><b>Tipper TN-04</b> · Site 3 → Site 1 · condition: OK · 12 photos</div><span className="ts">2d</span></div>
                  <div className="aem-transfer-row"><span className="arr">→</span><div className="desc"><b>Vibratory Roller VR-02</b> · Site 4 → Site 2 · minor dent noted</div><span className="ts">5d</span></div>
                  <div className="aem-transfer-row"><span className="arr">→</span><div className="desc"><b>Concrete Mixer CM-08</b> · Site 1 → Yard · service required</div><span className="ts">9d</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Hours, fuel & maintenance */}
          <div className="aem-flow flip">
            <div>
              <span className="aem-eyebrow">Flow 02 · Operating hours, fuel & hours-based maintenance</span>
              <h3>Daily logs that drive both maintenance scheduling and bill verification</h3>
              <p>Site supervisors log daily operating hours, fuel consumed, and the activity supported — directly in the mobile app. Fuel consumption per hour is compared against the machine's baseline, flagging patterns that indicate mechanical issues or pilferage before they appear in a month-end variance. Operating hours accumulate against each equipment record; maintenance teams are alerted when service intervals approach — by hours run, not calendar date.</p>
              <ul>
                <li>Daily operating hours logged per machine, per project, per activity</li>
                <li>Fuel-per-hour benchmarked vs machine baseline · anomalies flagged</li>
                <li>Maintenance alerts triggered by operating hours, not calendar</li>
                <li>Service history logged per machine for resale & condition decisions</li>
              </ul>
            </div>
            <div className="aem-flow-mock">
              <div className="aem-hours">
                <div className="head"><div className="t">Operating hours & fuel · Jun 2024 · 4 sites</div><span className="ct">1,248 H · 1 OVERDUE</span></div>
                <div className="aem-meter">
                  <div className="m"><div className="l">Hours this month</div><div className="v">1,248 h</div><div className="sub">12 machines · auto-logged daily</div></div>
                  <div className="m"><div className="l">Avg utilisation</div><div className="v">82%</div><div className="sub">31% on Tipper TN-04 · underused</div></div>
                </div>
                <div className="aem-fuel-rows">
                  <div className="aem-fuel-row"><div className="nm">🚜 JCB 3DX</div><div className="hr">248 h</div><div className="ltr">2,684 L</div><span className="stat ok">10.8 L/h</span></div>
                  <div className="aem-fuel-row"><div className="nm">🏗 Tower Crane</div><div className="hr">312 h</div><div className="ltr">—</div><span className="stat ok">94% util</span></div>
                  <div className="aem-fuel-row"><div className="nm">🚛 Tipper TN-04</div><div className="hr">42 h</div><div className="ltr">684 L</div><span className="stat flag">16.3 L/h</span></div>
                  <div className="aem-fuel-row"><div className="nm">🪚 Concrete Pump</div><div className="hr">186 h</div><div className="ltr">1,894 L</div><span className="stat ok">10.2 L/h</span></div>
                </div>
                <div className="aem-flag">
                  <span className="ic">⚠</span>
                  <div className="desc"><b>Tipper TN-04 · fuel anomaly</b> — 16.3 L/h vs baseline 11.2 L/h · 6 days · investigate</div>
                  <span className="tag">FLAG</span>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Hired bill verification */}
          <div className="aem-flow">
            <div>
              <span className="aem-eyebrow">Flow 03 · Verify hired equipment bills against recorded usage</span>
              <h3>The primary control against paying for hours the machine was never running</h3>
              <p>When a hired equipment vendor submits an invoice, ElevenSquare compares the claimed figures against the usage logs site teams recorded during that period. Each day on the invoice is checked against the system log entry for that date. Days where the equipment was logged as idle or not on site appear alongside the vendor's claim — discrepancies are flagged before the bill reaches payment approval. Payment is processed only for usage the site team independently recorded.</p>
              <ul>
                <li>Day-by-day invoice line vs system-logged usage comparison</li>
                <li>Idle / not-on-site days flagged before approval</li>
                <li>Cumulative billed hours reconciled with cumulative recorded hours</li>
                <li>Approval blocked until vendor responds to flagged variances</li>
              </ul>
            </div>
            <div className="aem-flow-mock">
              <div className="aem-bv">
                <div className="head"><div className="t">Hire invoice #INV-4471 · Tipper TN-04 · Jun 2024</div><span className="ct">3 VARIANCES</span></div>
                <div className="aem-bv-summary">
                  <div>
                    <div className="lab">Vendor claim</div>
                    <div className="v">26 days</div>
                    <div className="sub">₹2,13,200 · Sahyadri Hires</div>
                  </div>
                  <div>
                    <div className="lab">System verified</div>
                    <div className="v warn">22 days</div>
                    <div className="sub">₹32,800 hold · 4-day variance</div>
                  </div>
                </div>
                <div className="aem-bv-rows">
                  <div className="aem-bv-row"><div className="day">JUN 04</div><div className="activ">Site 1 · earthworks</div><div className="claim">8 h</div><div className="system">8 h</div><span className="stat match">Match</span></div>
                  <div className="aem-bv-row"><div className="day">JUN 09</div><div className="activ">Site 1 · idle / no entry</div><div className="claim">8 h</div><div className="system">0 h</div><span className="stat var">Variance</span></div>
                  <div className="aem-bv-row"><div className="day">JUN 12</div><div className="activ">Site 1 · materials shift</div><div className="claim">8 h</div><div className="system">6 h</div><span className="stat var">Variance</span></div>
                  <div className="aem-bv-row"><div className="day">JUN 18</div><div className="activ">Site 1 · transfer to yard</div><div className="claim">8 h</div><div className="system">0 h</div><span className="stat var">Variance</span></div>
                  <div className="aem-bv-row"><div className="day">JUN 24</div><div className="activ">Site 1 · earthworks</div><div className="claim">8 h</div><div className="system">8 h</div><span className="stat match">Match</span></div>
                </div>
                <div className="aem-flag" style={{background: '#fef3c7', borderColor: '#fde68a'}}>
                  <span className="ic">🛑</span>
                  <div className="desc" style={{color: '#92400e'}}><b>Approval held</b> — variance ₹32,800 · vendor notified for revised invoice</div>
                  <span className="tag" style={{background: '#fde68a', color: '#92400e'}}>HOLD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="aem-section dark">
        <div className="container">
          <span className="aem-eyebrow">Why equipment costs exceed budget without a tracking system</span>
          <h2 className="aem-h2">Equipment cost overruns rarely come from a single large event — they accumulate silently</h2>
          <p className="aem-lede">Idle assets nobody redeployed. Hired equipment billed for hours nobody verified. Maintenance deferred until a machine breaks down mid-project. Each gap looks small individually — together they account for the largest preventable category of equipment cost leakage on most construction sites.</p>
          <div className="aem-probs">
            <div className="aem-prob"><div className="ic">📍</div><h4>Equipment goes missing regularly</h4><p>Tools and machinery move between sites on verbal requests with no documentation. You can't tell who took the excavator or which project is using the concrete mixer. Teams rent equipment you already own or buy duplicate tools. Site managers waste hours searching instead of supervising work.</p></div>
            <div className="aem-prob"><div className="ic">🔧</div><h4>No one owns equipment condition</h4><p>Without operator accountability, people skip daily inspections and ignore maintenance needs. When a JCB breaks down or a generator disappears, you can't trace who last used it. Assets deteriorate faster because no one takes responsibility for upkeep — repair bills become a recurring monthly surprise.</p></div>
            <div className="aem-prob"><div className="ic">💸</div><h4>Idle assets lose value daily</h4><p>Equipment sits unused at finished sites while you rent the same machines elsewhere. Without utilisation tracking, you can't redeploy idle assets to active projects. Capital stays locked in depreciating machinery generating zero returns — and hire bills accumulate for the same equipment category.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="aem-section">
        <div className="container">
          <span className="aem-eyebrow">From registration to verified usage</span>
          <h2 className="aem-h2">One connected asset workflow — register, allocate, log, verify</h2>
          <p className="aem-lede">ElevenSquare links equipment registration, site allocation, usage and fuel logging, maintenance scheduling, and hired equipment bill verification in one system so every asset is tracked, every cost is allocated, and every invoice is validated before payment.</p>
          <div className="aem-steps">
            <div className="aem-step"><h4>Register every asset</h4><p>Owned & hired equipment registered with type, ownership, daily rate, hire party, contracts, and documents — building one source of truth across the entire fleet.</p></div>
            <div className="aem-step"><h4>Allocate to project & operator</h4><p>Allocation to project, site, named operator with start date, expected duration, and condition photos at handover. Transfers logged so location is always known.</p></div>
            <div className="aem-step"><h4>Log hours, fuel & activity</h4><p>Daily mobile entries for operating hours, fuel consumed, and activity supported — costs auto-allocate to project; anomalies flag against machine baseline.</p></div>
            <div className="aem-step"><h4>Verify hire bills & schedule maintenance</h4><p>Vendor invoices reconciled against system-recorded hours before payment. Maintenance triggered by hours run — not calendar — preventing breakdowns at site.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="aem-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="aem-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"We had excavators sitting idle on one site while another site was hiring the same equipment from outside. Nobody had a clear picture of where our machines were or how many hours they were actually running. Hired equipment bills were coming in for days the machine was not even on site. ElevenSquare gave us real-time visibility of every asset across all our projects. Equipment allocation now happens through the system, idle machines get redeployed before we rent additional ones, and hired equipment hours are verified before any bill gets approved."</blockquote>
            <div className="aem-quote-ba">
              <div className="aem-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>No visibility on equipment location or idle status · Hiring outside while own assets sat unused · Hired equipment billed for days not on site · Maintenance reactive after breakdowns.</p>
              </div>
              <div className="aem-ba-arr">→</div>
              <div className="aem-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Real-time asset visibility across all projects · Idle equipment redeployed before external hire · Hired hours verified before bill approval · Service scheduled by operating hours.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">PK</div>
              <div className="who">
                <b>Mr. Prashanth Kulkarni, Director Operations</b>
                <span>Landmark Infra Projects · Infrastructure & Road Construction · Pune, Maharashtra</span>
              </div>
              <div className="stat">
                <div className="n">100%</div>
                <div className="l">hire hours verified before approval</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES */}
      <section className="aem-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="aem-eyebrow">More equipment management capabilities</span>
          <h2 className="aem-h2">Everything that strengthens asset tracking, cost reporting & hire-contract control</h2>
          <p className="aem-lede">Beyond allocation, usage, and bill verification, ElevenSquare provides supplementary capabilities that give project managers and finance teams complete visibility over equipment utilisation and costs across all active projects.</p>
          <div className="aem-grid6">
            <div className="aem-feat"><div className="ic">📑</div><h4>Hire contract & expiry tracking</h4><p>Log hired equipment contracts with vendor details, rates, hire start date, and expected return date. Contracts approaching their end date are flagged so project managers can plan returns or replacements before late-return penalties begin accumulating.</p></div>
            <div className="aem-feat"><div className="ic">🗺️</div><h4>Equipment availability dashboard</h4><p>View deployment and availability of every registered asset across all active projects from one consolidated dashboard. Project managers check availability before raising a hire request — identifying idle owned assets that can be redeployed without external hire cost.</p></div>
            <div className="aem-feat"><div className="ic">🟡</div><h4>Idle asset identification</h4><p>Equipment showing zero or low operating hours over a defined period while still allocated to a site is flagged automatically. Idle alerts give management the information to redeploy underutilised machines before idle time converts into depreciation cost with zero return.</p></div>
            <div className="aem-feat"><div className="ic">📊</div><h4>Equipment cost-per-project reports</h4><p>Project-level cost reports showing owned-asset depreciation, hired equipment costs, fuel, and maintenance expenditure. Reports support project P&amp;L analysis and give estimators verified cost-per-day benchmarks for each equipment category for future budgets.</p></div>
            <div className="aem-feat"><div className="ic">👤</div><h4>Operator assignment & accountability</h4><p>Assign a named operator to each equipment allocation, creating accountability for the machine's condition and usage during deployment. Operator records support condition assessments at return and incident investigation when damage or fuel anomalies arise.</p></div>
            <div className="aem-feat"><div className="ic">📁</div><h4>Equipment document repository</h4><p>Store registration certificates, insurance documents, maintenance records, and hire agreements against each equipment record. Documents are accessible on demand during government inspections, insurance claims, or vendor disputes — without searching email threads.</p></div>
            <div className="aem-feat"><div className="ic">🔧</div><h4>Hours-based maintenance scheduling</h4><p>Configure service intervals per equipment type by operating hours — for example, a service every 250 hours for a specific excavator model. Alerts trigger as the threshold approaches; service history logs build a complete record over the equipment's lifetime.</p></div>
            <div className="aem-feat"><div className="ic">⛽</div><h4>Fuel anomaly detection</h4><p>Fuel consumed per operating hour is benchmarked against each machine's baseline. Entries showing significantly higher consumption are flagged for review — surfacing mechanical issues, hour misreporting, or pilferage before they become a recurring monthly loss.</p></div>
            <div className="aem-feat"><div className="ic">📲</div><h4>Equipment requests & allocation control</h4><p>Site teams raise reservation requests directly from the app. Requests map to project requirements and durations; managers approve and assign with full visibility into existing allocations — preventing conflicts and unplanned idle time.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section className="aem-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="aem-eyebrow">Practical guidance</span>
          <h2 className="aem-h2">4 tips to improve equipment management on construction projects</h2>
          <div className="aem-tips">
            <div className="aem-tip"><span className="badge">TIP 01</span><h4>Log operating hours every day, not at the end of the week</h4><p>Weekly hour consolidation produces a number nobody can verify. A supervisor entering "220 hours for the week" is doing arithmetic from memory across seven days of shift changes, fuel top-ups, and unplanned downtime. Daily logging takes two minutes per machine and produces a record traceable to a specific date and shift — exactly the precision that hired-equipment bill verification depends on.</p></div>
            <div className="aem-tip"><span className="badge">TIP 02</span><h4>Check equipment availability in ElevenSquare before calling a hire vendor</h4><p>The largest equipment cost saving comes from one habit: checking the availability dashboard before placing an external hire call. Project managers who call hire vendors by habit pay for equipment the company already owns on another site. Checking availability first and escalating to procurement only when the dashboard confirms nothing owned is available is a policy decision — and the single highest-value one.</p></div>
            <div className="aem-tip"><span className="badge">TIP 03</span><h4>Set maintenance intervals by operating hours, not calendar dates</h4><p>A concrete pump serviced every 300 operating hours gets maintenance at the right time whether it runs eight hours a day or two. The same pump on a monthly calendar schedule gets serviced early on a slow site and late on a site running double shifts. Configure hours-based intervals from day one — the setup time is recovered the first time a service alert prevents a breakdown during an active pour.</p></div>
            <div className="aem-tip"><span className="badge">TIP 04</span><h4>Record equipment condition at every transfer between sites</h4><p>Equipment that moves between sites without a condition record creates a dispute the moment the receiving site finds damage the sending site denies causing. Without a timestamped condition note and photos at transfer, the answer depends on who is more persuasive rather than what the record shows. A two-minute entry at handover resolves what would otherwise be a weeks-long inter-site dispute.</p></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="aem-final">
          <h3>Stop paying hired equipment bills nobody verified. Start tracking every asset.</h3>
          <p>Every construction company hiring equipment without an independent usage log is approving invoices on trust. Owned assets sitting idle while hire costs accumulate elsewhere is a problem only a consolidated equipment view can fix. ElevenSquare gives project managers live deployment status across every site and gives accounts teams verified usage logs to compare against every hired-equipment invoice before payment.</p>
          <div className="aem-cta">
            <Link to="/contact" className="aem-btn primary">Book a free demo →</Link>
            <Link to="/pricing" className="aem-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="aem-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="aem-eyebrow">FAQ</span>
          <h2 className="aem-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="aem-faqs">
            <details className="aem-faq"><summary>What is ElevenSquare construction equipment management software?</summary><p>A digital asset tracking platform built for contractors, developers, and EPC firms to register owned and hired equipment, track allocation across project sites, log operating hours and fuel consumption, schedule preventive maintenance, and verify hired equipment bills against recorded usage before payment. It replaces verbal allocation, manual fuel registers, and calendar-based maintenance with one connected system where every asset is accountable and every hire invoice is validated.</p></details>
            <details className="aem-faq"><summary>How does ElevenSquare track where equipment is deployed across multiple sites?</summary><p>Every piece of equipment is allocated to a specific project, site, and operator with a start date and expected deployment duration. When equipment transfers between sites, the move is logged with the receiving site, handover date, and condition photos. Management views the current deployment status from the equipment dashboard — which site each machine is on, who is responsible, and whether it is active or idle — without calling site managers or checking a spreadsheet.</p></details>
            <details className="aem-faq"><summary>How does ElevenSquare verify hired equipment bills before payment?</summary><p>When a hired equipment vendor submits an invoice, the accounts team compares the claimed hours or deployment days against the usage logs recorded by site teams during that billing period. Each day on the invoice is checked against the system log entry for that date. Days where the equipment was logged as idle or not on site are flagged before the bill reaches payment approval and the vendor is contacted for correction. Payment is processed only for usage the site team independently recorded.</p></details>
            <details className="aem-faq"><summary>How does operating-hour tracking work?</summary><p>Site supervisors log daily operating hours for each machine from the mobile app, recording hours run and the project or activity supported. Entries take two to three minutes per machine and allocate usage costs to the correct project automatically. Cumulative hours build against each equipment record over time, producing the usage history that maintenance scheduling and hired-bill verification both rely on.</p></details>
            <details className="aem-faq"><summary>How does ElevenSquare schedule preventive maintenance?</summary><p>Maintenance intervals are configured per equipment type based on operating hours — for example, a service every 250 hours for a specific excavator model. As daily usage logs accumulate, ElevenSquare calculates hours remaining until the next interval and alerts maintenance teams when the threshold is approaching. Each completed service is logged with type, parts replaced, and cost, building a complete history over the equipment's lifetime.</p></details>
            <details className="aem-faq"><summary>Can ElevenSquare identify idle equipment that should be redeployed?</summary><p>Yes. ElevenSquare flags equipment showing zero or minimal operating hours over a defined period while still allocated to a project. These idle asset alerts appear on the equipment dashboard alongside current hire requests from other sites — giving management the information to redeploy owned assets before committing to an external hire. Identifying an idle asset and a site that needs it requires both facts visible at the same time, which spreadsheets cannot produce.</p></details>
            <details className="aem-faq"><summary>Can ElevenSquare track both owned and hired equipment in the same system?</summary><p>Yes. Owned and hired equipment are both registered with their respective details. Owned assets carry depreciation rates and maintenance schedules; hired assets carry vendor details, hire rates, contract start dates, and expected return dates. Management views both categories in the same dashboard with hire-contract expiry dates flagged as they approach — making redeployment of idle owned assets possible before paying for external hire of the same equipment category.</p></details>
            <details className="aem-faq"><summary>How does ElevenSquare track fuel consumption and flag unusual patterns?</summary><p>Site teams log fuel consumption alongside daily operating hours. The system calculates fuel consumed per operating hour and compares it against the machine's baseline rate. Entries showing significantly higher consumption are flagged for review — indicating either a mechanical issue or a discrepancy in reported hours that warrants investigation. Fuel cost is allocated to the correct project from each log entry, giving finance teams accurate per-project fuel expenditure without manual month-end allocation.</p></details>
            <details className="aem-faq"><summary>Can ElevenSquare allocate equipment costs to specific projects and activities?</summary><p>Yes. Every usage log entry — operating hours, fuel consumed, maintenance cost — is linked to a specific project and activity. Equipment costs accumulate against project budget lines automatically from logged usage, giving project managers live visibility into actual expenditure versus budgeted allocation. Finance teams see equipment cost broken down by project, equipment type, and billing period — supporting accurate project P&amp;L and equipment cost benchmarking for future estimates.</p></details>
            <details className="aem-faq"><summary>How quickly can a construction company go live with equipment management?</summary><p>Construction companies typically go live within one to two weeks of onboarding. Setup involves registering the equipment fleet, configuring cost rates and maintenance intervals, and training site supervisors on daily usage logging — all supported by the onboarding team. Most supervisors are comfortable with daily logging within the first three to four entries. Companies can start with their highest-cost or most actively hired equipment and expand to the full fleet as the process is established.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
