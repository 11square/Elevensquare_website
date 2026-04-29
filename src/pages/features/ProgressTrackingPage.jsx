import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './ProgressTrackingPage.css';

export default function ProgressTrackingPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="pt-page">
      <SiteHeader />

      {/* HERO */}
      <section className="pt-hero">
        <div className="container pt-hero-grid">
          <div>
            <span className="pt-pill"><span className="dot" /> Progress Tracking</span>
            <h1 className="pt-h1">
              Field-recorded progress, <span className="accent">live in front of management</span>
            </h1>
            <p className="pt-sub">
              Site engineers record DPRs, geo-tagged photos, and executed quantities from the mobile app —
              ElevenSquare puts verified progress data on the management dashboard the moment it's submitted.
              No more WhatsApp summaries on Friday evening.
            </p>
            <div className="pt-cta">
              <Link to="/contact" className="pt-btn primary">Book a free demo →</Link>
              <Link to="/pricing" className="pt-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="pt-phone">
            <div className="pt-phone-screen">
              <div className="pt-phone-bar">
                <div className="t">Daily Progress Report</div>
                <div className="sync"><span className="d" /> Synced</div>
              </div>
              <div className="pt-dpr-card">
                <div className="ttl">NEW DPR ENTRY · FLOOR 16</div>
                <div className="row">
                  <div className="av">VK</div>
                  <div>
                    <div className="nm">Vikram K.</div>
                    <div className="meta">Site Engineer · Whitefield</div>
                  </div>
                </div>
              </div>
              <div className="pt-fields">
                <div className="pt-field"><div className="k">Activity</div><div className="v">Concrete Pour — Slab S3</div></div>
                <div className="pt-field"><div className="k">Qty completed</div><div className="v">6.0 m³</div></div>
                <div className="pt-field"><div className="k">Manpower</div><div className="v">18 labourers</div></div>
                <div className="pt-field"><div className="k">Remarks</div><div className="v">Pour complete · curing started</div></div>
              </div>
              <div className="pt-submit">📍 Submit DPR with GPS photo →</div>
              <div className="pt-phone-stats">
                <div><div className="n">248</div><div className="l">On-site today</div></div>
                <div><div className="n">12/14</div><div className="l">Tasks done</div></div>
                <div><div className="n">14d</div><div className="l">History kept</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="pt-trust">
        <div className="container">
          <div className="lbl">Trusted by site teams across India & Middle East</div>
          <div className="row">
            <span>BHAVYA DEVELOPERS</span>
            <span>SOBHA</span>
            <span>VASCON</span>
            <span>THEERAN AVANT</span>
            <span>CORNERSTONE</span>
            <span>INTERIA</span>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="pt-section">
        <div className="container">
          <span className="pt-eyebrow">Built for daily site visibility</span>
          <h2 className="pt-h2">Verified progress data — across every site, every day</h2>
          <p className="pt-lede">From contractors and developers to EPC firms, interior fit-outs, and PMC consultants — anywhere the gap between site activity and management awareness costs you time, ElevenSquare closes it with structured field capture.</p>
          <div className="pt-verts">
            <div className="pt-vert"><div className="num">01</div><h3>Contractors & Developers</h3><p>Consolidated view of actual vs planned completion across floors, blocks, and packages — no waiting for WhatsApp messages or compiling files.</p></div>
            <div className="pt-vert"><div className="num">02</div><h3>Infra & EPC</h3><p>Measurement-based progress per activity — m³ concrete poured, m of pipe laid — verifiable for client reporting and contractor bill validation.</p></div>
            <div className="pt-vert"><div className="num">03</div><h3>Interior & Fit-Out</h3><p>Task-wise progress by trade and location across overlapping civil, MEP, joinery, and finishing sequences — incomplete work surfaced before handover.</p></div>
            <div className="pt-vert"><div className="num">04</div><h3>PMC & Consultants</h3><p>Standardized daily reports, photo documentation with location stamps, and cross-project dashboards for confident milestone certification.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — DPR capture */}
      <section className="pt-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="pt-flow">
            <div>
              <span className="pt-eyebrow">Flow 01 · Daily DPR capture</span>
              <h3>Track daily work with total accuracy from the mobile app</h3>
              <p>Site engineers record progress directly from the ElevenSquare mobile app — selecting activities, entering quantities completed, logging manpower, and adding remarks. Every entry carries an engineer name, timestamp, and site location, creating a reliable execution record that management can review in real time.</p>
              <ul>
                <li>Submit structured DPRs with activity, quantity, manpower & remarks</li>
                <li>Engineer attribution + automatic timestamps on every entry</li>
                <li>Centralized storage searchable by date, activity, or site</li>
                <li>Offline-first capture — entries sync when connectivity returns</li>
              </ul>
            </div>
            <div className="pt-flow-mock">
              <div className="pt-rep">
                <div className="hd"><div className="t">Entries today · Field → Office</div><span className="tag">14 SYNCED</span></div>
                <div className="pt-rep-pdf">
                  <div className="nm">Concrete pour — S3</div>
                  <div className="meta">Vikram K. · 6.0 m³ · 18 labourers · 2m ago</div>
                  <div className="lines"><div className="ln" /><div className="ln" /></div>
                </div>
                <div className="pt-rep-pdf">
                  <div className="nm">Rebar — Beam B14</div>
                  <div className="meta">Suresh R. · 12 workers · in progress · 14m ago</div>
                  <div className="lines"><div className="ln" /><div className="ln" /></div>
                </div>
                <div className="pt-rep-pdf" style={{borderColor: '#fecaca', background: '#fef2f2'}}>
                  <div className="nm" style={{color: '#b91c1c'}}>⚠ Delay flag — East wall</div>
                  <div className="meta">Rajan M. · Material shortage · escalated · 41m ago</div>
                  <div className="lines"><div className="ln" /><div className="ln" /></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — GPS photos & quantities */}
          <div className="pt-flow flip">
            <div>
              <span className="pt-eyebrow">Flow 02 · Photo & quantity verification</span>
              <h3>Geo-tagged proof — every photo stamped with GPS, time, and activity</h3>
              <p>Every photo captured through ElevenSquare embeds GPS coordinates and a timestamp at the moment of capture. Site teams attach photos to DPR entries, link them to activities, and record executed quantities — the double-layer documentation that subcontractor billing validation, milestone certification, and client reporting all require.</p>
              <ul>
                <li>GPS-tagged, timestamped photos linked directly to DPR entries</li>
                <li>Executed quantities recorded alongside every photo</li>
                <li>Verified evidence supports billing & milestone approvals from the office</li>
                <li>No more disputes over what was completed at which location</li>
              </ul>
            </div>
            <div className="pt-flow-mock">
              <div className="pt-gps">
                <div className="head"><div className="t">GPS Photo Evidence</div><span className="ct">18 PHOTOS TODAY</span></div>
                <div className="pt-photos">
                  <div className="pt-photo">
                    <div className="img" />
                    <div>
                      <div className="gps">📍 09:41 AM · 12.9716°N 77.5946°E</div>
                      <div className="nm">Concrete — Slab S3</div>
                      <div className="qty">6.0 m³ · Vikram K.</div>
                    </div>
                    <span className="badge ok">✓ Milestone</span>
                  </div>
                  <div className="pt-photo">
                    <div className="img" style={{background: 'linear-gradient(135deg, #6b4955, #fb7185, #ffe4e6)'}} />
                    <div>
                      <div className="gps">📍 10:18 AM · 12.9352°N 77.6245°E</div>
                      <div className="nm">Rebar — Beam B12</div>
                      <div className="qty">840 kg · Suresh R.</div>
                    </div>
                    <span className="badge pend">Pending</span>
                  </div>
                  <div className="pt-photo">
                    <div className="img" style={{background: 'linear-gradient(135deg, #be185d, #f43f5e, #fdba74)'}} />
                    <div>
                      <div className="gps">📍 11:05 AM · 12.9081°N 77.6476°E</div>
                      <div className="nm">Masonry — L4</div>
                      <div className="qty">124 sqft · Rajan M.</div>
                    </div>
                    <span className="badge pend">Pending</span>
                  </div>
                </div>
                <div className="pt-gps-foot">
                  <div><div className="n">100%</div><div className="l">Stamped</div></div>
                  <div><div className="n">18</div><div className="l">Photos today</div></div>
                  <div><div className="n">3</div><div className="l">Activities</div></div>
                  <div><div className="n">0</div><div className="l">Disputes open</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Plan vs Actual dashboard */}
          <div className="pt-flow">
            <div>
              <span className="pt-eyebrow">Flow 03 · Plan vs actual dashboard</span>
              <h3>Spot delays before they escalate — across every active site</h3>
              <p>ElevenSquare calculates completion percentage per activity by comparing recorded quantities against the planned scope. The dashboard updates as field entries arrive — not once a week when reports are compiled. Activities falling behind appear with deviation indicators so PMs can act while recovery is still possible.</p>
              <ul>
                <li>Planned vs actual completion per activity, updated live</li>
                <li>Deviation indicators on activities at risk of milestone slippage</li>
                <li>Cross-site progress in one consolidated dashboard</li>
                <li>Productivity trends, slow activities & risk alerts at a glance</li>
              </ul>
            </div>
            <div className="pt-flow-mock">
              <div className="pt-plvact">
                <div className="hd"><div className="t">Progress Tracking · 3 sites</div><div className="live"><span className="d" /> LIVE</div></div>
                <div className="pt-circle-row">
                  <div className="pt-circle"><span>54%</span></div>
                  <div className="lab">
                    <b>Avg actual completion</b>
                    Plan: 60% · Actual: 54% across 3 active sites
                    <div className="ptbar"><i style={{width: '54%'}} /></div>
                  </div>
                </div>
                <div className="pt-sites">
                  <div className="pt-site">
                    <div className="nm">Whitefield Towers<span className="sub">Plan 74% · Actual 76%</span></div>
                    <div className="pct">76%</div>
                    <div className="dev ok">+2%</div>
                  </div>
                  <div className="pt-site">
                    <div className="nm">Koramangala Block C<span className="sub">Plan 63% · Actual 55%</span></div>
                    <div className="pct">55%</div>
                    <div className="dev warn">−8%</div>
                  </div>
                  <div className="pt-site">
                    <div className="nm">HSR Finishing Phase<span className="sub">Plan 48% · Actual 30%</span></div>
                    <div className="pct">30%</div>
                    <div className="dev bad">−18%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="pt-section dark">
        <div className="container">
          <span className="pt-eyebrow">Why progress tracking fails</span>
          <h2 className="pt-h2">Construction projects lose weeks not because delays happen — because nobody catches them in time</h2>
          <p className="pt-lede">These failures are not caused by careless site teams. They happen because most tracking systems were never designed to capture, verify, or consolidate daily site data at the pace construction projects demand.</p>
          <div className="pt-probs">
            <div className="pt-prob"><h4>Scattered DPRs with no reliable record</h4><p>WhatsApp messages, Excel files, handwritten registers — every site engineer uses a different format. When the office needs to verify a date or defend a milestone claim, the data is spread across dozens of threads.</p></div>
            <div className="pt-prob"><h4>Unverified progress → billing disputes</h4><p>Subcontractor bills claim completion percentages nobody recorded against assigned work. Approvals happen on estimates rather than documented execution. Retained amounts become contentious.</p></div>
            <div className="pt-prob"><h4>Delays found after they cannot be recovered</h4><p>By the time a delay appears in a weekly report, the correction window has closed. Dependent activities have started on assumed progress. The delay compounds instead of being contained.</p></div>
            <div className="pt-prob"><h4>No cross-site visibility for multi-project teams</h4><p>Site managers call PMs, who call engineers, who check records and report back verbally. Portfolio pictures reflect yesterday's situation in today's meeting — too late to allocate resources sensibly.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="pt-section">
        <div className="container">
          <span className="pt-eyebrow">How ElevenSquare works</span>
          <h2 className="pt-h2">From field entries to management dashboards — without manual compilation</h2>
          <p className="pt-lede">Most progress-tracking failures happen between the field and the office, where data gets lost, delayed, or distorted before reaching the people who need to act on it. ElevenSquare closes that gap at every step.</p>
          <div className="pt-steps">
            <div className="pt-step"><h4>Configure activities at project start</h4><p>PMs set up the activity list, planned quantities, and milestone schedule. Every DPR submitted for the project life stays comparable.</p></div>
            <div className="pt-step"><h4>Engineers submit from the field</h4><p>Site engineers select activities, enter quantities, log manpower, capture geo-tagged photos — under 5 minutes per entry, even offline.</p></div>
            <div className="pt-step"><h4>Office verifies & approves</h4><p>PMs review entries against planned quantities, check photo evidence, certify milestones for billing without a site visit.</p></div>
            <div className="pt-step"><h4>Management acts early</h4><p>Portfolio dashboards surface at-risk sites with the activities causing delay — resource reallocation while recovery is still possible.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="pt-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="pt-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"We were running three sites at once and every project manager was sending updates over WhatsApp on Friday evenings. With ElevenSquare, I can see planned vs actual completion the moment a DPR is submitted. We caught a finishing-works delay at one site in week three that would have cost us four weeks at the end."</blockquote>
            <div className="pt-quote-ba">
              <div className="pt-ba-card before">
                <div className="lbl">✕ BEFORE</div>
                <p>Progress updates over WhatsApp every Friday · No real-time view across sites · Delays visible only after they had already escalated.</p>
              </div>
              <div className="pt-ba-arr">→</div>
              <div className="pt-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Planned vs actual visible the moment a DPR is submitted · Cross-site progress in one dashboard · Deviations caught in week three, not at handover.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">RN</div>
              <div className="who">
                <b>Mr. Rajesh Nair, Director</b>
                <span>Cornerstone Project Solutions · Pune, India</span>
              </div>
              <div className="stat">
                <div className="n">4 wks</div>
                <div className="l">project delay avoided</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES */}
      <section className="pt-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="pt-eyebrow">More tracking capabilities</span>
          <h2 className="pt-h2">Everything that keeps field, office & client aligned</h2>
          <p className="pt-lede">Supplementary tracking, reporting, and communication features that keep field teams, project managers, and clients in sync throughout execution.</p>
          <div className="pt-grid6">
            <div className="pt-feat"><div className="ic">📜</div><h4>Activity-wise progress history</h4><p>Complete day-by-day history for any activity. Identify periods of low productivity and compare execution pace against the original plan.</p></div>
            <div className="pt-feat"><div className="ic">🚩</div><h4>Issue & delay flagging</h4><p>Engineers flag delays, material shortages, or blockers directly in the DPR. Each flag carries timestamp, description, and responsible party.</p></div>
            <div className="pt-feat"><div className="ic">👥</div><h4>Manpower productivity tracking</h4><p>Workers deployed per activity vs quantities completed — output-per-worker-per-day benchmarks for forecasting and resource decisions.</p></div>
            <div className="pt-feat"><div className="ic">🏆</div><h4>Milestone completion certification</h4><p>Define milestones with completion criteria. ElevenSquare calculates milestone readiness automatically as DPRs accumulate.</p></div>
            <div className="pt-feat"><div className="ic">📨</div><h4>Client progress report sharing</h4><p>Formatted reports with activity summaries, geo-tagged photos, and milestone status — shared with clients directly from the platform.</p></div>
            <div className="pt-feat"><div className="ic">✅</div><h4>Multi-level DPR approval workflow</h4><p>Site supervisor review before entries reach the management dashboard — catches errors and missing quantities before billing decisions.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section className="pt-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="pt-eyebrow">Practical guidance</span>
          <h2 className="pt-h2">4 tips to improve construction progress tracking</h2>
          <div className="pt-tips">
            <div className="pt-tip"><span className="badge">TIP 01</span><h4>Define activity lists before the first DPR is submitted</h4><p>When engineers describe activities in their own words, two people recording the same pour use different names and units. Set up activities, units, and planned quantities at project kickoff — before the first engineer opens the app on site.</p></div>
            <div className="pt-tip"><span className="badge">TIP 02</span><h4>Require quantity entries for every activity, not just %</h4><p>Percentage estimates are subjective and impossible to verify. 45 m³ of concrete poured, 320 m² of plastering completed — these are measurable, comparable, and directly usable for billing validation.</p></div>
            <div className="pt-tip"><span className="badge">TIP 03</span><h4>Review DPR data daily, not weekly</h4><p>A delay visible in a Monday report reflects something that happened on Thursday. The intervention window has closed. Build the habit of checking field entries every morning for the previous day.</p></div>
            <div className="pt-tip"><span className="badge">TIP 04</span><h4>Link milestone certifications to verified field evidence</h4><p>Before certifying any milestone for billing, check that cumulative DPR quantities support the claimed completion percentage and that geo-tagged photos exist. This check takes minutes — disputes take months.</p></div>
          </div>
        </div>
      </section>

      {/* STOP USING WHATSAPP */}
      <section className="pt-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="pt-stop">
            <div>
              <span className="pt-eyebrow">Why WhatsApp & Excel can't do this</span>
              <h3>These tools were built for communication and storage — not for verified construction progress data</h3>
              <p>WhatsApp photos carry no GPS tag, no activity link, and no timestamp metadata you can trust — making them useless when a subcontractor disputes a bill or a client questions a milestone.</p>
              <p style={{marginTop: 12}}>Excel requires manual data entry hours after fieldwork — figures entered from memory are never accurate enough for quantity-based billing or milestone verification. Compiling multi-site progress from five Excel files and five WhatsApp groups consumes management time that should go to decisions.</p>
            </div>
            <div className="pt-stop-mock">
              <div className="pt-wa-bar">
                <div className="av">SE</div>
                <div className="nm">Site Updates · Project Group<span>14 members · Friday 8:42 PM</span></div>
              </div>
              <div className="pt-wa-msgs">
                <div className="pt-wa-msg">slab pour done in 16th floor today<div className="t">8:14 PM</div></div>
                <div className="pt-wa-msg">[Photo] <span className="pt-wa-tag">NO GPS</span><div className="t">8:14 PM</div></div>
                <div className="pt-wa-msg me">how much qty? which slab number?<div className="t">8:32 PM</div></div>
                <div className="pt-wa-msg">around 6 m3 sir, S3 i think<div className="t">8:38 PM</div></div>
                <div className="pt-wa-msg me">photo timestamp says 11am — when was actual pour?<div className="t">8:40 PM</div></div>
                <div className="pt-wa-msg">will check & confirm tomorrow sir<div className="t">8:42 PM</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="pt-final">
          <h3>Stop managing progress from WhatsApp. Start tracking every site with ElevenSquare.</h3>
          <p>Construction delays cost money not because they happen, but because they go undetected until they cannot be reversed. Every day progress data lives in WhatsApp threads is a day management decides without verified information.</p>
          <div className="pt-cta" style={{justifyContent: 'center'}}>
            <Link to="/contact" className="pt-btn primary">Book a free demo →</Link>
            <Link to="/pricing" className="pt-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pt-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="pt-eyebrow">FAQ</span>
          <h2 className="pt-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="pt-faqs">
            <details className="pt-faq"><summary>What is ElevenSquare construction progress tracking software?</summary><p>A digital platform that helps contractors, developers, and EPC firms capture daily progress reports, record executed quantities, collect geo-tagged photos, and compare actual progress against planned schedules. Site engineers submit DPRs from the mobile app; project managers review verified data on a live dashboard.</p></details>
            <details className="pt-faq"><summary>How does ElevenSquare replace WhatsApp & Excel for daily reporting?</summary><p>Site engineers get a structured mobile entry form capturing activity, quantity, manpower, remarks, and geo-tagged photos in one submission. Entries sync to the management dashboard automatically — no compilation step. PMs see consistent DPR data the moment field teams submit it.</p></details>
            <details className="pt-faq"><summary>Can it capture geo-tagged photos for verification?</summary><p>Yes. Every photo embeds GPS coordinates and a timestamp at the moment of capture. Site teams link photos to specific DPR activities, connecting an image to a recorded quantity at a verified location. Photos are stored centrally, retrievable by date, activity, or site.</p></details>
            <details className="pt-faq"><summary>How does it track planned vs actual progress?</summary><p>At project setup, managers define activity lists with planned quantities. As engineers submit daily quantities, ElevenSquare calculates cumulative completion per activity and compares it against the planned baseline — with deviation indicators on activities falling behind.</p></details>
            <details className="pt-faq"><summary>Does it support tracking across multiple sites?</summary><p>Yes — every active project's data feeds into one consolidated dashboard showing planned vs actual completion, milestone status, and delay indicators side by side. Senior management uses this portfolio view to allocate resources without separate review calls per project.</p></details>
            <details className="pt-faq"><summary>How does it help prevent construction delays?</summary><p>Activities falling behind planned completion are flagged the moment daily quantity entries reveal a deviation. PMs see delay indicators at activity level — which task, by how much, for how long — rather than discovering a problem when a milestone deadline is already missed.</p></details>
            <details className="pt-faq"><summary>Can engineers submit DPRs without internet access?</summary><p>Yes. The mobile app records DPR entries, captures photos, and enters quantities offline. Entries save locally and sync to the management dashboard when connectivity is restored — with timestamps reflecting actual time of entry, not sync time.</p></details>
            <details className="pt-faq"><summary>How does it support subcontractor billing validation?</summary><p>Daily DPR entries and executed quantities link to subcontractor work orders, creating a measurement trail billing teams use to validate bills. When a subcontractor claims a completion %, approvers compare against cumulative quantities recorded — overbilling gets flagged before payment.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
