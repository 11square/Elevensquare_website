import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './QualityManagementPage.css';

export default function QualityManagementPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="qm-page">
      <SiteHeader />

      {/* HERO */}
      <section className="qm-hero">
        <div className="container qm-hero-grid">
          <div>
            <span className="qm-pill"><span className="dot" /> Quality Management</span>
            <h1 className="qm-h1">
              Catch quality issues on site, <span className="accent">not at handover</span>
            </h1>
            <p className="qm-sub">
              Discipline-specific digital checklists, photo-backed inspection records, and automatic
              deviation escalation — so quality control happens during execution rather than getting
              reconstructed from memory after defects surface.
            </p>
            <div className="qm-cta">
              <Link to="/contact" className="qm-btn primary">Book a free demo →</Link>
              <Link to="/pricing" className="qm-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="qm-checklist">
            <div className="qm-cl-head">
              <div className="t">Digital Checklists · 3 active projects</div>
              <span className="pill">PORTFOLIO</span>
            </div>
            <div className="qm-cl-stat">
              <div className="qm-ring"><span>74%</span></div>
              <div className="lab">
                <b>Portfolio complete</b>
                18 complete · 6 pending · 4 open deviations
              </div>
            </div>
            <div className="qm-disc-list">
              <div className="qm-disc"><div className="ic s">🧱</div><div className="nm">Structural<span className="sub">Resi. Tower · Phase 2</span></div><div className="pct">88%</div><span className="dev ok">No dev.</span></div>
              <div className="qm-disc"><div className="ic m">⚡</div><div className="nm">MEP<span className="sub">Conduit & wiring</span></div><div className="pct">72%</div><span className="dev warn">2 dev.</span></div>
              <div className="qm-disc"><div className="ic f">🏠</div><div className="nm">Finishing<span className="sub">Plaster & paint</span></div><div className="pct">55%</div><span className="dev warn">2 dev.</span></div>
              <div className="qm-disc"><div className="ic sa">⛑️</div><div className="nm">Safety<span className="sub">Site walks</span></div><div className="pct">40%</div><span className="dev run">In prog.</span></div>
            </div>
            <div className="qm-cl-foot">
              <div><div className="k">Disciplines</div><div className="v">4 configured</div></div>
              <div><div className="k">Mobile</div><div className="v">Point of inspection</div></div>
              <div><div className="k">Open dev.</div><div className="v">4 active</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="qm-trust">
        <div className="container">
          <div className="lbl">Trusted by quality-driven construction teams</div>
          <div className="row">
            <span>SKYLINE BUILDTECH</span>
            <span>SOBHA</span>
            <span>VASCON</span>
            <span>THEERAN AVANT</span>
            <span>BHAVYA</span>
            <span>INTERIA</span>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="qm-section">
        <div className="container">
          <span className="qm-eyebrow">Built for quality-critical teams</span>
          <h2 className="qm-h2">Where quality failures have direct cost & client consequences</h2>
          <p className="qm-lede">From PMC consultants overseeing multiple contractors to interior firms managing client walkthroughs — anywhere inconsistent quality control creates rework, retention disputes, or client damage, ElevenSquare puts a structured inspection workflow at every checkpoint.</p>
          <div className="qm-verts">
            <div className="qm-vert"><div className="num">01</div><h3>Developers & PMC Teams</h3><p>Standardized digital checklists deployed across all active sites with photo-backed evidence — quality compliance status in real time without per-site visits.</p></div>
            <div className="qm-vert"><div className="num">02</div><h3>Civil Contractors & Builders</h3><p>Structured inspection at every activity completion checkpoint — quality verified before the next trade begins, not discovered as defects during finishing.</p></div>
            <div className="qm-vert"><div className="num">03</div><h3>Interior & Fit-Out Firms</h3><p>Discipline-specific checklists for surface finishes, joinery, hardware, and services — professional handover replaces reactive defect resolution.</p></div>
            <div className="qm-vert"><div className="num">04</div><h3>Infra & EPC Firms</h3><p>Inspection traceability across civil, structural, electrical, and mechanical disciplines — timestamped audit trails for client and consultant certification.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Digital checklists */}
      <section className="qm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="qm-flow">
            <div>
              <span className="qm-eyebrow">Flow 01 · Digital checklists</span>
              <h3>Discipline-specific checklists configured per project</h3>
              <p>Create inspection checklists for every discipline the project requires — civil, structural, electrical, plumbing, finishing, mechanical — with items configured to match specific quality standards rather than a generic template. Site engineers know exactly which checks apply to each activity at each phase.</p>
              <ul>
                <li>Discipline-specific checklists configured per project quality requirement</li>
                <li>Mobile access for site engineers at the point of inspection</li>
                <li>Checklist completion & deviation status visible across all active projects</li>
                <li>Inspection completion enforced as prerequisite for activity sign-off</li>
              </ul>
            </div>
            <div className="qm-flow-mock">
              <div className="qm-checklist">
                <div className="qm-cl-head"><div className="t">Checklist Library</div><span className="pill">14 TEMPLATES</span></div>
                <div className="qm-disc-list">
                  <div className="qm-disc"><div className="ic s">🧱</div><div className="nm">Concrete Pour<span className="sub">Slab · 18 items · pre/post</span></div><div className="pct">v3.2</div><span className="dev ok">Active</span></div>
                  <div className="qm-disc"><div className="ic s">🧱</div><div className="nm">Rebar Inspection<span className="sub">Cover, lapping, spacing · 12</span></div><div className="pct">v2.1</div><span className="dev ok">Active</span></div>
                  <div className="qm-disc"><div className="ic m">⚡</div><div className="nm">MEP Rough-in<span className="sub">Conduit, junction, sleeves · 14</span></div><div className="pct">v1.8</div><span className="dev ok">Active</span></div>
                  <div className="qm-disc"><div className="ic f">🏠</div><div className="nm">Plaster & Finish<span className="sub">Thickness, line, level · 9</span></div><div className="pct">v2.0</div><span className="dev ok">Active</span></div>
                  <div className="qm-disc"><div className="ic sa">⛑️</div><div className="nm">EHS Site Walk<span className="sub">PPE, edges, scaffolds · 22</span></div><div className="pct">v4.1</div><span className="dev ok">Active</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Photo inspections */}
          <div className="qm-flow flip">
            <div>
              <span className="qm-eyebrow">Flow 02 · Photo-backed inspections</span>
              <h3>Evidence at the point of inspection — not reconstructed later</h3>
              <p>Site engineers attach photographs to each checklist item, add remarks about observations, and mark pass/fail/observation at the work face — not in a retrospective report compiled from memory. Every entry captures timestamp, engineer identity, GPS, and the specific checklist item.</p>
              <ul>
                <li>Photographs linked to specific checklist items at point of inspection</li>
                <li>Timestamp + GPS + user identification automatically captured</li>
                <li>Inspection records retrievable without manual assembly</li>
                <li>Evidence supports client discussions, billing, and disputes</li>
              </ul>
            </div>
            <div className="qm-flow-mock">
              <div className="qm-inspect">
                <div className="head"><div className="t">Evidence Log · Site 1 · Today</div><span className="ct">24 ENTRIES</span></div>
                <div className="qm-entries">
                  <div className="qm-entry">
                    <div className="ph">🧱<span className="ct">3📷</span></div>
                    <div>
                      <div className="nm">Rebar cover — Level 4 columns</div>
                      <div className="who">Vikram K. · Block A · <span className="gps">📍 GPS auto</span></div>
                    </div>
                    <div className="stat"><span className="badge pass">✓ Passed</span><span className="ts">08:22 AM</span></div>
                  </div>
                  <div className="qm-entry">
                    <div className="ph" style={{background: 'linear-gradient(135deg, #ef4444, #fca5a5)'}}>⚡<span className="ct">2📷</span></div>
                    <div>
                      <div className="nm">Conduit routing — 2nd floor MEP</div>
                      <div className="who">Suresh R. · Block B · <span className="gps">📍 GPS auto</span></div>
                    </div>
                    <div className="stat"><span className="badge dev">⚠ Deviation</span><span className="ts">09:41 AM</span></div>
                  </div>
                  <div className="qm-entry">
                    <div className="ph">🏠<span className="ct">4📷</span></div>
                    <div>
                      <div className="nm">Plaster thickness — West elevation</div>
                      <div className="who">Rajan M. · Block A · <span className="gps">📍 GPS auto</span></div>
                    </div>
                    <div className="stat"><span className="badge pass">✓ Passed</span><span className="ts">10:15 AM</span></div>
                  </div>
                </div>
                <div className="qm-inspect-foot">
                  <div><div className="n">24</div><div className="l">Entries today</div></div>
                  <div><div className="n">100%</div><div className="l">Photo-linked</div></div>
                  <div><div className="n">Auto</div><div className="l">Timestamped</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Issue escalation */}
          <div className="qm-flow">
            <div>
              <span className="qm-eyebrow">Flow 03 · Issue escalation & audit trail</span>
              <h3>Deviations escalate automatically — and stay traceable to closure</h3>
              <p>When a site engineer marks a deviation, ElevenSquare immediately alerts the relevant supervisor or project manager based on pre-configured escalation rules. Every issue carries a status from raised through assigned to resolved with timestamped records — a complete accountability trail from identification to closure.</p>
              <ul>
                <li>Instant alerts to supervisors based on deviation type & severity</li>
                <li>Issue status tracked from identification → assignment → correction → closure</li>
                <li>Complete audit trail retrievable for handover and disputes</li>
                <li>Recurring deviations surface as analytics for systemic fixes</li>
              </ul>
            </div>
            <div className="qm-flow-mock">
              <div className="qm-issue">
                <div className="alert">
                  <div className="t">⚠️ Shuttering misaligned — East wall, Level 4</div>
                  <div className="desc">Block A · Structural · 8mm offset detected during pre-pour inspection</div>
                  <div className="meta"><span>Open</span><span>Site 1</span><span>Critical</span></div>
                </div>
                <div className="stage-title">ISSUE STATUS PIPELINE</div>
                <div className="qm-stages">
                  <div className="qm-stage done"><div className="mk">✓</div><div className="nm">Identified<span className="sub">Vikram K. · pre-pour inspection</span></div><div className="ts">09:48</div></div>
                  <div className="qm-stage done"><div className="mk">✓</div><div className="nm">Assigned<span className="sub">PM Anand R. → Site Sup. Murugan</span></div><div className="ts">09:49</div></div>
                  <div className="qm-stage now"><div className="mk">!</div><div className="nm">Action in progress<span className="sub">Re-aligning shuttering · ETA 11:30</span></div><div className="ts">10:14</div></div>
                  <div className="qm-stage todo"><div className="mk">3</div><div className="nm">Verification<span className="sub">Re-inspect before pour</span></div><div className="ts">—</div></div>
                  <div className="qm-stage todo"><div className="mk">4</div><div className="nm">Closure<span className="sub">PM sign-off + photo evidence</span></div><div className="ts">—</div></div>
                </div>
              </div>
              <div className="qm-anal" style={{marginTop: 18}}>
                <div className="head"><div className="t">Recurring deviations · Last 30 days</div><span className="ct">PATTERN ALERT</span></div>
                <div className="qm-bars">
                  <div className="qm-bar"><div className="nm">MEP conduit</div><div className="track"><div className="fill bad" style={{width: '74%'}} /></div><div className="vl">14</div></div>
                  <div className="qm-bar"><div className="nm">Plaster level</div><div className="track"><div className="fill warn" style={{width: '52%'}} /></div><div className="vl">9</div></div>
                  <div className="qm-bar"><div className="nm">Rebar cover</div><div className="track"><div className="fill warn" style={{width: '38%'}} /></div><div className="vl">6</div></div>
                  <div className="qm-bar"><div className="nm">Joinery fit</div><div className="track"><div className="fill ok" style={{width: '20%'}} /></div><div className="vl">3</div></div>
                </div>
                <div className="qm-anal-tip">
                  <div className="t">PATTERN DETECTED</div>
                  <p>MEP conduit defects up 38% — concentrated to subcontractor MK-09. Direct inspection intensity & contractor scorecard review recommended.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="qm-section dark">
        <div className="container">
          <span className="qm-eyebrow">Why quality problems get discovered too late</span>
          <h2 className="qm-h2">By the time a defect appears at handover, the work covering it has been in place for weeks</h2>
          <p className="qm-lede">Most quality failures are not caused by negligent site teams. They are caused by inspection systems that cannot surface developing problems until the defective work has already been covered by subsequent activities or accepted by a client who expected better.</p>
          <div className="qm-probs">
            <div className="qm-prob"><h4>Missed inspections nobody tracks</h4><p>Paper checklists completed end-of-shift from memory. Skipped items invisible in the paper record. By the time the defect surfaces during walkthrough, removal is the only remedy.</p></div>
            <div className="qm-prob"><h4>No standard process across sites & crews</h4><p>One supervisor follows a rigorous inspection process from experience. Another checks visually and signs off. Same company sells the same standard — clients receive different outcomes.</p></div>
            <div className="qm-prob"><h4>Deviations reach management too late</h4><p>WhatsApp & morning calls deliver site issues hours or days after they occurred. By then, subsequent work has covered the deviation. Correctable issues become expensive rework.</p></div>
            <div className="qm-prob"><h4>No audit trail when disputes arise</h4><p>Paper inspection records are incomplete and frequently unavailable. Without documented evidence of what was inspected, found, and resolved — there's no defensible position in any quality dispute.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="qm-section">
        <div className="container">
          <span className="qm-eyebrow">How ElevenSquare works</span>
          <h2 className="qm-h2">From checklist creation to issue resolution — one connected workflow</h2>
          <p className="qm-lede">Most quality systems create paperwork for office teams without changing how site inspections actually happen. ElevenSquare is built the other way around — starting with the site engineer's mobile app and connecting field data directly to management visibility.</p>
          <div className="qm-steps">
            <div className="qm-step"><h4>Configure checklists</h4><p>Quality teams configure discipline-specific checklists per activity before work begins. Site engineers know exactly what to check, in what sequence.</p></div>
            <div className="qm-step"><h4>Inspect from mobile</h4><p>Engineers complete each checklist item at the work face — pass/fail/observation, photo attached, deviation remarks recorded in real time.</p></div>
            <div className="qm-step"><h4>Auto-escalate deviations</h4><p>Deviations alert the pre-configured escalation contact instantly with the checklist item, description, photo, and location. No WhatsApp gaps.</p></div>
            <div className="qm-step"><h4>Track to closure</h4><p>Every issue carries a timestamped status from identification through assignment to corrective action and verified closure — full accountability trail.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="qm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="qm-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"Our site inspections were happening on WhatsApp — photos in one group, remarks in another, nobody could trace which issue had been resolved. Rework was being discovered at handover, not during execution. With ElevenSquare, every inspection is logged with photos, timestamps, and the responsible person. We have not had a single surprise defect at handover since."</blockquote>
            <div className="qm-quote-ba">
              <div className="qm-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>Inspections on WhatsApp with no traceability · Defects discovered at handover · No accountability on who flagged or resolved issues.</p>
              </div>
              <div className="qm-ba-arr">→</div>
              <div className="qm-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Photo-based inspections with timestamps · Auto-escalation to supervisors · Complete audit trail from issue to closure · Zero handover surprises.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">RN</div>
              <div className="who">
                <b>Mr. Rajesh Nair, Project Manager</b>
                <span>Skyline Buildtech · Residential & Commercial · Kerala, India</span>
              </div>
              <div className="stat">
                <div className="n">0</div>
                <div className="l">handover surprises since switching</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES */}
      <section className="qm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="qm-eyebrow">More quality capabilities</span>
          <h2 className="qm-h2">Everything that strengthens quality control across the project lifecycle</h2>
          <p className="qm-lede">Beyond core inspections and issue escalation, ElevenSquare provides a full set of quality tools connecting site data to project reporting, accountability tracking, and continuous improvement.</p>
          <div className="qm-grid6">
            <div className="qm-feat"><div className="ic">📅</div><h4>Inspection scheduling</h4><p>Mandatory inspections enforced before activity sign-off — quality checks structurally required, not optionally performed.</p></div>
            <div className="qm-feat"><div className="ic">📋</div><h4>Non-compliance reporting</h4><p>Structured NCRs with descriptions, photo evidence, responsible parties, and current resolution status — for client review and subcontractor accountability.</p></div>
            <div className="qm-feat"><div className="ic">📊</div><h4>Quality analytics dashboard</h4><p>Defect rates, pass/fail %, open deviations, average resolution times across all active projects — direct inspection intensity by data.</p></div>
            <div className="qm-feat"><div className="ic">🏷️</div><h4>Contractor quality scorecards</h4><p>Quality performance by contractor across active and completed projects — future selection based on execution records, not relationships alone.</p></div>
            <div className="qm-feat"><div className="ic">📦</div><h4>Client handover documentation</h4><p>Complete handover packs from inspection records — histories, deviations, resolutions, sign-offs — replaces informal verbal assurances.</p></div>
            <div className="qm-feat"><div className="ic">🌐</div><h4>Multi-project quality overview</h4><p>Compliance status, open deviations, and inspection completion rates across all active projects from one consolidated dashboard.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section className="qm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="qm-eyebrow">Practical guidance</span>
          <h2 className="qm-h2">4 tips to manage construction quality more efficiently</h2>
          <div className="qm-tips">
            <div className="qm-tip"><span className="badge">TIP 01</span><h4>Make inspection a prerequisite for activity sign-off</h4><p>A checklist completed after activity sign-off is documentation, not control. Configure the workflow so completion requires confirmed inspection — quality happens because the system demands it.</p></div>
            <div className="qm-tip"><span className="badge">TIP 02</span><h4>Configure checklists at project setup, not during execution</h4><p>Reactive checklists feel like punishment. Build the configuration step into your project setup alongside scheduling and budget — adoption is immediate when checklists exist before the first activity.</p></div>
            <div className="qm-tip"><span className="badge">TIP 03</span><h4>Assign every deviation a person & a deadline</h4><p>A deviation without a named owner exists as a permanent open item. Assign immediately to a responsible person with a deadline — accountability becomes undeniable.</p></div>
            <div className="qm-tip"><span className="badge">TIP 04</span><h4>Review quality analytics monthly to address systemic issues</h4><p>Individual defect resolution is reactive. Monthly review of contractor performance and recurring failures turns analytics into continuous improvement that raises portfolio standards.</p></div>
          </div>
        </div>
      </section>

      {/* STOP WHATSAPP */}
      <section className="qm-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="qm-stop">
            <div>
              <span className="qm-eyebrow">Why Excel & WhatsApp can't do this</span>
              <h3>Excel was built for storage. WhatsApp was built for messaging. Together they can't deliver verified quality control.</h3>
              <p>Paper checklists and Excel sheets cannot capture photographic evidence linked to specific items at the point of inspection. Photos sit in WhatsApp without connection to the inspection record they're meant to support.</p>
              <p style={{marginTop: 12}}>WhatsApp deviation reports have no escalation mechanism. Excel cannot enforce mandatory inspections before activity sign-off. And audit trails for client handover, subcontractor accountability, or quality disputes cannot be reconstructed from scattered messages and partially-filled spreadsheets.</p>
            </div>
            <div className="qm-stop-mock">
              <h5>WHAT BREAKS WITH WHATSAPP & EXCEL</h5>
              <div className="qm-fail-list">
                <div className="qm-fail-row"><div className="ic">📷</div><div><div className="nm">Photos with no checklist link</div><div className="desc">Sit in WhatsApp · no inspection context</div></div><div className="tag">UNTRACEABLE</div></div>
                <div className="qm-fail-row"><div className="ic">⏰</div><div><div className="nm">No auto-escalation</div><div className="desc">Messages seen when opened, not when needed</div></div><div className="tag">DELAYED</div></div>
                <div className="qm-fail-row"><div className="ic">🚫</div><div><div className="nm">No mandatory enforcement</div><div className="desc">Sign-off depends on supervisor discipline</div></div><div className="tag">SKIPPED</div></div>
                <div className="qm-fail-row"><div className="ic">📁</div><div><div className="nm">No audit trail at dispute</div><div className="desc">Cannot reconstruct from message history</div></div><div className="tag">INDEFENSIBLE</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="qm-final">
          <h3>Stop discovering quality failures during client walkthroughs. Start catching them on site.</h3>
          <p>Every defect discovered at client walkthrough represents a failure of the inspection process that should have caught it during execution. ElevenSquare gives site engineers structured checklists, photo evidence, and automatic escalation — so problems are resolved on site.</p>
          <div className="qm-cta" style={{justifyContent: 'center'}}>
            <Link to="/contact" className="qm-btn primary">Book a free demo →</Link>
            <Link to="/pricing" className="qm-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="qm-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="qm-eyebrow">FAQ</span>
          <h2 className="qm-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="qm-faqs">
            <details className="qm-faq"><summary>What is ElevenSquare construction quality management software?</summary><p>A structured digital system for conducting site inspections through configured discipline-specific checklists, capturing photographic evidence at the point of inspection, escalating deviations to the right supervisors in real time, and maintaining a complete audit trail from identification through resolution and sign-off.</p></details>
            <details className="qm-faq"><summary>How does it reduce rework caused by quality failures?</summary><p>By ensuring inspections happen during execution rather than after completing work. Structured checklist inspections at each activity completion identify deviations before subsequent trades begin work that would cover or depend on the defective activity. Catching a deviation before subsequent work begins costs a correction. Catching it after costs demolition.</p></details>
            <details className="qm-faq"><summary>Can it manage checklists across multiple disciplines?</summary><p>Yes. Configure separate inspection checklists for every discipline — civil, structural, electrical, plumbing, mechanical, finishing — with items specific to your quality standard. Multi-discipline projects with concurrent activity have all discipline-specific checklists active simultaneously with separate tracking for each.</p></details>
            <details className="qm-faq"><summary>How does the issue escalation work?</summary><p>When an engineer marks a deviation, ElevenSquare generates an immediate alert to the pre-configured escalation contact for that project and deviation type. Escalation rules at project setup route different severity levels to different management levels automatically. The deviation carries timestamped status through every stage from identification to closure.</p></details>
            <details className="qm-faq"><summary>Does it maintain an audit trail for inspections?</summary><p>Yes — every inspection creates a permanent record capturing checklist items, pass/fail status, deviation descriptions, photographic evidence, timestamp, and engineer identity. Every deviation creates a separate record tracking notification, assignment, corrective action, and verification. Available in the platform any time without manual reconstruction.</p></details>
            <details className="qm-faq"><summary>Is it suitable for interior & fit-out projects?</summary><p>Yes — finish quality expectations from clients are high and defects invisible during execution become highly visible at walkthrough. Discipline-specific checklists for surface finishes, joinery, hardware, and services ensure systematic inspection before client handover, and photo evidence supports professional handover documentation.</p></details>
            <details className="qm-faq"><summary>Can it track quality performance by contractor?</summary><p>Yes — inspection and deviation data tracked at contractor and subcontractor level across all active and completed projects. Quality managers see which contractors consistently produce inspection-passing work and which generate recurring deviations — accessible from analytics without manual compilation.</p></details>
            <details className="qm-faq"><summary>How does it support client handover?</summary><p>ElevenSquare generates complete handover documentation from inspection records — full inspection history per activity, deviation records with photo evidence, corrective action records, and final sign-off confirmations. Replaces informal verbal assurance with documented evidence of what was inspected, when, by whom, and outcome.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
