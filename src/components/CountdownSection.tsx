import React, { useEffect, useState } from 'react';
import type { Language, WeddingConfig } from '../types/wedding';
import { Mandala } from './motifs/Mandala';

interface CountdownSectionProps {
  config: WeddingConfig;
  lang: Language;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, done: false };
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({ config, lang }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(config.date.weddingDateISO)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(config.date.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, [config.date.weddingDateISO]);

  const items = [
    { value: String(timeLeft.days), label: config.ui.countdownDays[lang] },
    { value: pad2(timeLeft.hours), label: config.ui.countdownHours[lang] },
    { value: pad2(timeLeft.minutes), label: config.ui.countdownMinutes[lang] },
    { value: pad2(timeLeft.seconds), label: config.ui.countdownSeconds[lang] },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden px-5 py-14 text-center velvet-texture"
      style={{ color: 'var(--color-on-primary)' }}
    >
      <Mandala
        size={260}
        opacity={0.1}
        color="var(--color-accent-light)"
        className="absolute -right-20 -bottom-20"
      />
      <div className="relative z-10 mx-auto max-w-[440px]">
        <h2
          className="font-heading text-2xl sm:text-[1.75rem] tracking-wide"
          style={{ color: 'var(--color-accent-light)' }}
        >
          {config.ui.countdownTitle[lang]}
        </h2>
        <p className="mt-2 text-[17px] opacity-90">
          {config.ui.countdownSubtitle[lang]}
        </p>

        {timeLeft.done ? (
          <p
            className="mt-7 rounded-xl border px-5 py-4 text-[18px] font-semibold"
            style={{
              borderColor: 'var(--color-accent)',
              backgroundColor: 'rgba(255,244,238,0.08)',
              color: 'var(--color-accent-light)',
            }}
          >
            {config.ui.countdownToday[lang]}
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-4 divide-x" style={{ borderColor: 'rgba(201,164,76,0.35)' }}>
            {items.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center px-1"
                style={{ borderColor: 'rgba(201,164,76,0.35)' }}
              >
                <span
                  className="font-heading text-[2rem] sm:text-[2.25rem] leading-none tabular-nums"
                  style={{ color: 'var(--color-accent-light)' }}
                >
                  {item.value}
                </span>
                <span className="mt-2 text-sm font-medium opacity-90">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
