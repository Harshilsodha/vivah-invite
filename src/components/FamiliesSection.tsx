import React, { useRef, useState } from 'react';
import { Mic, Play, Pause } from 'lucide-react';
import type { Language, WeddingConfig } from '../types/wedding';
import { PaisleyBorder } from './motifs/PaisleyBorder';

interface FamiliesSectionProps {
  config: WeddingConfig;
  lang: Language;
}

export const FamiliesSection: React.FC<FamiliesSectionProps> = ({ config, lang }) => {
  const voiceUrl = config.audio.parentsVoiceUrl?.trim();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggleVoice = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <section
      id="families"
      className="mx-auto w-full max-w-[460px] px-5 py-14 text-center"
    >
      <PaisleyBorder className="mb-7" />

      <h2
        className="font-heading text-2xl sm:text-[1.75rem] tracking-wide"
        style={{ color: 'var(--color-primary)' }}
      >
        {config.ui.familiesTitle[lang]}
      </h2>

      {/* Editorial two-family layout separated by gold hairline */}
      <div className="mt-8 space-y-8">
        <div>
          <p
            className="text-sm font-semibold tracking-[0.14em] uppercase"
            style={{ color: 'var(--color-accent)' }}
          >
            {config.ui.groomSideLabel[lang]}
          </p>
          <p
            className="mt-2 text-[1.25rem] font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            {config.couple.groomFull[lang]}
          </p>
          <p
            className="mt-1 text-[17px]"
            style={{ color: 'var(--color-ink)' }}
          >
            {config.couple.groomParents[lang]}
          </p>
        </div>

        <div className="mx-auto flex items-center justify-center gap-3">
          <div className="gold-hairline w-16" />
          <span
            className="font-script text-[2rem] leading-none"
            style={{ color: 'var(--color-accent)' }}
            aria-hidden="true"
          >
            &amp;
          </span>
          <div className="gold-hairline w-16" />
        </div>

        <div>
          <p
            className="text-sm font-semibold tracking-[0.14em] uppercase"
            style={{ color: 'var(--color-accent)' }}
          >
            {config.ui.brideSideLabel[lang]}
          </p>
          <p
            className="mt-2 text-[1.25rem] font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            {config.couple.brideFull[lang]}
          </p>
          <p
            className="mt-1 text-[17px]"
            style={{ color: 'var(--color-ink)' }}
          >
            {config.couple.brideParents[lang]}
          </p>
        </div>
      </div>

      {/* Optional voice message from parents */}
      <div
        className="mt-10 rounded-2xl border px-5 py-4 text-left"
        style={{
          borderColor: 'rgba(201,164,76,0.45)',
          backgroundColor: 'var(--color-surface-alt)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border"
            style={{
              borderColor: 'var(--color-accent)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-primary)',
            }}
          >
            <Mic className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[17px] font-semibold" style={{ color: 'var(--color-primary)' }}>
              {config.ui.parentsVoiceTitle[lang]}
            </p>
            {voiceUrl ? (
              <>
                <audio
                  ref={audioRef}
                  src={voiceUrl}
                  onEnded={() => setPlaying(false)}
                  preload="none"
                />
                <button
                  type="button"
                  onClick={toggleVoice}
                  className="btn-royal btn-primary mt-2.5 px-5 py-2 text-sm"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {playing
                    ? lang === 'gu'
                      ? 'રોકો'
                      : lang === 'hi'
                      ? 'रोकें'
                      : 'Pause'
                    : lang === 'gu'
                    ? 'સાંભળો'
                    : lang === 'hi'
                    ? 'सुनें'
                    : 'Listen'}
                </button>
              </>
            ) : (
              <p className="mt-0.5 text-sm" style={{ color: 'var(--color-ink-muted)' }}>
                {config.ui.parentsVoiceEmpty[lang]}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
