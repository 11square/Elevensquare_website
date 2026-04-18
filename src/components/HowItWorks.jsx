import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      title: "Analyze & Blueprint",
      desc: "We dive deep into your current operations to find the bottlenecks costing you money."
    },
    {
      num: "02",
      title: "Design & Build",
      desc: "Our engineers build custom software and AI models specifically for your unique workflow."
    },
    {
      num: "03",
      title: "Deploy & Scale",
      desc: "We train your team, deploy the system, and provide ongoing support as you scale."
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className="heading-lg text-center reveal" style={{ marginBottom: '4rem' }}>How We Transform Your Business</h2>
        <div className="grid grid-cols-3 gap-lg">
          {steps.map((step, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 3) + 1}`} style={{ position: 'relative' }}>
              <div style={{ fontSize: '4rem', fontWeight: 800, color: 'rgba(255,255,255,0.05)', position: 'absolute', top: '-30px', left: '-10px', zIndex: -1 }}>
                {step.num}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{step.title}</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
