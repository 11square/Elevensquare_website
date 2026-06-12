import React, { useState } from 'react';

const WHATSAPP_NUMBER = '918610713197';
const CONTACT_EMAIL = 'elevensquareinfotech@gmail.com';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    interest: 'MES Pro (Manufacturing)',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildMessage = () => {
    const lines = [
      `Hi Elevensquare, I'm ${formData.name}${formData.company ? ` from ${formData.company}` : ''}.`,
      `Interested in: ${formData.interest}`,
      `Email: ${formData.email}`,
    ];
    if (formData.phone) lines.push(`Phone: ${formData.phone}`);
    lines.push('', formData.message);
    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(`Enquiry — ${formData.interest || 'Elevensquare products'}`);
    const body = encodeURIComponent(buildMessage());
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  if (submitted) {
    return (
      <div className="form-success">
        <div style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--color-success)' }}>✓</div>
        <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.75rem' }}>
          Almost done — press Send in WhatsApp
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', maxWidth: '420px', margin: '0 auto', lineHeight: 1.7 }}>
          WhatsApp should have opened with your message pre-filled. Just hit send and
          we'll get back to you within 24 hours. If WhatsApp didn't open, you can{' '}
          <a href={mailtoHref()} style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>
            email us instead
          </a>.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn btn-outline btn-sm"
          style={{ marginTop: '1.75rem' }}
        >
          Edit my message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-label="Contact form">
      <div className="form-row">
        <div>
          <label htmlFor="contact-name">Full Name *</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="contact-company">Company / Firm</label>
          <input
            id="contact-company"
            type="text"
            name="company"
            placeholder="Your company name"
            value={formData.company}
            onChange={handleChange}
            autoComplete="organization"
          />
        </div>
      </div>

      <div className="form-row">
        <div>
          <label htmlFor="contact-email">Email Address *</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="contact-phone">Phone Number</label>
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
      </div>

      <div>
        <label htmlFor="contact-interest">I'm interested in *</label>
        <select
          id="contact-interest"
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          required
        >
          <option>MES Pro (Manufacturing)</option>
          <option>ARC Pro (Interior Design & Architecture)</option>
          <option>Custom Software Development</option>
          <option>AI & Automation</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message">Tell us about your business *</label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="What does your business do, and what would you like to improve or automate?"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
        />
      </div>

      <button type="submit" className="btn btn-light" style={{ width: '100%', padding: '1rem 2rem' }}>
        Send via WhatsApp →
      </button>

      <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
        Prefer email? Write to us at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--color-accent)' }}>
          {CONTACT_EMAIL}
        </a>
      </p>
    </form>
  );
};

export default ContactForm;
