import React from 'react';
import { motion } from 'framer-motion';

interface WaxSealProps {
  initials: string;
  cracked: boolean;
  onClick: () => void;
  ariaLabel: string;
}

/**
 * Tactile embossed gold-on-crimson wax seal with couple initials.
 * On tap, splits gently with a golden crack animation.
 */
export const WaxSeal: React.FC<WaxSealProps> = ({
  initials,
  cracked,
  onClick,
  ariaLabel,
}) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={cracked ? undefined : { scale: 1.04 }}
      whileTap={cracked ? undefined : { scale: 0.96 }}
      className="relative flex h-28 w-28 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-light)] cursor-pointer select-none"
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      {/* Subtle outer pulse ring before tap */}
      {!cracked && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border"
          style={{ borderColor: 'var(--color-accent-light)' }}
          animate={{ scale: [1, 1.24, 1.24], opacity: [0.65, 0, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
        />
      )}

      {/* Left half of seal (splits outward when cracked) */}
      <motion.div
        className="relative h-full w-full"
        animate={cracked ? { scale: 1.08, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_10px_22px_rgba(0,0,0,0.48)]">
          <defs>
            <radialGradient id="waxGrad" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#F0D796" />
              <stop offset="52%" stopColor="#C9A44C" />
              <stop offset="100%" stopColor="#8C6B23" />
            </radialGradient>
            <radialGradient id="waxInner" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#E6C97E" />
              <stop offset="100%" stopColor="#9C7829" />
            </radialGradient>
          </defs>

          {/* Organic wax outer scalloped rim */}
          <path
            d="M60 4 C70 4,76 9,85 11 C94 13,103 19,107 28 C111 37,117 44,116 55
               C115 66,115 74,109 84 C103 94,97 103,87 108 C77 113,69 117,58 116
               C47 115,38 112,28 106 C18 100,11 93,8 82 C5 71,3 63,5 52
               C7 41,11 32,19 24 C27 16,35 11,45 8 C52 6,56 4,60 4Z"
            fill="url(#waxGrad)"
          />
          {/* Inner pressed ring */}
          <circle cx="60" cy="60" r="42" fill="url(#waxInner)" stroke="#6B4F14" strokeWidth="1.5" strokeOpacity="0.45" />
          <circle cx="60" cy="60" r="36" fill="none" stroke="#FFF4D1" strokeWidth="0.9" strokeOpacity="0.6" strokeDasharray="2.5 2.5" />

          {/* Initials */}
          <text
            x="60"
            y="65"
            textAnchor="middle"
            fill="#4A1118"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '21px',
              letterSpacing: '0.06em',
              fontWeight: 600,
            }}
          >
            {initials}
          </text>

          {/* Animated fracture crack lines on tap */}
          {cracked && (
            <g stroke="#3D0814" strokeWidth="2.4" strokeLinecap="round">
              <path d="M58 6 L54 28 L63 48 L56 64 L66 88 L60 114" />
              <path d="M63 48 L88 42" strokeWidth="1.4" />
              <path d="M56 64 L32 72" strokeWidth="1.4" />
            </g>
          )}
        </svg>
      </motion.div>
    </motion.button>
  );
};
