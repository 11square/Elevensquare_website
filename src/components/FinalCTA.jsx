import React from 'react';
import { Link } from 'react-router-dom';

const WhatsAppIcon = () => (
  <svg style={{ width: '22px', height: '22px', color: 'var(--color-whatsapp)' }} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.082 21.166c-1.493 0-2.909-.387-4.152-1.082l-4.631 1.214 1.236-4.516c-.786-1.288-1.236-2.793-1.236-4.408 0-4.963 4.037-9 9-9s9 4.037 9 9-4.037 9-9 9z" />
  </svg>
);

const FinalCTA = () => {
  return (
    <section className="section">
      <div className="container reveal">
        <div
          style={{
            position: 'relative',
            padding: '5rem 2rem',
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border)',
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-40%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '70%',
              height: '100%',
              background: 'radial-gradient(ellipse at top, rgba(0, 112, 243, 0.18) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          ></div>

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '680px', margin: '0 auto' }}>
            <div className="badge" style={{ marginBottom: '1.75rem' }}>
              <span style={{ color: 'var(--color-accent)' }}>⚡</span> Free consultation — no commitment
            </div>

            <h2 className="section-title" style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}>
              Ready to see it in action?
            </h2>

            <p className="section-sub" style={{ margin: '0 auto 2.75rem' }}>
              Book a free demo of MES Pro or ARC Pro — or just tell us what's slowing
              your operations down. We respond within 24 hours.
            </p>

            <div className="flex justify-center items-center gap-sm flex-wrap">
              <Link to="/contact" className="btn btn-light">
                Contact Us →
              </Link>
              <a
                href="https://wa.me/918610713197?text=Hi%20Elevensquare%2C%20I%27d%20like%20to%20know%20more%20about%20your%20products"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <WhatsAppIcon />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
