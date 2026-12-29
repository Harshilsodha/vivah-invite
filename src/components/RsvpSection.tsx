import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, Minus, Plus } from 'lucide-react';
import type { Language, WeddingConfig, WeddingFunction } from '../types/wedding';
import { PaisleyBorder } from './motifs/PaisleyBorder';

interface RsvpSectionProps {
  config: WeddingConfig;
  lang: Language;
  functions: WeddingFunction[];
  prefillName?: string | null;
}

type FoodChoice = 'veg' | 'jain' | 'other';

export const RsvpSection: React.FC<RsvpSectionProps> = ({
  config,
  lang,
  functions,
  prefillName,
}) => {
  const [name, setName] = useState(prefillName || '');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(() =>
    functions.map((f) => f.id)
  );
  const [food, setFood] = useState<FoodChoice>('veg');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Hidden spam trap
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Sync prefill name if URL changes
  useEffect(() => {
    if (prefillName && !name) {
      setName(prefillName);
    }
  }, [prefillName, name]);

  // Keep selected events inside visible invited events
  useEffect(() => {
    setSelectedEvents(functions.map((f) => f.id));
  }, [functions]);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Silent drop for bots filling the hidden spam trap
    if (honeypot.trim() !== '') {
      setSubmitted(true);
      return;
    }

    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, '');
    if (!cleanName || digits.length < 8) {
      setError(config.ui.rsvpValidationError[lang]);
      return;
    }

    const chosenEventNames = functions
      .filter((f) => selectedEvents.includes(f.id))
      .map((f) => f.name[lang]);

    const payload = {
      name: cleanName,
      phone: digits,
      attending: attending === 'yes' ? 'Yes' : 'No',
      adults: attending === 'yes' ? adults : 0,
      children: attending === 'yes' ? children : 0,
      functions: attending === 'yes' ? selectedEvents : [],
      food: attending === 'yes' ? food : 'none',
      message: message.trim(),
      lang,
      website: honeypot, // Apps Script also validates honeypot
      timestamp: new Date().toISOString(),
    };

    // 1. Fire-and-forget POST as text/plain with keepalive so WhatsApp popup is never blocked
    const scriptUrl = config.links.appsScriptUrl?.trim();
    if (scriptUrl) {
      try {
        fetch(scriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        }).catch(() => {});
      } catch {
        // Ignore network errors so WhatsApp still opens reliably
      }
    }

    // 2. Build neat pre-filled WhatsApp message
    const lines = [
      `${config.couple.hashtag} — RSVP`,
      `Name: ${cleanName}`,
      `Mobile: ${phone.trim()}`,
      `Attending: ${attending === 'yes' ? config.ui.rsvpYes[lang] : config.ui.rsvpNo[lang]}`,
    ];

    if (attending === 'yes') {
      lines.push(`Guests: ${adults} Adults, ${children} Children`);
      if (chosenEventNames.length > 0) {
        lines.push(`Functions: ${chosenEventNames.join(', ')}`);
      }
      const foodLabel =
        food === 'veg'
          ? config.ui.rsvpFoodVeg[lang]
          : food === 'jain'
          ? config.ui.rsvpFoodJain[lang]
          : config.ui.rsvpFoodOther[lang];
      lines.push(`Food: ${foodLabel}`);
    }
    if (message.trim()) {
      lines.push(`Message: ${message.trim()}`);
    }

    const waNumber = config.contacts.rsvpWhatsapp.replace(/\D/g, '');
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;

    // Open synchronously inside the submit gesture so mobile browsers don't block it
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      className="mx-auto w-full max-w-[460px] px-5 py-14"
    >
      <PaisleyBorder className="mb-7" />

      <div className="text-center">
        <h2
          className="font-heading text-2xl sm:text-[1.75rem] tracking-wide"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.ui.rsvpTitle[lang]}
        </h2>
        <p className="mt-2 text-[17px]" style={{ color: 'var(--color-ink-muted)' }}>
          {config.ui.rsvpSubtitle[lang]}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-2xl border p-5"
        style={{
          borderColor: 'var(--color-accent)',
          backgroundColor: 'var(--color-surface-alt)',
        }}
        noValidate
      >
        {/* Hidden spam trap (honeypot) */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="rsvp-website">Website</label>
          <input
            id="rsvp-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Name */}
        <div>
          <label
            htmlFor="rsvp-name"
            className="mb-1.5 block text-[17px] font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            {config.ui.rsvpNameLabel[lang]}
          </label>
          <input
            id="rsvp-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={config.ui.rsvpNamePlaceholder[lang]}
            className="min-h-[50px] w-full rounded-xl border px-4 text-[17px] outline-none focus:ring-2"
            style={{
              borderColor: 'rgba(201,164,76,0.65)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-ink)',
            }}
          />
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="rsvp-phone"
            className="mb-1.5 block text-[17px] font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            {config.ui.rsvpPhoneLabel[lang]}
          </label>
          <input
            id="rsvp-phone"
            type="tel"
            inputMode="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={config.ui.rsvpPhonePlaceholder[lang]}
            className="min-h-[50px] w-full rounded-xl border px-4 text-[17px] outline-none focus:ring-2"
            style={{
              borderColor: 'rgba(201,164,76,0.65)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-ink)',
            }}
          />
        </div>

        {/* Attending toggle */}
        <div>
          <p className="mb-2 text-[17px] font-semibold" style={{ color: 'var(--color-primary)' }}>
            {config.ui.rsvpAttendingLabel[lang]}
          </p>
          <div className="grid grid-cols-1 gap-2.5">
            {([
              { id: 'yes', label: config.ui.rsvpYes[lang] },
              { id: 'no', label: config.ui.rsvpNo[lang] },
            ] as const).map((opt) => {
              const active = attending === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  id={`btn-rsvp-${opt.id}`}
                  onClick={() => setAttending(opt.id)}
                  className="flex min-h-[50px] w-full items-center justify-between rounded-xl border px-4 text-left text-[17px] font-semibold transition cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--color-primary)' : 'var(--color-surface)',
                    color: active ? 'var(--color-on-primary)' : 'var(--color-ink)',
                    borderColor: active ? 'var(--color-accent)' : 'rgba(109,67,75,0.28)',
                  }}
                >
                  <span>{opt.label}</span>
                  {active && <Check className="h-5 w-5" style={{ color: 'var(--color-accent-light)' }} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Extra details shown only if attending */}
        {attending === 'yes' && (
          <>
            {/* Adults & Children steppers */}
            <div className="grid grid-cols-2 gap-3">
              <div
                className="rounded-xl border p-3 text-center"
                style={{ borderColor: 'rgba(201,164,76,0.45)', backgroundColor: 'var(--color-surface)' }}
              >
                <p className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
                  {config.ui.rsvpAdults[lang]}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Decrease adults"
                    onClick={() => setAdults((n) => Math.max(1, n - 1))}
                    className="flex h-11 w-11 items-center justify-center rounded-full border cursor-pointer"
                    style={{ borderColor: 'var(--color-accent)', color: 'var(--color-primary)' }}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-heading text-xl font-semibold tabular-nums" style={{ color: 'var(--color-ink)' }}>
                    {adults}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase adults"
                    onClick={() => setAdults((n) => Math.min(20, n + 1))}
                    className="flex h-11 w-11 items-center justify-center rounded-full border cursor-pointer"
                    style={{ borderColor: 'var(--color-accent)', color: 'var(--color-primary)' }}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                className="rounded-xl border p-3 text-center"
                style={{ borderColor: 'rgba(201,164,76,0.45)', backgroundColor: 'var(--color-surface)' }}
              >
                <p className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
                  {config.ui.rsvpChildren[lang]}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Decrease children"
                    onClick={() => setChildren((n) => Math.max(0, n - 1))}
                    className="flex h-11 w-11 items-center justify-center rounded-full border cursor-pointer"
                    style={{ borderColor: 'var(--color-accent)', color: 'var(--color-primary)' }}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-heading text-xl font-semibold tabular-nums" style={{ color: 'var(--color-ink)' }}>
                    {children}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase children"
                    onClick={() => setChildren((n) => Math.min(15, n + 1))}
                    className="flex h-11 w-11 items-center justify-center rounded-full border cursor-pointer"
                    style={{ borderColor: 'var(--color-accent)', color: 'var(--color-primary)' }}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Which functions checkboxes */}
            <div>
              <p className="mb-2 text-[17px] font-semibold" style={{ color: 'var(--color-primary)' }}>
                {config.ui.rsvpFunctionsLabel[lang]}
              </p>
              <div className="flex flex-wrap gap-2">
                {functions.map((fn) => {
                  const checked = selectedEvents.includes(fn.id);
                  return (
                    <button
                      key={fn.id}
                      type="button"
                      onClick={() => toggleEvent(fn.id)}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full border px-4 text-sm font-semibold transition cursor-pointer"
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

            {/* Food preference */}
            <div>
              <p className="mb-2 text-[17px] font-semibold" style={{ color: 'var(--color-primary)' }}>
                {config.ui.rsvpFoodLabel[lang]}
              </p>
              <div className="flex flex-wrap gap-2">
                {([
                  { id: 'veg', label: config.ui.rsvpFoodVeg[lang] },
                  { id: 'jain', label: config.ui.rsvpFoodJain[lang] },
                  { id: 'other', label: config.ui.rsvpFoodOther[lang] },
                ] as const).map((opt) => {
                  const active = food === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFood(opt.id)}
                      className="inline-flex min-h-[48px] items-center rounded-full border px-4 text-sm font-semibold transition cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--color-accent-light)' : 'var(--color-surface)',
                        color: active ? 'var(--color-primary-deep)' : 'var(--color-ink)',
                        borderColor: active ? 'var(--color-accent)' : 'rgba(109,67,75,0.28)',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Message / Blessings */}
        <div>
          <label
            htmlFor="rsvp-message"
            className="mb-1.5 block text-[17px] font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            {config.ui.rsvpMessageLabel[lang]}
          </label>
          <textarea
            id="rsvp-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={config.ui.rsvpMessagePlaceholder[lang]}
            className="w-full rounded-xl border px-4 py-3 text-[17px] outline-none focus:ring-2"
            style={{
              borderColor: 'rgba(201,164,76,0.65)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-ink)',
            }}
          />
        </div>

        {/* Validation message */}
        {error && (
          <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-900">
            {error}
          </p>
        )}

        {/* Single submit button */}
        <button
          id="btn-rsvp-submit"
          type="submit"
          className="btn-royal btn-gold w-full"
        >
          <MessageCircle className="h-5 w-5" />
          {config.ui.rsvpSubmitBtn[lang]}
        </button>

        {/* Confirmation banner */}
        {submitted && (
          <div
            role="status"
            className="rounded-xl border px-4 py-3 text-center"
            style={{
              borderColor: 'var(--color-accent)',
              backgroundColor: 'var(--color-surface)',
            }}
          >
            <p className="text-[17px] font-semibold" style={{ color: 'var(--color-primary)' }}>
              {config.ui.rsvpSuccessTitle[lang]}
            </p>
            <p className="mt-1 text-sm" style={{ color: 'var(--color-ink-muted)' }}>
              {config.ui.rsvpSuccessBody[lang]}
            </p>
          </div>
        )}
      </form>
    </section>
  );
};
