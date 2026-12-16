import { describe, it, expect } from 'vitest';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  buildContentInventory,
  compareToBaseline,
  findUnreachableUnits,
  extractFacts,
  htmlToText,
  BaselineUnit,
  ContentUnit
} from './contentInventory';
import { APP_VERSION } from '../data/appMeta';

/**
 * Zero-loss guard for restructuring the interface.
 *
 * The baseline is frozen from the pre-restructure release. Regenerate it only when
 * removing content is a deliberate, reviewed decision:
 *   npm run content:baseline
 */
const BASELINE_PATH = fileURLToPath(new URL('../../docs/validation/content-baseline.json', import.meta.url));
const UI_BASELINE_PATH = fileURLToPath(new URL('../../docs/validation/ui-content-baseline.json', import.meta.url));
const KNOWN_GAPS_PATH = fileURLToPath(new URL('../../docs/validation/content-known-gaps.json', import.meta.url));
const read = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8');

const inventory = (): ContentUnit[] =>
  buildContentInventory({
    slidesHtml: read('../../public/slides/index.html'),
    materialMatrixHtml: read('../../public/iso_80369_7_material_evaluation_matrix.html')
  });

/** Every text segment the crawl of the interface reached, both languages. */
const uiTexts = (): string[] => {
  const crawl = JSON.parse(readFileSync(UI_BASELINE_PATH, 'utf8')) as { languages: Record<string, { texts: string[] }> };
  return Object.values(crawl.languages).flatMap(l => l.texts);
};

interface BaselineFile {
  appVersion: string;
  unitCount: number;
  countsByKind: Record<string, number>;
  units: BaselineUnit[];
}

const toBaseline = (units: ContentUnit[]): BaselineFile => {
  const countsByKind: Record<string, number> = {};
  for (const u of units) countsByKind[u.kind] = (countsByKind[u.kind] ?? 0) + 1;
  return {
    appVersion: APP_VERSION,
    unitCount: units.length,
    countsByKind,
    units: units.map(({ id, kind, facts }) => ({ id, kind, facts }))
  };
};

describe('content inventory', () => {
  const units = inventory();

  it('gives every unit a unique id', () => {
    const ids = units.map(u => u.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('covers every content source, including the pages outside the app', () => {
    const kinds = new Set(units.map(u => u.kind));
    for (const kind of [
      'topic', 'clause-detail', 'test-clause', 'fixture', 'matrix-row', 'report-item',
      'report-count', 'quant-source', 'reference-note', 'i18n-key', 'i18n-mirror', 'slide', 'static-page'
    ]) {
      expect(kinds, kind).toContain(kind);
    }
    expect(units.filter(u => u.kind === 'slide')).toHaveLength(12);
    expect(units.filter(u => u.kind === 'fixture')).toHaveLength(24);
  });

  it('holds text in every unit', () => {
    expect(units.filter(u => !u.text).map(u => u.id)).toEqual([]);
  });
});

describe('fact extraction', () => {
  it('normalises decimal commas and keeps trailing zeros', () => {
    expect(extractFacts('0,020 N·m and 26,5 N')).toEqual(expect.arrayContaining(['0.020', '26.5']));
    expect(extractFacts('0.02')).not.toContain('0.020');
  });

  it('reads annex and figure references', () => {
    expect(extractFacts('Fig. C.6 shallow thread; Annex H.4 d)')).toEqual(expect.arrayContaining(['C.6', 'H.4']));
  });

  it('drops scripts and styles from HTML', () => {
    expect(htmlToText('<style>.a{width:300px}</style><p>300 kPa</p><script>var x=42</script>')).toBe('300 kPa');
  });
});

describe('loss detection', () => {
  const base: BaselineUnit[] = [
    { id: 'topic:a', kind: 'topic', facts: ['26.5', 'C.6'] },
    { id: 'topic:b', kind: 'topic', facts: [] }
  ];

  it('passes when every unit and fact survives, whatever the wording', () => {
    const now: ContentUnit[] = [
      { id: 'topic:a', kind: 'topic', text: 'reworded', facts: ['26.5', 'C.6', '99'] },
      { id: 'topic:b', kind: 'topic', text: 'kept', facts: [] }
    ];
    expect(compareToBaseline(base, now)).toEqual({ missingUnits: [], emptiedUnits: [], missingFacts: [] });
  });

  it('reports a removed unit, an emptied unit and a dropped fact', () => {
    const now: ContentUnit[] = [{ id: 'topic:a', kind: 'topic', text: '', facts: ['26.5'] }];
    expect(compareToBaseline(base, now)).toEqual({
      missingUnits: ['topic:b'],
      emptiedUnits: ['topic:a'],
      missingFacts: [{ id: 'topic:a', facts: ['C.6'] }]
    });
  });
});

describe('TC-QS-CONTENT zero content loss against the frozen baseline', () => {
  const units = inventory();

  if (import.meta.env.MODE === 'baseline') {
    it('writes the baseline', () => {
      writeFileSync(BASELINE_PATH, JSON.stringify(toBaseline(units), null, 2) + '\n');
      expect(existsSync(BASELINE_PATH)).toBe(true);
    });
    it('records the units the interface cannot reach today', () => {
      writeFileSync(KNOWN_GAPS_PATH, JSON.stringify(findUnreachableUnits(units, uiTexts()), null, 2) + '\n');
      expect(existsSync(KNOWN_GAPS_PATH)).toBe(true);
    });
    return;
  }

  it('finds the baseline file', () => {
    expect(existsSync(BASELINE_PATH), 'run `npm run content:baseline` once to create it').toBe(true);
  });

  it('loses no unit, empties no unit and drops no fact', () => {
    const baseline = JSON.parse(readFileSync(BASELINE_PATH, 'utf8')) as BaselineFile;
    expect(compareToBaseline(baseline.units, units)).toEqual({ missingUnits: [], emptiedUnits: [], missingFacts: [] });
  });
});

describe('TC-QS-REACH content reachable in the interface', () => {
  it('leaves no unit unreachable beyond the recorded known gaps (the list may only shrink)', () => {
    const known = new Set(JSON.parse(readFileSync(KNOWN_GAPS_PATH, 'utf8')) as string[]);
    const unreachable = findUnreachableUnits(inventory(), uiTexts());
    expect(unreachable.filter(id => !known.has(id))).toEqual([]);
  });

  it('flags a unit whose text appears nowhere in the interface', () => {
    const units: ContentUnit[] = [
      { id: 'topic:seen', kind: 'topic', text: 'Pressure decay leakage | x', facts: [] },
      { id: 'topic:hidden', kind: 'topic', text: 'Never rendered anywhere', facts: [] }
    ];
    expect(findUnreachableUnits(units, ['Pressure decay leakage'])).toEqual(['topic:hidden']);
  });
});
