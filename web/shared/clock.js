// Opening hours and daily limits. Pure functions, so they are easy to test.
// "Wall" time is milliseconds since 1970 *in local time*, always read with the
// UTC getters. That lets a fort without internet (and a Pi without a clock
// battery) be corrected from a grown-up's phone.

export const DUSK_MINUTES = 5;

export const defaultRules = () => ({
  school: { from: '07:00', to: '19:30', limit: 60 },
  weekend: { from: '07:30', to: '20:00', limit: 120 },
});

export const dayKey = (wall) => new Date(wall).toISOString().slice(0, 10);
export const isWeekend = (wall) => [0, 6].includes(new Date(wall).getUTCDay());

const minutes = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

/**
 * @param {object} rules      { school: {from,to,limit}, weekend: {...} }; limit null = no daily limit
 * @param {number} usedSec    seconds already used today
 * @param {number} wall       local wall-clock ms
 * @param {object} extra      { until: wall ms a grown-up extended to, paused: bool }
 */
export function status(rules, usedSec, wall, extra = {}) {
  const rule = isWeekend(wall) ? rules.weekend : rules.school;
  const d = new Date(wall);
  const now = d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60;
  const from = minutes(rule.from), to = minutes(rule.to);
  if (extra.paused) return { state: 'asleep', reason: 'paused', left: 0, opens: null };

  const allDay = rule.from === '00:00' && rule.to === '23:59';
  const byHours = allDay ? 1440 : now < from ? 0 : to - now;
  const byLimit = rule.limit == null ? Infinity : rule.limit - usedSec / 60;
  let left = Math.max(0, Math.min(byHours, byLimit));
  const bonus = extra.until > wall ? (extra.until - wall) / 60000 : 0;
  left = Math.max(left, bonus);

  if (left <= 0) return { state: 'asleep', reason: byHours <= 0 ? 'hours' : 'limit', left: 0, opens: now < from ? rule.from : null };
  const total = rule.limit || 120; // what a full string of lights stands for
  return { state: left <= DUSK_MINUTES ? 'dusk' : 'open', reason: null, left: Math.round(left * 10) / 10, total };
}

export function cleanRules(r) {
  const time = (t, d) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(t) ? t : d);
  const base = defaultRules(), out = {};
  for (const k of ['school', 'weekend']) {
    const x = r?.[k] ?? {}, b = base[k];
    const limit = x.limit === null || x.limit === '' ? null : Number.isFinite(+x.limit) && x.limit !== undefined ? Math.min(1440, Math.max(0, Math.round(+x.limit))) : b.limit;
    out[k] = { from: time(x.from, b.from), to: time(x.to, b.to), limit };
    if (out[k].to <= out[k].from) { out[k].from = b.from; out[k].to = b.to; }
  }
  return out;
}
