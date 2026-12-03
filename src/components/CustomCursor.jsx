import React, { useEffect, useRef } from 'react';

/**
 * Silky-Smooth Loki Stardust Trail Canvas:
 * - Paired with the 0ms OS hardware-composited Loki Scepter SVG cursor defined in index.css
 * - Interpolates micro-sparks smoothly along pointer movement segments so fast flicks stay continuous
 * - Runs at 1x backing resolution and idles at 0% CPU whenever particles fade out
 */
export default function CustomCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (hover: hover)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    let lastX = null;
    let lastY = null;
    let animId = null;

    const particles = [];
    const MAX_PARTICLES = 48;

    const addSpark = (x, y, vx, vy, isBurst = false) => {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      const isGold = Math.random() > 0.35;
      particles.push({
        x,
        y,
        vx,
        vy,
        size: isBurst ? 1.7 + Math.random() * 1.2 : 1.0 + Math.random() * 1.1,
        life: 1.0,
        decay: isBurst ? 0.03 + Math.random() * 0.015 : 0.028 + Math.random() * 0.018,
        color: isGold ? (Math.random() > 0.45 ? '#f5e6a3' : '#d4af37') : '#34d399',
      });
    };

    const startLoop = () => {
      if (animId !== null) return;
      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy -= 0.015;
          p.life -= p.decay;

          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.globalAlpha = p.life * 0.85;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (particles.length > 0) {
          animId = requestAnimationFrame(tick);
        } else {
          animId = null;
        }
      };
      animId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      const target = e.target;
      if (target && typeof target.closest === 'function' && target.closest('input, textarea, select')) {
        lastX = null;
        lastY = null;
        return;
      }

      const x = e.clientX;
      const y = e.clientY;

      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 7) {
        // Interpolate evenly along fast mouse arcs for an unbroken silky trail
        const steps = Math.min(5, Math.floor(dist / 9));
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          const sx = lastX + dx * t + (Math.random() - 0.5) * 3;
          const sy = lastY + dy * t + (Math.random() - 0.5) * 3;
          addSpark(
            sx + 6,
            sy + 6,
            (Math.random() - 0.5) * 0.35 - dx * 0.008,
            -0.3 - Math.random() * 0.35 - dy * 0.008,
            false
          );
        }
        lastX = x;
        lastY = y;
        startLoop();
      }
    };

    const onPointerDown = (e) => {
      const target = e.target;
      if (target && typeof target.closest === 'function' && target.closest('input, textarea, select')) {
        return;
      }
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + Math.random() * 0.3;
        const speed = 1.0 + Math.random() * 1.1;
        addSpark(
          e.clientX + 2,
          e.clientY + 2,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed - 0.25,
          true
        );
      }
      startLoop();
    };

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="custom-cursor-canvas" aria-hidden="true" />;
}
