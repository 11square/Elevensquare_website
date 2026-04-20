import React, { useRef, useState, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const TechStack = () => {
  const swiperContainerRef = useRef(null);
  const [beamX, setBeamX] = useState(50);
  const [beamVisible, setBeamVisible] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const rect = swiperContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setBeamX(x);
    setBeamVisible(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setBeamVisible(false);
  }, []);
  const technologies = [
    { name: "React", type: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Node.js", type: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
    { name: "Python", type: "AI/ML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    { name: "TensorFlow", type: "AI/ML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
    { name: "AWS", type: "Cloud", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "Docker", type: "DevOps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
    { name: "PostgreSQL", type: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
    { name: "GraphQL", type: "API", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg" },
    { name: "Next.js", type: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
    { name: "PyTorch", type: "AI/ML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
    { name: "Redis", type: "Caching", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
    { name: "Kubernetes", type: "DevOps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg" }
  ];

  return (
    <section className="section" style={{ backgroundColor: 'transparent', padding: '6rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
      <div className="container">
        <div className="text-center reveal" style={{ marginBottom: '3rem' }}>
          <h2 style={{ 
            fontSize: 'clamp(2rem, 3vw, 2.5rem)', 
            fontWeight: 600, 
            letterSpacing: '-0.02em',
            marginBottom: '1rem',
            color: '#fff'
          }}>
            Engineered for Scale
          </h2>
          <p style={{ color: '#a1a1aa', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            We leverage enterprise-grade technologies to build secure, lightning-fast automation systems that never sleep.
          </p>
        </div>
      </div>

      {/* Infinite Scroll Marquee Container (Swiper) */}
      <div
        ref={swiperContainerRef}
        className="reveal reveal-delay-1"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          width: '100%',
          padding: '2rem 0',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
        }}
      >
        {/* Vertical light beam following cursor */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: `${beamX}%`,
          transform: 'translateX(-50%)',
          width: '120px',
          height: '100%',
          background: 'linear-gradient(180deg, transparent 0%, rgba(0, 112, 243, 0.15) 30%, rgba(56, 189, 248, 0.2) 50%, rgba(0, 112, 243, 0.15) 70%, transparent 100%)',
          filter: 'blur(15px)',
          opacity: beamVisible ? 1 : 0,
          transition: 'opacity 0.3s ease, left 0.08s linear',
          pointerEvents: 'none',
          zIndex: 1
        }}></div>
        
        <Swiper
          modules={[Autoplay]}
          spaceBetween={32}
          slidesPerView={'auto'}
          loop={true}
          speed={4000} // Linear scroll speed
          autoplay={{
            delay: 0, // Continuous without pausing
            disableOnInteraction: false,
          }}
          allowTouchMove={true}
          className="tech-swiper"
        >
          {technologies.map((tech, i) => (
            <SwiperSlide key={i} style={{ width: 'auto' }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '2rem',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                width: '240px',
                transition: 'background-color 0.3s',
                cursor: 'grab'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'}
              >
                <img 
                  src={tech.icon} 
                  alt={`${tech.name} logo - ${tech.type}`} 
                  style={{ 
                    width: '48px', 
                    height: '48px', 
                    marginBottom: '1rem',
                    filter: tech.name === 'Next.js' || tech.name === 'AWS' ? 'invert(1)' : 'none',
                    pointerEvents: 'none' // Prevent dragging the image instead of the slide
                  }} 
                />
                <span style={{ fontSize: '1.5rem', fontWeight: 600, color: '#fff', marginBottom: '0.25rem' }}>{tech.name}</span>
                <span style={{ fontSize: '0.85rem', color: '#0070f3', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{tech.type}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
};

export default TechStack;
