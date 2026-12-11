export interface Period { open: string; close: string }
export interface Day { day: string; closed?: boolean; periods?: Period[] }
export interface Special { date: string; label: string; closed?: boolean; periods?: Period[] }
export interface Hours { timezone: string; weekly: Day[]; special: Special[]; holidayNote?: string }

const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

/** Current date/time in the restaurant's timezone. dayIndex: 0 = Monday ... 6 = Sunday. */
export function nowIn(tz: string, d = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' })
      .formatToParts(d).map((x) => [x.type, x.value]),
  );
  const dayIndex = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday);
  return { date: `${p.year}-${p.month}-${p.day}`, dayIndex, minutes: Number(p.hour) * 60 + Number(p.minute) };
}

function periodsFor(h: Hours, date: string, dayIndex: number): Period[] {
  const sp = h.special.find((s) => s.date === date);
  if (sp) return sp.closed ? [] : sp.periods ?? [];
  const w = h.weekly[dayIndex];
  return w.closed ? [] : w.periods ?? [];
}

function prevDate(date: string) {
  const d = new Date(date + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10);
}

export function fmtTime(t: string) {
  const [h, m] = t.split(':').map(Number);
  const ap = h >= 12 ? 'pm' : 'am';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return m ? `${hh}:${String(m).padStart(2, '0')} ${ap}` : `${hh} ${ap}`;
}

export function fmtPeriods(day: Day | Special) {
  if (day.closed || !day.periods?.length) return 'Closed';
  return day.periods.map((p) => `${fmtTime(p.open)} – ${fmtTime(p.close)}`).join(', ');
}

/** Open/closed state plus a short text such as "Open now · until 10 pm". */
export function openStatus(h: Hours, d = new Date()) {
  const n = nowIn(h.timezone, d);
  const today = periodsFor(h, n.date, n.dayIndex);
  for (const p of today) {
    const o = toMin(p.open); let c = toMin(p.close); if (c <= o) c += 1440;
    if (n.minutes >= o && n.minutes < c) return { open: true, text: `Open now · until ${fmtTime(p.close)}` };
  }
  // spill-over from yesterday (e.g. closes after midnight)
  for (const p of periodsFor(h, prevDate(n.date), (n.dayIndex + 6) % 7)) {
    const o = toMin(p.open), c = toMin(p.close);
    if (c <= o && n.minutes < c) return { open: true, text: `Open now · until ${fmtTime(p.close)}` };
  }
  const later = today.find((p) => toMin(p.open) > n.minutes);
  return { open: false, text: later ? `Closed · opens ${fmtTime(later.open)}` : 'Closed now' };
}
