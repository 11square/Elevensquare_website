import React, { useState, useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { featurePages } from '../data/featurePages';
import { pickImages } from '../data/featureImages';
import '../styles/LandingPage.css';
import '../styles/FeaturePage.css';

function SmartImage({ source, alt, eager = false }) {
  const [src, setSrc] = useState(source.src);
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => { if (src !== source.fallback) setSrc(source.fallback); }}
    />
  );
}

const CAP_ICONS = [
  'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  'M3 3v18h18M7 14l4-4 4 4 6-6',
  'M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4zM9 12l2 2 4-4',
  'M13 2L3 14h7l-1 8 10-12h-7l1-8z',
];

export default function FeaturePage() {
  const { slug } = useParams();
  const data = featurePages[slug];
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!data) return <Navigate to="/" replace />;

  const { eyebrow, title, sub, capabilities = [], benefits = [], faqs = [], category } = data;
  const img = pickImages(slug);
  const showcase = capabilities.slice(0, 2);

  return (
    <div className="lp-root fp-root">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="fp-hero">
          <div className="lp-container fp-hero-grid">
            <div className="fp-hero-text">
              <p className="lp-eyebrow">{eyebrow}</p>
              <h1 className="lp-h1">{title}</h1>
              <p className="lp-lead">{sub}</p>
              <div className="fp-hero-cta">
                <Link to="/contact" className="lp-btn lp-btn-primary">Get a Demo</Link>
                <Link to="/pricing" className="lp-btn lp-btn-light">See Pricing</Link>
              </div>
              <p className="fp-hero-meta">{category} • ElevenSquare for Interior Design Studios</p>
            </div>
            <div className="fp-hero-art">
              <SmartImage source={img.hero} alt={title} eager />
              <div className="fp-hero-art-badge">
                <span className="fp-dot" /> Live in 2–3 weeks
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="fp-section">
          <div className="lp-container">
            <p className="lp-eyebrow">Core Capabilities</p>
            <h2 className="lp-h2">Everything you need for {eyebrow.toLowerCase()}</h2>
            <div className="fp-grid fp-grid-2">
              {capabilities.map((c, i) => (
                <article key={i} className="fp-card">
                  <div className="fp-card-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={CAP_ICONS[i % CAP_ICONS.length]} />
                    </svg>
                  </div>
                  <div className="fp-card-num">0{i + 1}</div>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase rows */}
        {showcase.length > 0 && (
          <section className="fp-showcase">
            <div className="lp-container">
              {showcase.map((c, i) => (
                <div key={i} className={`fp-show-row ${i % 2 === 1 ? 'reverse' : ''}`}>
                  <div className="fp-show-art">
                    <SmartImage source={i === 0 ? img.a : img.b} alt={c.t} eager />
                  </div>
                  <div className="fp-show-text">
                    <p className="lp-eyebrow">0{i + 1} • {eyebrow}</p>
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                    <ul className="fp-show-list">
                      <li><span className="fp-tick">✓</span> Built for interior studios &amp; turnkey firms</li>
                      <li><span className="fp-tick">✓</span> Mobile-friendly for site supervisors</li>
                      <li><span className="fp-tick">✓</span> Connected to BOQ, vendors and accounts</li>
                    </ul>
                    <Link to="/contact" className="lp-btn lp-btn-dark lp-btn-sm">See it in action</Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Benefits */}
        <section className="fp-section fp-section-alt">
          <div className="lp-container">
            <div className="fp-bench-head">
              <div>
                <p className="lp-eyebrow">Why Studios Choose ElevenSquare</p>
                <h2 className="lp-h2">Outcomes you can measure</h2>
              </div>
              <div className="fp-bench-art">
                <SmartImage source={img.c} alt="ElevenSquare in action" eager />
              </div>
            </div>
            <div className="fp-grid fp-grid-3">
              {benefits.map((b, i) => (
                <article key={i} className="fp-bcard">
                  <div className="fp-bcard-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h3>{b.t}</h3>
                  <p>{b.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        {faqs.length > 0 && (
          <section className="fp-section">
            <div className="lp-container fp-faq-wrap">
              <p className="lp-eyebrow">FAQ</p>
              <h2 className="lp-h2">Frequently asked questions</h2>
              <div className="fp-faq">
                {faqs.map((f, i) => (
                  <div key={i} className={`fp-faq-item ${openFaq === i ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="fp-faq-q"
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      aria-expanded={openFaq === i}
                    >
                      <span>{f.q}</span>
                      <span className="fp-faq-icon" aria-hidden="true">{openFaq === i ? '−' : '+'}</span>
                    </button>
                    {openFaq === i && <div className="fp-faq-a">{f.a}</div>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="fp-cta">
          <div className="lp-container fp-cta-inner">
            <h2>See {eyebrow} in action</h2>
            <p>Book a free 30-minute walkthrough tailored to your studio's workflow.</p>
            <div className="fp-cta-actions">
              <Link to="/contact" className="lp-btn lp-btn-primary">Get Product Demo</Link>
              <Link to="/pricing" className="lp-btn lp-btn-dark">View Pricing</Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
