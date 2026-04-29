import React, { useEffect } from 'react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ContactForm from '../components/ContactForm';
import '../styles/LandingPage.css';

const contactCardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.85rem',
  padding: '1rem 1.1rem',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  color: '#fff',
  textDecoration: 'none',
  transition: 'background 0.2s, border-color 0.2s, transform 0.2s',
};
const iconStyle = {
  width: '40px',
  height: '40px',
  display: 'grid',
  placeItems: 'center',
  borderRadius: '10px',
  background: 'rgba(247, 107, 28, 0.12)',
  color: '#ff8a3d',
  fontSize: '18px',
  flex: 'none',
};
const labelStyle = { fontSize: '12px', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' };
const valueStyle = { fontSize: '15px', color: '#fff', fontWeight: 600 };

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { 
        if (entry.isIntersecting) entry.target.classList.add('active'); 
      });
    }, { threshold: 0.1 });
    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => observer.observe(el));
    return () => els.forEach((el) => observer.unobserve(el));
  }, []);


  return (
    <div className="lp-root" style={{ backgroundColor: '#09090b', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteHeader />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', paddingTop: '0', paddingBottom: '40px' }}>
        <section style={{ width: '100%', padding: '4rem 1.5rem 0', maxWidth: '1100px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <a href="mailto:hello@elevensquare.com" style={contactCardStyle}>
              <div style={iconStyle}>✉</div>
              <div>
                <div style={labelStyle}>Email Us</div>
                <div style={valueStyle}>hello@elevensquare.com</div>
              </div>
            </a>
            <a href="tel:+918610713197" style={contactCardStyle}>
              <div style={iconStyle}>📞</div>
              <div>
                <div style={labelStyle}>Call Us</div>
                <div style={valueStyle}>+91 86107 13197</div>
              </div>
            </a>
            <a href="https://wa.me/918610713197?text=Hi%20Elevensquare%2C%20I%27m%20interested%20in%20your%20services" target="_blank" rel="noopener noreferrer" style={contactCardStyle}>
              <div style={{ ...iconStyle, color: '#25D366' }}>◉</div>
              <div>
                <div style={labelStyle}>WhatsApp</div>
                <div style={valueStyle}>Chat with our team</div>
              </div>
            </a>
            <div style={contactCardStyle}>
              <div style={iconStyle}>📍</div>
              <div>
                <div style={labelStyle}>Visit Us</div>
                <div style={valueStyle}>Madurai, India</div>
              </div>
            </div>
          </div>
        </section>
        <div style={{ width: '100%', maxWidth: '100vw', display: 'flex', justifyContent: 'center' }}>
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ContactPage;
