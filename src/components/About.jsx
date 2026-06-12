import React from 'react';

const points = [
  {
    icon: '🎯',
    title: 'Product-First Company',
    desc: 'We are not a body shop. Our energy goes into two flagship platforms — MES Pro and ARC Pro — refined continuously with feedback from real users in real businesses.',
  },
  {
    icon: '🖥️',
    title: 'Web + Mobile, Always',
    desc: 'Every product ships with a full web platform for the office and a mobile app for the field — so supervisors, site engineers, and operators stay connected from anywhere.',
  },
  {
    icon: '🔧',
    title: 'Implementation Included',
    desc: 'We don\'t hand over a login and disappear. Our team configures the product to your workflow, migrates your data, and trains every role before go-live.',
  },
  {
    icon: '🤝',
    title: 'Long-Term Partnership',
    desc: 'After go-live we stay on as your support partner — fixing issues fast, adding the features you need, and helping your team get more out of the system every quarter.',
  },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="split-grid">
          <div className="reveal">
            <span className="eyebrow">Who We Are</span>
            <h2 className="section-title">
              We turn messy day-to-day operations into one clear system.
            </h2>
            <p className="section-sub" style={{ marginBottom: '1.25rem' }}>
              Elevensquare Infotech is a software company focused on operations
              management. We build the systems businesses use every single day to run
              production floors, projects, inventory, people, and money.
            </p>
            <p className="section-sub">
              Most teams run on a patchwork of Excel sheets, WhatsApp messages, and
              memory. Information arrives late, decisions are made on guesswork, and
              money leaks quietly. Our products replace that patchwork with purpose-built
              platforms that model how your industry actually works — so everyone, from
              the owner to the operator, sees the same live picture.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-sm">
            {points.map((p, i) => (
              <div key={p.title} className={`card reveal reveal-delay-${(i % 2) + 1}`} style={{ padding: '1.75rem' }}>
                <div className="card-icon" aria-hidden="true">{p.icon}</div>
                <h4 style={{ fontSize: '1.1rem' }}>{p.title}</h4>
                <p style={{ fontSize: '0.95rem' }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
