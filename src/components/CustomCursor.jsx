import React, { useEffect, useRef } from 'react';

/**
 * Asgardian Loki Custom Cursor:
 * - Precision antique-gold & emerald spear/dagger pointer with 0ms GPU translation
 * - Trailing temporal diamond reticle that rotates and illuminates emerald/gold on hover
 * - Automatically yields native I-beam cursor over inputs/textareas and disables on touch devices
 */
export default function CustomCursor() {
  const daggerRef = useRef(null);
  const reticleRef = useRef(null);

  useEffect(() => {
    // Only enable on desktop fine-pointer devices
    if (!window.matchMedia('(pointer: fine) and (hover: hover)').matches) return;

    const dagger = daggerRef.current;
    const reticle = reticleRef.current;
    if (!dagger || !reticle) return;

    document.body.classList.add('loki-cursor-active');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isHovered = false;
    let isPressed = false;
    let isTextInput = false;
    let isVisible = false;
    let frameId;

    const applyDaggerTransform = () => {
      const scale = isPressed ? 0.84 : isHovered ? 1.12 : 1;
      dagger.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0) scale(${scale})`;
    };

    const onMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        currentX = targetX;
        currentY = targetY;
      }
      if (!isTextInput) {
        dagger.style.opacity = '1';
        reticle.style.opacity = isHovered ? '0.95' : '0.65';
      }
      applyDaggerTransform();
    };

    const onMouseDown = () => {
      isPressed = true;
      applyDaggerTransform();
    };

    const onMouseUp = () => {
      isPressed = false;
      applyDaggerTransform();
    };

    const onMouseLeave = () => {
      isVisible = false;
      dagger.style.opacity = '0';
      reticle.style.opacity = '0';
    };

    const onMouseEnter = () => {
      isVisible = true;
      if (!isTextInput) {
        dagger.style.opacity = '1';
        reticle.style.opacity = '0.65';
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const textTarget = Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
      if (textTarget !== isTextInput) {
        isTextInput = textTarget;
        if (isTextInput) {
          dagger.style.opacity = '0';
          reticle.style.opacity = '0';
        } else if (isVisible) {
          dagger.style.opacity = '1';
          reticle.style.opacity = isHovered ? '0.95' : '0.65';
        }
      }

      const interactiveTarget = Boolean(
        target.closest('a, button, [role="button"], .interactive')
      );
      if (interactiveTarget !== isHovered) {
        isHovered = interactiveTarget;
        if (!isTextInput && isVisible) {
          reticle.style.opacity = isHovered ? '0.95' : '0.65';
        }
        reticle.style.filter = isHovered
          ? 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.65))'
          : 'drop-shadow(0 0 6px rgba(212, 175, 55, 0.35))';
        applyDaggerTransform();
      }
    };

    const loop = () => {
      const ease = prefersReducedMotion ? 1 : 0.24;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      const rScale = isPressed ? 0.78 : isHovered ? 1.38 : 1;
      const rot = isHovered ? 45 : 0;
      reticle.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(${rot}deg) scale(${rScale})`;

      frameId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    frameId = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove('loki-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <>
      {/* Trailing Temporal Diamond Reticle */}
      <div
        ref={reticleRef}
        className="custom-cursor-reticle"
        style={{
          left: 0,
          top: 0,
          opacity: 0,
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
          <rect
            x="7"
            y="7"
            width="22"
            height="22"
            rx="3"
            transform="rotate(45 18 18)"
            stroke="#c5a059"
            strokeWidth="1.2"
            strokeOpacity="0.7"
          />
          <circle cx="18" cy="3" r="1.4" fill="#10b981" />
          <circle cx="18" cy="33" r="1.4" fill="#10b981" />
          <circle cx="3" cy="18" r="1.4" fill="#d4af37" />
          <circle cx="33" cy="18" r="1.4" fill="#d4af37" />
        </svg>
      </div>

      {/* Zero-Latency Antique Gold & Emerald Asgardian Spear Pointer */}
      <div
        ref={daggerRef}
        className="custom-cursor-dagger"
        style={{
          left: 0,
          top: 0,
          opacity: 0,
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="lokiBladeGrad" x1="2" y1="2" x2="20" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff3c4" />
              <stop offset="45%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#947132" />
            </linearGradient>
          </defs>
          {/* Precision Beveled Spearhead / Dagger */}
          <path
            d="M3 3L19.5 10.2L12.6 12.6L10.2 19.5L3 3Z"
            fill="url(#lokiBladeGrad)"
            stroke="#040806"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          {/* Emerald Core Jewel Accent */}
          <path d="M6.8 6.8L12.2 9.8L9.8 12.2L6.8 6.8Z" fill="#10b981" />
        </svg>
      </div>
    </>
  );
}
