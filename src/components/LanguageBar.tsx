import React from 'react';
import type { Language } from '../types/wedding';

interface LanguageBarProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

const LANGS: { id: Language; label: string }[] = [
  { id: 'gu', label: 'ગુજ' },
  { id: 'hi', label: 'हिं' },
  { id: 'en', label: 'EN' },
];

/**
 * Compact top-right floating language switcher visible immediately after envelope opens.
 */
export const LanguageBar: React.FC<LanguageBarProps> = ({ lang, onChange }) => {
  return (
    <div
      className="fixed right-3 top-3 z-30 inline-flex items-center rounded-full border p-1 shadow-md backdrop-blur-sm"
      style={{
        borderColor: 'var(--color-accent)',
        backgroundColor: 'rgba(255, 244, 238, 0.92)',
      }}
      role="group"
      aria-label="Language switcher"
    >
      {LANGS.map((l) => {
        const active = l.id === lang;
        return (
          <button
            key={l.id}
            type="button"
            id={`btn-top-lang-${l.id}`}
            onClick={() => onChange(l.id)}
            className="min-h-[38px] min-w-[44px] rounded-full px-2.5 text-sm font-semibold transition cursor-pointer"
            style={{
              backgroundColor: active ? 'var(--color-primary)' : 'transparent',
              color: active ? 'var(--color-on-primary)' : 'var(--color-primary)',
            }}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
};
