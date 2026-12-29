import React from 'react';
import {
  MapPin,
  Navigation,
  Plane,
  TrainFront,
  Car,
  Hotel,
  ExternalLink,
} from 'lucide-react';
import type { Language, WeddingConfig } from '../types/wedding';
import { getDirectionsUrl } from '../utils/calendar';
import { PaisleyBorder } from './motifs/PaisleyBorder';

interface VenueSectionProps {
  config: WeddingConfig;
  lang: Language;
}

export const VenueSection: React.FC<VenueSectionProps> = ({ config, lang }) => {
  const directionsUrl = getDirectionsUrl(config.venue.lat, config.venue.lng);

  return (
    <section
      id="venue"
      className="mx-auto w-full max-w-[460px] px-5 py-14"
    >
      <PaisleyBorder className="mb-7" />

      <div className="text-center">
        <h2
          className="font-heading text-2xl sm:text-[1.75rem] tracking-wide"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.ui.venueTitle[lang]}
        </h2>

        <p
          className="mt-3 text-[1.2rem] font-semibold"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.venue.name[lang]}
        </p>
        <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-[17px]" style={{ color: 'var(--color-ink-muted)' }}>
          <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--color-accent)' }} />
          {config.venue.address[lang]}
        </p>
      </div>

      {/* Embedded Google Map (no API key required) */}
      <div
        className="mt-6 overflow-hidden rounded-2xl border-2 shadow-md"
        style={{ borderColor: 'var(--color-accent)' }}
      >
        <iframe
          title={config.venue.name[lang]}
          src={config.venue.mapEmbedUrl}
          className="h-[240px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <div className="mt-5 text-center">
        <a
          id="btn-venue-directions"
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-royal btn-primary w-full max-w-[320px] no-underline"
        >
          <Navigation className="h-5 w-5" style={{ color: 'var(--color-accent-light)' }} />
          {config.ui.openInMapsBtn[lang]}
        </a>
      </div>

      {/* Travel & parking info */}
      <div className="mt-10">
        <h3
          className="font-heading text-xl font-medium text-center"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.ui.travelTitle[lang]}
        </h3>

        <div className="mt-4 divide-y" style={{ borderColor: 'rgba(201,164,76,0.3)' }}>
          <div className="flex items-start gap-3.5 py-3.5">
            <Plane className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--color-accent)' }} />
            <p className="text-[17px]" style={{ color: 'var(--color-ink)' }}>
              {config.venue.airportDistance[lang]}
            </p>
          </div>
          <div className="flex items-start gap-3.5 py-3.5">
            <TrainFront className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--color-accent)' }} />
            <p className="text-[17px]" style={{ color: 'var(--color-ink)' }}>
              {config.venue.stationDistance[lang]}
            </p>
          </div>
          <div className="flex items-start gap-3.5 py-3.5">
            <Car className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--color-accent)' }} />
            <p className="text-[17px]" style={{ color: 'var(--color-ink)' }}>
              {config.venue.parkingNote[lang]}
            </p>
          </div>
        </div>
      </div>

      {/* Two sample hotels */}
      <div className="mt-10">
        <h3
          className="font-heading text-xl font-medium text-center"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.ui.hotelsTitle[lang]}
        </h3>

        <div className="mt-5 space-y-4">
          {config.venue.hotels.map((hotel) => (
            <div
              key={hotel.name.en}
              className="rounded-2xl border p-4"
              style={{
                borderColor: 'rgba(201,164,76,0.42)',
                backgroundColor: 'var(--color-surface-alt)',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Hotel className="mt-1 h-5 w-5 shrink-0" style={{ color: 'var(--color-primary)' }} />
                  <div>
                    <p className="text-[1.08rem] font-semibold" style={{ color: 'var(--color-primary)' }}>
                      {hotel.name[lang]}
                    </p>
                    <p className="text-sm font-medium" style={{ color: 'var(--color-accent)' }}>
                      {hotel.distance[lang]}
                    </p>
                    <p className="mt-1 text-[16px]" style={{ color: 'var(--color-ink)' }}>
                      {hotel.note[lang]}
                    </p>
                  </div>
                </div>
                <a
                  href={hotel.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${hotel.name[lang]} map`}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border no-underline"
                  style={{
                    borderColor: 'var(--color-accent)',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-primary)',
                  }}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
