import React from 'react';
import type { Language, WeddingConfig } from '../types/wedding';
import { PaisleyBorder } from './motifs/PaisleyBorder';

interface StorySectionProps {
  config: WeddingConfig;
  lang: Language;
}

/**
 * Our Story vertical timeline with alternating arched photos and gold thread.
 */
export const StorySection: React.FC<StorySectionProps> = ({ config, lang }) => {
  return (
    <section
      id="story"
      className="mx-auto w-full max-w-[460px] px-5 py-14"
    >
      <PaisleyBorder className="mb-7" />

      <div className="text-center">
        <h2
          className="font-heading text-2xl sm:text-[1.75rem] tracking-wide"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.ui.storyTitle[lang]}
        </h2>
        <p className="mt-2 text-[17px]" style={{ color: 'var(--color-ink-muted)' }}>
          {config.ui.storySubtitle[lang]}
        </p>
      </div>

      {/* Vertical gold timeline */}
      <div className="relative mt-10 pl-7">
        {/* Continuous vertical thread */}
        <div
          aria-hidden="true"
          className="absolute left-2.5 top-2 bottom-2 w-[1.5px]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, var(--color-accent) 8%, var(--color-accent) 92%, transparent 100%)',
          }}
        />

        <div className="space-y-9">
          {config.story.map((item, idx) => (
            <article key={item.year} className="relative">
              {/* Year dot on gold thread */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-2 h-4 w-4 rounded-full border-2"
                style={{
                  backgroundColor: idx % 2 === 0 ? 'var(--color-primary)' : 'var(--color-accent)',
                  borderColor: 'var(--color-surface)',
                  boxShadow: '0 0 0 2px var(--color-accent)',
                }}
              />

              <div className="flex items-start gap-4">
                <div
                  className="h-24 w-20 shrink-0 overflow-hidden border"
                  style={{
                    borderColor: 'var(--color-accent)',
                    borderTopLeftRadius: '999px',
                    borderTopRightRadius: '999px',
                    borderBottomLeftRadius: '8px',
                    borderBottomRightRadius: '8px',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <span
                    className="font-heading text-lg font-semibold tracking-wider"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {item.year}
                  </span>
                  <h3
                    className="mt-0.5 text-[1.15rem] font-semibold leading-snug"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {item.title[lang]}
                  </h3>
                  <p
                    className="mt-1 text-[16px] leading-relaxed"
                    style={{ color: 'var(--color-ink)' }}
                  >
                    {item.description[lang]}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
