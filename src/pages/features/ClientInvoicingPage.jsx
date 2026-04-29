import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './ClientInvoicingPage.css';

export default function ClientInvoicingPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="ci-page">
      <SiteHeader />

      {/* HERO */}
      <section className="ci-hero">
        <div className="container ci-hero-grid">
          <div>
            <span className="ci-pill"><span className="dot" /> Client Invoicing · BOQ-Linked RA Bills</span>
            <h1 className="ci-h1">
              Track invoices, collections & progress <span className="accent">in one connected system.</span>
            </h1>
            <p className="ci-sub">
              Most construction billing disputes start before the invoice is even sent — when bills are
              assembled manually from measurement books, WhatsApp updates, and BOQ spreadsheets that
              may not reflect the latest revision. ElevenSquare generates RA bills directly from
              verified executed quantities, links every line item to the BOQ it claims, and tracks
              collections across all active projects in real time.
            </p>
            <div className="ci-cta">
              <Link to="/contact" className="ci-btn primary">Get free demo →</Link>
              <Link to="/pricing" className="ci-btn ghost">Check pricing</Link>
            </div>
          </div>
          <div className="ci-ra">
            <div className="ci-ra-head">
              <div className="t">RA Bill #7 — Orchid Towers<span className="sub">Client: Bhavya Developers · BOQ Rev. 3 · Mar 1–31, 2026</span></div>
              <div className="id">RA #07</div>
            </div>
            <div className="ci-ra-table">
              <div className="ci-ra-row head"><span className="code">BOQ</span><span className="desc">Description</span><span className="qty">Exec. qty</span><span className="amt">Amount</span></div>
              <div className="ci-ra-row"><span className="code">BOQ-S-04</span><span className="desc">RCC columns M25</span><span className="qty">142 m³</span><span className="amt">₹10.4L</span></div>
              <div className="ci-ra-row"><span className="code">BOQ-S-07</span><span className="desc">Slab concrete</span><span className="qty">96 m³</span><span className="amt">₹7.2L</span></div>
              <div className="ci-ra-row"><span className="code">BOQ-F-02</span><span className="desc">Brickwork 230mm</span><span className="qty">840 sqm</span><span className="amt">₹5.9L</span></div>
              <div className="ci-ra-row"><span className="code">BOQ-F-06</span><span className="desc">Plastering internal</span><span className="qty">620 sqm</span><span className="amt">₹2.8L</span></div>
            </div>
            <div className="ci-ra-total">
              <div><div className="l">RA BILL #7 TOTAL · 4 BOQ items verified</div></div>
              <div className="v">₹26.3L</div>
            </div>
            <div className="ci-ra-stats">
              <div className="s"><div className="n">100%</div><div className="l">Qty verified</div></div>
              <div className="s"><div className="n">Auto</div><div className="l">No manual entry</div></div>
              <div className="s"><div className="n">✓</div><div className="l">From site data</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="ci-trust">
        <div className="container">
          <div className="lbl">Trusted by 10,000+ contractors, developers, EPC firms & PMC teams</div>
          <div className="row">
            <span>NAMBIAR BUILDTECH</span>
            <span>BHAVYA DEVELOPERS</span>
            <span>FORTIS CONSTRUCTIONS</span>
            <span>SHIVAM DEVELOPERS</span>
            <span>HEM ENGINEERS</span>
            <span>REIDUS INFRA</span>
          </div>
        </div>
      </section>

      {/* VERTICALS — 4 cards */}
      <section className="ci-section">
        <div className="container">
          <span className="ci-eyebrow">Built for teams where billing disputes & collection delays drain project cash flow</span>
          <h2 className="ci-h2">Designed for finance teams, project managers & owners managing multiple concurrent projects where billing accuracy directly determines working capital</h2>
          <p className="ci-lede">Construction collections fail when invoices cannot be defended with evidence at the point a client questions them. ElevenSquare connects BOQ, daily progress, and invoice generation in one workflow — so every bill submitted reflects what site data confirms was completed, not what the billing team estimated from a phone call with the project manager.</p>
          <div className="ci-verts">
            <div className="ci-vert"><div className="num">01</div><h3>Contractors & developers</h3><p>BOQ-linked invoice generation from verified executed quantities with full supporting measurement records attached — every bill submitted withstands scrutiny from the client's QS without revision cycles that delay certification and push payment further out.</p></div>
            <div className="ci-vert"><div className="num">02</div><h3>Interior & fit-out firms</h3><p>Milestone-based and progress-linked invoicing with photographic evidence and completion records attached — billing conversations are based on documented completion rather than contractor assertion about what was done and when.</p></div>
            <div className="ci-vert"><div className="num">03</div><h3>Infra & EPC companies</h3><p>BOQ-driven RA bill generation with measurement records linked to specific BOQ line items — reducing the certification cycles that formal client billing processes impose when bills carry measurement discrepancies or incorrect rate references.</p></div>
            <div className="ci-vert"><div className="num">04</div><h3>PMC & project consultants</h3><p>Independent visibility into the progress records and BOQ-linked measurement data that contractor invoices are generated from — certification reviews become faster and more reliable when both parties work from the same verified site data.</p></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 4 step strip */}
      <section className="ci-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ci-eyebrow">How it works</span>
          <h2 className="ci-h2">From BOQ to collected payment — one continuous workflow</h2>
          <p className="ci-lede">ElevenSquare connects BOQ-linked activity scheduling, daily progress recording, RA bill generation from verified executed quantities, internal invoice approval, client dispatch, and collection tracking in one continuous workflow — so every stage of the billing cycle is connected and traceable from the same platform.</p>
          <div className="ci-how">
            <div className="ci-how-card"><div className="ic">📋</div><h4>Daily progress against BOQ items</h4><p>Site engineers update executed quantities against specific BOQ-linked activities through the mobile app every day. These verified entries are the source data feeding every RA bill — no measurement book to locate, no phone call to estimate progress.</p></div>
            <div className="ci-how-card"><div className="ic">📄</div><h4>Invoice generated in minutes</h4><p>Billing team selects the period, reviews executed quantities pre-populated from verified site data, and generates the RA bill. Agreed BOQ rates pull automatically · retention applies per contract · tax components calculate inline.</p></div>
            <div className="ci-how-card"><div className="ic">✅</div><h4>Internal review before dispatch</h4><p>Generated invoice routes through configured approval workflow. PM verifies quantities · finance checks rates & tax · owner approves above thresholds. Errors that cause client rejection caught here, not after dispatch.</p></div>
            <div className="ci-how-card"><div className="ic">💰</div><h4>Collection tracked in real time</h4><p>Dispatched invoice creates a tracked receivable showing certification and payment status. Outstanding receivables across all projects on one dashboard · overdue invoices flagged automatically when due date passes.</p></div>
          </div>
        </div>
      </section>

      {/* FLOW 1 — Internal Approval Workflow */}
      <section className="ci-section" style={{paddingTop: 0}}>
        <div className="container">
          <div className="ci-flow">
            <div>
              <span className="ci-eyebrow">Flow 01 · Internal invoice approval before client dispatch</span>
              <h3>Catch the errors that cause client rejection — before the client ever sees the bill</h3>
              <p>Every RA bill in ElevenSquare passes through a configured internal review workflow before it reaches the client. Project managers verify executed quantities and BOQ linkage. Finance teams check rate references, tax components, and retention deduction calculations. Company owners approve invoices above defined value thresholds. The errors that cause client invoice rejections — incorrect quantities, wrong rate references, missing variation approvals, incomplete tax entries — are caught internally rather than triggering a certification cycle reset that pushes payment back by weeks.</p>
              <ul>
                <li>Internal review configured by project role and invoice value threshold</li>
                <li>Rate references, tax components & retention checked before client dispatch</li>
                <li>Billing errors caught internally — no client-rejection certification reset</li>
                <li>Every approval timestamped — defensible audit trail on every invoice</li>
              </ul>
            </div>
            <div className="ci-flow-mock">
              <div className="ci-app-card">
                <div className="head"><div className="t">Invoice approval workflow · Internal review · 3 cleared today</div><span className="ct">IN REVIEW</span></div>
                <div className="ci-bill-banner">
                  <div className="top">
                    <div className="nm">RA Bill #7 — Orchid Towers<span className="sub">Bhavya Developers · Mar 2026 · 4 BOQ items</span></div>
                    <div className="amt">₹26.3L</div>
                  </div>
                </div>
                <div className="ci-stages-title">Approval stages</div>
                <div className="ci-stages">
                  <div className="ci-stage done">
                    <div className="av">VK</div>
                    <div className="nm">Vikram K.<span className="role">Project Manager · Quantities verified · 4/4 items · 11:20 AM</span></div>
                    <span className="tag">APPROVED ✓</span>
                  </div>
                  <div className="ci-stage now">
                    <div className="av">AD</div>
                    <div className="nm">Anita D.<span className="role">Finance · Rates · Tax · Retention check · 2 of 3 done</span></div>
                    <span className="tag">REVIEWING</span>
                  </div>
                  <div className="ci-stage">
                    <div className="av">RK</div>
                    <div className="nm">R. Kumar<span className="role">Owner · Final approval · Bills &gt; ₹10L · triggered after finance</span></div>
                    <span className="tag wait">PENDING</span>
                  </div>
                </div>
                <div className="ci-caught-title">Caught internally · before client dispatch</div>
                <div className="ci-caught">
                  <div className="ci-flag"><span className="ic">📈</span><div className="desc"><b>Rate mismatch</b> — delivery charges ₹6,800 vs PO ₹4,200</div><span className="tag">RATE</span></div>
                  <div className="ci-flag"><span className="ic">🧾</span><div className="desc"><b>Tax entry incomplete</b> — CGST not split correctly on BOQ-F-06</div><span className="tag">TAX</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 2 — Receivables dashboard */}
          <div className="ci-flow flip">
            <div>
              <span className="ci-eyebrow">Flow 02 · Collection tracking & receivables across all projects</span>
              <h3>Manage follow-up from a current view — not from a Monday-morning Excel compile</h3>
              <p>Every invoice dispatched from ElevenSquare creates a tracked receivable — invoice amount, dispatch date, expected payment date based on contract terms, certification status, and current payment receipt status. The collection dashboard shows outstanding receivables across all active projects simultaneously: invoices pending certification, certified invoices awaiting payment, overdue invoices that have passed their contractual due date, and partially paid invoices. Overdue invoices flag automatically the moment a due date passes — collection follow-up happens at the right time, not when someone notices the bank account is low.</p>
              <ul>
                <li>Every dispatched invoice tracked with certification & payment status live</li>
                <li>Outstanding receivables across all projects on one consolidated dashboard</li>
                <li>Overdue invoices flagged automatically when contractual due date passes</li>
                <li>Aging buckets surface which collections need follow-up this week</li>
              </ul>
            </div>
            <div className="ci-flow-mock">
              <div className="ci-rec">
                <div className="head"><div className="t">Receivables · all active projects · Apr 28</div><span className="ct">LIVE</span></div>
                <div className="ci-rec-total">
                  <div className="l">Outstanding receivables</div>
                  <div className="v">₹3.84 Cr</div>
                  <div className="sub">Across 6 active projects · 14 invoices outstanding · ₹84.2L overdue</div>
                </div>
                <div className="ci-aging">
                  <div className="b"><div className="v">₹1.62Cr</div><div className="l">Pending cert</div></div>
                  <div className="b"><div className="v">₹1.38Cr</div><div className="l">0–30 days</div></div>
                  <div className="b warn"><div className="v">₹54L</div><div className="l">31–60 days</div></div>
                  <div className="b bad"><div className="v">₹30L</div><div className="l">60+ days</div></div>
                </div>
                <div className="ci-rec-rows">
                  <div className="ci-rec-row">
                    <div className="nm">Orchid Towers · Bhavya Developers<span className="sub">RA Bill #7 · dispatched Apr 02 · due Apr 30</span></div>
                    <div className="amt">₹26.3L</div>
                    <span className="tag cert">CERTIFIED</span>
                  </div>
                  <div className="ci-rec-row">
                    <div className="nm">Aurum Heights B · Bhavya Developers<span className="sub">RA Bill #11 · dispatched Mar 18 · due Apr 18</span></div>
                    <div className="amt">₹54.0L</div>
                    <span className="tag over">10 DAYS OVERDUE</span>
                  </div>
                  <div className="ci-rec-row">
                    <div className="nm">Casa Vista Interiors · Sharma Group<span className="sub">Milestone #4 · dispatched Apr 22 · pending QS</span></div>
                    <div className="amt">₹12.8L</div>
                    <span className="tag pend">PENDING CERT</span>
                  </div>
                  <div className="ci-rec-row">
                    <div className="nm">NH-44 Embankment · NHAI<span className="sub">RA Bill #4 · dispatched Feb 20 · due Mar 22</span></div>
                    <div className="amt">₹30.0L</div>
                    <span className="tag over">38 DAYS OVERDUE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3 — BOQ-linked generation */}
          <div className="ci-flow">
            <div>
              <span className="ci-eyebrow">Flow 03 · BOQ-linked RA bill generation with progress verification</span>
              <h3>Bills assembled in minutes from verified data — not in half a day from disconnected sources</h3>
              <p>Client invoices in ElevenSquare generate directly from BOQ line items linked to the project and the executed quantities recorded against those items through daily site progress tracking. The billing team selects the billing period, reviews the executed quantities confirmed in the system during that period against the BOQ, and generates the invoice from verified data — without manually assembling from disconnected measurement books and BOQ spreadsheets that may not reflect the latest revision. Every line item references the specific BOQ item and the verified executed quantity it claims, making the invoice immediately defensible when a client's engineer or QS reviews it.</p>
              <ul>
                <li>RA bills generated directly from BOQ items & verified executed quantities</li>
                <li>Every line traceable to specific BOQ item & supporting measurement record</li>
                <li>Billing period selectable — quantities for that period auto-populated</li>
                <li>BOQ revision-locked — never bill from a stale spreadsheet again</li>
              </ul>
            </div>
            <div className="ci-flow-mock">
              <div className="ci-app-card">
                <div className="head"><div className="t">BOQ-linked generation · Period: Mar 1–31, 2026</div><span className="ct" style={{background: '#f0fdfa', color: 'var(--lp-good)'}}>VERIFIED</span></div>
                <div className="ci-bill-banner">
                  <div className="top">
                    <div className="nm">Orchid Towers · BOQ Rev. 3<span className="sub">42 BOQ items active · 4 with progress this period</span></div>
                    <div className="amt">₹26.3L</div>
                  </div>
                </div>
                <div className="ci-stages-title">Period progress sourced from daily DPRs</div>
                <div className="ci-stages">
                  <div className="ci-stage done">
                    <div className="av">📋</div>
                    <div className="nm">BOQ-S-04 · RCC columns M25<span className="role">142 m³ executed · 18 DPR entries · ₹10.4L @ rate ₹7,324/m³</span></div>
                    <span className="tag">SOURCED ✓</span>
                  </div>
                  <div className="ci-stage done">
                    <div className="av">📋</div>
                    <div className="nm">BOQ-S-07 · Slab concrete<span className="role">96 m³ executed · 11 DPR entries · ₹7.2L @ rate ₹7,500/m³</span></div>
                    <span className="tag">SOURCED ✓</span>
                  </div>
                  <div className="ci-stage done">
                    <div className="av">📋</div>
                    <div className="nm">BOQ-F-02 · Brickwork 230mm<span className="role">840 sqm executed · 24 DPR entries · ₹5.9L @ rate ₹702/sqm</span></div>
                    <span className="tag">SOURCED ✓</span>
                  </div>
                  <div className="ci-stage done">
                    <div className="av">📋</div>
                    <div className="nm">BOQ-F-06 · Plastering internal<span className="role">620 sqm executed · 19 DPR entries · ₹2.8L @ rate ₹452/sqm</span></div>
                    <span className="tag">SOURCED ✓</span>
                  </div>
                </div>
                <div className="ci-caught-title">All 4 line items pulled directly from verified DPRs · zero manual entry</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark — 4 cards */}
      <section className="ci-section dark">
        <div className="container">
          <span className="ci-eyebrow">Why construction client billing creates disputes that delay payment</span>
          <h2 className="ci-h2">Most billing disputes are not caused by clients refusing to pay — they are caused by invoices that cannot be defended with evidence at the point the client questions them</h2>
          <p className="ci-lede">When the BOQ sits in one spreadsheet, progress lives in WhatsApp, and bills get assembled in another file from memory — every billing cycle becomes a fresh negotiation. Four predictable failure patterns repeat on every project running invoicing through email and Excel.</p>
          <div className="ci-probs">
            <div className="ci-prob"><div className="ic">📊</div><h4>Invoices assembled manually from disconnected sources</h4><p>Billing teams pull executed quantities from measurement books, cross-reference against a BOQ spreadsheet that may be a version behind, and manually calculate amounts from progress updates gathered through phone calls. Every step introduces an error opportunity — a quantity from the wrong revision, a percentage based on what the PM said, a rate that doesn't match the agreed schedule. These errors cause invoice rejections that restart the payment clock from zero.</p></div>
            <div className="ci-prob"><div className="ic">📷</div><h4>Billing claims that cannot be supported with evidence</h4><p>A client's engineer questioning a specific RA bill line is asking one question: what was done to justify this amount and where is the evidence? A team working from manual measurement books, WhatsApp photos in mixed-project groups, and Excel BOQs cannot answer quickly. The invoice gets questioned, evidence takes days to assemble, and the certification cycle extends by weeks before payment restarts.</p></div>
            <div className="ci-prob"><div className="ic">📉</div><h4>No visibility into which invoices are paid and which are overdue</h4><p>Companies running multiple concurrent projects cannot maintain an accurate receivables position through Excel and email tracking. Getting current collection status across all projects requires opening multiple files, checking dispatched and certified invoices, identifying overdue ones, and compiling a position already outdated by review time. Overdue invoices are not flagged until someone specifically looks for them — collection delays compound silently.</p></div>
            <div className="ci-prob"><div className="ic">🔀</div><h4>Variation billing mixed into main contract RA bills</h4><p>Variation costs included in main contract RA bills create certification delays because a client disputing a specific variation can hold the entire bill pending resolution. The undisputed main contract work — the majority of the bill — waits while contractor and client negotiate an amount that may be 5% of the total invoice. Without a system that separates variation invoices, every dispute becomes a cash flow event.</p></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="ci-section">
        <div className="container">
          <div className="ci-quote">
            <div className="stars">★★★★★</div>
            <blockquote>"Our invoices were prepared manually in Excel with no connection to actual site progress. Clients would dispute the amount because they had no way to verify what work had been completed. Every billing cycle involved three or four rounds of back-and-forth before payment was released, sometimes delaying collection by six to eight weeks. ElevenSquare generates our invoices directly from BOQ items and recorded site progress. Every invoice now comes with a progress breakdown that clients can see and verify. Our billing disputes dropped to zero and collection timelines shortened by over a month."</blockquote>
            <div className="ci-quote-ba">
              <div className="ci-ba-card before">
                <div className="lbl">✕ BEFORE ELEVENSQUARE</div>
                <p>Manual Excel invoices with no progress linkage · client disputes on every billing cycle · collection delayed 6–8 weeks per invoice while back-and-forth resolved.</p>
              </div>
              <div className="ci-ba-arr">→</div>
              <div className="ci-ba-card after">
                <div className="lbl">✓ AFTER ELEVENSQUARE</div>
                <p>Invoices generated from BOQ & verified site progress · clients can see and verify the breakdown · zero billing disputes · collections faster by over a month.</p>
              </div>
            </div>
            <div className="meta">
              <div className="av">AN</div>
              <div className="who">
                <b>Mr. Arjun Nambiar, CEO</b>
                <span>Nambiar Buildtech · Residential & Township Projects · Thrissur, Kerala</span>
              </div>
              <div className="stat">
                <div className="n">35+ days</div>
                <div className="l">faster collection cycle</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE — 4 cards */}
      <section className="ci-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ci-eyebrow">Why companies choose ElevenSquare</span>
          <h2 className="ci-h2">Four reasons finance teams switch from Excel-and-email billing to ElevenSquare</h2>
          <div className="ci-grid4">
            <div className="ci-why"><h4>Defensible bills on first submission</h4><p>Every line traces to a BOQ item and a verified executed quantity from daily DPRs. When the client's QS questions a line, the evidence is one click away — not a multi-day measurement-book hunt.</p></div>
            <div className="ci-why"><h4>Zero-rejection internal approval</h4><p>Rate, tax, retention, and BOQ-linkage checks happen internally before dispatch. Errors that would have triggered a certification reset are caught at the desk where they were made.</p></div>
            <div className="ci-why"><h4>Live receivables across all projects</h4><p>Outstanding by aging bucket, by project, by client — on one dashboard. Overdue flags surface automatically the day a due date passes, not when finance compiles the spreadsheet.</p></div>
            <div className="ci-why"><h4>Variation isolation protects cash flow</h4><p>Variation invoices raise separately under their change order references — a disputed variation never holds up an undisputed main-contract RA bill in the same cycle.</p></div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES — 6 modules */}
      <section className="ci-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ci-eyebrow">Additional capabilities</span>
          <h2 className="ci-h2">Strengthen client invoicing across the full billing & collection lifecycle</h2>
          <div className="ci-modules">
            <div className="ci-mod"><div className="ic">🏦</div><h5>Retention tracking & release</h5><p>Auto-deducted retention per contract terms with full visibility into accumulated balance, release milestones, and amounts due at completion — per project, per client.</p></div>
            <div className="ci-mod"><div className="ic">🔀</div><h5>Variation invoice management</h5><p>Raise variation invoices separately under approved change-order references — disputed variations never hold up undisputed main-contract certification.</p></div>
            <div className="ci-mod"><div className="ic">📄</div><h5>Professional PDF generation</h5><p>Branded structured invoices with project details, BOQ references, measurement summaries, retention, and tax components — shareable instantly via email or WhatsApp.</p></div>
            <div className="ci-mod"><div className="ic">🔄</div><h5>Tally & Zoho Books sync</h5><p>Approved client invoices sync automatically to Tally or Zoho Books — payment receipts in accounts update receivables in ElevenSquare in real time, no manual reconciliation.</p></div>
            <div className="ci-mod"><div className="ic">📊</div><h5>Multi-project billing dashboard</h5><p>Billing status, collection position & outstanding receivables across all active projects on one consolidated view — without compiling individual project reports.</p></div>
            <div className="ci-mod"><div className="ic">🧾</div><h5>GST & tax component management</h5><p>GST, tax components, and applicable deductions on every invoice with auto-calculation from BOQ rates — accurate quarter-end filing without invoice-by-invoice reconciliation.</p></div>
          </div>
        </div>
      </section>

      {/* TIPS — 4 */}
      <section className="ci-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ci-eyebrow">4 tips to manage construction client invoicing efficiently</span>
          <h2 className="ci-h2">The invoicing system only works if the data feeding it is accurate and current</h2>
          <div className="ci-tips">
            <div className="ci-tip"><div className="n">1</div><div><h5>Record executed quantities daily — not at billing time</h5><p>An invoice's accuracy depends entirely on the quantities feeding it. Daily progress entries against specific BOQ items provide verified data at billing time. Month-end estimation reflects recollection — and recollection is the difference between an invoice that passes certification on first submission and one that returns with quantity discrepancies.</p></div></div>
            <div className="ci-tip"><div className="n">2</div><div><h5>Conduct internal invoice review before every dispatch</h5><p>An invoice returned by the client is not just an error — it is days to weeks of delay before the payment clock restarts. Have someone other than the preparer check quantities, rates, retention, tax, and variation references before dispatch. Thirty minutes of internal review prevents weeks of certification cycle restart.</p></div></div>
            <div className="ci-tip"><div className="n">3</div><div><h5>Bill variations separately from main-contract work — always</h5><p>Establish a firm rule: variation costs always appear on separate invoices under their specific change order references. Apply this even on small variations. A disputed variation in a bundled RA bill gives the client grounds to hold the entire invoice — separate variation billing means main-contract cash flow continues regardless of how long variation negotiations take.</p></div></div>
            <div className="ci-tip"><div className="n">4</div><div><h5>Follow up on overdue invoices within three days of the due date</h5><p>Most companies follow up only when cash flow pressure becomes uncomfortable — typically 2–4 weeks after the due date. By then the client has normalised the delay. A 3-day follow-up rule from the contractual due date changes the dynamic — you act on a contractual right while the window for timely action is still open, not on a payment the client has already mentally deferred.</p></div></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <div className="ci-final">
          <h3>Stop losing cash flow to invoice disputes & collection delays.</h3>
          <p>Every invoice returned for correction and every collection that runs weeks past its due date is a cash flow gap that billing discipline and live collection visibility can close. ElevenSquare generates BOQ-linked invoices from verified site progress, routes them through internal approval before dispatch, and tracks every collection in real time — so your billing team spends time collecting rather than correcting.</p>
          <div className="ci-cta">
            <Link to="/contact" className="ci-btn primary">Get free demo →</Link>
            <Link to="/pricing" className="ci-btn ghost">Check pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ci-section" style={{paddingTop: 0}}>
        <div className="container">
          <span className="ci-eyebrow">FAQ</span>
          <h2 className="ci-h2" style={{textAlign: 'center', margin: '0 auto 40px'}}>Frequently asked questions</h2>
          <div className="ci-faqs">
            <details className="ci-faq"><summary>What is ElevenSquare client invoicing software for construction?</summary><p>A structured digital system for generating BOQ-linked RA bills from verified executed quantities, routing invoices through internal approval before client dispatch, tracking certification and payment status in real time, and managing collections across all active projects from one consolidated dashboard. Every invoice generated through ElevenSquare is traceable to the specific BOQ line items and executed quantities it claims, making it immediately defensible when a client's engineer or QS reviews it for certification.</p></details>
            <details className="ci-faq"><summary>How does ElevenSquare generate BOQ-linked client invoices?</summary><p>ElevenSquare connects the BOQ line items linked to each project with the executed quantities recorded against those items through daily site progress tracking. When the billing team prepares an RA bill for a specific period, the executed quantities for every BOQ line item during that period are already in the system from verified daily progress entries. The invoice is generated by selecting the billing period and reviewing the verified executed quantities — no manual cross-referencing of measurement books, BOQ spreadsheets, and WhatsApp progress updates required. The system pulls agreed BOQ rates automatically and calculates billing amounts with retention applied per contract terms.</p></details>
            <details className="ci-faq"><summary>How does ElevenSquare prevent construction invoice disputes?</summary><p>By ensuring every line in a client invoice is traceable to the specific BOQ item it claims and the verified executed quantity that supports the amount. When a client's engineer questions a specific billing line, the contractor can reference the progress entry, the DPR, the geo-tagged photograph, and the measurement record from within the platform rather than searching physical site records. Invoices backed by connected evidence pass certification faster and generate fewer disputes than invoices assembled manually from disconnected sources with no immediately retrievable supporting documentation.</p></details>
            <details className="ci-faq"><summary>Does ElevenSquare support milestone-based billing for interior & fit-out projects?</summary><p>Yes. ElevenSquare supports both BOQ quantity-based billing and milestone-based billing — interior and fit-out firms can raise invoices against defined project milestones rather than measured quantities. Milestone completion is recorded in the project plan when site verification confirms the milestone has been achieved, creating a documented completion trigger for the corresponding invoice. Clients receive a milestone-based invoice with the completion record attached rather than a bill that requires them to accept the contractor's assertion that the milestone is complete.</p></details>
            <details className="ci-faq"><summary>How does ElevenSquare track client collections and outstanding receivables?</summary><p>Every dispatched invoice creates a tracked receivable in the collection dashboard showing invoice amount, dispatch date, expected payment date based on contract terms, certification status, and payment receipt status. The dashboard shows outstanding receivables across all active projects simultaneously — invoices pending certification, certified invoices awaiting payment, and invoices that have passed their contractual due date without receipt. Overdue invoices flag automatically when the due date passes, so collection follow-up happens at the right time rather than when someone notices the bank account is lower than expected.</p></details>
            <details className="ci-faq"><summary>Does ElevenSquare support retention tracking on client invoices?</summary><p>Yes. Retention deductions apply automatically on every RA bill based on the contract retention percentage, with full visibility into accumulated retention balance per project and per client. The retention dashboard shows total retention held, milestones that trigger release under each contract, and amounts due for release when those milestones are certified. When a project reaches the contractual retention release trigger, the system shows the balance due so the contractor raises the retention release invoice at the correct point without missing the milestone or waiting for the client to initiate release.</p></details>
            <details className="ci-faq"><summary>Can ElevenSquare handle variation invoicing separately from main contract bills?</summary><p>Yes. Variation costs entered against approved change orders generate standalone invoices that reference the specific change order approval document the client signed. This separation means a client who disputes a specific variation item cannot hold up the main contract RA bill that is being processed through the same billing cycle. The undisputed main contract work continues through certification and payment while the variation amount is resolved independently — protecting main contract cash flow from variation disputes.</p></details>
            <details className="ci-faq"><summary>Does ElevenSquare integrate with Tally and Zoho Books for client invoicing?</summary><p>Yes. ElevenSquare integrates natively with Tally and Zoho Books so approved client invoices sync automatically to the company's accounting software without manual re-entry. Invoice amounts, tax components, retention deductions, and client details transfer to the accounting system as invoices are approved and dispatched. Client payment receipts recorded in the accounting system update the receivable status in ElevenSquare automatically — the collection dashboard always reflects current payment status without requiring manual updates from finance after each payment is received.</p></details>
            <details className="ci-faq"><summary>Is ElevenSquare client invoicing suitable for infrastructure & government projects?</summary><p>Yes. EPC and infrastructure companies billing government clients and institutional developers under formal contracts with strict measurement, certification, and payment procedures benefit significantly from BOQ-linked invoice generation with verified measurement evidence. Government client billing requires invoices precise to the measurement record, referenced to specific BOQ item numbers and schedule of rates, and supported by documentation that the client's measurement team can independently verify — exactly what ElevenSquare's invoice generation from daily progress records linked to specific BOQ items delivers.</p></details>
            <details className="ci-faq"><summary>How quickly can a construction company start using ElevenSquare client invoicing?</summary><p>ElevenSquare is designed for rapid deployment without extended implementation timelines. Companies already using ElevenSquare for project management have client invoicing active immediately as the BOQ data and progress records needed to generate invoices already exist in the platform. Companies implementing ElevenSquare specifically for client invoicing configure project BOQs, contract terms, retention percentages, and approval workflows within days. Most construction companies generate their first BOQ-linked client invoice within 1–2 weeks of beginning implementation.</p></details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
