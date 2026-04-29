import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import './PlanningPage.css';

export default function PlanningPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="plg-page">
      <SiteHeader />

      {/* HERO */}
      <section className="plg-hero">
        <div className="container plg-hero-grid">
          <div>
            <span className="plg-pill"><span className="dot" /> Project Planning · BOQ-linked schedules</span>
            <h1 className="plg-h1">
              Schedule activities, track progress &amp; <span className="accent">predict delays before they hit.</span>
            </h1>
            <p className="plg-sub">
              A live, integrated construction project planning system that keeps every team aligned —
              office and site, planner and engineer — so projects deliver on time and within budget.
              Set tasks, timelines and dependencies. Capture real-time progress from site. Spot delays
              early and act while the recovery window is still open.
            </p>
            <div className="plg-cta">
              <Link to="/contact" className="plg-btn primary">Get free demo →</Link>
              <Link to="/pricing" className="plg-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="plg-gantt">
            <div className="plg-gantt-head">
              <div className="t">Prestige Villa · Active schedule · 4 of 28 activities</div>
              <span className="live">LIVE · BOQ-LINKED</span>
            </div>
            <div className="plg-kpi-row">
              <div className="plg-kpi"><div className="l">Progress</div><div className="v">68%</div><div className="d">▲ On track</div></div>
              <div className="plg-kpi"><div className="l">Float</div><div className="v">4 days</div><div className="d">▲ Healthy</div></div>
              <div className="plg-kpi warn"><div className="l">At risk</div><div className="v">2 act.</div><div className="d">▼ Steel · Conc.</div></div>
              <div className="plg-kpi"><div className="l">Budget</div><div className="v">₹49.4L</div><div className="d">▲ Locked</div></div>
            </div>
            <div className="plg-act-title">Activities · BOQ-linked · with dependencies</div>
            <div className="plg-acts">
              <div className="plg-act">
                <div className="row1">
                  <div className="nm">01 · Foundation waterproofing<span className="sub">BOQ 2.3.3 · Jun 8–12 · ₹6.4L</span></div>
                  <span className="stat done">DONE</span>
                </div>
                <div className="bar done"><i style={{width: '100%'}} /></div>
                <div className="meta"><span>Eng. Suresh</span><span className="deps">→ 03 Concrete · 04 MEP</span></div>
              </div>
              <div className="plg-act">
                <div className="row1">
                  <div className="nm">02 · Steel framing — Level 3<span className="sub">BOQ 2.2.1 · Jun 13–20 · ₹18.2L</span></div>
                  <span className="stat delay">DELAYED</span>
                </div>
                <div className="bar delay"><i style={{width: '74%'}} /></div>
                <div className="meta"><span>Eng. Rajan</span><span className="deps">→ 03 Concrete · 04 MEP</span></div>
              </div>
              <div className="plg-act">
                <div className="row1">
                  <div className="nm">03 · Concrete pour — Level 2<span className="sub">BOQ 2.3.0 · Jun 21–26 · ₹14.8L</span></div>
                  <span className="stat active">ACTIVE</span>
                </div>
                <div className="bar"><i style={{width: '45%'}} /></div>
                <div className="meta"><span>Eng. Ahmed</span><span className="deps">← 02 Steel framing</span></div>
              </div>
              <div className="plg-act">
                <div className="row1">
                  <div className="nm">04 · MEP rough-in — Level 2<span className="sub">BOQ 2.5.0 · Jun 27–Jul 4 · ₹9.2L</span></div>
                  <span className="stat plan">PLANNED</span>
                </div>
                <div className="bar"><i style={{width: '0%'}} /></div>
                <div className="meta"><span>Eng. Kothivol</span><span className="deps">← 02 Steel · 03 Concrete</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="plg-trust">
        <div className="container">
          <div className="lbl">Trusted by construction teams running dependency-driven projects</div>
          <div className="row">
            <span>BHAVYA DEVELOPERS</span>
            <span>NAMBIAR BUILDTECH</span>
            <span>SUNDARAM PROJECTS</span>
            <span>FORTIS INFRA</span>
            <span>HEM ENGINEERS</span>
            <span>REIDUS EPC</span>
          </div>
        </div>
      </section>

      {/* VERTICALS — 4 cards */}
      <section className="plg-section">
        <div className="container">
          <span className="plg-eyebrow">Built for teams where one delay can impact the entire project</span>
          <h2 className="plg-h2">Construction project planning for dependency-driven execution &amp; early delay detection</h2>
          <p className="plg-lede">When activities are tightly linked, a single missed handover compounds across the whole programme. ElevenSquare connects scheduling, dependency mapping, live field progress and delay alerts in one workflow — so the plan and the site stay in lockstep, project after project.</p>
          <div className="plg-verts">
            <div className="plg-vert"><div className="num">01</div><h3>Infra &amp; EPC companies</h3><p>Manage complex activity sequencing, dependencies and milestone-based execution across large multi-phase projects. Track the critical path and receive early alerts powered by real-time site updates.</p></div>
            <div className="plg-vert"><div className="num">02</div><h3>Builders &amp; developers</h3><p>Track multiple contractors' timelines in one live construction schedule. Identify delays early, monitor milestone progress and keep projects aligned with the delivery date you committed to clients.</p></div>
            <div className="plg-vert"><div className="num">03</div><h3>Contractors &amp; interiors firms</h3><p>Coordinate short-cycle, execution-heavy activities with frequent progress updates from site. Replace static Gantt prints with a live schedule that reflects actual on-ground progress every day.</p></div>
            <div className="plg-vert"><div className="num">04</div><h3>Industrial firms</h3><p>Plan shutdowns, commissioning activities and phased execution with accurate forecasting. Detect schedule risks early and maintain control over tightly linked, float-poor activity chains.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 4 step strip */}
      <section className="plg-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="plg-eyebrow">From BOQ to site to dashboard — one workflow, no manual handovers</span>
          <h2 className="plg-h2">The planning workflow starts at the BOQ and stays connected through to the boardroom dashboard</h2>
          <p className="plg-lede">Most planning tools create work for the office team without changing how site teams operate. ElevenSquare is built differently — the schedule begins at the BOQ, lives on the site engineer's mobile, and surfaces delay risk before milestones are missed.</p>
          <div className="plg-how">
            <div className="plg-how-card"><div className="ic">📋</div><h4>Build the schedule from the BOQ</h4><p>Every activity links to a BOQ line item with quantity, rate and budget allocation already connected. Start dates, end dates, dependencies and responsible owners are defined once — single source of truth.</p></div>
            <div className="plg-how-card"><div className="ic">📱</div><h4>Site engineers update from mobile</h4><p>At the start or end of each day, site engineers select activities worked on, enter completion %, add geo-tagged photos and flag issues. 2–5 minutes per activity. Dashboard updates the moment they submit.</p></div>
            <div className="plg-how-card"><div className="ic">⚠</div><h4>Delay risk calculated automatically</h4><p>When an activity's progress rate falls below what the schedule requires, ElevenSquare raises an alert with the activity name, days at risk and downstream activities affected — while it's still containable.</p></div>
            <div className="plg-how-card"><div className="ic">📊</div><h4>Approvals &amp; reports without manual compile</h4><p>Senior leadership view planned vs actual completion across all active projects on one dashboard, updated live from field entries. Resource reallocation and client conversations happen while recovery is still possible.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Live field progress */}
      <section className="plg-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="plg-flow">
            <div>
              <span className="plg-eyebrow">Flow 01 · Capture live progress from site through mobile</span>
              <h3>Site engineers update completion percentages and flag issues directly from the mobile app — no office intermediary</h3>
              <p>Progress entries update the project dashboard the moment they are submitted, with geo-tagged photos and quantity records linked to specific activities. Planning teams see verified current progress rather than estimates compiled from morning phone calls. The same-day visibility means bottlenecks surface the day they form, not three days later when a site visit accidentally reveals them.</p>
              <ul>
                <li>Mobile progress capture by site engineers at the point of execution</li>
                <li>Geo-tagged photographs &amp; quantity entries linked to specific BOQ activities</li>
                <li>Planned versus actual comparison auto-updating with every entry</li>
                <li>Bottlenecks surface same-day — not after the next site review</li>
              </ul>
            </div>
            <div className="plg-flow-mock">
              <div className="plg-mock">
                <div className="head"><div className="t">Mr. Kothivol's dashboard · all projects · live</div><span className="ct" style={{background:'#dcfce7', color:'#166534'}}>6 SITES ACTIVE</span></div>
                <div className="plg-mock-title">Live progress · updated today</div>
                <div className="plg-fp">
                  <div className="plg-fp-row">
                    <div className="r1"><div className="nm">Prestige Villa — Block A<span className="sub">Eng. Suresh · updated 08:42 today</span></div><div className="pct good">76%</div></div>
                    <div className="photos">📷📷📷 +4 photos · geo-tagged · ON TRACK</div>
                  </div>
                  <div className="plg-fp-row">
                    <div className="r1"><div className="nm">Mall fit-out — Level 3<span className="sub">Eng. Rajan · updated 09:50 today</span></div><div className="pct warn">43%</div></div>
                    <div className="photos">⚠ Steel delivery blocked · GRN not raised · 8 hrs delay today</div>
                  </div>
                  <div className="plg-fp-row">
                    <div className="r1"><div className="nm">Infra Block C — Foundation<span className="sub">Eng. Ahmed · updated 10:21 today</span></div><div className="pct good">91%</div></div>
                    <div className="photos">📷📷 +4 photos · geo-tagged · AHEAD OF PLAN</div>
                  </div>
                </div>
                <div className="plg-fp-stats">
                  <div className="b"><div className="v">34</div><div className="l">Geo-photos today</div></div>
                  <div className="b"><div className="v">Same day</div><div className="l">Bottleneck surfaces</div></div>
                  <div className="b"><div className="v">0</div><div className="l">Supervisor calls</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Early warning */}
          <div className="plg-flow flip">
            <div>
              <span className="plg-eyebrow">Flow 02 · Detect delays automatically with early warning alerts</span>
              <h3>Get alerted while the activity is still recoverable — not after the milestone is already missed</h3>
              <p>ElevenSquare continuously compares live progress against the planned schedule and flags activities whose current trajectory will miss their completion date — before the milestone passes. Each alert identifies the specific activity at risk, the days of float remaining, and which dependent activities will be affected if the current rate continues. Managers act while the delay is still small rather than after float has been exhausted.</p>
              <ul>
                <li>Delay alerts triggered the moment progress falls behind planned rate</li>
                <li>Impact analysis showing every downstream activity affected</li>
                <li>Days-of-float remaining surfaced on every flagged activity</li>
                <li>Early warning delivered while corrective action is still possible</li>
              </ul>
            </div>
            <div className="plg-flow-mock">
              <div className="plg-alerts-mock">
                <div className="head"><div className="t">Early-warning system · delay detection &amp; impact</div><span className="ct">3 ALERTS · LIVE</span></div>
                <div className="plg-warn-title">Active alerts · auto-detected this hour</div>
                <div className="plg-warns">
                  <div className="plg-warn crit">
                    <div className="r1"><div className="nm">Waterproofing — Block A · BOQ 2.3.3</div><span className="tg">CRITICAL</span></div>
                    <div className="desc">Current rate misses planned date by <b>4 days</b> · float exhausted · downstream <b>03 Concrete</b> &amp; <b>04 MEP</b> at risk.<br /><span className="imp">→ Impact · 2 dependent activities · ₹24L scope</span></div>
                  </div>
                  <div className="plg-warn med">
                    <div className="r1"><div className="nm">Steel framing — Level 3 · BOQ 2.2.1</div><span className="tg">MEDIUM</span></div>
                    <div className="desc">Progress rate <b>22% below plan</b> · 3 days float remaining · GRN-side bottleneck flagged by Eng. Rajan.<br /><span className="imp">→ Impact · 1 dependent activity</span></div>
                  </div>
                  <div className="plg-warn">
                    <div className="r1"><div className="nm">MEP rough-in — Level 2 · BOQ 2.5.0</div><span className="tg">WATCH</span></div>
                    <div className="desc">Predecessor 02 delayed → mobilisation date may shift <b>+3 days</b>. Subcon notified · awaiting confirmation.<br /><span className="imp">→ Impact · float still healthy</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Critical path */}
          <div className="plg-flow">
            <div>
              <span className="plg-eyebrow">Flow 03 · Track critical path &amp; dependency impact across projects</span>
              <h3>Recovery effort focuses on the activities actually determining the completion date — not the ones with float to spare</h3>
              <p>ElevenSquare identifies the critical path at any point during execution. When a delay develops on a critical-path activity, the cascading impact on successor activities is calculated and shown immediately. Teams know exactly which activities need acceleration and which have float to absorb without programme-level disruption — so weekend overtime is spent where it actually buys back the project, not where it just looks productive.</p>
              <ul>
                <li>Critical path recalculated continuously as progress is captured</li>
                <li>Activities on the critical path flagged distinctly in every view</li>
                <li>Cascading impact of any delay shown across full successor chain</li>
                <li>Acceleration effort directed where it actually shortens completion</li>
              </ul>
            </div>
            <div className="plg-flow-mock">
              <div className="plg-mock">
                <div className="head"><div className="t">Critical path &amp; float · Prestige Villa · Apr 28</div><span className="ct" style={{background:'#fee2e2', color:'#b91c1c'}}>4 ON CP</span></div>
                <div className="plg-mock-title">Critical-path activities · zero float</div>
                <div className="plg-cp-rows">
                  <div className="plg-cp-row cp"><div className="nm">02 · Steel framing — Level 3<span className="sub">Predecessor of concrete &amp; MEP</span></div><span className="float">−1 d</span><span className="tag">CP</span></div>
                  <div className="plg-cp-row cp"><div className="nm">03 · Concrete pour — Level 2<span className="sub">Determines tower handover date</span></div><span className="float">0 d</span><span className="tag">CP</span></div>
                  <div className="plg-cp-row cp"><div className="nm">06 · Lift shaft RCC<span className="sub">Single-path · no parallel option</span></div><span className="float">0 d</span><span className="tag">CP</span></div>
                </div>
                <div className="plg-mock-title">With float · safe to absorb</div>
                <div className="plg-cp-rows">
                  <div className="plg-cp-row"><div className="nm">04 · MEP rough-in — Level 2<span className="sub">Parallel paths available</span></div><span className="float">+5 d</span><span className="tag" style={{background:'#10b981'}}>FLOAT</span></div>
                  <div className="plg-cp-row"><div className="nm">07 · External plaster<span className="sub">Independent of internal RCC</span></div><span className="float">+8 d</span><span className="tag" style={{background:'#10b981'}}>FLOAT</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark — 4 cards */}
      <section className="plg-section dark">
        <div className="container">
          <span className="plg-eyebrow">Why construction schedule management fails without a connected planning system</span>
          <h2 className="plg-h2">Most schedule failures are not caused by unexpected events — they're caused by systems that cannot surface developing problems until damage has accumulated across weeks of execution</h2>
          <p className="plg-lede">Excel was built for data storage, not live construction schedule management. WhatsApp was built for messaging, not dependency mapping. Using both together for project planning produces a schedule that is always behind, always incomplete, and never trusted by the people it is meant to guide.</p>
          <div className="plg-probs">
            <div className="plg-prob"><div className="ic">🗓</div><h4>Schedules that reflect last week — not today</h4><p>Excel and desktop planning tools cannot be updated by site teams from mobile. Progress travels from site to office through phone calls and WhatsApp, gets compiled by a planner, and updates the schedule days after the work happened. By the time the planning team sees an activity is behind, the delay has already compounded through dependent tasks.</p></div>
            <div className="plg-prob"><div className="ic">👷</div><h4>Idle labour caused by unmapped dependencies</h4><p>When activity dependencies are not formally mapped, site teams discover sequencing conflicts at the moment they arrive to begin work. Plastering crew reaches the zone before masonry is complete. Workers stand idle while the preceding trade finishes. Each idle day is labour cost without production.</p></div>
            <div className="plg-prob"><div className="ic">⏰</div><h4>Delays discovered after milestones are missed</h4><p>The standard scheduling process surfaces delays at the milestone review — after the planned completion date has already passed. At that point float is consumed, acceleration costs money, and the client conversation has already become difficult. Without continuous monitoring, there is no way to catch a developing delay while it is still small enough to manage.</p></div>
            <div className="plg-prob"><div className="ic">🔀</div><h4>Site &amp; office working from different plans</h4><p>Planning engineers update the schedule in the office. Site engineers work from their understanding of the last meeting. When a design change or material delay modifies the plan, the update reaches some team members and not others. Site supervisors execute against a version of the plan that no longer reflects the current agreement.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="plg-section">
        <div className="container">
          <div className="plg-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"We were looking for construction management software that could help us share clear project updates with clients. With ElevenSquare, all the progress and cost details are visible in one place. It has made client discussions much smoother because we are now talking with actual site data instead of guesses — and our planning team is no longer compiling reports late into the evening to make sense of where each activity actually stands."</blockquote>
            <div className="plg-quote-ba">
              <div className="plg-ba-card before">
                <div className="lbl">✕ BEFORE ELEVENSQUARE</div>
                <p>Client updates based on guesses · no single source of truth · project data scattered across teams · planner spending evenings compiling Excel from WhatsApp updates.</p>
              </div>
              <div className="plg-ba-arr">→</div>
              <div className="plg-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Progress &amp; cost visible in one place · client discussions backed by real site data · BOQ-linked schedule updates the moment site engineers submit · smoother conversations.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">AN</div>
              <div className="who">
                <b>Mr. Anvesh, Founder</b>
                <span>Bhavya Developers · Building Construction Company · India</span>
              </div>
              <div className="stat">
                <div className="n">0 days</div>
                <div className="l">data lag · site to dashboard</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE — 4 cards */}
      <section className="plg-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="plg-eyebrow">Why construction teams choose ElevenSquare planning</span>
          <h2 className="plg-h2">Four reasons project managers replace Excel + WhatsApp with ElevenSquare</h2>
          <div className="plg-grid4">
            <div className="plg-why"><h4>BOQ-linked from day one</h4><p>Every activity carries a BOQ line, a budget allocation and a responsible owner before mobilisation. Scope creep is blocked at source — activities cannot be created without a BOQ linkage and a budget number.</p></div>
            <div className="plg-why"><h4>Live schedule that the site actually updates</h4><p>Mobile-first capture means site engineers spend 2–5 minutes per activity per day. The schedule stays within 24 hours of reality instead of 5 days behind by Friday.</p></div>
            <div className="plg-why"><h4>Delay alerts before milestones are missed</h4><p>Continuous comparison of actual rate vs planned rate triggers an alert the moment trajectory will miss the date. Float remaining and downstream impact shown for every alert.</p></div>
            <div className="plg-why"><h4>Critical path that drives the right interventions</h4><p>Acceleration effort is directed at activities determining the completion date — not at activities that just look behind but have float. Weekend overtime buys back the project, not just appearances.</p></div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES — 6 modules */}
      <section className="plg-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="plg-eyebrow">Additional features that strengthen construction planning</span>
          <h2 className="plg-h2">A full set of planning support tools connecting the schedule to daily execution &amp; financial tracking</h2>
          <div className="plg-modules">
            <div className="plg-mod"><div className="ic">📋</div><h5>Daily progress reports</h5><p>Auto-generated DPRs at 6 AM each day from verified field entries — variance from baseline visible at activity level, no manual compile.</p></div>
            <div className="plg-mod"><div className="ic">📷</div><h5>Geo-tagged site photography</h5><p>Every progress entry can carry geo-tagged photos. Visual proof of execution attached to the activity record, available across the team and for client review.</p></div>
            <div className="plg-mod"><div className="ic">🗂</div><h5>Portfolio dashboard</h5><p>Schedule status, delay-risk positions and milestone progress across all active projects on one screen — director-level view without morning status calls.</p></div>
            <div className="plg-mod"><div className="ic">💰</div><h5>Budget vs actual at activity level</h5><p>Every activity carries a budget that tracks against actual labour, material and subcon entries. Cost variance visible in real time, not at month-end.</p></div>
            <div className="plg-mod"><div className="ic">✅</div><h5>Multi-level task approvals</h5><p>Configurable approval hierarchies for activity completions, milestone sign-offs and schedule revisions — every decision timestamped with full audit trail.</p></div>
            <div className="plg-mod"><div className="ic">📈</div><h5>Project health report</h5><p>Automated health reports covering schedule, cost, delay-risk and completion rates from live execution data — consistent format, zero manual assembly.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS — 4 */}
      <section className="plg-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="plg-eyebrow">4 tips to manage construction project planning more efficiently</span>
          <h2 className="plg-h2">The planning system is only as useful as the discipline applied to maintaining it</h2>
          <div className="plg-tips">
            <div className="plg-tip"><div className="n">1</div><div><h5>Map activity dependencies before execution begins — not after</h5><p>Dependencies mapped after work starts reflect execution as it happened, not the plan as it should have been. Define predecessor and successor relationships for every non-trivial activity at schedule creation. The conflicts this surfaces before mobilisation cost nothing to resolve. The same conflicts discovered on site cost labour, time and contractor goodwill.</p></div></div>
            <div className="plg-tip"><div className="n">2</div><div><h5>Require field progress updates at the end of each working day</h5><p>Weekly updates produce a schedule five days behind reality at the start of every review cycle. A delay that developed on Monday appears on Friday — by which time dependent activities have already started on assumed completion. Daily updates from site engineers take 2–5 minutes per activity and keep the schedule within 24 hours of actual conditions.</p></div></div>
            <div className="plg-tip"><div className="n">3</div><div><h5>Use the schedule to run site meetings — not to report on them</h5><p>Open the live ElevenSquare dashboard at the start of each site meeting and use the delay alerts and progress variances as the agenda. The schedule shows which activities are behind, which dependencies are at risk, and which contractors need to be addressed. The meeting becomes a structured response to data rather than a verbal summary.</p></div></div>
            <div className="plg-tip"><div className="n">4</div><div><h5>Lock the baseline before execution &amp; treat change as a formal revision</h5><p>A schedule that gets informally adjusted whenever execution deviates stops being a useful control document within the first two weeks. Lock the approved baseline before work begins. When scope changes or design revisions require updates, process them as formal revisions with a date and a reason — preserving the ability to show clients what changed.</p></div></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="plg-final">
          <h3>Stop discovering delays after milestones are already missed.</h3>
          <p>Every week a construction project schedule runs behind without detection costs money that cannot be recovered and time that cannot be bought back. ElevenSquare connects BOQ-linked activity scheduling, live field progress from site engineers, and automated delay alerts in one platform — so project managers see developing problems while corrective action is still possible.</p>
          <div className="plg-cta">
            <Link to="/contact" className="plg-btn primary">Get free demo →</Link>
            <Link to="/pricing" className="plg-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="plg-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="plg-eyebrow">FAQ</span>
          <h2 className="plg-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="plg-faqs">
            <details className="plg-faq"><summary>What is ElevenSquare construction project planning software?</summary><p>It helps contractors, developers, EPC firms and interior companies create BOQ-linked activity schedules, map dependencies, capture live field progress through a mobile app, and detect delays automatically before milestones are missed. It connects office planning teams and site engineers on one platform so the schedule always reflects verified site progress rather than estimates compiled from weekly status calls.</p></details>
            <details className="plg-faq"><summary>How does ElevenSquare detect construction schedule delays before milestones are missed?</summary><p>It continuously compares actual progress rates captured from site against planned schedule targets for every active activity. When an activity's current rate will result in a missed planned completion date, the system flags it and alerts the project manager before the milestone passes — including which activity is developing a delay, how many days are at risk, and which dependent activities will be affected.</p></details>
            <details className="plg-faq"><summary>How does BOQ-linked scheduling work?</summary><p>Every activity in the project schedule connects to a specific BOQ line item with a defined budget allocation, a quantity target and a cost rate. When site engineers record progress against that activity, both the schedule position and the cost position update simultaneously. Scope additions that are not linked to a BOQ item and a budget allocation cannot be entered into the schedule, preventing informal scope creep from expanding project cost without authorisation.</p></details>
            <details className="plg-faq"><summary>Can site engineers update the construction schedule from mobile?</summary><p>Yes. Site engineers update activity completion percentages, mark task status, add geo-tagged photographs and record site issues directly through the ElevenSquare mobile app from the active site. These entries reflect on the project schedule and the planning dashboard immediately — without any office intermediary compiling or uploading the information.</p></details>
            <details className="plg-faq"><summary>Does ElevenSquare support dependency mapping and critical-path tracking?</summary><p>Yes. Project managers and planning engineers can define predecessor and successor relationships between activities across the full schedule. When a delay develops, the system automatically calculates the impact on all dependent activities downstream and reflects revised dates in the schedule. Critical-path visibility shows which activities are directly determining the completion date at any point.</p></details>
            <details className="plg-faq"><summary>What makes ElevenSquare better than Excel for project planning?</summary><p>Excel is a static document that cannot be updated from site in real time, cannot map dependencies in a way that automatically recalculates downstream impacts, and cannot generate delay alerts based on live progress. A planner who updates Excel weekly is always producing information several days behind by the time anyone acts on it. ElevenSquare provides a live schedule that updates continuously from verified field data and delivers delay alerts before milestones are missed.</p></details>
            <details className="plg-faq"><summary>Is ElevenSquare suitable for interior &amp; fit-out projects?</summary><p>Yes. Interior and fit-out projects benefit significantly because they involve tight activity sequencing across trades where one delayed activity directly prevents the next from starting. Mobile capture allows site supervisors to update activity status from within the active site space, and dependency mapping prevents the idle-crew situations that are most costly in short-cycle projects with frequent subcontractor mobilisation.</p></details>
            <details className="plg-faq"><summary>Does ElevenSquare support multi-project planning?</summary><p>Yes. Project managers and company owners can view schedule status, delay-risk positions and milestone progress across all active projects simultaneously from the portfolio dashboard. Each project maintains its own detailed activity schedule while the portfolio view shows consolidated performance across the full active workload.</p></details>
            <details className="plg-faq"><summary>How does ElevenSquare connect project planning to financial tracking?</summary><p>Every activity in the schedule carries a budget allocation linked to a BOQ line item. As site engineers record progress, the cost tracking for those activities updates alongside the schedule position. Budget versus actual comparison at activity level reflects verified execution rather than month-end estimates — when an activity is falling behind, the cost variance is visible alongside the schedule variance.</p></details>
            <details className="plg-faq"><summary>How quickly can a construction company start using ElevenSquare?</summary><p>Most construction companies have their first project schedule active within days of account setup. The mobile app is designed for site engineers and supervisors who are not software specialists, with an interface that requires minimal training before field teams can begin capturing daily progress.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
