import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './SalesManagementPage.css';

export default function SalesManagementPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="sm-page">
      <SiteHeader />

      {/* HERO */}
      <section className="sm-hero">
        <div className="container sm-hero-grid">
          <div>
            <span className="sm-pill">📈 Sales Management · CRM</span>
            <h1>Stop losing leads to WhatsApp &amp; Excel. <strong>Win more projects.</strong></h1>
            <p>Capture every enquiry, build BOQ-linked quotations with margin visibility, and convert confirmed leads directly into projects — without losing revenue before work even begins.</p>
            <ul>
              <li>Every lead from Facebook, WhatsApp, calls &amp; referrals in one pipeline</li>
              <li>BOQ-linked quotations with margin visibility before any quote is sent</li>
              <li>Confirmed leads convert directly into projects — no manual handover</li>
            </ul>
            <div className="sm-cta">
              <Link to="/contact" className="sm-btn sm-btn-p">Get Free Demo →</Link>
              <Link to="/pricing" className="sm-btn sm-btn-g">Check Pricing</Link>
            </div>
          </div>

          <div className="sm-inbox">
            <div className="sm-inbox-head">
              <h5>Unified inbox · 42 leads this month</h5>
              <span className="ct">LIVE</span>
            </div>
            <div className="sm-lead-row">
              <span className="src wa">💬</span>
              <div className="nm">DCC Builders · Villa<small>WhatsApp · captured 09:14</small></div>
              <span className="amt">₹48L</span>
            </div>
            <div className="sm-lead-row">
              <span className="src fb">f</span>
              <div className="nm">Suresh Reddy · Fit-out<small>Facebook ad · 10:03</small></div>
              <span className="amt">₹12L</span>
            </div>
            <div className="sm-lead-row">
              <span className="src web">🌐</span>
              <div className="nm">Theeran Mech · MEP<small>Website form · 11:47</small></div>
              <span className="amt">₹22L</span>
            </div>
            <div className="sm-lead-row">
              <span className="src ref">⭐</span>
              <div className="nm">Mr. Kathirvel · Industrial<small>Referral · 12:22</small></div>
              <span className="amt">₹65L</span>
            </div>
            <div className="sm-lead-row">
              <span className="src call">📞</span>
              <div className="nm">Bhavya Group · Block A<small>Inbound call · 14:08</small></div>
              <span className="amt">₹38L</span>
            </div>
            <div className="sm-inbox-foot">
              <div><b>42</b><small>leads</small></div>
              <div><b>0</b><small>missed</small></div>
              <div><b>5</b><small>sources</small></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="sm-trust">
        <div className="container">
          <h6>Used by contractors, builders, developers and EPC firms</h6>
          <div className="sm-trust-row">
            <span>BHAVYA</span><span>DCC</span><span>THEERAN AVANT</span><span>SOBHA</span><span>INTERIA</span><span>VASCON</span>
          </div>
        </div>
      </section>

      {/* IDEAL FOR (3 verticals) */}
      <section className="sm-section alt">
        <div className="container">
          <div className="sm-section-head">
            <span className="sm-eye">Built for construction sales</span>
            <h2 className="sm-h2">Where one missed follow-up costs an entire project.</h2>
            <p className="sm-lead">Every company type gets a structured pre-sales system built around BOQs, rate libraries and margin visibility — so every quote protects profit from the first number entered.</p>
          </div>
          <div className="sm-vert">
            <article className="sm-vcard">
              <span className="ic">🛋️</span>
              <b>01</b>
              <h4>Interior &amp; fit-out firms</h4>
              <p>High enquiry volumes, frequent design revisions, razor-thin margins. Pre-set rate templates and BOQ-linked margin analysis so competitive pricing never costs profitability.</p>
            </article>
            <article className="sm-vcard">
              <span className="ic">⚙️</span>
              <b>02</b>
              <h4>Specialty contractors</h4>
              <p>MEP, structural and fit-out scopes compete on precision pricing. BOQ-linked quotations with cost breakdowns ensure every proposal carries verified rates, not estimates.</p>
            </article>
            <article className="sm-vcard">
              <span className="ic">🏗️</span>
              <b>03</b>
              <h4>Building &amp; civil contractors</h4>
              <p>Centralize every lead source. Standardize rate libraries across project types. Give sales teams margin visibility before any quote leaves the office.</p>
            </article>
          </div>
        </div>
      </section>

      {/* DEEP FEATURES — 3 flows */}
      <section className="sm-section">
        <div className="container">
          <div className="sm-section-head">
            <span className="sm-eye">From enquiry to confirmed project</span>
            <h2 className="sm-h2">One pre-sales workflow with no manual handovers.</h2>
            <p className="sm-lead">Lead capture, BOQ-linked quotations with margin analysis, automated follow-ups and direct project conversion — connected end-to-end so revenue never leaks before site mobilization.</p>
          </div>

          {/* Flow 1 — Quotation builder */}
          <div className="sm-flow">
            <div>
              <span className="sm-eye">01 · BOQ-linked quotations</span>
              <h3 className="sm-h2" style={{ fontSize: 30 }}>Built-in margin analysis on every quote you send.</h3>
              <p>Generate accurate quotations and BOQs in minutes using pre-set templates and your own verified rate library. Cost breakdowns and profit margin analysis are visible before any quote leaves the system. Every proposal protects margins instead of guessing at them.</p>
              <ul>
                <li>Pre-set templates and verified rate library</li>
                <li>Built-in margin and cost analysis before sending</li>
                <li>Compare versions to optimize pricing &amp; profitability</li>
              </ul>
            </div>
            <div className="sm-quote-mock">
              <div className="sm-quote-head"><h5>Quotation Builder</h5><span className="v">v3</span></div>
              <div className="sm-qmeta"><b>DCC Builders — Villa Block A</b> · Mumbai · 2,400 sqft · QT-2024-0088</div>
              <div className="sm-qrow"><div className="nm">OPC 53 Cement<small>BOQ 2.1</small></div><span className="qty">240 bags</span><span className="rate">₹510<span className="lib">LIBRARY</span></span></div>
              <div className="sm-qrow"><div className="nm">TMT Steel 16mm<small>BOQ 3.2</small></div><span className="qty">4.0 MT</span><span className="rate">₹60.5k<span className="lib">LIBRARY</span></span></div>
              <div className="sm-qrow"><div className="nm">Labour — Masons<small>BOQ 5.1</small></div><span className="qty">20 days</span><span className="rate">₹520<span className="lib">LIBRARY</span></span></div>
              <div className="sm-qfoot">
                <div><small>Cost</small><b>₹37.1L</b></div>
                <div><small>Quote</small><b>₹50.5L</b></div>
                <div className="margin"><small>Margin</small><b>26%</b></div>
              </div>
            </div>
          </div>

          {/* Flow 2 — Pipeline */}
          <div className="sm-flow flip">
            <div>
              <span className="sm-eye">02 · Unified pipeline</span>
              <h3 className="sm-h2" style={{ fontSize: 30 }}>Every lead source in one structured pipeline.</h3>
              <p>Leads from Facebook ads, WhatsApp, website forms and direct referrals enter automatically with source tracking, owner assignment and conversion stage visible at a glance. Sales managers see total volume by source and stage from one dashboard — no manual updates from team members.</p>
              <ul>
                <li>Auto-import from Facebook, WhatsApp and website</li>
                <li>Source tags, owner and probability on every lead</li>
                <li>Conversion analytics by channel and project type</li>
              </ul>
            </div>
            <div className="sm-pipe">
              <h5>Pipeline · this month</h5>
              <div className="sm-stage"><div className="st">New<small>Captured</small></div><div className="bar"><div style={{ width: '100%' }} /></div><span className="ct">42</span></div>
              <div className="sm-stage"><div className="st">Contacted<small>Followed up</small></div><div className="bar"><div style={{ width: '74%' }} /></div><span className="ct">31</span></div>
              <div className="sm-stage"><div className="st">Quoted<small>BOQ sent</small></div><div className="bar"><div style={{ width: '52%' }} /></div><span className="ct">22</span></div>
              <div className="sm-stage"><div className="st">Negotiating<small>v2 / v3</small></div><div className="bar"><div style={{ width: '28%' }} /></div><span className="ct">12</span></div>
              <div className="sm-stage"><div className="st">Won<small>→ Projects</small></div><div className="bar"><div style={{ width: '17%' }} /></div><span className="ct">7</span></div>
            </div>
          </div>

          {/* Flow 3 — Lead-to-project */}
          <div className="sm-flow">
            <div>
              <span className="sm-eye">03 · Lead → project handover</span>
              <h3 className="sm-h2" style={{ fontSize: 30 }}>Confirmed leads convert directly into active projects.</h3>
              <p>When a lead reaches confirmed status, the agreed BOQ, scope, rates and client commitments carry into the execution system in one action. Site teams start with verified information from day one — not reconstructed scope from scattered conversations and verbal handovers.</p>
              <ul>
                <li>Zero re-entry between sales and site teams</li>
                <li>BOQ, scope and rates carried into project execution</li>
                <li>Automated follow-up reminders on every active deal</li>
              </ul>
            </div>
            <div className="sm-tl">
              <h5>Lead → project · 10 days</h5>
              <div className="sm-tl-row done"><span className="day">DAY 01</span><div className="body"><b>Lead captured · WhatsApp</b><p>DCC Builders — Villa Block A · ₹48L · auto-tagged source &amp; owner.</p></div></div>
              <div className="sm-tl-row done"><span className="day">DAY 03</span><div className="body"><b>Site visit &amp; first quote (v1)</b><p>BOQ generated from rate library · margin 24% verified before sending.</p></div></div>
              <div className="sm-tl-row done"><span className="day">DAY 07</span><div className="body"><b>Quote v3 · optimized</b><p>Version comparison shows scope adjustments. Margin held at 26%.</p></div></div>
              <div className="sm-tl-row fire"><span className="day">DAY 10</span><div className="body"><b>Project LIVE · transferred</b><p>BOQ v3 LOCKED · rates carried · scope synced. 0 re-entry.</p></div></div>
              <div className="sm-tl-foot">
                <div><b>0</b><small>re-entry</small></div>
                <div><b>26%</b><small>margin held</small></div>
                <div><b>10d</b><small>cycle</small></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="sm-section dark">
        <div className="container">
          <div className="sm-section-head">
            <span className="sm-eye">Where construction revenue leaks</span>
            <h2 className="sm-h2">It starts in the sales process — not on site.</h2>
            <p className="sm-lead">Most construction companies trace failures to execution. The real leakage starts earlier — leads disappearing into chats, quotes built on guessed rates, follow-ups that depend on memory.</p>
          </div>
          <div className="sm-probs">
            <article className="sm-pcard"><b>LEAK 01</b><h4>Leads lost before anyone follows up</h4><p>Facebook, WhatsApp, calls and referrals arrive simultaneously. Without a structured system, high-value leads go cold between conversations. One missed crore-value enquiry costs more than an entire year of CRM software.</p></article>
            <article className="sm-pcard"><b>LEAK 02</b><h4>Quotations built on guessed rates</h4><p>Quotes get assembled from old Excel BOQ templates with rates nobody verified. Margins that looked healthy during quoting erode the moment procurement begins — because the rates used to win never reflected real cost.</p></article>
            <article className="sm-pcard"><b>LEAK 03</b><h4>Sales data never reaches site teams</h4><p>When a lead converts, scope and rates get verbally summarized to execution. Details get lost in translation. Site teams execute from incomplete information while project P&amp;L already reflects margins sales quietly eroded.</p></article>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 4 steps */}
      <section className="sm-section alt">
        <div className="container">
          <div className="sm-section-head">
            <span className="sm-eye">How it works</span>
            <h2 className="sm-h2">From enquiry to active project, in four moves.</h2>
            <p className="sm-lead">A connected pre-sales workflow that captures every enquiry, protects margins on every quote, and hands off cleanly to execution.</p>
          </div>
          <div className="sm-steps">
            <article className="sm-step"><h4>Capture every lead source</h4><p>Auto-import from Facebook, WhatsApp, website and direct calls. Source, owner and stage attached on entry.</p></article>
            <article className="sm-step"><h4>Quote from rate library</h4><p>Pre-set templates + verified rates. Margin and cost breakdown visible before the quote leaves the system.</p></article>
            <article className="sm-step"><h4>Follow up on schedule</h4><p>Automated reminders on every active lead. Conversation history logged. No reliance on memory or sticky notes.</p></article>
            <article className="sm-step"><h4>Convert to live project</h4><p>One action carries BOQ, scope and rates into execution. Site teams start with verified data on day one.</p></article>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="sm-section">
        <div className="container">
          <div className="sm-quote">
            <div className="stars">★★★★★</div>
            <blockquote>&ldquo;Before Onsite, we built every BOQ from an old Excel file and hoped the rates were still accurate. Now ElevenSquare gives us a live rate library — every quotation shows cost breakdown and margin before we send it. We stopped guessing and started winning profitable projects.&rdquo;</blockquote>
            <div className="sm-quote-ba">
              <div className="col bef">
                <h6>BEFORE</h6>
                <p>BOQ built from stale Excel rates. Margins discovered missing after winning. No cost visibility before quotation.</p>
              </div>
              <div className="arrow">→</div>
              <div className="col aft">
                <h6>AFTER</h6>
                <p>Live rate library. Cost breakdown and margin visible before sending. Winning profitable projects consistently.</p>
              </div>
            </div>
            <div className="who"><b>Mr. Kathirvel, Founder</b> · Theeran Avant · Erode, Tamil Nadu · Mechanical construction</div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES — 6 */}
      <section className="sm-section alt">
        <div className="container">
          <div className="sm-section-head">
            <span className="sm-eye">Extended features</span>
            <h2 className="sm-h2">Pipeline analytics, version control &amp; margin reports.</h2>
            <p className="sm-lead">Beyond lead tracking and quotation generation — every stage of the pre-sales cycle connected to verified execution data.</p>
          </div>
          <div className="sm-grid6">
            <article className="sm-fcard"><span className="ic">📊</span><h4>Lead source &amp; conversion analytics</h4><p>Source tags on every lead. Conversion rates by channel update automatically — see which sources produce profitable projects.</p></article>
            <article className="sm-fcard"><span className="ic">📑</span><h4>Quotation version control</h4><p>Every revision saved as a separate version with date, changes and rate adjustments. Compare versions before sending.</p></article>
            <article className="sm-fcard"><span className="ic">📚</span><h4>Rate library &amp; templates</h4><p>Centralized material, labour and subcontractor rates. Pre-set BOQ templates standardize quote formats across project types.</p></article>
            <article className="sm-fcard"><span className="ic">⏰</span><h4>Follow-up reminders &amp; deal stages</h4><p>Auto-reminders on every active lead. Deal stage tracking shows what is progressing, stalling or needs immediate attention.</p></article>
            <article className="sm-fcard"><span className="ic">📈</span><h4>Margin &amp; profitability reports</h4><p>Cost breakdown, markup and profit % across all quotations and won projects — see which segments deliver the strongest margins.</p></article>
            <article className="sm-fcard"><span className="ic">🔄</span><h4>Lead-to-project with BOQ handover</h4><p>One action carries agreed BOQ, scope and rates into execution. No verbal handover, no re-entry, no scope mismatch.</p></article>
          </div>
        </div>
      </section>

      {/* STOP MANAGING ON WHATSAPP & EXCEL */}
      <section className="sm-section">
        <div className="container">
          <div className="sm-stop">
            <div>
              <span className="sm-eye">The hidden cost</span>
              <h2 className="sm-h2" style={{ fontSize: 32 }}>Stop managing construction sales on WhatsApp &amp; Excel.</h2>
              <p>Excel has no lead pipeline, no follow-up system, no rate library with margin analysis. WhatsApp has no structured history, no BOQ trail, no reminders when a high-value enquiry goes cold. Sales managed across both loses revenue silently — before a single activity is scheduled.</p>
              <ul>
                <li>Leads tracked in WhatsApp chats go cold the moment the conversation moves to the next thread.</li>
                <li>Excel BOQs copied from old projects carry outdated rates that erode margins before work begins.</li>
                <li>Memory-based follow-ups mean serious enquiries go unanswered for days without anyone noticing.</li>
                <li>When a deal closes in WhatsApp, scope and rates never reach execution without manual re-entry.</li>
              </ul>
            </div>
            <div className="sm-stop-mock">
              <h5>Cost of unstructured sales · monthly</h5>
              <div className="row"><div className="l"><b>Leads gone cold</b>WhatsApp chat moved on</div><span className="v bad">−14</span></div>
              <div className="row"><div className="l"><b>Margin erosion</b>Stale rates in BOQ</div><span className="v bad">−8.4%</span></div>
              <div className="row"><div className="l"><b>Re-entry overhead</b>Sales → execution</div><span className="v bad">12 hrs</span></div>
              <div className="row"><div className="l"><b>Forgotten follow-ups</b>No reminder system</div><span className="v bad">−9</span></div>
              <div className="row"><div className="l"><b>With ElevenSquare CRM</b>Structured pipeline</div><span className="v good">→ 0</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="sm-final">
        <div className="container">
          <h2>Stop losing construction projects to missed follow-ups and guessed rates.</h2>
          <p>One pre-sales system where every lead is captured, every quotation carries verified rates with margin analysis, and every confirmed deal converts directly into a project — without re-entry between sales and execution.</p>
          <div className="sm-cta" style={{ justifyContent: 'center' }}>
            <Link to="/contact" className="sm-btn sm-btn-p">Get Free Demo →</Link>
            <Link to="/pricing" className="sm-btn sm-btn-g">Check Pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sm-section alt">
        <div className="container">
          <div className="sm-section-head">
            <span className="sm-eye">FAQs</span>
            <h2 className="sm-h2">Construction CRM · frequent questions.</h2>
          </div>
          <div className="sm-faq">
            <details>
              <summary>What is construction CRM software?</summary>
              <p>A platform built specifically for contractors, builders and developers to manage the pre-sales cycle — from first enquiry to confirmed project. Unlike generic CRM tools designed for retail or services, construction CRM handles BOQ-linked quotations, rate libraries with margin analysis, multi-channel lead capture from Facebook and WhatsApp, and direct conversion of confirmed leads into active projects with agreed scope and rates carried into execution.</p>
            </details>
            <details>
              <summary>How does ElevenSquare construction CRM work?</summary>
              <p>Four connected steps. Leads enter automatically from Facebook ads, WhatsApp, website forms and referrals into one structured pipeline with source tracking. Sales teams generate BOQ-linked quotations from a verified rate library with cost breakdown and margin analysis built in. Automated follow-up reminders ensure every active lead gets contacted on schedule. When a lead is confirmed, it converts directly into an active project carrying the agreed BOQ and scope into execution without manual handover.</p>
            </details>
            <details>
              <summary>How is it different from generic CRM tools like Zoho or Salesforce?</summary>
              <p>Generic CRM tools manage contacts and pipelines but cannot generate BOQ-linked quotations, maintain a construction rate library with margin analysis, or convert a confirmed lead directly into a project with BOQ and scope carried into execution. ElevenSquare connects the pre-sales cycle to project planning, budgeting and execution in one platform — replacing CRM, quotation tool and project management software in one go.</p>
            </details>
            <details>
              <summary>How does it prevent margin erosion in quotations?</summary>
              <p>Through a centralized rate library that sales teams maintain regularly, accessible to every team member generating quotations. Cost breakdown and profit margin analysis are visible before any quote leaves the system. Sales teams see exactly what margin a project will deliver before committing to a price — rather than discovering insufficient margin when procurement costs arrive weeks later.</p>
            </details>
            <details>
              <summary>How does it handle leads from Facebook and WhatsApp?</summary>
              <p>Leads import automatically from Facebook ad campaigns, website forms and WhatsApp without manual entry. Every lead carries its source tag, assigned owner, project type and initial status. Sales managers see total pipeline volume broken down by source, stage and probability from one dashboard. Lead source analytics show which channels produce the most profitable projects.</p>
            </details>
            <details>
              <summary>How do automated follow-up reminders work?</summary>
              <p>Every active lead carries a follow-up date and assigned owner. When the date arrives, an automatic reminder fires to the responsible sales member with lead details, last conversation summary and current deal stage attached. Follow-up history logs automatically after each interaction. Managers see which leads have pending follow-ups, which are overdue, and which team members are following through.</p>
            </details>
            <details>
              <summary>How does it convert a confirmed lead into a project?</summary>
              <p>When a lead reaches confirmed status, the system converts the enquiry into an active project in one action. The agreed BOQ, scope, client information and rate commitments carry directly into the execution system without manual re-entry or verbal handover. Project managers and site engineers start with complete, verified information from day one — eliminating the scope mismatches and margin surprises verbal handovers create.</p>
            </details>
            <details>
              <summary>Does it handle quotation revisions and version control?</summary>
              <p>Yes. Every revision is saved as a separate version with date, rate changes and scope modifications recorded. Sales teams compare versions before sending the final quote. When clients request revisions, the original remains accessible — eliminating the version confusion that happens when quotations get revised across email and WhatsApp threads.</p>
            </details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
