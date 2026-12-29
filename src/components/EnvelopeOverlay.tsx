import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { Language, WeddingConfig } from '../types/wedding';
import { WaxSeal } from './motifs/WaxSeal';
import { Mandala } from './motifs/Mandala';
import { weddingAudio } from '../utils/audio';

interface EnvelopeOverlayProps {
  config: WeddingConfig;
  lang: Language;
  isOpen: boolean;
  onOpen: () => void;
}

/**
 * Full-screen tactile wedding card envelope with wax seal.
 * On tap: seal cracks, top flap folds up, inner invitation card slides out,
 * and all audio (tanpura drone / music + preloaded shehnai) is unlocked.
 */
export const EnvelopeOverlay: React.FC<EnvelopeOverlayProps> = ({
  config,
  lang,
  isOpen,
  onOpen,
}) => {
  const [opening, setOpening] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (opening || isOpen) return;
    setOpening(true);
    // Unlock audio strictly inside the user's tap gesture
    if (config.audio.enabled) {
      weddingAudio.unlockAndStart();
      weddingAudio.playSealCrack();
    }
    if (config.flags.enableVibration && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(25);
    }
    const delay = reducedMotion ? 120 : 1250;
    window.setTimeout(() => {
      onOpen();
    }, delay);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reducedMotion ? 0.15 : 0.7, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden velvet-texture px-5 py-8"
          role="dialog"
          aria-modal="true"
          aria-label={config.ui.envelopeSubtitle[lang]}
        >
          {/* Ambient background mandala */}
          <Mandala
            size={440}
            opacity={0.11}
            color="var(--color-accent-light)"
            className="absolute -top-24 -right-24"
          />
          <Mandala
            size={360}
            opacity={0.09}
            color="var(--color-accent-light)"
            className="absolute -bottom-20 -left-24"
          />

          {/* Subtle gold outer border frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-3 sm:inset-5 rounded-xl border"
            style={{ borderColor: 'rgba(201, 164, 76, 0.35)' }}
          />

          {/* VIVAH Studio crest subtly at top */}
          {config.studio.showCredit && (
            <div className="relative z-10 mb-6 flex items-center gap-2.5 opacity-90">
              <img
                src={config.studio.logo}
                alt={config.studio.name}
                className="h-9 w-9 rounded-full border object-cover"
                style={{ borderColor: 'var(--color-accent)' }}
              />
              <span
                className="font-heading text-xs tracking-[0.22em] uppercase"
                style={{ color: 'var(--color-accent-light)' }}
              >
                {config.studio.name} · {config.studio.tagline}
              </span>
            </div>
          )}

          {/* Envelope assembly */}
          <div className="relative z-10 flex w-full max-w-[350px] flex-col items-center">
            <div className="relative h-[250px] w-full">
              {/* Sliding inner cotton card revealed when flap opens */}
              <motion.div
                className="absolute inset-x-4 top-3 bottom-4 z-10 flex flex-col items-center justify-center rounded-lg border px-4 text-center shadow-2xl paper-texture"
                style={{ borderColor: 'var(--color-accent)' }}
                animate={
                  opening
                    ? { y: reducedMotion ? -10 : -110, opacity: 1 }
                    : { y: 0, opacity: 0.96 }
                }
                transition={{ duration: 0.9, delay: opening ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
              >
                <p
                  className="text-sm font-medium tracking-wide"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {config.ui.shloka[lang]}
                </p>
                <div className="gold-hairline my-2.5 w-24" />
                <p
                  className="font-script text-[2.1rem] leading-tight"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {config.couple.groomFirst} &amp; {config.couple.brideFirst}
                </p>
                <p
                  className="mt-1 text-sm"
                  style={{ color: 'var(--color-ink-muted)' }}
                >
                  {config.date.monthYear[lang]} · {config.venue.city[lang]}
                </p>
              </motion.div>

              {/* Envelope back pocket */}
              <div
                className="absolute inset-0 z-20 overflow-hidden rounded-xl border shadow-[0_24px_54px_rgba(0,0,0,0.5)]"
                style={{
                  borderColor: 'var(--color-accent)',
                  background:
                    'linear-gradient(160deg, color-mix(in srgb, var(--color-primary) 92%, black 8%) 0%, var(--color-primary-deep) 100%)',
                }}
              >
                {/* Envelope side & bottom V folds */}
                <svg viewBox="0 0 360 250" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 0 L180 142 L0 250 Z" fill="rgba(255,255,255,0.035)" />
                  <path d="M360 0 L180 142 L360 250 Z" fill="rgba(0,0,0,0.12)" />
                  <path d="M0 250 L180 132 L360 250 Z" fill="rgba(255,244,238,0.06)" />
                  <path
                    d="M0 250 L180 132 L360 250"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1"
                    strokeOpacity="0.45"
                  />
                </svg>
              </div>

              {/* Envelope top triangular flap */}
              <motion.div
                className="absolute inset-x-0 top-0 z-30 origin-top overflow-hidden rounded-t-xl"
                style={{
                  height: '58%',
                  perspective: '900px',
                  transformStyle: 'preserve-3d',
                }}
                animate={
                  opening
                    ? { rotateX: reducedMotion ? 0 : 172, opacity: reducedMotion ? 0 : 1 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 0.78, ease: [0.4, 0, 0.2, 1] }}
              >
                <svg viewBox="0 0 360 150" className="h-full w-full drop-shadow-lg" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,244,238,0.12)" />
                      <stop offset="100%" stopColor="rgba(0,0,0,0.22)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2 2 L358 2 L180 144 Z"
                    fill="var(--color-primary)"
                    stroke="var(--color-accent)"
                    strokeWidth="1.6"
                  />
                  <path d="M2 2 L358 2 L180 144 Z" fill="url(#flapGrad)" />
                </svg>
              </motion.div>

              {/* Embossed wax seal sitting squarely on the flap tip */}
              <div className="absolute left-1/2 top-[54%] z-40 -translate-x-1/2 -translate-y-1/2">
                <WaxSeal
                  initials={`${config.couple.groomInitial}&${config.couple.brideInitial}`}
                  cracked={opening}
                  onClick={handleOpen}
                  ariaLabel={config.ui.tapToOpen[lang]}
                />
              </div>
            </div>

            {/* Text & accessible button below envelope */}
            <div className="mt-8 text-center">
              <p
                className="text-sm tracking-[0.14em] uppercase"
                style={{ color: 'var(--color-accent-light)' }}
              >
                {config.ui.envelopeSubtitle[lang]}
              </p>
              <p
                className="font-script mt-1 text-[2.6rem] leading-tight"
                style={{ color: 'var(--color-on-primary)' }}
              >
                {config.couple.groomFirst} &amp; {config.couple.brideFirst}
              </p>

              <button
                type="button"
                id="btn-open-envelope"
                onClick={handleOpen}
                className="btn-royal btn-gold mt-5 min-w-[220px]"
              >
                {config.ui.tapToOpen[lang]}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
