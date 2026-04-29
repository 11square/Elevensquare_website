import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './ReportsAnalyticsPage.css';

export default function ReportsAnalyticsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="ra-page">
      <SiteHeader />

      {/* HERO */}
      <section className="ra-hero">
        <div className="container ra-hero-grid">
          <div>
            <span className="ra-pill"><span className="dot" /> Reports & Analytics · 100+ Smart Reports</span>
            <h1 className="ra-h1">
              Get 100+ smart reports for every stage <span className="accent">of your construction project.</span>
            </h1>
            <p className="ra-sub">
              A robust construction analytics and reporting engine that helps leadership identify
              trends, control costs, and make decisions with confidence — built on real-time site
              data, not Monday-morning Excel compiles. Live dashboards, auto-generated DPRs, and
              one-click export across every active project from one platform.
            </p>
            <div className="ra-cta">
              <Link to="/contact" className="ra-btn primary">Get free demo →</Link>
              <Link to="/pricing" className="ra-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="ra-dash">
            <div className="ra-dash-head">
              <div className="t">Portfolio health · 6 active projects</div>
              <span className="live">LIVE · 100+ reports</span>
            </div>
            <div className="ra-kpi-row">
              <div className="ra-kpi"><div className="l">Budget</div><div className="v">₹4.2 Cr</div><div className="d">▲ On track</div></div>
              <div className="ra-kpi"><div className="l">Spent</div><div className="v">₹2.8 Cr</div><div className="d">▲ 66%</div></div>
              <div className="ra-kpi"><div className="l">Progress</div><div className="v">68%</div><div className="d">▲ Ahead</div></div>
              <div className="ra-kpi warn"><div className="l">Variance</div><div className="v">+2.1%</div><div className="d">▼ Mat.</div></div>
            </div>
            <div className="ra-coverage-title">Report coverage · category-wise</div>
            <div className="ra-coverage">
              <div className="ra-cov"><div className="lbl">Finance & cost</div><div className="bar"><i style={{width: '88%'}} /></div><div className="pct">88%</div></div>
              <div className="ra-cov"><div className="lbl">Site progress</div><div className="bar"><i style={{width: '72%'}} /></div><div className="pct">72%</div></div>
              <div className="ra-cov"><div className="lbl">Labour & payroll</div><div className="bar"><i style={{width: '61%'}} /></div><div className="pct">61%</div></div>
              <div className="ra-cov"><div className="lbl">Procurement</div><div className="bar"><i style={{width: '55%'}} /></div><div className="pct">55%</div></div>
            </div>
            <div className="ra-alert-title">Smart alerts · auto-detected</div>
            <div className="ra-alerts">
              <div className="ra-alert warn"><span className="ic">⚠</span><div className="desc"><b>Cost overrun</b> — Materials +2.1% · Orchid Towers · auto-detected</div><span className="tag">COST</span></div>
              <div className="ra-alert good"><span className="ic">📈</span><div className="desc"><b>Labour productivity up 8%</b> — NH-48 site · vs last month</div><span className="tag">PROD</span></div>
              <div className="ra-alert"><span className="ic">💰</span><div className="desc"><b>Collection due ₹38.4L</b> — RA #6 certified · Apr 14</div><span className="tag">CASH</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="ra-trust">
        <div className="container">
          <div className="lbl">Trusted by 10,000+ construction companies for live reporting</div>
          <div className="row">
            <span>SUNDARAM PROJECTS</span>
            <span>BHAVYA DEVELOPERS</span>
            <span>FORTIS CONSTRUCTIONS</span>
            <span>NAMBIAR BUILDTECH</span>
            <span>HEM ENGINEERS</span>
            <span>REIDUS INFRA</span>
          </div>
        </div>
      </section>

      {/* VERTICALS — 3 cards */}
      <section className="ra-section">
        <div className="container">
          <span className="ra-eyebrow">Who this analytics & reporting engine is built for</span>
          <h2 className="ra-h2">Designed for leadership, project teams & finance — anyone whose Monday-morning decision quality depends on data already being current</h2>
          <p className="ra-lede">Construction reporting fails when the data feeding it is three days old by the time it reaches the boardroom. ElevenSquare gives every layer of the company the same live source of truth — executive dashboards for leadership, real-time site analytics for PMs, and auto-synced cost & vendor reporting for finance.</p>
          <div className="ra-verts">
            <div className="ra-vert"><div className="num">01</div><h3>CEOs & project directors</h3><p>A single, company-wide view of every active project — executive dashboards covering project health, cost vs budget, cash flow indicators, and performance trends, updated automatically as site data flows in. Strategic decisions without waiting for the weekly MIS pack.</p></div>
            <div className="ra-vert"><div className="num">02</div><h3>Project managers</h3><p>Track daily progress, material consumption, labour productivity, and schedule deviations through real-time site analytics. Spot issues early, compare planned vs actual, and take corrective action before delays or overruns escalate into recoverable losses.</p></div>
            <div className="ra-vert"><div className="num">03</div><h3>Finance & procurement teams</h3><p>Monitor purchase spends, vendor-wise costs, pending bills, and budget utilisation using accurate auto-synced reports. Replace manual reconciliation with reliable cost and performance reporting across every active site.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 4 step strip */}
      <section className="ra-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ra-eyebrow">How ElevenSquare reports & analytics work</span>
          <h2 className="ra-h2">Every business metric in one real-time analytics engine — no manual compilation</h2>
          <p className="ra-lede">Site data flows automatically from procurement, labour, progress, and billing into a unified analytics layer. From there it powers ready-made reports, customisable filters, intelligent dashboards, and one-click exports — leadership clarity without the team spending hours collecting data instead of analysing it.</p>
          <div className="ra-how">
            <div className="ra-how-card"><div className="ic">📚</div><h4>100+ ready-made reports</h4><p>Material usage, labour, subcontractor billing, progress tracking, budgets, profit, productivity, inventory, invoicing, vendor spends — every operational dimension covered out of the box.</p></div>
            <div className="ra-how-card"><div className="ic">🔍</div><h4>Customisable filters for deep analysis</h4><p>Drill down by project, date range, team, department, vendor, site, or any user-defined field — slice the same data set every way leadership needs to see it.</p></div>
            <div className="ra-how-card"><div className="ic">📊</div><h4>Intelligent dashboards</h4><p>Real-time KPIs for financial control, progress tracking, and operational efficiency — visual analytics that turn raw site data into the decisions Monday-morning meetings actually need.</p></div>
            <div className="ra-how-card"><div className="ic">📤</div><h4>Export & share in one click</h4><p>Generate PDF or Excel reports for management meetings, client sharing, or internal monitoring — schedule them, email them, share them on WhatsApp directly from the platform.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Cost leakage */}
      <section className="ra-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="ra-flow">
            <div>
              <span className="ra-eyebrow">Flow 01 · Identify cost leakages before they become losses</span>
              <h3>Link budgets, actuals, bills & material usage — detect overspending instantly, decide before the project closes</h3>
              <p>Cost overruns usually surface only after bills are processed or the month-end review is done — by then the recovery window has closed. ElevenSquare continuously compares planned vs actual across every cost category, flags vendor rate creep against agreed PO rates, and surfaces material wastage and labour idle hours in real time. Decisions move from reactive damage control to proactive intervention.</p>
              <ul>
                <li>Budget vs actuals compared live by category — civil, materials, labour, subcon</li>
                <li>Vendor rate trends tracked against PO rate — creep flagged the first time</li>
                <li>Material wastage & labour idle hours surfaced from daily site entries</li>
                <li>Early detection means losses are avoided — not absorbed at month-end</li>
              </ul>
            </div>
            <div className="ra-flow-mock">
              <div className="ra-leak">
                <div className="head"><div className="t">Cost leakage detection · live · 2 alerts</div><span className="ct">LIVE</span></div>
                <div className="ra-leak-title">Budget vs actual · category-wise · auto-updated</div>
                <div className="ra-bv-rows">
                  <div className="ra-bv-row"><div className="lbl">Civil work</div><div className="bar"><i style={{width: '72%'}} /></div><div className="pct">72%</div></div>
                  <div className="ra-bv-row"><div className="lbl">Materials</div><div className="bar warn"><i style={{width: '94%'}} /></div><div className="pct warn">94% ⚠</div></div>
                  <div className="ra-bv-row"><div className="lbl">Labour</div><div className="bar"><i style={{width: '61%'}} /></div><div className="pct">61%</div></div>
                  <div className="ra-bv-row"><div className="lbl">Subcontractor</div><div className="bar"><i style={{width: '55%'}} /></div><div className="pct">55%</div></div>
                </div>
                <div className="ra-leak-title">Vendor rate trends vs PO rate</div>
                <div className="ra-vendor-rows">
                  <div className="ra-vendor-row"><div className="nm">Shri Cement Traders<span className="sub">Material · OPC 53</span></div><div className="rate">₹428/bag</div><span className="delta up">▲ +₹8 vs PO</span></div>
                  <div className="ra-vendor-row"><div className="nm">RK Civil Works<span className="sub">Subcontractor · RCC</span></div><div className="rate">₹4,200/m³</div><span className="delta ok">✓ At PO rate</span></div>
                  <div className="ra-vendor-row"><div className="nm">KE Crane Services<span className="sub">Equipment · hire</span></div><div className="rate">₹6,800/day</div><span className="delta up">▲ +₹800 creep</span></div>
                </div>
                <div className="ra-leak-stats">
                  <div className="b"><span className="ic">🧱</span><div><div className="v">+22 bags · cement</div><div className="l">Material waste</div></div></div>
                  <div className="b"><span className="ic">👷</span><div><div className="v">3.2 hrs · Site 2</div><div className="l">Labour idle</div></div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Automated reporting */}
          <div className="ra-flow flip">
            <div>
              <span className="ra-eyebrow">Flow 02 · Make faster decisions with automated reporting</span>
              <h3>Auto-generated · one-click export · zero manual compilation</h3>
              <p>Manual Excel reporting consumes the time leadership should be spending on the analysis the report exists to support. ElevenSquare auto-generates the daily progress report, cost breakdown, vendor spend summary, labour attendance, and 100+ other operational reports on a defined schedule — with PDF and Excel export available on every report at a single click. Teams stop collecting data and start interrogating it.</p>
              <ul>
                <li>DPR · cost report · vendor summary · payroll — auto-generated daily</li>
                <li>PDF and Excel export available on every report at one click</li>
                <li>Schedule reports to email or WhatsApp at a defined time, daily or weekly</li>
                <li>Custom filters by project, vendor, site, period, role — every angle</li>
              </ul>
            </div>
            <div className="ra-flow-mock">
              <div className="ra-lib">
                <div className="head"><div className="t">Report library · generated today</div><span className="ct">AUTO · 100+ REPORTS</span></div>
                <div className="ra-lib-title">Recently generated · all projects</div>
                <div className="ra-lib-rows">
                  <div className="ra-rep"><div className="ic">📋</div><div className="nm">Daily Progress Report (DPR)<span className="sub">Auto-generated · 06:00 AM daily</span></div><span className="fmt">PDF</span><span className="auto">AUTO</span></div>
                  <div className="ra-rep"><div className="ic">💰</div><div className="nm">Cost vs Budget · Orchid Towers<span className="sub">Category-wise · weekly</span></div><span className="fmt">XLSX</span><span className="auto">AUTO</span></div>
                  <div className="ra-rep"><div className="ic">📦</div><div className="nm">Vendor Spend Summary<span className="sub">Top 20 by value · monthly</span></div><span className="fmt">PDF</span><span className="auto">AUTO</span></div>
                  <div className="ra-rep"><div className="ic">👷</div><div className="nm">Labour Attendance & Productivity<span className="sub">All sites · daily</span></div><span className="fmt">XLSX</span><span className="auto">AUTO</span></div>
                  <div className="ra-rep"><div className="ic">🧾</div><div className="nm">Receivables Aging Report<span className="sub">All projects · weekly</span></div><span className="fmt">PDF</span><span className="auto">AUTO</span></div>
                </div>
                <div className="ra-lib-foot">
                  <div className="b"><div className="v">132</div><div className="l">Generated today</div></div>
                  <div className="b"><div className="v">0</div><div className="l">Manual entry</div></div>
                  <div className="b"><div className="v">14h</div><div className="l">Time saved/wk</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — Real-time visibility */}
          <div className="ra-flow">
            <div>
              <span className="ra-eyebrow">Flow 03 · Real-time visibility across all projects</span>
              <h3>One live dashboard — every project, every metric, every layer of the organisation</h3>
              <p>Live dashboards consolidate progress, costs, labour, materials, subcontractors, and billing for every active project on one screen — and the same data set powers role-specific views from director-level portfolio health down to PM-level activity progress. Project health is visible instantly, productivity metrics surface in real time, and delays or overruns are stopped before they escalate into recoverable losses.</p>
              <ul>
                <li>Portfolio dashboard for leadership · project view for PMs · cost view for finance</li>
                <li>All views fed from the same live data — no version-conflict numbers in meetings</li>
                <li>Updates push automatically as DPRs, bills, attendance & POs are recorded</li>
                <li>Mobile drill-down — same dashboard from a site visit as from the boardroom</li>
              </ul>
            </div>
            <div className="ra-flow-mock">
              <div className="ra-leak">
                <div className="head"><div className="t">Portfolio health · all 6 projects · Apr 28 11:42 AM</div><span className="ct">LIVE</span></div>
                <div className="ra-leak-title">Avg progress · 68% · 3 ahead of plan</div>
                <div className="ra-bv-rows">
                  <div className="ra-bv-row"><div className="lbl">Orchid Towers</div><div className="bar"><i style={{width: '74%'}} /></div><div className="pct">74%</div></div>
                  <div className="ra-bv-row"><div className="lbl">Aurum Heights B</div><div className="bar"><i style={{width: '62%'}} /></div><div className="pct">62%</div></div>
                  <div className="ra-bv-row"><div className="lbl">Casa Vista Interiors</div><div className="bar"><i style={{width: '88%'}} /></div><div className="pct">88%</div></div>
                  <div className="ra-bv-row"><div className="lbl">NH-44 Embankment</div><div className="bar warn"><i style={{width: '48%'}} /></div><div className="pct warn">48% ⚠</div></div>
                </div>
                <div className="ra-leak-title">Smart alerts · auto-detected this hour</div>
                <div className="ra-vendor-rows">
                  <div className="ra-vendor-row"><div className="nm">Schedule slip · NH-44<span className="sub">3 days behind · embankment Phase 2</span></div><div className="rate">−3 days</div><span className="delta up">SLIP</span></div>
                  <div className="ra-vendor-row"><div className="nm">Productivity gain · Orchid<span className="sub">Plastering crew · vs last week</span></div><div className="rate">+12%</div><span className="delta ok">▲ GAIN</span></div>
                  <div className="ra-vendor-row"><div className="nm">Material reorder · Casa<span className="sub">MS rod · stock days &lt; 4</span></div><div className="rate">3.2 days</div><span className="delta up">REORDER</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark — 4 cards */}
      <section className="ra-section dark">
        <div className="container">
          <span className="ra-eyebrow">Why companies choose ElevenSquare reporting & analytics</span>
          <h2 className="ra-h2">Most reporting fails not because the data isn't there — but because it isn't current, isn't connected, and isn't surfaced to the people who would act on it</h2>
          <p className="ra-lede">When site data sits in WhatsApp, costs sit in Tally, and progress sits in a PM's notebook — every Monday becomes a fresh data-collection exercise instead of a decision meeting. Four predictable failure patterns repeat on every project running on email and Excel.</p>
          <div className="ra-probs">
            <div className="ra-prob"><div className="ic">📡</div><h4>Lack of real-time project visibility</h4><p>Most teams rely on delayed MIS reports, Excel sheets, and WhatsApp updates — by the time data reaches management, it is already outdated. ElevenSquare delivers real-time project dashboards consolidating progress, costs, and productivity across sites — decisions based on live data, not three-day-old assumptions.</p></div>
            <div className="ra-prob"><div className="ic">📉</div><h4>Cost & budget deviations spotted too late</h4><p>Cost overruns surface only after bills are processed or month-end reviews are done. By then recovery is difficult. With cost vs budget analytics, ElevenSquare continuously compares planned and actual spends — helping teams identify leakages, deviations, and risk areas early instead of reacting after closure.</p></div>
            <div className="ra-prob"><div className="ic">🧩</div><h4>Fragmented data across teams & tools</h4><p>Project, finance, procurement, and management teams work on disconnected systems — leading to mismatched numbers and reporting conflicts. ElevenSquare acts as a single source of truth, auto-syncing site data into centralised reports and executive dashboards so everyone sees the same verified numbers.</p></div>
            <div className="ra-prob"><div className="ic">📐</div><h4>No clear measurement of project performance</h4><p>Without standardised KPIs, construction performance is judged subjectively — making it hard to improve productivity or forecast outcomes. ElevenSquare enables KPI tracking covering progress, labour efficiency, material usage, and trends — turning raw data into actionable insight through visual analytics.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="ra-section">
        <div className="container">
          <div className="ra-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"I was running seven projects simultaneously and getting project updates through WhatsApp messages and weekly Excel files from site managers. By the time I read the report, the numbers were already three days old and the situation on site had changed. I was making critical decisions based on data that was never current. ElevenSquare gives me a live dashboard showing cost position, progress, and outstanding issues across all seven projects at the same time. I now spend my Monday morning reviewing actual data instead of chasing updates. The visibility alone changed how I run this business."</blockquote>
            <div className="ra-quote-ba">
              <div className="ra-ba-card before">
                <div className="lbl">✕ BEFORE ELEVENSQUARE</div>
                <p>WhatsApp updates and weekly Excel files · data 3 days old before it reached leadership · decisions based on stale numbers across 7 projects.</p>
              </div>
              <div className="ra-ba-arr">→</div>
              <div className="ra-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Live dashboard — cost, progress, and issues across all projects simultaneously · real-time data every morning · leadership decisions backed by current facts.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">KS</div>
              <div className="who">
                <b>Mr. Karthik Sundaram, Managing Director</b>
                <span>Sundaram Projects Pvt. Ltd. · Multi-Site Residential & Commercial · Chennai, Tamil Nadu</span>
              </div>
              <div className="stat">
                <div className="n">7 sites</div>
                <div className="l">live on one dashboard</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE — 4 cards */}
      <section className="ra-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ra-eyebrow">Why leadership teams choose ElevenSquare</span>
          <h2 className="ra-h2">Four reasons company owners replace MIS spreadsheets with ElevenSquare</h2>
          <div className="ra-grid4">
            <div className="ra-why"><h4>Live data, not Monday-morning compiles</h4><p>Dashboards refresh as DPRs, bills, attendance and POs are recorded — so the meeting is about what to do, not about reconciling whose number is correct.</p></div>
            <div className="ra-why"><h4>Cost leakage caught early — not at month-end</h4><p>Budget vs actual, vendor rate creep, material waste and labour idle alerts surface in real time. The recovery window stays open instead of closing silently.</p></div>
            <div className="ra-why"><h4>Single source of truth · zero version conflicts</h4><p>Project, finance, procurement and PMC all query the same data set. The number on the director's screen is the number on the site engineer's phone.</p></div>
            <div className="ra-why"><h4>Hours saved · every week · every team</h4><p>Auto-generated DPRs, scheduled exports, and one-click PDF/Excel free 10–15 hours per week per project that today goes into manual report assembly.</p></div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES — 6 modules */}
      <section className="ra-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ra-eyebrow">Additional capabilities</span>
          <h2 className="ra-h2">Built for every layer — from site app to boardroom dashboard</h2>
          <div className="ra-modules">
            <div className="ra-mod"><div className="ic">📊</div><h5>Standardised KPI library</h5><p>Pre-built KPIs covering progress, productivity, cost performance, labour efficiency, vendor performance, billing & cash flow — applied uniformly across every project.</p></div>
            <div className="ra-mod"><div className="ic">🎛</div><h5>Custom executive dashboards</h5><p>Build your own dashboards with drag-and-drop widgets — chart, table, KPI tile, trendline — from any data set in the platform. Save & share with your team.</p></div>
            <div className="ra-mod"><div className="ic">⏰</div><h5>Scheduled report delivery</h5><p>Schedule any report to email or WhatsApp at a defined time — daily DPR at 6 AM, weekly cost summary Monday 9 AM, monthly board pack on the 1st. Never miss a cycle.</p></div>
            <div className="ra-mod"><div className="ic">📱</div><h5>Mobile drill-down</h5><p>Same dashboards available on mobile — open the app from a site visit and see the same cost, progress, and alerts you'd see from your office screen, with full drill-down.</p></div>
            <div className="ra-mod"><div className="ic">⚖</div><h5>Multi-project comparison</h5><p>Side-by-side compare any 2–6 projects on cost performance, progress velocity, labour productivity, vendor spend, or any metric — surface what's working and what isn't.</p></div>
            <div className="ra-mod"><div className="ic">🔒</div><h5>Full audit trail on every action</h5><p>Every entry, edit, approval and export logged with user, timestamp, and before/after value — defensible audit trail for client, statutory, or internal review.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS — 4 */}
      <section className="ra-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ra-eyebrow">4 tips to get the most from construction reporting</span>
          <h2 className="ra-h2">The dashboard only works if the data feeding it is accurate, current & complete</h2>
          <div className="ra-tips">
            <div className="ra-tip"><div className="n">1</div><div><h5>Define the 6–8 KPIs leadership actually reviews</h5><p>A 50-metric dashboard nobody reads is worse than a 6-metric one everyone watches. Identify the small set of KPIs that drive Monday-morning decisions — cost variance, schedule variance, productivity, receivables aging — and build the leadership view around those, with everything else available on drill-down.</p></div></div>
            <div className="ra-tip"><div className="n">2</div><div><h5>Make site data entry a daily habit — not a weekly exercise</h5><p>The accuracy of every report depends on whether DPRs, attendance, GRNs, and bills are entered daily at site. Daily entry produces verified current data. Weekly entry produces estimates from memory. Set the expectation early: end of day = end of entries, every site, every day.</p></div></div>
            <div className="ra-tip"><div className="n">3</div><div><h5>Schedule the same report at the same time every cycle</h5><p>Reports that arrive at unpredictable times get ignored. Reports that land at 6 AM every Monday become the basis of the 9 AM review. Use scheduled delivery for the daily DPR, the weekly cost summary, and the monthly board pack — the predictability is what makes them useful.</p></div></div>
            <div className="ra-tip"><div className="n">4</div><div><h5>Act on alerts within 24 hours — or turn them off</h5><p>Smart alerts only earn attention if they consistently lead to action. Alerts that are repeatedly ignored train the team to ignore all alerts. Either tighten the threshold so the alert is meaningful, or turn it off — half-attention to alerts is worse than none.</p></div></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="ra-final">
          <h3>Stop running projects on three-day-old numbers.</h3>
          <p>Every Monday morning spent compiling MIS spreadsheets is a Monday morning that wasn't spent on the decision the spreadsheet was meant to inform. ElevenSquare gives leadership, project teams and finance the same live source of truth — with 100+ ready reports, intelligent dashboards, and one-click export across every active site, in real time.</p>
          <div className="ra-cta">
            <Link to="/contact" className="ra-btn primary">Get free demo →</Link>
            <Link to="/pricing" className="ra-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ra-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ra-eyebrow">FAQ</span>
          <h2 className="ra-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="ra-faqs">
            <details className="ra-faq"><summary>What is ElevenSquare construction reporting & analytics software?</summary><p>A centralised system that converts live site data into structured reports, dashboards, and performance insights. It helps construction companies track project progress, costs, productivity, and overall project health in real time — without relying on manual Excel-based reporting or weekly MIS compilations from disconnected sources.</p></details>
            <details className="ra-faq"><summary>Why do construction companies need reporting & analytics software?</summary><p>Construction projects generate large volumes of data across sites, teams, and processes. Without a reporting and analytics system, this data remains fragmented and delayed. ElevenSquare automates progress reporting, cost analysis, and KPI tracking — allowing teams to identify issues early, reduce decision delays, and maintain better control over execution.</p></details>
            <details className="ra-faq"><summary>Does ElevenSquare provide real-time project dashboards?</summary><p>Yes. ElevenSquare offers real-time project dashboards that visually display key metrics such as progress percentage, cost performance, productivity trends, and pending actions. These dashboards update automatically as site data is recorded — giving management live visibility without waiting for manual updates from site teams or finance.</p></details>
            <details className="ra-faq"><summary>How does ElevenSquare help with cost vs budget analytics?</summary><p>ElevenSquare continuously compares planned budgets against actual expenses recorded from procurement, labour, and site usage. This allows teams to track deviations early, identify cost leakages, and take corrective actions before overruns escalate beyond the recovery window.</p></details>
            <details className="ra-faq"><summary>How does ElevenSquare ensure my reports are always accurate?</summary><p>ElevenSquare syncs data in real time from your site teams, procurement entries, bills, and progress updates — ensuring your reports always reflect the latest status. Every report carries the same data source, so director-level dashboards and PM-level views always agree on the underlying numbers.</p></details>
            <details className="ra-faq"><summary>Can I customise reports based on my business needs?</summary><p>Yes. You can filter by project, vendor, activity, date range, department, and even user-defined fields. Custom executive dashboards can be built using drag-and-drop widgets — chart, table, KPI tile, trendline — from any data set in the platform.</p></details>
            <details className="ra-faq"><summary>Does ElevenSquare replace the need for Excel reporting?</summary><p>Yes. ElevenSquare automates all major construction reports. You can still export to Excel if your clients, auditors, or accounting systems need it — but the manual compile-from-disconnected-sources cycle disappears.</p></details>
            <details className="ra-faq"><summary>What kind of KPIs can leadership track?</summary><p>Budget vs actuals, material consumption, labour strength and productivity, subcontractor performance, project schedule deviation, billing status, cash flow trends, vendor rate trends, retention balance, receivables aging, and more — every operational metric a construction leadership team would want on one dashboard.</p></details>
            <details className="ra-faq"><summary>Does ElevenSquare provide an audit trail of all approvals?</summary><p>Yes. Every action is logged with a timestamp, approver name, comments, and status — ensuring full transparency and a defensible audit trail for client, statutory, or internal review of any decision the platform supported.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
