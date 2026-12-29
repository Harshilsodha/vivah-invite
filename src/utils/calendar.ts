import type { Language, WeddingConfig, WeddingFunction } from '../types/wedding';

function pad(n: number) {
  return String(n).padStart(2, '0');
}

/**
 * Formats a local IST date/time ("YYYY-MM-DD", "HH:MM") into YYYYMMDDTHHMMSS
 * for VTIMEZONE Asia/Kolkata inside .ics files.
 */
function toIcsLocal(dateISO: string, timeHHMM: string): string {
  const [y, m, d] = dateISO.split('-');
  const [hh, mm] = timeHHMM.split(':');
  return `${y}${m}${d}T${hh}${mm}00`;
}

/**
 * Converts a local IST date/time (+05:30) into UTC YYYYMMDDTHHMMSSZ
 * for Google Calendar's web link (`dates=START/END`).
 */
function toGoogleUtc(dateISO: string, timeHHMM: string): string {
  const dt = new Date(`${dateISO}T${timeHHMM}:00+05:30`);
  return (
    dt.getUTCFullYear() +
    pad(dt.getUTCMonth() + 1) +
    pad(dt.getUTCDate()) +
    'T' +
    pad(dt.getUTCHours()) +
    pad(dt.getUTCMinutes()) +
    pad(dt.getUTCSeconds()) +
    'Z'
  );
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function getDirectionsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

export function getGoogleCalendarUrl(
  fn: WeddingFunction,
  config: WeddingConfig,
  lang: Language
): string {
  const title = `${fn.name[lang]} — ${config.couple.groomFirst} & ${config.couple.brideFirst}`;
  const start = toGoogleUtc(fn.dateISO, fn.startTime);
  const end = toGoogleUtc(fn.dateISO, fn.endTime);
  const mapUrl = getDirectionsUrl(config.venue.lat, config.venue.lng);
  const location = `${fn.venueArea[lang]}, ${config.venue.name[lang]}, ${config.venue.address[lang]}`;
  const details = `${config.couple.groomFull[lang]} & ${config.couple.brideFull[lang]}\n${config.couple.hashtag}\nDress Code: ${fn.dressCode[lang]}\nDirections: ${mapUrl}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
    ctz: config.timeZone || 'Asia/Kolkata',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function buildVEvent(
  fn: WeddingFunction,
  config: WeddingConfig,
  lang: Language,
  nowStamp: string
): string {
  const title = `${fn.name[lang]} — ${config.couple.groomFirst} & ${config.couple.brideFirst}`;
  const dtStart = toIcsLocal(fn.dateISO, fn.startTime);
  const dtEnd = toIcsLocal(fn.dateISO, fn.endTime);
  const mapUrl = getDirectionsUrl(config.venue.lat, config.venue.lng);
  const location = `${fn.venueArea[lang]}, ${config.venue.name[lang]}, ${config.venue.address[lang]}`;
  const description = `${config.couple.groomFull[lang]} & ${config.couple.brideFull[lang]}\n${config.couple.hashtag}\nDress Code: ${fn.dressCode[lang]}\nDirections: ${mapUrl}`;
  const uid = `${fn.id}-${fn.dateISO}@vivah-invite.local`;

  return [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;TZID=Asia/Kolkata:${dtStart}`,
    `DTEND;TZID=Asia/Kolkata:${dtEnd}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `URL:${mapUrl}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(title)}`,
    'END:VALARM',
    'END:VEVENT',
  ].join('\r\n');
}

function buildIcsCalendar(
  events: WeddingFunction[],
  config: WeddingConfig,
  lang: Language
): string {
  const now = new Date();
  const nowStamp =
    now.getUTCFullYear() +
    pad(now.getUTCMonth() + 1) +
    pad(now.getUTCDate()) +
    'T' +
    pad(now.getUTCHours()) +
    pad(now.getUTCMinutes()) +
    pad(now.getUTCSeconds()) +
    'Z';

  const header = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vivah Wedding Stories//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-TIMEZONE:Asia/Kolkata',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
  ].join('\r\n');

  const body = events.map((fn) => buildVEvent(fn, config, lang, nowStamp)).join('\r\n');
  return `${header}\r\n${body}\r\nEND:VCALENDAR\r\n`;
}

export function downloadIcsFile(
  events: WeddingFunction[],
  filename: string,
  config: WeddingConfig,
  lang: Language
) {
  const content = buildIcsCalendar(events, config, lang);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
