import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LAST_UPDATED = 'June 2, 2026';
const COMPANY = 'Elevensquare Infotech Private Limited';
const CONTACT_EMAIL = 'elevensquareinfotech@gmail.com';
const CONTACT_PHONE = '+91 86107 13197';

const sectionTitleStyle = {
  fontSize: 'clamp(1.25rem, 2.5vw, 1.6rem)',
  color: '#f8fafc',
  marginBottom: '1rem',
  marginTop: '2.5rem',
  letterSpacing: '-0.01em',
};

const paragraphStyle = {
  color: 'var(--color-text-muted)',
  fontSize: '1rem',
  lineHeight: 1.8,
  marginBottom: '1rem',
};

const listStyle = {
  color: 'var(--color-text-muted)',
  fontSize: '1rem',
  lineHeight: 1.8,
  marginBottom: '1rem',
  paddingLeft: '1.25rem',
  listStyle: 'disc',
};

const Section = ({ title, children }) => (
  <section className="reveal">
    <h2 style={sectionTitleStyle}>{title}</h2>
    {children}
  </section>
);

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.1 }
    );
    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => observer.observe(el));
    return () => els.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1, paddingTop: '120px', paddingBottom: '6rem' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          {/* Header */}
          <header className="reveal" style={{ marginBottom: '3rem' }}>
            <p style={{ color: 'var(--color-accent)', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              Legal
            </p>
            <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', color: '#f8fafc', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
              Privacy Policy
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
              Last updated: {LAST_UPDATED}
            </p>
          </header>

          {/* Intro */}
          <section className="reveal">
            <p style={paragraphStyle}>
              {COMPANY} (&ldquo;Elevensquare&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed
              to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our website, contact us, or use our products and services, including our MES and
              AI&nbsp;systems for manufacturers. By using our website or services, you agree to the practices described in
              this policy.
            </p>
            <p style={paragraphStyle}>
              This policy is published in compliance with the Information Technology Act, 2000, the rules made thereunder,
              and the Digital Personal Data Protection Act, 2023 of India, and reflects globally recognised data-protection
              principles.
            </p>
          </section>

          <Section title="1. Information We Collect">
            <p style={paragraphStyle}>We may collect the following categories of information:</p>
            <ul style={listStyle}>
              <li>
                <strong style={{ color: '#e2e8f0' }}>Information you provide</strong> &mdash; your name, company name, email
                address, phone number, and any message or details you submit through our contact form, email, WhatsApp, or
                phone.
              </li>
              <li>
                <strong style={{ color: '#e2e8f0' }}>Business &amp; operational data</strong> &mdash; information shared with
                us during the delivery of MES, AI, or consulting services, which may include production, machine, or process
                data belonging to your organisation.
              </li>
              <li>
                <strong style={{ color: '#e2e8f0' }}>Technical &amp; usage data</strong> &mdash; IP address, browser type,
                device information, pages visited, and similar diagnostic data collected automatically when you use our
                website.
              </li>
              <li>
                <strong style={{ color: '#e2e8f0' }}>Cookies &amp; similar technologies</strong> &mdash; small data files used
                to operate and improve the website. See Section&nbsp;6 below.
              </li>
            </ul>
          </Section>

          <Section title="2. How We Use Your Information">
            <p style={paragraphStyle}>We use the information we collect to:</p>
            <ul style={listStyle}>
              <li>Respond to your enquiries and provide the products and services you request;</li>
              <li>Operate, maintain, and improve our website, products, and services;</li>
              <li>Send you administrative information, quotes, proposals, and service updates;</li>
              <li>Personalise your experience and develop new features and offerings;</li>
              <li>Ensure security, prevent fraud, and protect our legal rights;</li>
              <li>Comply with applicable laws, regulations, and lawful requests.</li>
            </ul>
          </Section>

          <Section title="3. Legal Basis for Processing">
            <p style={paragraphStyle}>
              We process personal data only where we have a lawful basis to do so &mdash; including your consent, the
              performance of a contract with you, compliance with a legal obligation, or our legitimate business interests in
              operating and improving our services. Where processing relies on consent, you may withdraw that consent at any
              time.
            </p>
          </Section>

          <Section title="4. How We Share Information">
            <p style={paragraphStyle}>
              We do not sell your personal information. We may share information only in the following limited circumstances:
            </p>
            <ul style={listStyle}>
              <li>
                <strong style={{ color: '#e2e8f0' }}>Service providers</strong> &mdash; trusted third parties (such as hosting,
                analytics, and communication providers) who process data on our behalf under appropriate confidentiality and
                security obligations;
              </li>
              <li>
                <strong style={{ color: '#e2e8f0' }}>Legal requirements</strong> &mdash; when required by law, regulation, legal
                process, or enforceable governmental request;
              </li>
              <li>
                <strong style={{ color: '#e2e8f0' }}>Business transfers</strong> &mdash; in connection with a merger,
                acquisition, or sale of assets, subject to this policy.
              </li>
            </ul>
          </Section>

          <Section title="5. Data Security &amp; Retention">
            <p style={paragraphStyle}>
              We implement reasonable technical and organisational measures &mdash; including encryption in transit, access
              controls, and secure infrastructure &mdash; designed to protect your information against unauthorised access,
              alteration, disclosure, or destruction. No method of transmission or storage is completely secure, and we cannot
              guarantee absolute security.
            </p>
            <p style={paragraphStyle}>
              We retain personal data only for as long as necessary to fulfil the purposes set out in this policy, to comply
              with our legal obligations, resolve disputes, and enforce our agreements.
            </p>
          </Section>

          <Section title="6. Cookies &amp; Tracking Technologies">
            <p style={paragraphStyle}>
              Our website may use cookies and similar technologies to remember your preferences, understand how the site is
              used, and improve performance. You can control or disable cookies through your browser settings, though some
              features of the site may not function properly as a result.
            </p>
          </Section>

          <Section title="7. Your Rights">
            <p style={paragraphStyle}>
              Subject to applicable law, you have the right to access, correct, update, or request deletion of your personal
              data, to withdraw consent, and to object to or restrict certain processing. To exercise any of these rights,
              please contact us using the details below. We will respond within the timeframes required by applicable law.
            </p>
          </Section>

          <Section title="8. Third-Party Links">
            <p style={paragraphStyle}>
              Our website may contain links to third-party websites or services that are not operated by us. This Privacy
              Policy does not apply to those third parties, and we encourage you to review their privacy policies. We are not
              responsible for the content or practices of any third-party sites.
            </p>
          </Section>

          <Section title="9. Children's Privacy">
            <p style={paragraphStyle}>
              Our website and services are intended for businesses and are not directed to children under the age of 18. We do
              not knowingly collect personal data from children. If you believe a child has provided us with personal data,
              please contact us so we can take appropriate action.
            </p>
          </Section>

          <Section title="10. Changes to This Policy">
            <p style={paragraphStyle}>
              We may update this Privacy Policy from time to time to reflect changes in our practices, technology, or legal
              requirements. The updated version will be indicated by a revised &ldquo;Last updated&rdquo; date and will be
              effective as soon as it is posted on this page. We encourage you to review this policy periodically.
            </p>
          </Section>

          <Section title="11. Contact Us">
            <p style={paragraphStyle}>
              If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please
              contact us:
            </p>
            <div
              className="glass-card"
              style={{ padding: '1.75rem', marginTop: '0.5rem' }}
            >
              <p style={{ color: '#f8fafc', fontWeight: 700, marginBottom: '0.75rem' }}>{COMPANY}</p>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.4rem' }}>
                Email:{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--color-accent)' }}>
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p style={{ color: 'var(--color-text-muted)' }}>
                Phone:{' '}
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} style={{ color: 'var(--color-accent)' }}>
                  {CONTACT_PHONE}
                </a>
              </p>
            </div>
          </Section>

          {/* Back link */}
          <div className="reveal" style={{ marginTop: '3rem' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--color-accent)',
                fontWeight: 600,
                fontSize: '0.95rem',
              }}
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
