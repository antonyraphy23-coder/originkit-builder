// Sample traffic for the Analytics trio (joined · explore · days). One seeded set of four years, ending today; every number on screen
// (totals, deltas, filters, "usual") is worked out from it, so they always agree.
// ponytail: stands in for the published site's analytics. Dimensions are independent, so a filter scales the other lists.
const now = new Date(), DAY = 864e5, TODAY = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()), N = 1461;   // same "today" as the date picker
const curve = h => Math.exp(-((h - 15) ** 2) / 34) + 0.35 * Math.exp(-((h - 21) ** 2) / 6) + 0.05;   // how visits spread over a day
const NOW_H = 13, day24 = Array.from({ length: 24 }, (_, h) => curve(h)), add = a => a.reduce((x, y) => x + y, 0);
const SO_FAR = add(day24.slice(0, NOW_H)) / add(day24);   // today is still running (sample: 1pm)
const noise = (a, b = 0) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };
const WEEK = [0.72, 1, 1.07, 1.1, 1.05, 0.94, 0.74];

export const DIMS = {
  Pages: { '/': 42, '/work': 19, '/about': 11, '/work/nocturne': 9, '/contact': 7, '/work/halcyon': 5, '/work/ember': 4, '/journal': 3 },
  Sources: { 'Direct': 34, 'google.com': 27, 'instagram.com': 13, 'x.com': 9, 'linkedin.com': 7, 'behance.net': 5, 'news.ycombinator.com': 3, 'bing.com': 2 },
  Countries: { 'United States': 27, 'India': 21, 'Germany': 12, 'United Kingdom': 11, 'Brazil': 8, 'Australia': 6, 'Japan': 5, 'Other': 10 },
  Devices: { Desktop: 61, Mobile: 35, Tablet: 4 },
  Browsers: { Chrome: 56, Safari: 28, Firefox: 8, Edge: 6, Arc: 2 },
  Systems: { macOS: 38, Windows: 27, iOS: 21, Android: 11, Linux: 3 },
};
export const FLAGS = { 'United States': '🇺🇸', India: '🇮🇳', Germany: '🇩🇪', 'United Kingdom': '🇬🇧', Brazil: '🇧🇷', Australia: '🇦🇺', Japan: '🇯🇵', Other: '🌐' };
// days something happened, by days ago: how many extra people, and where most of them came from and went
const EVENTS = {
  3: { add: 560, Sources: 'x.com', Pages: '/work/nocturne', Countries: 'United States', hour: 16 },
  16: { add: 240, Sources: 'behance.net', Pages: '/work/halcyon', Countries: 'Germany', hour: 10 },
  27: { add: 430, Sources: 'news.ycombinator.com', Pages: '/journal', Countries: 'United States', hour: 15 },
  52: { add: 310, Sources: 'instagram.com', Pages: '/work', Countries: 'Brazil', hour: 19 },
};

// split a whole number by weight so the parts always add up to it
function split(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0) || 1, raw = weights.map(w => (total * w) / sum), out = raw.map(Math.floor);
  raw.map((r, i) => [r - out[i], i]).sort((a, b) => b[0] - a[0]).slice(0, total - out.reduce((a, b) => a + b, 0)).forEach(([, i]) => { out[i]++; });
  return out;
}

export const DAYS = Array.from({ length: N }, (_, at0) => {
  const ago = N - 1 - at0, i = 179 - ago, date = new Date(TODAY - ago * DAY), ev = EVENTS[ago], part = ago ? 1 : SO_FAR;
  const base = Math.round(Math.max(60, 250 + i * 0.45) * WEEK[date.getUTCDay()] * (1 + noise(i) * 0.09) * part), v = base + (ev?.add || 0);
  const by = {};
  for (const [dim, items] of Object.entries(DIMS)) {
    const names = Object.keys(items), w = names.map((n, k) => items[n] * (1 + noise(i, k + dim.length * 7) * 0.16)), sum = w.reduce((a, b) => a + b, 0);
    by[dim] = split(v, w.map((x, k) => (base * x) / sum + (ev ? ev.add * ((ev[dim] === names[k] ? 0.8 : 0) + ((ev[dim] ? 0.2 : 1) * x) / sum) : 0)));
  }
  const hours = split(v, Array.from({ length: 24 }, (_, h) => (!ago && h >= NOW_H ? 0 : base * curve(h) / 11 * (1 + noise(i, h + 99) * 0.2) + (ev ? ev.add * Math.exp(-((h - ev.hour - 1) ** 2) / 5) / 4 : 0))));
  return { i: at0, ago, date, v, by, hours, views: Math.round(v * (2.25 + noise(i, 5) * 0.2)), bounce: 49 + noise(i, 9) * 4 + (ev ? 9 : 0), event: !!ev };
});

export const when = ago => (ago === 0 ? 'Today' : ago === 1 ? 'Yesterday' : `${ago} days ago`);
const f = o => { const x = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...o }); return d => x.format(d); };
export const short = f({ month: 'short', day: 'numeric' }), long = f({ weekday: 'long', month: 'short', day: 'numeric' }), weekday = f({ weekday: 'long' });
export const num = n => Math.round(n).toLocaleString('en-US');
export const pct = x => (x > 0 && x < 0.005 ? '<1%' : `${Math.round(x * 100)}%`);

const at = (d, flt) => (flt ? d.by[flt.dim][Object.keys(DIMS[flt.dim]).indexOf(flt.name)] : d.v);
export const METRICS = {
  Visitors: { of: at, sum: true, fmt: num },
  'Page views': { of: (d, flt) => (d.v ? Math.round((d.views / d.v) * at(d, flt)) : 0), sum: true, fmt: num },
  'Bounce rate': { of: (d, flt) => d.bounce + (flt ? noise(flt.name.length, flt.name.charCodeAt(1)) * 9 : 0), fmt: x => `${Math.round(x)}%`, lowIsGood: true },
};
// a metric over some days: added up, or (rates) averaged by visitors
export const total = (days, m, flt) => (METRICS[m].sum ? days.reduce((t, d) => t + METRICS[m].of(d, flt), 0)
  : days.reduce((t, d) => t + METRICS[m].of(d, flt) * at(d, flt), 0) / (days.reduce((t, d) => t + at(d, flt), 0) || 1));
// a list over some days. With a filter on another dimension, each day's split is applied to the filtered visitors
export function list(days, dim, flt) {
  const names = Object.keys(DIMS[dim]), use = flt && flt.dim !== dim ? flt : null;
  const raw = names.map((_, k) => days.reduce((t, d) => t + (use ? (d.by[dim][k] / d.v) * at(d, use) : d.by[dim][k]), 0));
  const whole = use ? split(Math.round(raw.reduce((a, b) => a + b, 0)), raw) : raw, sum = whole.reduce((a, b) => a + b, 0) || 1;
  return names.map((name, k) => ({ name, v: whole[k], share: whole[k] / sum })).sort((a, b) => (a.name === 'Other') - (b.name === 'Other') || b.v - a.v);
}

// the part of a day up to now, so a range that ends today is compared with the same hours before it
const cut = d => { const v = d.hours.slice(0, NOW_H).reduce((a, b) => a + b, 0); return { ...d, v, hours: d.hours.map((x, h) => (h < NOW_H ? x : 0)), views: Math.round((d.views * v) / d.v), by: Object.fromEntries(Object.entries(d.by).map(([k, w]) => [k, split(v, w)])) }; };
// [from, to] from the date picker (local dates) → its days and the same number of days before
export function windowOf([from, to]) {
  const at = d => Math.max(0, Math.min(N - 1, N - 1 - Math.round((TODAY - Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / DAY)));
  const a = at(from), b = at(to), n = b - a + 1, days = DAYS.slice(a, b + 1), prev = DAYS.slice(Math.max(0, a - n), a);
  if (!days[n - 1].ago && prev.length) prev[prev.length - 1] = cut(prev[prev.length - 1]);
  return { days, prev };
}
// one day as hour points, for the line chart
export const hourly = (d, today) => d.hours.slice(0, today ? NOW_H : 24).map((v, hour) => ({ ...d, hour, v, views: v ? Math.round((d.views * v) / d.v) : 0, by: Object.fromEntries(Object.entries(d.by).map(([k, w]) => [k, split(v, w)])) }));
export const h12 = h => `${h % 12 || 12}${h % 24 < 12 ? 'am' : 'pm'}`;

// "usual" for a day: the average of the same weekday over the 12 weeks before it, leaving out days something happened
const likeIt = d => Array.from({ length: 12 }, (_, w) => DAYS[d.i - 7 * (w + 1)]).filter(x => x && !x.event);
export const usualOf = (d, m) => { const same = likeIt(d); return (same.reduce((t, x) => t + METRICS[m].of(x), 0) / (same.length || 1)) * (METRICS[m].sum && !d.ago ? SO_FAR : 1); };   // for any metric; a rate isn't cut short by a half-finished day
export function usual(d) {
  const same = likeIt(d), k = (d.ago ? 1 : SO_FAR) / (same.length || 1);
  return { v: same.reduce((t, x) => t + x.v, 0) * k, of: (dim, j) => same.reduce((t, x) => t + x.by[dim][j], 0) * k };
}
export const changes = (d, dim) => { const u = usual(d); return Object.keys(DIMS[dim]).map((name, j) => ({ name, v: d.by[dim][j], diff: Math.round(d.by[dim][j] - u.of(dim, j)) })).sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff)); };

// a site published five days ago: every visitor so far, one row each — [days ago, time, country, device, came from, pages opened]
export const FEW_AGE = 5;
export const FEW = [
  [0, '10:42am', 'India', 'Mobile', 'x.com', ['/', '/work', '/work/nocturne']],
  [1, '9:15pm', 'United States', 'Desktop', 'linkedin.com', ['/', '/about', '/contact']],
  [1, '4:03pm', 'India', 'Mobile', 'x.com', ['/']],
  [2, '8:26pm', 'Germany', 'Desktop', 'x.com', ['/', '/work']],
  [2, '5:48pm', 'United States', 'Mobile', 'x.com', ['/']],
  [2, '3:10pm', 'India', 'Desktop', 'linkedin.com', ['/', '/work', '/about']],
  [2, '2:57pm', 'United Kingdom', 'Mobile', 'x.com', ['/']],
  [2, '11:31am', 'India', 'Mobile', 'Direct', ['/', '/work/nocturne']],
  [4, '7:20pm', 'India', 'Desktop', 'Direct', ['/', '/contact']],
  [4, '12:44pm', 'United States', 'Mobile', 'instagram.com', ['/']],
  [5, '9:02pm', 'India', 'Mobile', 'Direct', ['/', '/work']],
  [5, '6:37pm', 'India', 'Mobile', 'Direct', ['/']],
  [5, '6:12pm', 'Germany', 'Desktop', 'linkedin.com', ['/', '/work', '/work/nocturne', '/about']],
  [5, '5:55pm', 'India', 'Mobile', 'instagram.com', ['/']],
].map(([ago, time, country, device, source, pages], id) => ({ id, ago, time, country, device, source, pages }));
export const dayAgo = ago => new Date(TODAY - ago * DAY);   // below 0: days still to come
