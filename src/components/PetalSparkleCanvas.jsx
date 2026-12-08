import React, { useEffect, useRef } from 'react';

const PETAL_COLORS = [
  { fill: 'rgba(232, 102, 148, 0.58)', edge: 'rgba(196, 58, 108, 0.35)' },
  { fill: 'rgba(244, 160, 190, 0.54)', edge: 'rgba(210, 96, 140, 0.3)' },
  { fill: 'rgba(44, 186, 194, 0.48)', edge: 'rgba(17, 130, 142, 0.3)' },
  { fill: 'rgba(66, 188, 138, 0.48)', edge: 'rgba(30, 120, 87, 0.3)' },
];

const SPARKLE_COLORS = [
  'rgba(148, 246, 242, 0.92)',
  'rgba(255, 206, 224, 0.92)',
  'rgba(182, 245, 212, 0.92)',
];

/**
 * High-DPI 4K canvas particle system rendering ultra-crisp rose petals,
 * four-point diamond star sparkles, and translucent bokeh accents.
 */
export function PetalSparkleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });

    let rafId;
    let cssW = 440;
    let cssH = 840;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      cssW = parent.clientWidth || 440;
      cssH = parent.clientHeight || 840;
      // Render at minimum 3x–4x HiDPI backing resolution (~1760px wide -> 4K crispness)
      const dpr = Math.min(4, Math.max(window.devicePixelRatio || 2, 3));
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 34 }, (_, i) => {
      const kind = i % 4 === 0 ? 'star' : i % 5 === 0 ? 'bokeh' : 'petal';
      return {
        x: Math.random() * cssW,
        y: Math.random() * cssH,
        vx: (Math.random() - 0.5) * 0.3,
        vy: kind === 'star' ? 0.22 + Math.random() * 0.35 : 0.42 + Math.random() * 0.55,
        size:
          kind === 'star'
            ? 2.2 + Math.random() * 2.4
            : kind === 'bokeh'
            ? 5 + Math.random() * 6
            : 3.6 + Math.random() * 3.4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.026,
        kind,
        phase: Math.random() * Math.PI * 2,
        palette: PETAL_COLORS[i % PETAL_COLORS.length],
        sparkColor: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
      };
    });

    const drawFourPointStar = (r) => {
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.quadraticCurveTo(0, 0, 0, r);
      ctx.quadraticCurveTo(0, 0, -r, 0);
      ctx.quadraticCurveTo(0, 0, 0, -r);
      ctx.closePath();
      ctx.fill();
    };

    const tick = () => {
      ctx.clearRect(0, 0, cssW, cssH);
      for (const p of particles) {
        p.x += p.vx + Math.sin(p.phase) * 0.2;
        p.y += p.vy;
        p.rot += p.vrot;
        p.phase += 0.024;

        if (p.y > cssH + 14) {
          p.y = -12;
          p.x = Math.random() * cssW;
        }
        if (p.x < -14) p.x = cssW + 12;
        if (p.x > cssW + 14) p.x = -12;

        ctx.save();
        ctx.translate(p.x, p.y);
        if (p.kind === 'star') {
          ctx.globalAlpha = 0.45 + 0.52 * Math.sin(p.phase * 1.45);
          ctx.rotate(p.rot * 0.5);
          ctx.fillStyle = p.sparkColor;
          drawFourPointStar(p.size * 1.65);
        } else if (p.kind === 'bokeh') {
          ctx.globalAlpha = 0.14 + 0.1 * Math.sin(p.phase);
          ctx.fillStyle = p.sparkColor;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.rotate(p.rot);
          ctx.fillStyle = p.palette.fill;
          ctx.strokeStyle = p.palette.edge;
          ctx.lineWidth = 0.45;
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.bezierCurveTo(-p.size * 0.4, -p.size * 0.72, p.size * 0.55, -p.size * 0.62, p.size, 0);
          ctx.bezierCurveTo(p.size * 0.55, p.size * 0.62, -p.size * 0.4, p.size * 0.72, -p.size, 0);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fx-canvas" aria-hidden="true" />;
}
