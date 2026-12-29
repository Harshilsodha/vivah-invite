import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { Language, WeddingConfig } from '../types/wedding';
import { MarigoldToran } from './motifs/MarigoldToran';
import { GaneshMotif } from './motifs/GaneshMotif';
import { JharokhaArch } from './motifs/JharokhaArch';
import { Mandala } from './motifs/Mandala';

interface WelcomeHeroProps {
  config: WeddingConfig;
  lang: Language;
  guestName?: string | null;
}

/**
 * Welcome section: Marigold toran, sacred Ganesh motif (switchable),
 * family blessing line, couple portraits framed in jharokha arches,
 * couple names in Pinyon Script + Gujarati display, city & hashtag.
 */
export const WelcomeHero: React.FC<WelcomeHeroProps> = ({
  config,
  lang,
  guestName,
}) => {
  return (
    <section
      id="welcome"
      className="relative flex min-h-[92svh] flex-col items-center overflow-hidden pb-10 text-center"
    >
      {/* Top hanging marigold toran */}
      <div className="w-full">
        <MarigoldToran className="h-14 sm:h-16" />
      </div>

      {/* Subtle watermark mandala behind hero */}
      <Mandala
        size={340}
        opacity={0.1}
        color="var(--color-accent)"
        className="absolute top-16 left-1/2 -translate-x-1/2"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[460px] flex-1 flex-col items-center px-5 pt-4">
        {/* Sacred Ganesh motif (optional for other traditions) */}
        {config.flags.showGanesh && (
          <div className="mb-1 flex flex-col items-center">
            <GaneshMotif size={58} color="var(--color-primary)" />
            <p
              className="mt-1 text-[17px] font-semibold tracking-wide"
              style={{ color: 'var(--color-primary)' }}
            >
              {config.ui.shloka[lang]}
            </p>
          </div>
        )}

        {/* Personalized greeting if ?to= parameter present */}
        {guestName && (
          <div
            className="mt-3 rounded-full border px-5 py-1.5 text-[16px] font-medium"
            style={{
              borderColor: 'var(--color-accent)',
              backgroundColor: 'rgba(201, 164, 76, 0.12)',
              color: 'var(--color-primary)',
            }}
          >
            {lang === 'gu'
              ? `સસ્નેહ ${guestName}`
              : lang === 'hi'
              ? `सादर ${guestName}`
              : `Dear ${guestName}`}
          </div>
        )}

        {/* Blessing intro */}
        <p
          className="mt-4 text-[17px] font-medium"
          style={{ color: 'var(--color-ink-muted)' }}
        >
          {config.ui.withBlessings[lang]}
        </p>

        {/* Dual Jharokha Arch couple portraits */}
        <div className="mt-6 grid w-full max-w-[348px] grid-cols-2 gap-3.5 sm:gap-4">
          <div className="flex flex-col items-center">
            <JharokhaArch className="aspect-[240/310] w-full">
              <img
                src={config.couple.groomPhoto}
                alt={config.couple.groomFull[lang]}
                className="h-full w-full object-cover object-top"
                loading="eager"
                decoding="async"
              />
            </JharokhaArch>
            <p
              className="mt-2 text-[17px] font-semibold"
              style={{ color: 'var(--color-primary)' }}
            >
              {config.couple.groomFull[lang]}
            </p>
          </div>

          <div className="flex flex-col items-center">
            <JharokhaArch className="aspect-[240/310] w-full">
              <img
                src={config.couple.bridePhoto}
                alt={config.couple.brideFull[lang]}
                className="h-full w-full object-cover object-top"
                loading="eager"
                decoding="async"
              />
            </JharokhaArch>
            <p
              className="mt-2 text-[17px] font-semibold"
              style={{ color: 'var(--color-primary)' }}
            >
              {config.couple.brideFull[lang]}
            </p>
          </div>
        </div>

        {/* Couple names in Pinyon Script ONLY */}
        <h1
          className="font-script mt-7 text-[2.65rem] sm:text-[3.5rem] leading-[1.1] font-normal"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.couple.groomFirst}
          <span
            className="mx-2 text-[2.1rem] sm:text-[2.4rem]"
            style={{ color: 'var(--color-accent)' }}
          >
            &amp;
          </span>
          {config.couple.brideFirst}
        </h1>

        <p
          className="mt-1.5 text-[17px] font-medium"
          style={{ color: 'var(--color-ink)' }}
        >
          {config.ui.inviteLine[lang]}
        </p>

        {/* City & month */}
        <div className="mt-5 flex items-center gap-3 text-[17px] font-semibold tracking-wide" style={{ color: 'var(--color-primary)' }}>
          <span>{config.venue.city[lang]}</span>
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: 'var(--color-accent)' }}
            aria-hidden="true"
          />
          <span>{config.date.monthYear[lang]}</span>
        </div>

        <p
          className="mt-1 text-sm font-medium tracking-[0.06em]"
          style={{ color: 'var(--color-ink-muted)' }}
        >
          {config.couple.hashtag}
        </p>

        {/* Gentle scroll cue */}
        <motion.a
          href="#scratch-date"
          className="mt-7 inline-flex flex-col items-center gap-1 text-sm font-medium no-underline"
          style={{ color: 'var(--color-ink-muted)' }}
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span>{config.ui.scrollHint[lang]}</span>
          <ChevronDown className="h-5 w-5" style={{ color: 'var(--color-accent)' }} />
        </motion.a>
      </div>
    </section>
  );
};
