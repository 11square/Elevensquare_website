import React, { useState, useRef, useCallback } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const sectionRef = useRef(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, visible: false });

  const handleGlowMove = useCallback((e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlow({ x, y, visible: true });
  }, []);

  const handleGlowLeave = useCallback(() => {
    setGlow((prev) => ({ ...prev, visible: false }));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('https://formsubmit.co/ajax/elevensquareinfotech@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          message: formData.message,
          _subject: `New enquiry from ${formData.name} — ElevenSquare website`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false') {
        throw new Error(data.message || 'Submission failed');
      }
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setError(err.message || 'Could not send your message. Please try again or email us directly at elevensquareinfotech@gmail.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      onMouseMove={handleGlowMove}
      onMouseLeave={handleGlowLeave}
      style={{ padding: '3rem 0 5rem', backgroundColor: 'transparent', color: '#fff', position: 'relative', overflow: 'hidden' }}
    >
      {/* Cursor-following glow */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: glow.visible ? 1 : 0,
        transition: 'opacity 0.3s ease',
        background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(99, 102, 241, 0.12) 0%, transparent 70%)`
      }}></div>
      <div className="container" style={{ maxWidth: '800px', position: 'relative', zIndex: 1 }}>
        <div className="text-center" style={{ marginBottom: '2.5rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '2rem',
            fontSize: '0.875rem',
            fontWeight: 500,
            marginBottom: '1.25rem'
          }}>
            <span style={{ color: '#0070f3' }}>💬</span> Get In Touch
          </div>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
            fontWeight: 600,
            letterSpacing: '-0.03em',
            marginBottom: '1rem'
          }}>
            Let's Build Something Great.
          </h2>
          <p style={{
            fontSize: '1.15rem',
            color: '#a1a1aa',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Tell us about your business challenges and we'll show you how automation can transform your operations.
          </p>
        </div>

        <div style={{
          padding: '3rem',
          background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderTop: '1px solid rgba(255, 255, 255, 0.15)',
          borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
        }}>
          {submitted ? (
            <div className="contact-form">
              <div className="form-success">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
                  Message Sent!
                </div>
                <p style={{ color: '#a1a1aa', fontSize: '1rem' }}>
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{
                    marginTop: '1.5rem',
                    padding: '0.75rem 1.5rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: '#fff',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '2rem',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} aria-label="Contact form">
              <div className="form-row">
                <div>
                  <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '0.5rem', fontWeight: 500 }}>
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '0.5rem', fontWeight: 500 }}>
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-phone" style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                />
              </div>
              <div>
                <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '0.5rem', fontWeight: 500 }}>
                  Tell us about your project *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Describe your current challenges or what you'd like to automate..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                />
              </div>
              {error && (
                <div style={{ padding: '0.85rem 1rem', background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '10px', color: '#fecaca', fontSize: '0.9rem' }}>
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={submitting}
                style={{
                  backgroundColor: '#fff',
                  color: '#000',
                  padding: '1rem 2rem',
                  borderRadius: '2rem',
                  fontWeight: 600,
                  fontSize: '1.05rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  border: 'none',
                  cursor: submitting ? 'wait' : 'pointer',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  boxShadow: '0 10px 25px rgba(255, 255, 255, 0.1)',
                  width: '100%',
                  opacity: submitting ? 0.7 : 1
                }}
                onMouseEnter={(e) => { if (!submitting) { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 255, 255, 0.2)'; }}}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(255, 255, 255, 0.1)'; }}
              >
                {submitting ? 'Sending...' : 'Send Message'}
                {!submitting && (
                  <span style={{ backgroundColor: '#000', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>↗</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
