import React, { useEffect, useState } from 'react';

const initial = { name: '', email: '', phone: '', company: '', message: '' };

export default function EnquiryModal({ open, onClose }) {
  const [data, setData] = useState(initial);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('https://formsubmit.co/ajax/elevensquareinfotech@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone || 'Not provided',
          company: data.company || 'Not provided',
          message: data.message || 'Demo request from landing page popup',
          _subject: `Demo request from ${data.name} — ElevenSquare`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === 'false') throw new Error(json.message || 'Submission failed');
      setSubmitted(true);
      setData(initial);
    } catch (err) {
      setError(err.message || 'Could not send your request. Please try again or email elevensquareinfotech@gmail.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="em-overlay" role="dialog" aria-modal="true" aria-labelledby="em-title" onClick={onClose}>
      <div className="em-card" onClick={(e) => e.stopPropagation()}>
        <button className="em-close" type="button" aria-label="Close" onClick={onClose}>×</button>
        <div className="em-head">
          <span className="em-pill">🚀 Free Demo</span>
          <h3 id="em-title" className="em-title">Get a Personalised Product Demo</h3>
          <p className="em-sub">See how ElevenSquare automates planning, procurement, billing and analytics for your construction business.</p>
        </div>
        {submitted ? (
          <div className="em-success">
            <div className="em-success-icon">✓</div>
            <h4>Thank you!</h4>
            <p>Your demo request has been received. Our team will reach out within one business day.</p>
            <button className="em-btn" type="button" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form className="em-form" onSubmit={handleSubmit}>
            <div className="em-row">
              <label>
                <span>Full Name *</span>
                <input name="name" required value={data.name} onChange={handleChange} placeholder="Enter name" />
              </label>
              <label>
                <span>Work Email *</span>
                <input type="email" name="email" required value={data.email} onChange={handleChange} placeholder="Enter email" />
              </label>
            </div>
            <div className="em-row">
              <label>
                <span>Phone</span>
                <input name="phone" value={data.phone} onChange={handleChange} placeholder="Enter phone" />
              </label>
              <label>
                <span>Company</span>
                <input name="company" value={data.company} onChange={handleChange} placeholder="Enter company" />
              </label>
            </div>
            <label className="em-full">
              <span>What would you like to see in the demo?</span>
              <textarea name="message" rows={3} value={data.message} onChange={handleChange} placeholder="Tell us briefly about your project & priorities..." />
            </label>
            {error && <div className="em-error">{error}</div>}
            <button className="em-btn em-btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Sending...' : 'Request Demo →'}
            </button>
            <p className="em-fine">We respect your privacy. No spam — ever.</p>
          </form>
        )}
      </div>
    </div>
  );
}
