import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import type { Language, WeddingConfig } from '../types/wedding';
import { PaisleyBorder } from './motifs/PaisleyBorder';

interface ScratchCardProps {
  config: WeddingConfig;
  lang: Language;
  onReveal: () => void;
  onReplayPetals: () => void;
}

/**
 * Showpiece gold-foil scratch-to-reveal wedding date card.
 * - Plain HTML5 <canvas> with pointer events & touch-action: none
 * - DPR-scaled so it stays razor-sharp on high-resolution Android screens
 * - ResizeObserver keeps it working properly after phone rotation
 * - At ~45% scratched, foil smoothly dissolves, date appears, petals fall,
 *   shehnai note plays, and Android phones vibrate.
 * - Includes an accessible "Tap to reveal" button (>= 48px tall).
 */
export const ScratchCard: React.FC<ScratchCardProps> = ({
  config,
  lang,
  onReveal,
  onReplayPetals,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || revealed) return;

    const rect = container.getBoundingClientRect();
    const w = Math.max(240, Math.round(rect.width));
    const h = Math.max(176, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Metallic brushed gold-foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#D4B059');
    grad.addColorStop(0.28, '#F2DC9B');
    grad.addColorStop(0.55, '#C49A3E');
    grad.addColorStop(0.82, '#E9CE83');
    grad.addColorStop(1, '#B3872E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle diagonal foil sheen lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 250, 230, 0.28)';
    ctx.lineWidth = 1.2;
    for (let x = -h; x < w + h; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.65, h);
      ctx.stroke();
    }
    ctx.restore();

    // Inner embossed border
    ctx.strokeStyle = 'rgba(92, 14, 31, 0.26)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Fine glitter speckles
    for (let i = 0; i < 160; i++) {
      const sx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const sy = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const px = Math.abs(sx) * w;
      const py = Math.abs(sy) * h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.4)' : 'rgba(120,82,16,0.22)';
      ctx.fillRect(px, py, 2, 2);
    }

    // Center decorative diamond & prompt text
    ctx.fillStyle = 'rgba(74, 17, 24, 0.85)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 18px "Mukta Vaani", "Mukta", sans-serif`;
    ctx.fillText(config.ui.scratchTitle[lang], w / 2, h / 2 - 12);

    ctx.fillStyle = 'rgba(74, 17, 24, 0.68)';
    ctx.font = `500 14px "Mukta Vaani", "Mukta", sans-serif`;
    ctx.fillText(
      lang === 'gu'
        ? 'અહીં આંગળી ઘસો'
        : lang === 'hi'
        ? 'यहाँ उँगली घिसें'
        : 'Scratch here',
      w / 2,
      h / 2 + 16
    );
  }, [config.ui.scratchTitle, lang, revealed]);

  // Repaint on mount, language change, and container resize (e.g. phone rotation)
  useEffect(() => {
    paintFoil();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    let prevWidth = Math.round(container.getBoundingClientRect().width);
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextWidth = Math.round(entry.contentRect.width);
        if (Math.abs(nextWidth - prevWidth) > 8 && !revealed) {
          prevWidth = nextWidth;
          paintFoil();
          setProgress(0);
        }
      }
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, [paintFoil, revealed]);

  const triggerReveal = useCallback(() => {
    if (revealed) return;
    setRevealed(true);
    setProgress(100);
    onReveal();
  }, [revealed, onReveal]);

  const measureScratched = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    const step = 16; // sample stride for snappy 4G Android performance
    let total = 0;
    let cleared = 0;

    for (let i = 3; i < pixels.length; i += 4 * step) {
      total++;
      if (pixels[i] < 128) {
        cleared++;
      }
    }

    const pct = total > 0 ? Math.round((cleared / total) * 100) : 0;
    setProgress(pct);

    if (pct >= 45) {
      triggerReveal();
    }
  }, [revealed, triggerReveal]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const scratchTo = (pt: { x: number; y: number }) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    } else {
      ctx.moveTo(pt.x, pt.y);
    }
    ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
    ctx.stroke();

    lastPointRef.current = pt;
    strokeCountRef.current += 1;

    if (strokeCountRef.current % 6 === 0) {
      measureScratched();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e);
    lastPointRef.current = pt;
    scratchTo(pt);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchTo(getLocalPoint(e));
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureScratched();
  };

  return (
    <section
      id="scratch-date"
      className="relative mx-auto w-full max-w-[460px] px-5 py-14 text-center"
    >
      <PaisleyBorder className="mb-7" />

      <h2
        className="font-heading text-2xl sm:text-[1.75rem] tracking-wide"
        style={{ color: 'var(--color-primary)' }}
      >
        {revealed ? config.ui.scratchRevealedLabel[lang] : config.ui.scratchTitle[lang]}
      </h2>

      <p
        className="mt-2 text-[17px]"
        style={{ color: 'var(--color-ink-muted)' }}
      >
        {revealed ? config.ui.scratchDoneNote[lang] : config.ui.scratchHint[lang]}
      </p>

      {/* Gold-foil card container */}
      <div
        ref={containerRef}
        className="relative mx-auto mt-7 w-full max-w-[360px] min-h-[192px] overflow-hidden rounded-2xl border-2 shadow-[0_18px_40px_-16px_rgba(61,8,20,0.35)]"
        style={{
          borderColor: 'var(--color-accent)',
          background: 'linear-gradient(155deg, var(--color-surface) 0%, var(--color-surface-alt) 100%)',
        }}
      >
        {/* Underneath revealed wedding date */}
        <div className="flex min-h-[192px] flex-col items-center justify-center px-5 py-6 text-center">
          <p
            className="text-sm font-medium tracking-[0.12em] uppercase"
            style={{ color: 'var(--color-accent)' }}
          >
            {config.date.dayLabel[lang]}
          </p>
          <p
            className="font-heading mt-2 text-[1.95rem] font-semibold leading-snug"
            style={{ color: 'var(--color-primary)' }}
          >
            {config.date.dateDisplay[lang]}
          </p>
          <div className="gold-hairline my-3 w-28" />
          <p className="text-[17px] font-medium" style={{ color: 'var(--color-ink)' }}>
            {config.date.timeDisplay[lang]}
          </p>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-ink-muted)' }}>
            {config.date.muhuratNote[lang]}
          </p>
        </div>

        {/* Plain canvas gold foil overlay */}
        <motion.canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          animate={revealed ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className={`absolute inset-0 h-full w-full ${revealed ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'}`}
          style={{ touchAction: 'none' }}
          aria-label={config.ui.scratchHint[lang]}
        />
      </div>

      {/* Progress hint while scratching OR Replay petals once revealed */}
      <div className="mt-6 flex flex-col items-center gap-3">
        {!revealed ? (
          <>
            {progress > 0 && (
              <p className="text-sm font-medium" style={{ color: 'var(--color-ink-muted)' }}>
                {progress}% / 45%
              </p>
            )}
            <button
              type="button"
              id="btn-tap-to-reveal"
              onClick={triggerReveal}
              className="btn-royal btn-primary min-w-[230px]"
            >
              <Sparkles className="h-5 w-5" style={{ color: 'var(--color-accent-light)' }} />
              {config.ui.scratchButton[lang]}
            </button>
          </>
        ) : (
          <button
            type="button"
            id="btn-replay-petals"
            onClick={onReplayPetals}
            className="btn-royal btn-gold min-w-[230px]"
          >
            <RotateCcw className="h-4 w-4" />
            {config.ui.replayPetals[lang]}
          </button>
        )}
      </div>
    </section>
  );
};
