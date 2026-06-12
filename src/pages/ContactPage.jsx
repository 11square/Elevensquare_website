import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactForm from '../components/ContactForm';
import useReveal from '../hooks/useReveal';

const contactChannels = [
  {
    icon: '📞',
    title: 'Call Us',
    value: '+91 86107 13197',
    href: 'tel:+918610713197',
    note: 'Mon–Sat, business hours (IST)',
  },
  {
    icon: '✉️',
    title: 'Email Us',
    value: 'elevensquareinfotech@gmail.com',
    href: 'mailto:elevensquareinfotech@gmail.com',
    note: 'We reply within 24 hours',
  },
  {
    icon: '💬',
    title: 'WhatsApp',
    value: '+91 86107 13197',
    href: 'https://wa.me/918610713197?text=Hi%20Elevensquare%2C%20I%27m%20interested%20in%20your%20products',
    note: 'Fastest way to reach us',
    external: true,
  },
];

const ContactPage = () => {
  useReveal();

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        <section className="page-hero text-center" style={{ paddingBottom: '2rem' }}>
          <div className="hero-glow"></div>
          <div className="container animate-fade-up" style={{ position: 'relative', zIndex: 1, maxWidth: '760px' }}>
            <span className="eyebrow">Contact</span>
            <h1>Let's talk about your operations.</h1>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              Whether you want a demo of MES Pro or ARC Pro, a custom build, or just
              advice on digitizing your workflow — reach out and we'll respond within
              24 hours.
            </p>
          </div>
        </section>

        <section className="section" style={{ paddingTop: '3rem' }}>
          <div className="container split-grid" style={{ alignItems: 'flex-start' }}>
            {/* Contact channels */}
            <div className="flex-col gap-sm reveal">
              {contactChannels.map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  className="card"
                  style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.5rem 1.75rem' }}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <div className="card-icon" style={{ marginBottom: 0, flexShrink: 0 }} aria-hidden="true">{c.icon}</div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', marginBottom: '0.15rem' }}>{c.title}</h4>
                    <p style={{ color: 'var(--color-text)', fontWeight: 500, marginBottom: '0.15rem' }}>{c.value}</p>
                    <p style={{ fontSize: '0.85rem' }}>{c.note}</p>
                  </div>
                </a>
              ))}

              <div className="card" style={{ padding: '1.5rem 1.75rem' }}>
                <h4 style={{ fontSize: '1.05rem' }}>Want a live demo?</h4>
                <p style={{ fontSize: '0.95rem' }}>
                  Mention which product you're interested in — MES Pro or ARC Pro — and
                  we'll set up a walkthrough on your own use case, free of charge.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="card reveal reveal-delay-1" style={{ padding: '2.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Send us a message</h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
                Fill this in and we'll open WhatsApp with your message ready to send.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
