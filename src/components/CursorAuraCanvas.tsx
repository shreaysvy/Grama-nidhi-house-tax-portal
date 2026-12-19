import React, { useEffect, useRef } from 'react';

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  color: 'gold' | 'cypress';
}

export const CursorAuraCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Auto-disable on touch devices and prefers-reduced-motion
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer =
      window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const motes: Mote[] = [];
    const maxMotes = 44;

    let targetX = -200;
    let targetY = -200;
    let ringX = -200;
    let ringY = -200;
    let ringRadius = 13;
    let targetRadius = 13;
    let ringAlpha = 0;
    let targetAlpha = 0;
    let isHoverInteractive = false;
    let lastEmitX = -200;
    let lastEmitY = -200;
    let pulsePhase = 0;

    const isInteractiveElement = (el: EventTarget | null): boolean => {
      if (!(el instanceof Element)) return false;
      return Boolean(
        el.closest(
          'button, a, input, select, textarea, [role="tab"], [data-interactive="true"], .sheen-card'
        )
      );
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      targetAlpha = 0.82;

      isHoverInteractive = isInteractiveElement(e.target);
      targetRadius = isHoverInteractive ? 22 : 13;

      const dx = targetX - lastEmitX;
      const dy = targetY - lastEmitY;
      const dist = Math.hypot(dx, dy);

      if (dist > 13) {
        const count = dist > 46 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          if (motes.length >= maxMotes) motes.shift();
          const angle = Math.random() * Math.PI * 2;
          const speed = 0.25 + Math.random() * 0.52;
          motes.push({
            x: targetX + (Math.random() - 0.5) * 6,
            y: targetY + (Math.random() - 0.5) * 6,
            vx: Math.cos(angle) * speed + dx * 0.014,
            vy: Math.sin(angle) * speed + dy * 0.014,
            radius: 1.15 + Math.random() * 1.35,
            life: 0,
            maxLife: 40 + Math.random() * 24,
            color: Math.random() < 0.65 ? 'gold' : 'cypress',
          });
        }
        lastEmitX = targetX;
        lastEmitY = targetY;
      }
    };

    const onMouseLeave = () => {
      targetAlpha = 0;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        m.vx *= 0.964;
        m.vy *= 0.964;
        m.life += 1;
        if (m.life >= m.maxLife) {
          motes.splice(i, 1);
        }
      }

      // Delicate laser-thin connecting filaments tuned for Pure White (#FFFFFF)
      for (let i = 0; i < motes.length; i++) {
        const a = motes[i];
        const alphaA = Math.sin((1 - a.life / a.maxLife) * Math.PI * 0.5);
        for (let j = i + 1; j < motes.length; j++) {
          const b = motes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 82) {
            const alphaB = Math.sin((1 - b.life / b.maxLife) * Math.PI * 0.5);
            const lineAlpha = (1 - d / 82) * Math.min(alphaA, alphaB) * 0.42;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.color === 'gold'
                ? `rgba(184, 140, 50, ${lineAlpha.toFixed(3)})`
                : `rgba(15, 61, 49, ${(lineAlpha * 0.85).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Crisp Metallic Gold (#B88C32) & Deep Institutional Cypress (#0F3D31) micro-motes
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const progress = m.life / m.maxLife;
        const opacity = (1 - progress) * 0.82;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius * (1 - progress * 0.35), 0, Math.PI * 2);
        ctx.fillStyle =
          m.color === 'gold'
            ? `rgba(184, 140, 50, ${opacity.toFixed(3)})`
            : `rgba(15, 61, 49, ${(opacity * 0.82).toFixed(3)})`;
        ctx.fill();
      }

      // Lagging geometric compass ring (never hides native system cursor)
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      ringRadius += (targetRadius - ringRadius) * 0.16;
      ringAlpha += (targetAlpha - ringAlpha) * 0.12;
      pulsePhase += 0.055;

      if (ringAlpha > 0.02) {
        const pulseOffset = isHoverInteractive ? Math.sin(pulsePhase) * 2.0 : 0;
        const r = ringRadius + pulseOffset;

        ctx.save();
        ctx.translate(ringX, ringY);

        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = isHoverInteractive
          ? `rgba(184, 140, 50, ${(ringAlpha * 0.92).toFixed(3)})`
          : `rgba(133, 94, 27, ${(ringAlpha * 0.56).toFixed(3)})`;
        ctx.lineWidth = isHoverInteractive ? 1.35 : 0.95;
        ctx.stroke();

        const tickLen = isHoverInteractive ? 4.5 : 3;
        ctx.beginPath();
        ctx.moveTo(0, -r - tickLen);
        ctx.lineTo(0, -r + 1.5);
        ctx.moveTo(0, r - 1.5);
        ctx.lineTo(0, r + tickLen);
        ctx.moveTo(-r - tickLen, 0);
        ctx.lineTo(-r + 1.5, 0);
        ctx.moveTo(r - 1.5, 0);
        ctx.lineTo(r + tickLen, 0);
        ctx.strokeStyle = `rgba(15, 61, 49, ${(ringAlpha * 0.68).toFixed(3)})`;
        ctx.lineWidth = 0.95;
        ctx.stroke();

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none no-print"
    />
  );
};
