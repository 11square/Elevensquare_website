import React from 'react';

const services = [
  {
    icon: '🚀',
    title: 'Product Implementation',
    desc: 'We deploy MES Pro or ARC Pro inside your business — configuring modules to match your workflow, migrating data from your existing sheets and tools, and integrating with what you already use. Typical go-live is 4–6 weeks, starting with a pilot so risk stays low.',
  },
  {
    icon: '🤖',
    title: 'AI & Automation',
    desc: 'On top of your operational data we add an intelligence layer: predictive downtime alerts, quality anomaly detection, bottleneck warnings, and auto-generated daily reports delivered to WhatsApp and email — so problems get flagged before they cost you money.',
  },
  {
    icon: '💻',
    title: 'Custom Software Development',
    desc: 'Need something our products don\'t cover? We build custom web and mobile applications around your specific workflows — from internal tools and client portals to integrations between the systems you already run.',
  },
  {
    icon: '🎓',
    title: 'Training & Support',
    desc: 'Every engagement includes role-based training for owners, managers, supervisors, and operators — in the language your team is comfortable with. After go-live, our support team stays available for issues, questions, and improvement requests.',
  },
];

const Services = () => {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head text-center reveal">
          <span className="eyebrow">Services</span>
          <h2 className="section-title">What we do alongside our products</h2>
          <p className="section-sub">
            Software only delivers results when it's properly implemented and actually
            used. That's why every product comes with hands-on services from our own team.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-md">
          {services.map((s, i) => (
            <div key={s.title} className={`card reveal reveal-delay-${(i % 2) + 1}`}>
              <div className="card-icon" aria-hidden="true">{s.icon}</div>
              <h3 style={{ fontSize: '1.4rem' }}>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
