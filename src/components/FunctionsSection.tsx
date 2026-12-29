import React from 'react';
import { CalendarPlus, Download, MapPin, Clock, CalendarDays } from 'lucide-react';
import type { Language, WeddingConfig, WeddingFunction } from '../types/wedding';
import {
  downloadIcsFile,
  getDirectionsUrl,
  getGoogleCalendarUrl,
} from '../utils/calendar';
import { PaisleyBorder } from './motifs/PaisleyBorder';

interface FunctionsSectionProps {
  config: WeddingConfig;
  lang: Language;
  functions: WeddingFunction[];
}

export const FunctionsSection: React.FC<FunctionsSectionProps> = ({
  config,
  lang,
  functions,
}) => {
  const directionsUrl = getDirectionsUrl(config.venue.lat, config.venue.lng);

  const handleAddAll = () => {
    downloadIcsFile(
      functions,
      `${config.couple.groomFirst}-${config.couple.brideFirst}-Wedding.ics`,
      config,
      lang
    );
  };

  return (
    <section
      id="functions"
      className="mx-auto w-full max-w-[460px] px-5 py-14"
    >
      <PaisleyBorder className="mb-7" />

      <div className="text-center">
        <h2
          className="font-heading text-2xl sm:text-[1.75rem] tracking-wide"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.ui.functionsTitle[lang]}
        </h2>
        <p className="mt-2 text-[17px]" style={{ color: 'var(--color-ink-muted)' }}>
          {config.ui.functionsSubtitle[lang]}
        </p>

        {/* Single "Add all to calendar" button */}
        <button
          type="button"
          id="btn-add-all-calendar"
          onClick={handleAddAll}
          className="btn-royal btn-gold mt-6 w-full max-w-[320px]"
        >
          <CalendarPlus className="h-5 w-5" />
          {config.ui.addAllCalendar[lang]}
        </button>
      </div>

      {/* Editorial itinerary list separated by delicate gold hairlines */}
      <div className="mt-10 space-y-6">
        {functions.map((fn, idx) => (
          <article
            key={fn.id}
            id={`fn-${fn.id}`}
            className="rounded-2xl border p-5"
            style={{
              borderColor:
                fn.id === 'wedding'
                  ? 'var(--color-accent)'
                  : 'rgba(201,164,76,0.38)',
              backgroundColor:
                fn.id === 'wedding'
                  ? 'var(--color-surface-alt)'
                  : 'rgba(255,255,255,0.52)',
            }}
          >
            {/* Header row */}
            <div className="flex items-baseline justify-between gap-3">
              <h3
                className="font-heading text-[1.45rem] font-semibold"
                style={{ color: 'var(--color-primary)' }}
              >
                {fn.name[lang]}
              </h3>
              <span
                className="text-sm font-semibold tabular-nums"
                style={{ color: 'var(--color-accent)' }}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="gold-hairline my-3" />

            {/* Date, time, area */}
            <div className="space-y-2 text-[17px]" style={{ color: 'var(--color-ink)' }}>
              <p className="flex items-center gap-2.5">
                <CalendarDays className="h-5 w-5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                <span className="font-medium">{fn.displayDate[lang]}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                <span>{fn.displayTime[lang]}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-5 w-5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                <span>{fn.venueArea[lang]}</span>
              </p>
            </div>

            {/* Dress code swatches */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="text-sm font-medium" style={{ color: 'var(--color-ink-muted)' }}>
                {config.ui.dressCodeLabel[lang]}:
              </span>
              <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                {fn.dressColors.map((hex) => (
                  <span
                    key={hex}
                    className="h-5 w-5 rounded-full border border-black/15 shadow-sm"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </span>
              <span className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
                {fn.dressCode[lang]}
              </span>
            </div>

            {/* Calendar & Directions actions (>= 48px touch targets) */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={getGoogleCalendarUrl(fn, config, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal btn-primary w-full text-sm no-underline"
              >
                <CalendarPlus className="h-4 w-4" />
                {config.ui.googleCalendarBtn[lang]}
              </a>

              <button
                type="button"
                onClick={() =>
                  downloadIcsFile([fn], `${fn.id}-${fn.dateISO}.ics`, config, lang)
                }
                className="btn-royal w-full border text-sm"
                style={{
                  borderColor: 'var(--color-accent)',
                  backgroundColor: 'var(--color-surface)',
                  color: 'var(--color-primary)',
                }}
              >
                <Download className="h-4 w-4" />
                {config.ui.icsDownloadBtn[lang]}
              </button>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold no-underline transition active:scale-[0.98]"
              style={{
                borderColor: 'rgba(109, 67, 75, 0.25)',
                color: 'var(--color-primary)',
              }}
            >
              <MapPin className="h-4 w-4" style={{ color: 'var(--color-accent)' }} />
              {config.ui.directionsBtn[lang]}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};
