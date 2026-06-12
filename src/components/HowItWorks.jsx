import React from 'react';

const steps = [
  {
    num: '01',
    title: 'Understand',
    desc: 'A free consultation where we walk through your current process — on a call or at your site — and identify exactly where time, money, and information are leaking.',
  },
  {
    num: '02',
    title: 'Configure & Deploy',
    desc: 'We set up the product for your business: your workflows, your roles, your data. Deployment starts with a pilot — one line, one project, one team — so nothing is disrupted.',
  },
  {
    num: '03',
    title: 'Train & Go Live',
    desc: 'Role-based training for every user, from the owner\'s dashboard to the operator\'s screen. We roll out in phases and stay on-site or on-call until the system runs on its own.',
  },
  {
    num: '04',
    title: 'Support & Improve',
    desc: 'You own your data, and we stay on as your partner — resolving issues quickly, shipping improvements, and tuning the system as your business grows.',
  },
];

const HowItWorks = () => {
  return (
    <section id="process" className="section section-alt">
      <div className="container">
        <div className="section-head text-center reveal">
          <span className="eyebrow">How We Work</span>
          <h2 className="section-title">From first call to go-live, step by step</h2>
          <p className="section-sub">
            A clear, low-risk process we follow on every engagement — whether you're
            adopting MES Pro, ARC Pro, or a custom build.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-sm">
          {steps.map((step, i) => (
            <div key={step.num} className={`step-card reveal reveal-delay-${(i % 3) + 1}`}>
              <span className="step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
