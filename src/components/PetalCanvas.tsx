import React, { useEffect, useRef } from 'react';

interface PetalCanvasProps {
  active: boolean;
  durationMs?: number;
  onComplete?: () => void;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  swayPhase: number;
  swaySpeed: number;
  color: string;
  shape: 'marigold' | 'rose';
  opacity: number;
}

const PETAL_COLORS = {
  marigold: ['#F2A007', '#FF9F1C', '#F7B731', '#E67E00'],
  rose: ['#B62B3D', '#A8245A', '#E27A8D', '#8B1E2E'],
};

/**
 * Plain HTML5 canvas marigold and rose petal shower.
 * Runs for ~5 seconds after the scratch card reveals the date.
 * Automatically respects prefers-reduced-motion.
 */
export const PetalCanvas: React.FC<PetalCanvasProps> = ({
  active,
  durationMs = 5000,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = Math.min(72, Math.max(44, Math.floor(w / 7)));

    const petals: Petal[] = Array.from({ length: count }, (_, i) => {
      const isMarigold = i % 2 === 0;
      const palette = isMarigold ? PETAL_COLORS.marigold : PETAL_COLORS.rose;
      return {
        x: Math.random() * w,
        y: -20 - Math.random() * h * 0.85,
        vx: (Math.random() - 0.5) * 0.8,
        vy: 1.8 + Math.random() * 2.4,
        size: 7 + Math.random() * 8,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.06,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.02 + Math.random() * 0.03,
        color: palette[Math.floor(Math.random() * palette.length)],
        shape: isMarigold ? 'marigold' : 'rose',
        opacity: 0.85 + Math.random() * 0.15,
      };
    });

    const startTime = performance.now();
    let rafId = 0;

    const draw = (now: number) => {
      const elapsed = now - startTime;
      const fadeProgress = elapsed > durationMs - 1100 ? Math.max(0, 1 - (elapsed - (durationMs - 1100)) / 1100) : 1;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const p of petals) {
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.9;
        p.y += p.vy;
        p.rotation += p.vRot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity * fadeProgress;
        ctx.fillStyle = p.color;

        if (p.shape === 'marigold') {
          // Slightly ruffled marigold petal
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.55, p.size * 0.95, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Soft teardrop rose petal
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.3, p.size * 0.8, p.size * 0.85, 0, p.size * 0.95);
          ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.85, -p.size * 0.95, -p.size * 0.3, 0, -p.size);
          ctx.fill();
        }
        ctx.restore();
      }

      if (elapsed < durationMs) {
        rafId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        onComplete?.();
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, durationMs, onComplete]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
};
