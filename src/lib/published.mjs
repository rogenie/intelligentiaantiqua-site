// Queued articles: a guide with a future publishDate stays off the site until
// that date arrives in US Pacific time. The deploy workflow rebuilds on publish
// mornings (Mon/Wed/Fri), so a guide merged early goes live on its own date.
// Set SHOW_QUEUED=1 to preview queued guides locally.

const ZONE = 'America/Los_Angeles';

/** Today's date in US Pacific time, as YYYY-MM-DD. */
export function pacificToday(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** A frontmatter date (Date or string) as YYYY-MM-DD. */
export function isoDay(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? '').slice(0, 10);
}

/** True when the guide is queued for a later date. */
export function isQueued(data, today = pacificToday()) {
  if (process.env.SHOW_QUEUED === '1') return false;
  return isoDay(data.publishDate) > today;
}

/** True when the guide belongs on the live site today. */
export function isLive(data, today = pacificToday()) {
  return !data.draft && !isQueued(data, today);
}
