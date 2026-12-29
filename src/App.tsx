import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigation } from 'lucide-react';
import { THEMES, WEDDING_CONFIG } from './config/wedding';
import type { Language, ThemeId } from './types/wedding';
import { weddingAudio } from './utils/audio';
import { getDirectionsUrl } from './utils/calendar';
import { EnvelopeOverlay } from './components/EnvelopeOverlay';
import { WelcomeHero } from './components/WelcomeHero';
import { ScratchCard } from './components/ScratchCard';
import { PetalCanvas } from './components/PetalCanvas';
import { MusicToggle } from './components/MusicToggle';
import { SampleRibbon } from './components/SampleRibbon';
import { LanguageBar } from './components/LanguageBar';
import { CountdownSection } from './components/CountdownSection';
import { FamiliesSection } from './components/FamiliesSection';
import { StorySection } from './components/StorySection';
import { FunctionsSection } from './components/FunctionsSection';
import { VenueSection } from './components/VenueSection';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { BlessingsSection } from './components/BlessingsSection';
import { ExtrasAndFooter } from './components/ExtrasAndFooter';
import { LinkMakerPage } from './components/LinkMakerPage';

export function App() {
  const [themeId, setThemeId] = useState<ThemeId>(WEDDING_CONFIG.activeTheme);
  const [lang, setLang] = useState<Language>(WEDDING_CONFIG.defaultLanguage);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [petalsActive, setPetalsActive] = useState(false);
  const [muted, setMuted] = useState(false);
  const [mode, setMode] = useState<'invite' | 'link-maker'>(() => {
    if (typeof window === 'undefined') return 'invite';
    const params = new URLSearchParams(window.location.search);
    return params.get('mode') === 'link-maker' ? 'link-maker' : 'invite';
  });

  const theme = THEMES[themeId];

  // Read optional ?to=Mehta+Family parameter for personalized greeting & RSVP prefill
  const guestName = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to')?.trim();
    return to || null;
  }, []);

  // Read optional ?events=wedding,reception parameter to show only invited functions
  const visibleFunctions = useMemo(() => {
    if (typeof window === 'undefined') return WEDDING_CONFIG.functions;
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('events')?.trim();
    if (!raw) return WEDDING_CONFIG.functions;
    const ids = new Set(raw.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean));
    const filtered = WEDDING_CONFIG.functions.filter((fn) => ids.has(fn.id.toLowerCase()));
    return filtered.length > 0 ? filtered : WEDDING_CONFIG.functions;
  }, []);

  // Show pinned Directions button on the actual wedding days (Feb 12–14, 2027 IST)
  const isWeddingDay = useMemo(() => {
    const dates = new Set(WEDDING_CONFIG.functions.map((f) => f.dateISO));
    const todayIst = new Intl.DateTimeFormat('en-CA', {
      timeZone: WEDDING_CONFIG.timeZone || 'Asia/Kolkata',
    }).format(new Date());
    return dates.has(todayIst);
  }, []);

  // Apply active theme tokens to :root CSS custom properties
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.primary);
    root.style.setProperty('--color-primary-deep', theme.primaryDeep);
    root.style.setProperty('--color-secondary', theme.secondary);
    root.style.setProperty('--color-accent', theme.accent);
    root.style.setProperty('--color-accent-light', theme.accentLight);
    root.style.setProperty('--color-surface', theme.surface);
    root.style.setProperty('--color-surface-alt', theme.surfaceAlt);
    root.style.setProperty('--color-ink', theme.ink);
    root.style.setProperty('--color-ink-muted', theme.inkMuted);
    root.style.setProperty('--color-on-primary', theme.onPrimary);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme.primary);
  }, [theme]);

  // Apply html lang attribute so Mukta Vaani loads cleanly for Gujarati
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Prevent background scrolling while the envelope overlay is closed
  useEffect(() => {
    if (mode === 'invite' && !envelopeOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [envelopeOpen, mode]);

  // Configure audio manager & pause automatically when page/tab is hidden
  useEffect(() => {
    weddingAudio.configure(WEDDING_CONFIG.audio.bgMusicUrl, WEDDING_CONFIG.audio.shehnaiNoteUrl);
    const onVisibility = () => {
      weddingAudio.handleVisibilityChange(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    weddingAudio.setMuted(next);
  };

  const triggerPetals = useCallback(() => {
    if (!WEDDING_CONFIG.flags.enablePetals) return;
    setPetalsActive(false);
    requestAnimationFrame(() => setPetalsActive(true));
  }, []);

  const handleScratchReveal = useCallback(() => {
    triggerPetals();
    if (WEDDING_CONFIG.audio.enabled) {
      weddingAudio.playShehnaiNote();
    }
    if (
      WEDDING_CONFIG.flags.enableVibration &&
      typeof navigator !== 'undefined' &&
      navigator.vibrate
    ) {
      navigator.vibrate([45, 30, 85]);
    }
  }, [triggerPetals]);

  // Dedicated client-side WhatsApp Link-Maker page
  if (mode === 'link-maker') {
    return (
      <div className="min-h-screen paper-texture">
        <LinkMakerPage
          config={WEDDING_CONFIG}
          lang={lang}
          onBack={() => {
            setMode('invite');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen paper-texture relative">
      {/* Optional SAMPLE ribbon for client demos */}
      {WEDDING_CONFIG.flags.sampleRibbon && (
        <SampleRibbon label={WEDDING_CONFIG.ui.sampleLabel[lang]} />
      )}

      {/* Envelope overlay (Step 1) */}
      <EnvelopeOverlay
        config={WEDDING_CONFIG}
        lang={lang}
        isOpen={envelopeOpen}
        onOpen={() => setEnvelopeOpen(true)}
      />

      {/* Compact top-right language switcher once envelope is open */}
      {envelopeOpen && WEDDING_CONFIG.flags.showLanguageSwitcher && (
        <LanguageBar lang={lang} onChange={setLang} />
      )}

      {/* Falling marigold & rose petals (5 seconds on reveal) */}
      <PetalCanvas
        active={petalsActive}
        durationMs={5000}
        onComplete={() => setPetalsActive(false)}
      />

      {/* Main invitation card container (mobile-first, graceful on desktop) */}
      <main
        className="mx-auto min-h-screen w-full max-w-[500px] border-x shadow-[0_0_60px_rgba(47,21,26,0.12)] paper-texture"
        style={{ borderColor: 'rgba(201, 164, 76, 0.25)' }}
      >
        {/* Step 2: Welcome Hero */}
        <WelcomeHero config={WEDDING_CONFIG} lang={lang} guestName={guestName} />

        {/* Step 3: Showpiece Scratch-to-Reveal Date Card */}
        {WEDDING_CONFIG.flags.enableScratchCard && (
          <ScratchCard
            config={WEDDING_CONFIG}
            lang={lang}
            onReveal={handleScratchReveal}
            onReplayPetals={triggerPetals}
          />
        )}

        {/* Step 4: Live Countdown */}
        <CountdownSection config={WEDDING_CONFIG} lang={lang} />

        {/* Step 5: Both Families & Optional Parents Voice Note */}
        <FamiliesSection config={WEDDING_CONFIG} lang={lang} />

        {/* Step 6: Our Story Timeline */}
        <StorySection config={WEDDING_CONFIG} lang={lang} />

        {/* Step 7: Functions, Dress Codes, Calendar & Directions */}
        <FunctionsSection
          config={WEDDING_CONFIG}
          lang={lang}
          functions={visibleFunctions}
        />

        {/* Step 8: Venue Map, Travel & Hotels */}
        <VenueSection config={WEDDING_CONFIG} lang={lang} />

        {/* Step 9: Swipeable Full-Screen Gallery */}
        <GallerySection config={WEDDING_CONFIG} lang={lang} />

        {/* Step 10: RSVP (Google Sheet + WhatsApp) */}
        <RsvpSection
          config={WEDDING_CONFIG}
          lang={lang}
          functions={visibleFunctions}
          prefillName={guestName}
        />

        {/* Step 11: Moderated Blessings Wall */}
        <BlessingsSection config={WEDDING_CONFIG} lang={lang} />

        {/* Step 12: Share Photos QR, Optional Shagun, Live Stream, Post-Wedding & Footer */}
        <ExtrasAndFooter
          config={WEDDING_CONFIG}
          lang={lang}
          themeId={themeId}
          onThemeChange={setThemeId}
          onOpenLinkMaker={() => {
            setMode('link-maker');
            window.scrollTo({ top: 0 });
          }}
        />
      </main>

      {/* Pinned wedding-day Directions button (auto-shown Feb 12–14, 2027 IST) */}
      {envelopeOpen && isWeddingDay && (
        <a
          href={getDirectionsUrl(WEDDING_CONFIG.venue.lat, WEDDING_CONFIG.venue.lng)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-royal btn-gold fixed bottom-5 left-4 z-30 min-h-[48px] px-4 text-sm no-underline"
        >
          <Navigation className="h-4 w-4" />
          {WEDDING_CONFIG.ui.pinnedDirectionsBtn[lang]}
        </a>
      )}

      {/* Music mute button once opened */}
      {envelopeOpen && WEDDING_CONFIG.audio.enabled && (
        <MusicToggle
          muted={muted}
          onToggle={handleToggleMute}
          muteLabel={WEDDING_CONFIG.ui.soundOn[lang]}
          playLabel={WEDDING_CONFIG.ui.soundOff[lang]}
        />
      )}
    </div>
  );
}

export default App;
