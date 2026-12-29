import React, { useState } from 'react';
import {
  Camera,
  Phone,
  Share2,
  Heart,
  Link2,
  Radio,
  ExternalLink,
  Check,
  MessageCircle,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { THEMES } from '../config/wedding';
import type { Language, ThemeId, WeddingConfig } from '../types/wedding';
import { PaisleyBorder } from './motifs/PaisleyBorder';

interface ExtrasAndFooterProps {
  config: WeddingConfig;
  lang: Language;
  themeId: ThemeId;
  onThemeChange: (id: ThemeId) => void;
  onOpenLinkMaker: () => void;
}

export const ExtrasAndFooter: React.FC<ExtrasAndFooterProps> = ({
  config,
  lang,
  themeId,
  onThemeChange,
  onOpenLinkMaker,
}) => {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined' ? window.location.origin + window.location.pathname : config.seo.siteUrl;

  const handleShare = async () => {
    const shareData = {
      title: config.seo.ogTitle,
      text: `${config.couple.groomFirst} & ${config.couple.brideFirst} — ${config.date.dateDisplay[lang]}`,
      url: shareUrl,
    };
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed — fall back to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // ignore
    }
  };

  const upiUri = `upi://pay?pa=${encodeURIComponent(config.shagun.upiId)}&pn=${encodeURIComponent(
    config.shagun.payeeName
  )}&cu=INR`;

  const showLiveButton =
    config.flags.enableLiveStream && Boolean(config.links.liveStreamUrl?.trim());

  const studioWaUrl = `https://wa.me/${config.studio.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hi ${config.studio.name}! I saw your wedding invitation template (${config.couple.hashtag}) and would love one for our family.`
  )}`;

  return (
    <>
      {/* Optional Live Stream button on wedding days */}
      {showLiveButton && (
        <section className="mx-auto w-full max-w-[460px] px-5 py-6 text-center">
          <a
            href={config.links.liveStreamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal btn-primary w-full max-w-[320px] no-underline"
          >
            <Radio className="h-5 w-5" style={{ color: 'var(--color-accent-light)' }} />
            {config.ui.liveStreamBtn[lang]}
          </a>
        </section>
      )}

      {/* Optional Post-Wedding Thank-You & Photo Album Mode */}
      {config.flags.enablePostWedding && (
        <section className="mx-auto w-full max-w-[460px] px-5 py-12 text-center">
          <PaisleyBorder className="mb-7" />
          <div
            className="rounded-2xl border p-6"
            style={{
              borderColor: 'var(--color-accent)',
              backgroundColor: 'var(--color-surface-alt)',
            }}
          >
            <h2 className="font-heading text-2xl" style={{ color: 'var(--color-primary)' }}>
              {config.ui.postWeddingTitle[lang]}
            </h2>
            <p className="mt-2 text-[17px]" style={{ color: 'var(--color-ink)' }}>
              {config.ui.postWeddingBody[lang]}
            </p>
            {config.links.googlePhotosAlbum && (
              <a
                href={config.links.googlePhotosAlbum}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal btn-gold mt-5 no-underline"
              >
                <ExternalLink className="h-4 w-4" />
                {config.ui.postWeddingAlbumBtn[lang]}
              </a>
            )}
          </div>
        </section>
      )}

      {/* Share Your Photos + Venue QR Code */}
      {config.links.googlePhotosAlbum && (
        <section id="share-photos" className="mx-auto w-full max-w-[460px] px-5 py-12 text-center">
          <PaisleyBorder className="mb-7" />
          <h2
            className="font-heading text-2xl sm:text-[1.75rem]"
            style={{ color: 'var(--color-primary)' }}
          >
            {config.ui.sharePhotosTitle[lang]}
          </h2>
          <p className="mt-2 text-[17px]" style={{ color: 'var(--color-ink-muted)' }}>
            {config.ui.sharePhotosBody[lang]}
          </p>

          <div
            className="mx-auto mt-6 inline-flex flex-col items-center rounded-2xl border bg-white p-5 shadow-md"
            style={{ borderColor: 'var(--color-accent)' }}
          >
            <QRCodeSVG
              value={config.links.googlePhotosAlbum}
              size={156}
              level="M"
              fgColor="#2F151A"
              bgColor="#FFFFFF"
            />
            <p className="mt-2.5 text-sm font-semibold" style={{ color: '#2F151A' }}>
              {config.couple.hashtag}
            </p>
          </div>

          <div className="mt-5">
            <a
              href={config.links.googlePhotosAlbum}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal btn-primary w-full max-w-[300px] no-underline"
            >
              <Camera className="h-5 w-5" style={{ color: 'var(--color-accent-light)' }} />
              {config.ui.sharePhotosBtn[lang]}
            </a>
          </div>
        </section>
      )}

      {/* Optional Shagun UPI QR (off by default via config.flags.enableShagunQr) */}
      {config.flags.enableShagunQr && config.shagun.upiId && (
        <section id="shagun" className="mx-auto w-full max-w-[460px] px-5 py-10 text-center">
          <div
            className="rounded-2xl border p-6"
            style={{
              borderColor: 'var(--color-accent)',
              backgroundColor: 'var(--color-surface-alt)',
            }}
          >
            <Heart className="mx-auto h-6 w-6" style={{ color: 'var(--color-primary)' }} />
            <h2 className="font-heading mt-2 text-xl" style={{ color: 'var(--color-primary)' }}>
              {config.ui.shagunTitle[lang]}
            </h2>
            <p className="mt-2 text-[16px]" style={{ color: 'var(--color-ink)' }}>
              {config.ui.shagunBody[lang]}
            </p>
            <div className="mx-auto mt-5 inline-flex flex-col items-center rounded-xl border bg-white p-4" style={{ borderColor: 'var(--color-accent)' }}>
              <QRCodeSVG value={upiUri} size={140} level="M" fgColor="#2F151A" bgColor="#FFFFFF" />
              <p className="mt-2 text-sm font-medium" style={{ color: '#2F151A' }}>
                {config.shagun.upiId}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer
        className="mt-8 px-5 pb-28 pt-12 text-center velvet-texture"
        style={{ color: 'var(--color-on-primary)' }}
      >
        <p
          className="font-script text-[2.6rem] leading-tight"
          style={{ color: 'var(--color-accent-light)' }}
        >
          {config.couple.groomFirst} &amp; {config.couple.brideFirst}
        </p>
        <p className="mt-1 text-sm font-semibold tracking-[0.12em]" style={{ color: 'var(--color-accent-light)' }}>
          {config.couple.hashtag}
        </p>

        {/* Tap-to-call family contacts */}
        <div className="mx-auto mt-8 max-w-[360px]">
          <p className="text-sm font-medium tracking-[0.12em] uppercase opacity-80">
            {config.ui.footerContactsTitle[lang]}
          </p>
          <div className="mt-3 space-y-2.5">
            {config.contacts.families.map((contact) => (
              <a
                key={contact.phone}
                href={`tel:${contact.phone}`}
                className="flex min-h-[52px] items-center justify-between rounded-xl border px-4 py-2.5 text-left no-underline transition active:scale-[0.98]"
                style={{
                  borderColor: 'rgba(201,164,76,0.45)',
                  backgroundColor: 'rgba(255,244,238,0.08)',
                  color: 'var(--color-on-primary)',
                }}
              >
                <div>
                  <p className="text-[16px] font-semibold leading-snug">{contact.name[lang]}</p>
                  <p className="text-xs opacity-80">{contact.relation[lang]}</p>
                </div>
                <Phone className="h-5 w-5 shrink-0" style={{ color: 'var(--color-accent-light)' }} />
              </a>
            ))}
          </div>
        </div>

        {/* Share invitation button */}
        <div className="mt-7 flex flex-col items-center gap-3">
          <button
            type="button"
            id="btn-share-invite"
            onClick={handleShare}
            className="btn-royal btn-gold w-full max-w-[280px]"
          >
            {copied ? <Check className="h-5 w-5" /> : <Share2 className="h-5 w-5" />}
            {copied ? config.ui.linkCopiedNote[lang] : config.ui.shareInviteBtn[lang]}
          </button>

          {/* Subtle Link-Maker button for the family/studio */}
          <button
            type="button"
            id="btn-open-link-maker"
            onClick={onOpenLinkMaker}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border px-5 text-sm font-medium cursor-pointer"
            style={{
              borderColor: 'rgba(201,164,76,0.4)',
              color: 'var(--color-accent-light)',
            }}
          >
            <Link2 className="h-4 w-4" />
            {config.ui.openLinkMaker[lang]}
          </button>
        </div>

        {/* Demo-only theme preview pills (shown when sampleRibbon is ON) */}
        {config.flags.sampleRibbon && (
          <div className="mx-auto mt-8 max-w-[380px] rounded-2xl border p-4" style={{ borderColor: 'rgba(201,164,76,0.32)', backgroundColor: 'rgba(0,0,0,0.18)' }}>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase opacity-80">
              {config.ui.themeLabel[lang]} (Demo)
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {(Object.keys(THEMES) as ThemeId[]).map((id) => {
                const t = THEMES[id];
                const active = id === themeId;
                return (
                  <button
                    key={id}
                    type="button"
                    id={`btn-theme-${id}`}
                    onClick={() => onThemeChange(id)}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border px-3.5 text-sm font-semibold cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--color-accent-light)' : 'rgba(255,255,255,0.08)',
                      color: active ? '#2B1418' : 'var(--color-on-primary)',
                      borderColor: active ? 'var(--color-accent)' : 'rgba(255,255,255,0.22)',
                    }}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/70"
                      style={{ backgroundColor: t.primary }}
                    />
                    {t.name[lang]}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Studio credit (Vivah Wedding Stories) */}
        {config.studio.showCredit && (
          <div className="mt-10 border-t pt-8" style={{ borderColor: 'rgba(201,164,76,0.25)' }}>
            <div className="flex flex-col items-center gap-2.5">
              <img
                src={config.studio.logo}
                alt={config.studio.name}
                className="h-14 w-14 rounded-full border object-cover shadow-lg"
                style={{ borderColor: 'var(--color-accent)' }}
              />
              <p className="text-sm opacity-85">
                {config.ui.madeByLabel[lang]}{' '}
                <strong className="font-heading tracking-wider" style={{ color: 'var(--color-accent-light)' }}>
                  {config.studio.name} · {config.studio.tagline}
                </strong>
              </p>
              <a
                href={studioWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border px-5 text-sm font-semibold no-underline"
                style={{
                  borderColor: 'var(--color-accent)',
                  color: 'var(--color-accent-light)',
                }}
              >
                <MessageCircle className="h-4 w-4" />
                {config.ui.wantOneCta[lang]}
              </a>
            </div>
          </div>
        )}
      </footer>
    </>
  );
};
