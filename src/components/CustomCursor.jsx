import React, { useEffect, useRef } from 'react';

/**
 * Loki Scepter Custom Cursor & Gold Stardust Trail:
 * - Precision sculpted Asgardian Scepter pointer with luminous emerald blade & crystal core (0ms GPU tracking)
 * - Ultra-lightweight pooled 2D canvas stardust trail (gold & emerald micro-sparks) that idles at 0% CPU when mouse rests
 * - Automatically yields native I-beam cursor over text inputs and disables on touch devices
 */
export default function CustomCursor() {
  const scepterRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    // Only enable on desktop fine-pointer devices
    if (!window.matchMedia('(pointer: fine) and (hover: hover)').matches) return;

    const scepter = scepterRef.current;
    const canvas = canvasRef.current;
    if (!scepter || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    document.body.classList.add('loki-cursor-active');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    let targetX = -100;
    let targetY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let isHovered = false;
    let isPressed = false;
    let isTextInput = false;
    let isVisible = false;
    let animId = null;

    // Lightweight particle list for subtle gold & emerald stardust
    const particles = [];
    const MAX_PARTICLES = 45;

    const spawnSpark = (x, y, speedScale = 1, isBurst = false) => {
      if (prefersReducedMotion || isTextInput) return;
      if (particles.length >= MAX_PARTICLES) particles.shift();

      const angle = isBurst
        ? Math.random() * Math.PI * 2
        : Math.random() * Math.PI * 2;
      const speed = (isBurst ? 0.9 + Math.random() * 1.4 : 0.15 + Math.random() * 0.45) * speedScale;
      const isGold = Math.random() > 0.32; // 68% antique gold, 32% muted emerald

      particles.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 4,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isBurst ? 0.2 : 0.45), // gentle upward antigravity drift
        size: isBurst ? 1.6 + Math.random() * 1.4 : 1.0 + Math.random() * 1.3,
        life: 1,
        decay: isBurst ? 0.032 + Math.random() * 0.02 : 0.025 + Math.random() * 0.02,
        color: isGold ? (Math.random() > 0.5 ? '#f5e6a3' : '#d4af37') : '#34d399',
      });
    };

    const startLoopIfIdle = () => {
      if (animId !== null) return;
      const render = () => {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.97;
          p.vy -= 0.012; // subtle weightless rise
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
          animId = requestAnimationFrame(render);
        } else {
          animId = null;
        }
      };
      animId = requestAnimationFrame(render);
    };

    const applyScepterTransform = () => {
      const scale = isPressed ? 0.88 : isHovered ? 1.12 : 1;
      // Hotspot aligned at tip (3, 3) of the 34x34 SVG
      scepter.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0) scale(${scale})`;
    };

    const onMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        lastSpawnX = targetX;
        lastSpawnY = targetY;
      }

      if (!isTextInput) {
        scepter.style.opacity = '1';
      }
      applyScepterTransform();

      const dx = targetX - lastSpawnX;
      const dy = targetY - lastSpawnY;
      const dist = Math.hypot(dx, dy);

      if (dist > 10 && !isTextInput && !prefersReducedMotion) {
        // Spawn subtle stardust near the glowing scepter blade/gem
        spawnSpark(targetX + 5, targetY + 5, 1, false);
        if (dist > 28) {
          spawnSpark(targetX + 9, targetY + 9, 1.1, false);
        }
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        startLoopIfIdle();
      }
    };

    const onMouseDown = () => {
      isPressed = true;
      applyScepterTransform();
      if (!isTextInput && !prefersReducedMotion) {
        for (let i = 0; i < 8; i++) {
          spawnSpark(targetX + 2, targetY + 2, 1.1, true);
        }
        startLoopIfIdle();
      }
    };

    const onMouseUp = () => {
      isPressed = false;
      applyScepterTransform();
    };

    const onMouseLeave = () => {
      isVisible = false;
      scepter.style.opacity = '0';
    };

    const onMouseEnter = () => {
      isVisible = true;
      if (!isTextInput) {
        scepter.style.opacity = '1';
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const textTarget = Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
      if (textTarget !== isTextInput) {
        isTextInput = textTarget;
        scepter.style.opacity = isTextInput ? '0' : isVisible ? '1' : '0';
      }

      const interactiveTarget = Boolean(
        target.closest('a, button, [role="button"], .interactive')
      );
      if (interactiveTarget !== isHovered) {
        isHovered = interactiveTarget;
        scepter.style.filter = isHovered
          ? 'drop-shadow(0 2px 6px rgba(4, 8, 6, 0.9)) drop-shadow(0 0 13px rgba(52, 211, 153, 0.85))'
          : 'drop-shadow(0 2px 5px rgba(4, 8, 6, 0.9)) drop-shadow(0 0 9px rgba(16, 185, 129, 0.55))';
        applyScepterTransform();
      }
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    return () => {
      document.body.classList.remove('loki-cursor-active');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mouseover', onMouseOver);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {/* Subtle Gold & Emerald Stardust Trail Canvas */}
      <canvas ref={canvasRef} className="custom-cursor-canvas" aria-hidden="true" />

      {/* Loki Scepter & Emerald Energy Blade Pointer */}
      <div
        ref={scepterRef}
        className="custom-cursor-scepter"
        style={{
          left: 0,
          top: 0,
          opacity: 0,
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="scepterEmeraldBlade" x1="2" y1="2" x2="18" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a7f3d0" />
              <stop offset="40%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="scepterGoldFrame" x1="6" y1="6" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff3c4" />
              <stop offset="45%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#8c6724" />
            </linearGradient>
          </defs>

          {/* Scepter Gold Staff Shaft */}
          <path
            d="M16.5 16.5L32.5 32.5"
            stroke="url(#scepterGoldFrame)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M16.5 16.5L32.5 32.5"
            stroke="#040806"
            strokeWidth="0.6"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />

          {/* Curved Golden Scepter Horns / Blade Cradle */}
          <path
            d="M14.8 18.8C12 22.8 14.2 26.8 18.8 25.5C16.2 24.4 16.3 21.5 17.6 19.6L19.6 17.6C21.5 16.3 24.4 16.2 25.5 18.8C26.8 14.2 22.8 12 18.8 14.8"
            fill="url(#scepterGoldFrame)"
            stroke="#040806"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />

          {/* Razor Emerald Energy Spear Blade (Click Hotspot at 2.5, 2.5) */}
          <path
            d="M2.5 2.5L19.5 11.2L15.2 15.2L11.2 19.5L2.5 2.5Z"
            fill="url(#scepterEmeraldBlade)"
            stroke="#fff3c4"
            strokeWidth="1.0"
            strokeLinejoin="round"
          />

          {/* Center Emerald Scepter Crystal Orb */}
          <circle
            cx="14.2"
            cy="14.2"
            r="2.6"
            fill="#34d399"
            stroke="#f5e6a3"
            strokeWidth="1.0"
          />
        </svg>
      </div>
    </>
  );
}
