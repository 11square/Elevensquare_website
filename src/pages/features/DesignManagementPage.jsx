import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import './DesignManagementPage.css';

export default function DesignManagementPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="dm-page">
      <SiteHeader />

      {/* HERO */}
      <section className="dm-hero">
        <div className="container dm-hero-grid">
          <div>
            <span className="dm-pill">📐 Design Management</span>
            <h1>Manage drawings, approvals &amp; revisions <strong>across every site.</strong></h1>
            <p>A centralized drawing repository with version control, digital approval workflows and pin-based site queries — so architects, consultants, PMs and site engineers always work from the same latest approved drawing.</p>
            <ul>
              <li>Every site team always on the latest approved version</li>
              <li>Drawing approvals tracked digitally from submission to sign-off</li>
              <li>Real-time coordination between design office and site teams</li>
            </ul>
            <div className="dm-cta">
              <Link to="/contact" className="dm-btn dm-btn-p">Get Free Demo →</Link>
              <Link to="/pricing" className="dm-btn dm-btn-g">Check Pricing</Link>
            </div>
          </div>

          <div className="dm-repo">
            <div className="dm-repo-head">
              <h5>Live repository<small>Villa Block A · 24 drawings</small></h5>
              <span className="badge">v3 CURRENT</span>
            </div>
            <div className="dm-fmt">
              <span>PDF</span><span>DWG</span><span>RVT</span><span>DXF</span>
            </div>
            <div className="dm-rev cur">
              <span className="v">C</span>
              <div className="nm">Interior layout — Master BR<small>BLK-A · INT-007 · Rev C</small></div>
              <span className="st">Approved</span>
            </div>
            <div className="dm-rev locked">
              <span className="v">B</span>
              <div className="nm">Interior layout — Master BR<small>🔒 Auto-locked · Mar 09</small></div>
              <span className="st">Locked</span>
            </div>
            <div className="dm-rev locked">
              <span className="v">A</span>
              <div className="nm">Interior layout — Master BR<small>🔒 Auto-locked · Feb 28</small></div>
              <span className="st">Locked</span>
            </div>
            <div className="dm-disc">
              <div><b>9</b><small>Interior</small></div>
              <div><b>8</b><small>Struct</small></div>
              <div><b>5</b><small>Arch</small></div>
              <div><b>2</b><small>MEP</small></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED */}
      <section className="dm-trust">
        <div className="container">
          <h6>Used by interior firms, EPC, PMC and industrial project teams</h6>
          <div className="dm-trust-row">
            <span>BHAVYA</span><span>INTERIA</span><span>THEERAN AVANT</span><span>SOBHA</span><span>VASCON</span><span>ABEYAANTRIX</span>
          </div>
        </div>
      </section>

      {/* IDEAL FOR (4 verticals) */}
      <section className="dm-section alt">
        <div className="container">
          <div className="dm-section-head">
            <span className="dm-eye">Built for design control</span>
            <h2 className="dm-h2">Where one outdated drawing turns into demolition cost.</h2>
            <p className="dm-lead">Construction rework runs 15–30% of project value in most cases — primarily from site teams executing on superseded drawings. Centralized control, real-time approval tracking and locked version history per project type.</p>
          </div>
          <div className="dm-vert">
            <article className="dm-vcard"><span className="ic">🛋️</span><b>01</b><h4>Interior &amp; fit-out firms</h4><p>High-frequency design changes. Revised drawings replace previous versions automatically. Site engineers access only the current approved version.</p></article>
            <article className="dm-vcard"><span className="ic">🏢</span><b>02</b><h4>Developers &amp; PMC teams</h4><p>Coordinate approvals across multiple consultants on overlapping timelines. See what is approved, pending or revision-required without separate email threads.</p></article>
            <article className="dm-vcard"><span className="ic">🏗️</span><b>03</b><h4>Infra &amp; EPC companies</h4><p>Hundreds of drawings across disciplines. Organize by discipline + status. Track which revisions are issued to which site teams. No superseded execution.</p></article>
            <article className="dm-vcard"><span className="ic">⚙️</span><b>04</b><h4>Industrial projects</h4><p>Strict version control, role-based access per contractor and timestamped approval records for every layout change. One mismatch costs more than the drawing itself.</p></article>
          </div>
        </div>
      </section>

      {/* DEEP FEATURES — 3 flows */}
      <section className="dm-section">
        <div className="container">
          <div className="dm-section-head">
            <span className="dm-eye">From upload to sign-off to site execution</span>
            <h2 className="dm-h2">One design management workflow with no email threads.</h2>
            <p className="dm-lead">Centralized storage, version-controlled approvals and pin-based site coordination — connected in one platform so every drawing has verified history and every query is formally tracked.</p>
          </div>

          {/* Flow 1 — Repository / version control */}
          <div className="dm-flow">
            <div>
              <span className="dm-eye">01 · Centralized repository · auto-locking</span>
              <h3 className="dm-h2" style={{ fontSize: 30 }}>Every revision tagged. Previous versions locked instantly.</h3>
              <p>Drawings are tagged by discipline, area, category and version on upload. When a revision arrives, ElevenSquare marks it current and locks all earlier versions automatically. Role-based access ensures each team sees only drawings relevant to their scope — with no ambiguity over which version is approved for execution.</p>
              <ul>
                <li>Tags by discipline, version and status on every upload</li>
                <li>Role-based access per architect, engineer, subcontractor</li>
                <li>Previous versions auto-locked when a revision lands</li>
              </ul>
            </div>
            <div className="dm-repo">
              <div className="dm-repo-head"><h5>Block A · MEP scope<small>Subcontractor view · 4 drawings</small></h5><span className="badge">ROLE FILTERED</span></div>
              <div className="dm-rev cur"><span className="v">D</span><div className="nm">MEP rough-in — Level 2<small>BLK-A · MEP-021 · Rev D</small></div><span className="st">Current</span></div>
              <div className="dm-rev cur"><span className="v">B</span><div className="nm">Conduit run — kitchen zone<small>BLK-A · MEP-024 · Rev B</small></div><span className="st">Current</span></div>
              <div className="dm-rev locked"><span className="v">C</span><div className="nm">MEP rough-in — Level 2<small>🔒 Superseded · Mar 18</small></div><span className="st">Locked</span></div>
              <div className="dm-rev locked"><span className="v">A</span><div className="nm">Conduit run — kitchen zone<small>🔒 Superseded · Mar 04</small></div><span className="st">Locked</span></div>
              <div className="dm-disc">
                <div><b>4</b><small>visible</small></div>
                <div><b>2</b><small>locked</small></div>
                <div><b>0</b><small>conflicts</small></div>
                <div><b>100%</b><small>current</small></div>
              </div>
            </div>
          </div>

          {/* Flow 2 — Approval workflow */}
          <div className="dm-flow flip">
            <div>
              <span className="dm-eye">02 · Digital approval workflow</span>
              <h3 className="dm-h2" style={{ fontSize: 30 }}>Every approval timestamped. Full audit trail by default.</h3>
              <p>Approval workflows route every drawing to designated approvers — architect, structural, PM, site engineer, client — with status visible at every stage. Each approval creates a timestamped record showing who approved which version and when. Disputed approvals get caught in workflow, not at handover.</p>
              <ul>
                <li>Approval status from submission to sign-off in real time</li>
                <li>Timestamped record of every approver and version</li>
                <li>Full history for audits, handover &amp; dispute resolution</li>
              </ul>
            </div>
            <div className="dm-appr">
              <div className="dm-appr-head"><h5>Block A Interiors · Rev C<small>End-to-end in 72 hours</small></h5><span className="v">Rev C</span></div>
              <div className="dm-chain">
                <div className="step"><div className="av">RA</div><b>✓</b><span className="role">Architect</span><small>Mar 10</small></div>
                <div className="step"><div className="av">SC</div><b>✓</b><span className="role">Struct.</span><small>Mar 11</small></div>
                <div className="step"><div className="av">PM</div><b>✓</b><span className="role">PM</span><small>Mar 12</small></div>
                <div className="step"><div className="av">SE</div><b>✓</b><span className="role">Site Eng</span><small>Mar 12</small></div>
                <div className="step"><div className="av">CL</div><b>✓</b><span className="role">Client</span><small>Mar 12</small></div>
              </div>
              <div className="dm-appr-trail">
                <div className="lbl">Audit trail · timestamped</div>
                <div className="ev"><span>SUBMITTED</span><b>Mar 10 · 09:12</b></div>
                <div className="ev"><span>ALL SIGNED</span><b>Mar 12 · 14:15</b></div>
                <div className="ev"><span>SITE READY</span><b>Mar 12 · 16:30</b></div>
              </div>
              <div className="dm-appr-foot">
                <div><b>5/5</b><small>signed</small></div>
                <div><b>0</b><small>email chasing</small></div>
              </div>
            </div>
          </div>

          {/* Flow 3 — Pin queries */}
          <div className="dm-flow">
            <div>
              <span className="dm-eye">03 · Pin-based site queries</span>
              <h3 className="dm-h2" style={{ fontSize: 30 }}>Site queries pinned to the exact drawing location.</h3>
              <p>Site engineers open the drawing in mobile, pin the exact location of an issue, add notes and photos, and raise a formal query that routes directly to the responsible architect. Every query carries a location reference, drawing version and timestamp. Replies happen in-platform — no informal WhatsApp messages left unresolved.</p>
              <ul>
                <li>Queries pinned to exact location with photos &amp; notes</li>
                <li>Routed directly to the responsible architect or consultant</li>
                <li>Full record of every clarification with version reference</li>
              </ul>
            </div>
            <div className="dm-pin">
              <div className="dm-pin-head"><h5>Live queries · Block A</h5><span className="tag">PINNED</span></div>
              <div className="dm-canvas">
                <div className="wall w1" /><div className="wall w2" /><div className="wall w3" /><div className="wall w4" /><div className="door" />
                <div className="pinmark" />
              </div>
              <div className="dm-q resolved">
                <div className="dm-q-head"><span className="who">QRY-2024-039 · A. Manoj <small>Site Eng</small></span><span className="id">RESOLVED · 31m</span></div>
                <p>Sill shows 700mm on drawing. Site measured 750. Confirm correct dimension before kitchen wall caps.</p>
                <div className="meta"><span>📷 2 PHOTOS</span><span>Rev D</span><span>2:13 PM</span></div>
              </div>
              <div className="dm-q resolved">
                <div className="dm-q-head"><span className="who">QRY-2024-039 · S. Const. <small>Architect</small></span><span className="id">REPLY · 2:44 PM</span></div>
                <p>750 is rough sill — add 100 mm screed allowance. Proceed with current layout. Issuing Rev D-1 markup for record.</p>
                <div className="meta"><span>💬 IN-PLATFORM</span><span>Rev D</span><span>+ MARKUP</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS — dark */}
      <section className="dm-section dark">
        <div className="container">
          <div className="dm-section-head">
            <span className="dm-eye">Why drawing failures cost lakhs</span>
            <h2 className="dm-h2">Email and WhatsApp deliver files. They don&apos;t enforce versions.</h2>
            <p className="dm-lead">When drawing revisions scatter across email and WhatsApp, site teams execute from the wrong version. The consequence is rework that adds lakhs to project cost and weeks to timelines.</p>
          </div>
          <div className="dm-probs">
            <article className="dm-pcard"><b>FAILURE 01</b><h4>Rework from outdated drawings</h4><p>A wall built to an older layout, an MEP route from a since-modified version — rework cost is always a multiple of the version-control failure that caused it.</p></article>
            <article className="dm-pcard"><b>FAILURE 02</b><h4>Approvals lost in email threads</h4><p>Approval cycles run through email chains involving architects, consultants, PMC and clients. When an approval arrives buried in a thread, disputes surface at handover — when they are most expensive to resolve.</p></article>
            <article className="dm-pcard"><b>FAILURE 03</b><h4>No visibility into version history</h4><p>When an execution error is found, the first question is which drawing the team was working from. Without version history, reconstructing the sequence requires email archaeology.</p></article>
            <article className="dm-pcard"><b>FAILURE 04</b><h4>Design office and site working in silos</h4><p>Architects revise in the office. Site receives updates through informal channels with no confirmation the new version was downloaded before execution continued.</p></article>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 4 steps */}
      <section className="dm-section alt">
        <div className="container">
          <div className="dm-section-head">
            <span className="dm-eye">How it works</span>
            <h2 className="dm-h2">From upload to site-ready, in four moves.</h2>
            <p className="dm-lead">A connected workflow that locks supersession at upload, routes approvals digitally and surfaces site queries on the drawing itself.</p>
          </div>
          <div className="dm-steps">
            <article className="dm-step"><h4>Upload &amp; tag</h4><p>Discipline, area, category and version assigned on upload. Previous revisions auto-lock the moment a new one lands.</p></article>
            <article className="dm-step"><h4>Route approvals</h4><p>Designated approvers in sequence. Each decision creates a timestamped record. No follow-up emails for status.</p></article>
            <article className="dm-step"><h4>Issue to site</h4><p>Approved drawings go live in the mobile app. Role-based access ensures each subcontractor sees only their scope.</p></article>
            <article className="dm-step"><h4>Resolve queries</h4><p>Site pins issues directly on the drawing. Architect responds in-platform. Full record kept against version.</p></article>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="dm-section">
        <div className="container">
          <div className="dm-quote">
            <div className="stars">★★★★★</div>
            <blockquote>&ldquo;Managing revisions across multiple concurrent projects was creating coordination failures between our design office and site teams. With ElevenSquare, every team accesses the current approved drawing from the same platform. Disputes that previously surfaced at handover now surface in the approval workflow before any work begins.&rdquo;</blockquote>
            <div className="dm-quote-ba">
              <div className="col bef"><h6>BEFORE</h6><p>Site teams executing from superseded drawings. Revision disputes discovered at handover. Design and site disconnected.</p></div>
              <div className="arrow">→</div>
              <div className="col aft"><h6>AFTER</h6><p>One platform for current approved drawings. Disputes caught in approval workflow. Zero superseded version errors.</p></div>
            </div>
            <div className="who"><b>Mr. Kathirvel, Founder</b> · Theeran Avant · Erode, Tamil Nadu · Mechanical construction</div>
          </div>
        </div>
      </section>

      {/* EXTENDED FEATURES — 6 */}
      <section className="dm-section alt">
        <div className="container">
          <div className="dm-section-head">
            <span className="dm-eye">Extended capabilities</span>
            <h2 className="dm-h2">Role-based access, audit trails &amp; mobile-first site access.</h2>
            <p className="dm-lead">Beyond storage and approval — every design workflow connected to the execution teams acting on those drawings.</p>
          </div>
          <div className="dm-grid6">
            <article className="dm-fcard"><span className="ic">🔐</span><h4>Role-based drawing access</h4><p>Subcontractors see their trade. Site engineers see their discipline. Architects see the full repository. Sensitive drawings stay protected without manual distribution per cycle.</p></article>
            <article className="dm-fcard"><span className="ic">📜</span><h4>Timestamped audit trail</h4><p>Every upload, approval, rejection, revision, markup and download creates a record showing user, version and time — for disputes, accountability and compliance.</p></article>
            <article className="dm-fcard"><span className="ic">🗂️</span><h4>Multi-discipline organization</h4><p>Architectural, structural, MEP, interior and services drawings in one workspace tagged by discipline, area and category.</p></article>
            <article className="dm-fcard"><span className="ic">🔔</span><h4>Real-time approval notifications</h4><p>When a drawing moves status, every relevant stakeholder gets an instant notification with the version affected and the action required.</p></article>
            <article className="dm-fcard"><span className="ic">📱</span><h4>Mobile drawing access from site</h4><p>Site engineers access the current approved version from the mobile app — same app used for daily progress and attendance.</p></article>
            <article className="dm-fcard"><span className="ic">🕒</span><h4>Drawing history &amp; change log</h4><p>Complete revision history per drawing — every version, every change, every approval, every rejection from first submission to current approved.</p></article>
          </div>
        </div>
      </section>

      {/* STOP MANAGING ON EMAIL & WHATSAPP */}
      <section className="dm-section">
        <div className="container">
          <div className="dm-stop">
            <div>
              <span className="dm-eye">The hidden cost</span>
              <h2 className="dm-h2" style={{ fontSize: 32 }}>Stop managing drawing revisions through email &amp; WhatsApp.</h2>
              <p>Email delivers files; WhatsApp sends messages. Neither enforces version control, tracks approvals, or prevents site teams from executing from a drawing superseded three days ago.</p>
              <ul>
                <li>Email distribution has no lock mechanism — superseded drawings stay accessible.</li>
                <li>WhatsApp approvals leave no structured record of who approved which version.</li>
                <li>Multiple versions in email threads give site no reliable way to identify the current.</li>
                <li>Pin-based queries can&apos;t be raised on WhatsApp — no markup, no location tagging.</li>
              </ul>
            </div>
            <div className="dm-stop-mock">
              <h5>Cost of unstructured drawing control · monthly</h5>
              <div className="row"><div className="l"><b>Rework from old drawings</b>Demolition + redo</div><span className="v bad">₹8.4L</span></div>
              <div className="row"><div className="l"><b>Approval cycle delay</b>Email chasing time</div><span className="v bad">11 days</span></div>
              <div className="row"><div className="l"><b>Disputed approvals</b>Discovered at handover</div><span className="v bad">−6</span></div>
              <div className="row"><div className="l"><b>Unresolved site queries</b>WhatsApp lost messages</div><span className="v bad">−14</span></div>
              <div className="row"><div className="l"><b>With ElevenSquare</b>Locked + tracked</div><span className="v good">→ 0</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="dm-final">
        <div className="container">
          <h2>Stop construction rework from outdated drawings.</h2>
          <p>One platform where every team accesses the current approved version, every approval creates a timestamped record, and every site query routes directly to the design team — without a single informal message.</p>
          <div className="dm-cta" style={{ justifyContent: 'center' }}>
            <Link to="/contact" className="dm-btn dm-btn-p">Get Free Demo →</Link>
            <Link to="/pricing" className="dm-btn dm-btn-g">Check Pricing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="dm-section alt">
        <div className="container">
          <div className="dm-section-head">
            <span className="dm-eye">FAQs</span>
            <h2 className="dm-h2">Design management · frequent questions.</h2>
          </div>
          <div className="dm-faq">
            <details>
              <summary>What is construction design management software?</summary>
              <p>A platform that helps construction teams store, organize, version-control and approve drawings during execution. Unlike general file storage, construction-specific design management connects drawing versions to approval workflows, gives site teams role-based access to only their scope, and allows engineers to raise pin-based queries directly on drawings from mobile.</p>
            </details>
            <details>
              <summary>How does it prevent rework from outdated drawings?</summary>
              <p>Through automatic version control at upload. When a revised drawing replaces a previous version, ElevenSquare locks all earlier versions immediately so site teams cannot access superseded drawings by mistake. Combined with role-based access, it eliminates the distribution gap between approval and site awareness that causes most drawing-related rework.</p>
            </details>
            <details>
              <summary>How does drawing version control work?</summary>
              <p>Every drawing gets a version tag based on upload sequence and assigned status. When a revision is uploaded, the new file is marked current and all earlier versions move to a locked archive — accessible for audit but no longer presented as active to site users. Site engineers always see the current approved version without needing to check.</p>
            </details>
            <details>
              <summary>How does the drawing approval workflow work?</summary>
              <p>The submitting team assigns approvers — architects, PMC, structural, MEP, client — based on the drawing type. Each approver gets a notification, reviews in-platform, and marks approved, rejected or revision-required. Every decision creates a timestamped record. Design teams see the exact stage of every submission without follow-up emails.</p>
            </details>
            <details>
              <summary>What are pin-based queries and how do they work?</summary>
              <p>Site engineers open the drawing in the mobile app, tap the exact location of the issue, add a description, attach photos and submit the query. It routes instantly to the responsible architect or consultant, who responds in-platform — creating a complete location-referenced resolution record for every clarification raised during the project.</p>
            </details>
            <details>
              <summary>Can it manage multi-discipline drawings simultaneously?</summary>
              <p>Yes. Drawings organize by discipline, area and category in one repository — architectural, structural, MEP, interior and services for the same project in one workspace. Subcontractors and site engineers see only drawings relevant to their assigned scope through role-based access. For EPC and infra projects with revision dependencies between disciplines, this prevents version conflicts.</p>
            </details>
            <details>
              <summary>How does it improve coordination between design office and site?</summary>
              <p>It replaces informal distribution with a centralized platform where design uploads approved drawings and site accesses them in real time through mobile. When a drawing is approved, relevant site teams get instant notification confirming which version is current and ready. Site engineers raise queries directly on drawings rather than calling or sending WhatsApp messages.</p>
            </details>
            <details>
              <summary>Is it suitable for interior and fit-out companies?</summary>
              <p>Yes — interior and fit-out projects involve some of the highest revision frequencies in construction. Client design changes, material substitutions and scope adjustments create new versions throughout the project. Version control prevents site execution to a design the client changed two days ago, approval workflows keep client sign-offs documented with timestamps, and pin-based queries let site teams raise finish and layout clarifications directly on drawings.</p>
            </details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
