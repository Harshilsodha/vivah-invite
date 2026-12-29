import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, MessageCircle } from 'lucide-react';
import type { Language, WeddingConfig } from '../types/wedding';

interface LinkMakerPageProps {
  config: WeddingConfig;
  lang: Language;
  onBack: () => void;
}

/**
 * Client-side WhatsApp Link-Maker page.
 * Paste guest names (one per line), tick invited functions, and get
 * ready-to-send personal links (`?to=...&events=...`).
 * Guest lists stay 100% in the browser — never stored in website code.
 */
export const LinkMakerPage: React.FC<LinkMakerPageProps> = ({
  config,
  lang,
  onBack,
}) => {
  const [guestText, setGuestText] = useState('Mehta Family\nJoshi Family\nPatel Parivar');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(() =>
    config.functions.map((f) => f.id)
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseUrl = useMemo(() => {
    if (typeof window === 'undefined') return config.seo.siteUrl;
    return `${window.location.origin}${window.location.pathname}`;
  }, [config.seo.siteUrl]);

  const rows = useMemo(() => {
    const names = guestText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    const allSelected = selectedEvents.length === config.functions.length;

    return names.map((name, idx) => {
      const params = new URLSearchParams();
      params.set('to', name);
      if (!allSelected && selectedEvents.length > 0) {
        params.set('events', selectedEvents.join(','));
      }
      const url = `${baseUrl}?${params.toString()}`;
      const message =
        lang === 'gu'
          ? `નમસ્તે ${name},\n\n${config.couple.groomFull.gu} અને ${config.couple.brideFull.gu} ના શુભ વિવાહ પ્રસંગે આપનું હાર્દિક સ્વાગત છે.\n\nઆપનું વ્યક્તિગત નિમંત્રણ અહીં જુઓ:\n${url}`
          : lang === 'hi'
          ? `नमस्ते ${name},\n\n${config.couple.groomFull.hi} और ${config.couple.brideFull.hi} के शुभ विवाह में आपका हार्दिक स्वागत है।\n\nआपका व्यक्तिगत निमंत्रण:\n${url}`
          : `Dear ${name},\n\nYou are warmly invited to the wedding of ${config.couple.groomFirst} & ${config.couple.brideFirst}.\n\nOpen your personal invitation:\n${url}`;

      const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
      return { key: `${name}-${idx}`, name, url, waUrl };
    });
  }, [guestText, selectedEvents, config, baseUrl, lang]);

  const copyLink = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto min-h-screen w-full max-w-[560px] px-5 py-8 paper-texture">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-full border px-4 text-sm font-semibold cursor-pointer"
        style={{
          borderColor: 'var(--color-accent)',
          color: 'var(--color-primary)',
          backgroundColor: 'var(--color-surface)',
        }}
      >
        <ArrowLeft className="h-4 w-4" />
        {lang === 'gu' ? 'નિમંત્રણ પર પાછા જાઓ' : lang === 'hi' ? 'निमंत्रण पर लौटें' : 'Back to Invitation'}
      </button>

      <h1
        className="font-heading mt-6 text-2xl sm:text-3xl font-semibold"
        style={{ color: 'var(--color-primary)' }}
      >
        WhatsApp Guest Link-Maker
      </h1>
      <p className="mt-2 text-[17px]" style={{ color: 'var(--color-ink-muted)' }}>
        {lang === 'gu'
          ? 'નીચે મહેમાનોના નામ (એક લાઇનમાં એક) લખો, પ્રસંગો પસંદ કરો અને સીધી WhatsApp લિંક મેળવો. આ લિસ્ટ ફક્ત તમારા ફોનમાં જ રહે છે.'
          : lang === 'hi'
          ? 'नीचे मेहमानों के नाम (एक लाइन में एक) लिखें, कार्यक्रम चुनें और WhatsApp लिंक बनाएँ। यह सूची वेबसाइट कोड में सेव नहीं होती।'
          : 'Paste guest names (one per line), tick their invited functions, and copy or send ready-to-use WhatsApp links. Nothing is saved in the website code.'}
      </p>

      <div
        className="mt-6 space-y-5 rounded-2xl border p-5"
        style={{
          borderColor: 'var(--color-accent)',
          backgroundColor: 'var(--color-surface-alt)',
        }}
      >
        <div>
          <label
            htmlFor="link-maker-guests"
            className="mb-1.5 block text-[17px] font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            Guest Names (one per line)
          </label>
          <textarea
            id="link-maker-guests"
            rows={5}
            value={guestText}
            onChange={(e) => setGuestText(e.target.value)}
            className="w-full rounded-xl border p-3.5 text-[17px] outline-none focus:ring-2"
            style={{
              borderColor: 'rgba(201,164,76,0.65)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-ink)',
            }}
          />
        </div>

        <div>
          <p className="mb-2 text-[17px] font-semibold" style={{ color: 'var(--color-primary)' }}>
            Included Functions
          </p>
          <div className="flex flex-wrap gap-2">
            {config.functions.map((fn) => {
              const checked = selectedEvents.includes(fn.id);
              return (
                <button
                  key={fn.id}
                  type="button"
                  onClick={() => toggleEvent(fn.id)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border px-4 text-sm font-semibold cursor-pointer"
                  style={{
                    backgroundColor: checked ? 'var(--color-primary)' : 'var(--color-surface)',
                    color: checked ? 'var(--color-on-primary)' : 'var(--color-ink)',
                    borderColor: checked ? 'var(--color-accent)' : 'rgba(109,67,75,0.28)',
                  }}
                >
                  {checked && <Check className="h-4 w-4" style={{ color: 'var(--color-accent-light)' }} />}
                  {fn.name[lang]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Generated Links List */}
      <div className="mt-7 space-y-3">
        {rows.map((row) => (
          <div
            key={row.key}
            className="rounded-2xl border p-4"
            style={{
              borderColor: 'rgba(201,164,76,0.45)',
              backgroundColor: 'rgba(255,255,255,0.72)',
            }}
          >
            <p className="text-[1.05rem] font-semibold" style={{ color: 'var(--color-primary)' }}>
              {row.name}
            </p>
            <p className="mt-1 break-all text-xs" style={{ color: 'var(--color-ink-muted)' }}>
              {row.url}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => copyLink(row.key, row.url)}
                className="btn-royal border px-4 text-sm"
                style={{
                  borderColor: 'var(--color-accent)',
                  backgroundColor: 'var(--color-surface)',
                  color: 'var(--color-primary)',
                }}
              >
                {copiedKey === row.key ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedKey === row.key ? 'Copied' : 'Copy Link'}
              </button>
              <a
                href={row.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal btn-primary px-4 text-sm no-underline"
              >
                <MessageCircle className="h-4 w-4" />
                Send on WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
