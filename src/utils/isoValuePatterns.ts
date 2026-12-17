import { ISO_VALUES, fmt, type IsoFormat, type IsoValueId } from '../data/isoValues';

/**
 * Finds the shared ISO values inside a piece of text, however the text spells them
 * ('26.5~27.5 N', '26.5 - 27.5 N', '26.5–27.5 N'), and says which options of fmt()
 * reproduce that spelling. Used to move the values into src/data/isoValues.ts and to
 * keep them there (src/utils/isoValues.test.ts).
 */

export interface IsoMatch {
  index: number;
  text: string;
  id: IsoValueId;
  opts: IsoFormat;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The number as the text may print it: 80 → 80 or 80.0, 0.02 → 0.02 or 0.020, 3.5 → 3.5 or 3.50. */
const num = (n: number): string => {
  const [int, frac] = String(n).split('.');
  return frac ? `${escape(int)}\\.${escape(frac)}0*` : `${escape(int)}(?:\\.0+)?`;
};

const SEP = '(?:\\s?[~–—-]\\s?|\\s+to\\s+)';

/** Unit spellings per canonical unit, with the spacing in front of them. */
const UNIT: Record<string, string> = {
  ' N': '\\s?N(?![·.\\w])(?!\\.m)',
  ' N·m': '\\s?N[·.]m',
  ' kPa': '\\s?kPa',
  ' s': '\\s?(?:s(?![A-Za-z])|秒)',
  ' mm': '\\s?mm',
  ' µm': '\\s?[µμ]m',
  ' h': '\\s?(?:h(?![A-Za-z])|hours?|小時|小时)',
  ' °C': '\\s?°C',
  ' Pa·m³/s': '\\s?Pa[·.]m³/s'
};

/** Prefix spellings, for the values that are limits ("≤ 0.10 N·m", "Ra ≤ 0.8 µm"). Required when `required`. */
const PREFIX: Partial<Record<IsoValueId, { re: string; required: boolean }>> = {
  preAssemblyTorqueSlip: { re: '≤\\s?', required: true },
  leakRateLimit: { re: '(?:≤|<=)\\s?', required: false },
  roughnessRa: { re: '(?:Ra\\s?)?(?:≤|<=)\\s?', required: true }
};

const digits = (s: string) => (s.split('.')[1] ?? '').length;

const patterns = (Object.keys(ISO_VALUES) as IsoValueId[]).map(id => {
  const v = ISO_VALUES[id] as { lo: number; hi?: number; unit: string };
  const p = PREFIX[id];
  const prefix = p ? (p.required ? `(?<prefix>${p.re})` : `(?<prefix>${p.re})?`) : '';
  const range = v.hi === undefined ? `(?<lo>${num(v.lo)})` : `(?<lo>${num(v.lo)})(?<sep>${SEP})(?<hi>${num(v.hi)})`;
  // Not part of a longer number: 26.5 must not start inside 126.5 or continue as 26.55.
  return { id, re: new RegExp(`(?<![\\d.])${prefix}${range}(?<unit>${UNIT[v.unit]})(?![\\d])`, 'g') };
});

export const findIsoValues = (text: string): IsoMatch[] => {
  const found: IsoMatch[] = [];
  for (const { id, re } of patterns) {
    re.lastIndex = 0;
    for (let m = re.exec(text); m; m = re.exec(text)) {
      const g = m.groups!;
      const v = ISO_VALUES[id] as { unit: string; sep: string; dec: number | [number, number]; prefix?: string; hi?: number };
      const opts: IsoFormat = {};
      if (g.sep !== undefined && g.sep !== v.sep) opts.sep = g.sep;
      if (g.unit !== v.unit) opts.unit = g.unit;
      if ((g.prefix ?? '') !== (v.prefix ?? '')) opts.prefix = g.prefix ?? '';
      const dec: [number, number] = [digits(g.lo), g.hi === undefined ? digits(g.lo) : digits(g.hi)];
      const def = Array.isArray(v.dec) ? v.dec : [v.dec, v.dec];
      if (dec[0] !== def[0] || dec[1] !== def[1]) opts.dec = dec[0] === dec[1] ? dec[0] : dec;
      // The options must print the matched text back exactly; anything else is a pattern bug.
      if (fmt(id, opts) !== m[0]) throw new Error(`${id}: "${m[0]}" is not reproduced by fmt (got "${fmt(id, opts)}")`);
      found.push({ index: m.index, text: m[0], id, opts });
    }
  }
  return found.sort((a, b) => a.index - b.index);
};

export interface IsoDrift {
  id: IsoValueId;
  text: string;
  expected: string;
}

const NUMBER = '(\\d+(?:\\.\\d+)?)';

/**
 * Finds a value written with one end right and the other end wrong, e.g. '26.5–27.6 N'
 * where the table says 26.5–27.5 N. Needs a range and its unit to tell it apart from other numbers.
 */
export const findIsoDrift = (text: string): IsoDrift[] => {
  const drift: IsoDrift[] = [];
  for (const id of Object.keys(ISO_VALUES) as IsoValueId[]) {
    const v = ISO_VALUES[id] as { lo: number; hi?: number; unit: string };
    // Second-ranges (5–6 s, 5–10 s, 10–15 s, 15–20 s) collide with each other and with test timelines
    // (15–35 s): they are covered by the code-file scan, not by this one-end check.
    if (v.hi === undefined || v.unit === ' s') continue;
    const unit = UNIT[v.unit];
    const check = (re: RegExp, other: number) => {
      for (let m = re.exec(text); m; m = re.exec(text)) {
        if (Number(m[1]) !== other) drift.push({ id, text: m[0], expected: fmt(id) });
      }
    };
    // lo is right, hi is whatever is written
    check(new RegExp(`(?<![\\d.])${num(v.lo)}${SEP}${NUMBER}(?:${unit})(?![\\d])`, 'g'), v.hi);
    // hi is right, lo is whatever is written
    check(new RegExp(`(?<![\\d.])${NUMBER}${SEP}${num(v.hi)}(?:${unit})(?![\\d])`, 'g'), v.lo);
  }
  return drift;
};
