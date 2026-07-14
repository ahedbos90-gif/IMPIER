import React, { useEffect, useRef } from 'react';

export const ImperialParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Weather condition selector
    let weatherMode = localStorage.getItem('imperial_weather_mode') || 'default';

    // Particle definitions
    const particleCount = 70;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      baseAlpha: number;
    }> = [];

    const colorsDefault = ['#D4AF37', '#22D3EE', '#FFD700', '#00F5FF', '#8A6D1F'];

    // Initialize particles with appropriate values initially
    for (let i = 0; i < particleCount; i++) {
      let vx = (Math.random() - 0.5) * 0.6;
      let vy = (Math.random() - 0.5) * 0.6;
      let color = colorsDefault[Math.floor(Math.random() * colorsDefault.length)];

      if (weatherMode === 'sandstorm') {
        vx = -(Math.random() * 3 + 1.5);
        vy = (Math.random() - 0.5) * 0.4;
        color = ['#D4AF37', '#FFD700', '#F59E0B', '#D97706'][Math.floor(Math.random() * 4)];
      } else if (weatherMode === 'rain') {
        vx = (Math.random() - 0.5) * 0.15;
        vy = Math.random() * 4 + 4;
        color = ['#22D3EE', '#38BDF8', '#06B6D4', '#00F5FF'][Math.floor(Math.random() * 4)];
      } else if (weatherMode === 'starlight') {
        vx = (Math.random() - 0.5) * 0.15;
        vy = (Math.random() - 0.5) * 0.15;
        color = ['#FFFFFF', '#FFFBEB', '#E0F2FE', '#FFF2B2'][Math.floor(Math.random() * 4)];
      }

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx,
        vy,
        radius: Math.random() * 2 + 1,
        color,
        baseAlpha: Math.random() * 0.5 + 0.2,
      });
    }

    const handleWeatherChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      weatherMode = customEvent.detail || 'default';
      
      particles.forEach(p => {
        if (weatherMode === 'sandstorm') {
          p.color = ['#D4AF37', '#FFD700', '#F59E0B', '#F6E05E'][Math.floor(Math.random() * 4)];
          p.vx = -(Math.random() * 3 + 2.0);
          p.vy = (Math.random() - 0.5) * 0.5;
        } else if (weatherMode === 'rain') {
          p.color = ['#22D3EE', '#38BDF8', '#06B6D4', '#67E8F9'][Math.floor(Math.random() * 4)];
          p.vx = (Math.random() - 0.5) * 0.15;
          p.vy = Math.random() * 5 + 4.5;
        } else if (weatherMode === 'starlight') {
          p.color = ['#FFFFFF', '#FFFBEB', '#E0F2FE', '#FEF3C7'][Math.floor(Math.random() * 4)];
          p.vx = (Math.random() - 0.5) * 0.15;
          p.vy = (Math.random() - 0.5) * 0.15;
        } else {
          p.color = colorsDefault[Math.floor(Math.random() * colorsDefault.length)];
          p.vx = (Math.random() - 0.5) * 0.6;
          p.vy = (Math.random() - 0.5) * 0.6;
        }
      });
    };
    window.addEventListener('imperial-weather-change', handleWeatherChange);

    const render = () => {
      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Render loop
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Boundary wrapping
        if (weatherMode === 'sandstorm') {
          if (p.x < 0) {
            p.x = width;
            p.y = Math.random() * height;
          }
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        } else if (weatherMode === 'rain') {
          if (p.y > height) {
            p.y = 0;
            p.x = Math.random() * width;
          }
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
        } else {
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        // Mouse interaction parallax
        const dxMouse = mouse.x - p.x;
        const dyMouse = mouse.y - p.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < 150) {
          const force = (1 - distMouse / 150) * 0.02;
          p.x -= dxMouse * force;
          p.y -= dyMouse * force;
        }

        // Render based on weather mode
        if (weatherMode === 'rain') {
          // Draw raining lines
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 0.5, p.y + p.radius * 4.5);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.0;
          ctx.globalAlpha = p.baseAlpha * 0.85;
          ctx.stroke();
        } else if (weatherMode === 'starlight') {
          // Glow effect (slowly breathing starlight)
          p.baseAlpha = Math.max(0.12, Math.min(0.88, p.baseAlpha + (Math.random() * 0.03 - 0.015)));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 1.6, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.baseAlpha;
          ctx.fill();
        } else {
          // Default or Sandstorm circles
          ctx.beginPath();
          ctx.arc(p.x, p.y, weatherMode === 'sandstorm' ? p.radius * 0.9 : p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = weatherMode === 'sandstorm' ? p.baseAlpha * 0.6 : p.baseAlpha;
          ctx.fill();
        }

        // Connect nearby particles ONLY in default grid mode to maintain aesthetic purity
        if (weatherMode === 'default') {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 110) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = p.color;
              ctx.globalAlpha = (1 - dist / 110) * 0.12;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('imperial-weather-change', handleWeatherChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
    />
  );
};
