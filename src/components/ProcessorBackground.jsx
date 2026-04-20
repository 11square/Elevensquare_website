import React, { useEffect, useRef } from 'react';

const ProcessorBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let lastScrollY = window.scrollY;
    
    // Mouse interaction state
    let mouse = {
      x: null,
      y: null,
      radius: 150
    };

    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const handleMouseOut = () => {
      mouse.x = undefined;
      mouse.y = undefined;
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollY;
      
      // Shift particles vertically for parallax effect
      // Larger particles are "closer" and move faster
      for (let i = 0; i < particles.length; i++) {
        const parallaxSpeed = particles[i].size * 0.4;
        particles[i].y -= deltaY * parallaxSpeed;
      }
      
      lastScrollY = currentScrollY;
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.offsetWidth : window.innerWidth;
      canvas.height = parent ? parent.offsetHeight : window.innerHeight;
      init();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas);

    // Particle class
    class Particle {
      constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        // Add a subtle glow to nodes
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
      }

      update() {
        // Wrap around edges to create an endless universe feel
        if (this.x > canvas.width + 10) this.x = -10;
        if (this.x < -10) this.x = canvas.width + 10;
        if (this.y > canvas.height + 10) this.y = -10;
        if (this.y < -10) this.y = canvas.height + 10;

        // Collision detection with mouse
        if (mouse.x != null && mouse.y != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          // Parallax/Repel effect near mouse
          if (distance < mouse.radius + this.size) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            
            const directionX = forceDirectionX * force * 2;
            const directionY = forceDirectionY * force * 2;
            
            this.x -= directionX;
            this.y -= directionY;
          }
        }

        // Move particle
        this.x += this.directionX;
        this.y += this.directionY;

        this.draw();
      }
    }

    const init = () => {
      particles = [];
      // Adjust number of particles based on screen size for performance
      let numberOfParticles = (canvas.width * canvas.height) / 12000;
      // Cap maximum particles to prevent heavy lag
      if (numberOfParticles > 150) numberOfParticles = 150;

      for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1; // 1px to 3px
        let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 1) - 0.5; // very slow drift
        let directionY = (Math.random() * 1) - 0.5;
        let color = '#38bdf8'; // Cyan processor glow

        particles.push(new Particle(x, y, directionX, directionY, size, color));
      }
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.shadowBlur = 0; // reset shadow for lines

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
      }
      
      connect();
    };

    const connect = () => {
      let opacityValue = 1;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          let distance = ((particles[a].x - particles[b].x) * (particles[a].x - particles[b].x))
            + ((particles[a].y - particles[b].y) * (particles[a].y - particles[b].y));
            
          // If nodes are close, draw a line
          if (distance < (canvas.width / 7) * (canvas.height / 7)) {
            opacityValue = 1 - (distance / 20000);
            if (opacityValue < 0) opacityValue = 0;
            
            ctx.strokeStyle = `rgba(56, 189, 248, ${opacityValue * 0.4})`; // Cyan lines
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            
            // "Circuit" style path: rather than a straight line, we can draw an L-shape
            // Or stick to straight lines for neural network style. Let's do straight for elegance.
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
        
        // Also connect to mouse if close
        if (mouse.x != null && mouse.y != null) {
          let mouseDist = ((particles[a].x - mouse.x) * (particles[a].x - mouse.x))
            + ((particles[a].y - mouse.y) * (particles[a].y - mouse.y));
            
          if (mouseDist < 25000) {
            let mOpacity = 1 - (mouseDist / 25000);
            ctx.strokeStyle = `rgba(16, 185, 129, ${mOpacity * 0.8})`; // Green glow near mouse
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
    };

    // Initialize
    const parent = canvas.parentElement;
    canvas.width = parent ? parent.offsetWidth : window.innerWidth;
    canvas.height = parent ? parent.offsetHeight : window.innerHeight;
    init();
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        background: '#000',
        pointerEvents: 'none'
      }}
    />
  );
};

export default ProcessorBackground;
