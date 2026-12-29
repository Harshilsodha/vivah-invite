import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import type { Language, WeddingConfig } from '../types/wedding';
import { PaisleyBorder } from './motifs/PaisleyBorder';

interface BlessingsSectionProps {
  config: WeddingConfig;
  lang: Language;
}

interface PublicBlessing {
  name: string;
  message: string;
}

/**
 * Moderated Blessings Wall.
 * Fetches ONLY approved `{ name, message }` entries from the Apps Script endpoint.
 * Never receives phone numbers or the guest list.
 */
export const BlessingsSection: React.FC<BlessingsSectionProps> = ({
  config,
  lang,
}) => {
  const [liveItems, setLiveItems] = useState<PublicBlessing[] | null>(null);
  const scriptUrl = config.links.appsScriptUrl?.trim();

  useEffect(() => {
    if (!scriptUrl) return;
    let cancelled = false;
    const url = `${scriptUrl}${scriptUrl.includes('?') ? '&' : '?'}action=blessings`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data)) {
          const clean = data
            .filter((item) => item && typeof item.name === 'string' && typeof item.message === 'string')
            .map((item) => ({ name: item.name.trim(), message: item.message.trim() }))
            .filter((item) => item.name && item.message);
          setLiveItems(clean);
        }
      })
      .catch(() => {
        // Gracefully fall back to sample blessings if offline
      });

    return () => {
      cancelled = true;
    };
  }, [scriptUrl]);

  const items: PublicBlessing[] =
    liveItems && liveItems.length > 0
      ? liveItems
      : config.sampleBlessings.map((b) => ({
          name: b.name[lang],
          message: b.message[lang],
        }));

  return (
    <section
      id="blessings"
      className="mx-auto w-full max-w-[460px] px-5 py-14"
    >
      <PaisleyBorder className="mb-7" />

      <div className="text-center">
        <h2
          className="font-heading text-2xl sm:text-[1.75rem] tracking-wide"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.ui.blessingsTitle[lang]}
        </h2>
        <p className="mt-2 text-[17px]" style={{ color: 'var(--color-ink-muted)' }}>
          {config.ui.blessingsSubtitle[lang]}
        </p>
      </div>

      {items.length === 0 ? (
        <p className="mt-8 text-center text-[17px]" style={{ color: 'var(--color-ink-muted)' }}>
          {config.ui.blessingsEmpty[lang]}
        </p>
      ) : (
        <div className="mt-8 space-y-4">
          {items.map((item, idx) => (
            <blockquote
              key={`${item.name}-${idx}`}
              className="rounded-2xl border p-5"
              style={{
                borderColor: 'rgba(201,164,76,0.42)',
                backgroundColor: 'rgba(255,255,255,0.58)',
              }}
            >
              <p
                className="text-[17px] leading-relaxed"
                style={{ color: 'var(--color-ink)' }}
              >
                “{item.message}”
              </p>
              <footer className="mt-3 flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
                <Heart className="h-4 w-4 shrink-0" style={{ color: 'var(--color-accent)' }} />
                <span>{item.name}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      )}

      <p
        className="mt-6 text-center text-sm"
        style={{ color: 'var(--color-ink-muted)' }}
      >
        {config.ui.blessingsNote[lang]}
      </p>
    </section>
  );
};
