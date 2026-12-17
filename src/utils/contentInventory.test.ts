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
/**
 * Crawl of the interface as it is now (scripts/ui-content-crawl.js). The frozen
 * ui-content-baseline.json is the pre-restructure record that
 * scripts/compare-ui-content.cjs checks each new crawl against.
 */
const UI_CURRENT_PATH = fileURLToPath(new URL('../../docs/validation/ui-content-current.json', import.meta.url));
const RETIRED_LABELS_PATH = fileURLToPath(new URL('../../docs/validation/ui-retired-labels.json', import.meta.url));
const DEAD_KEYS_PATH = fileURLToPath(new URL('../../docs/validation/ui-dead-keys.json', import.meta.url));
const ORPHAN_MIRRORS_PATH = fileURLToPath(new URL('../../docs/validation/ui-orphan-mirrors.json', import.meta.url));
const KNOWN_GAPS_PATH = fileURLToPath(new URL('../../docs/validation/content-known-gaps.json', import.meta.url));
const read = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8');

const inventory = (): ContentUnit[] =>
  buildContentInventory({
    slidesHtml: read('../../public/slides/index.html'),
    materialMatrixHtml: read('../../public/iso_80369_7_material_evaluation_matrix.html')
  });

/** Every text segment the crawl of the interface reached, both languages. */
const uiTexts = (): string[] => {
  const crawl = JSON.parse(readFileSync(UI_CURRENT_PATH, 'utf8')) as { languages: Record<string, { texts: string[] }> };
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
  /**
   * A label key the single-entry redesign retired: every one of its texts is either a
   * reviewed entry of ui-retired-labels.json or still on screen, and at least one is retired.
   */
  const isRetiredLabelKey = (unit: ContentUnit, retired: Set<string>, corpus: string) => {
    if (unit.kind !== 'i18n-key') return false;
    const parts = unit.text.split(' | ').map(t => t.trim());
    return parts.some(t => retired.has(t)) && parts.every(t => retired.has(t) || corpus.includes(t));
  };

  it('leaves no unit unreachable beyond the recorded known gaps and retired labels (the list may only shrink)', () => {
    const known = new Set(JSON.parse(readFileSync(KNOWN_GAPS_PATH, 'utf8')) as string[]);
    const retiredFile = JSON.parse(readFileSync(RETIRED_LABELS_PATH, 'utf8')) as Record<string, Array<{ text: string }>>;
    const deadKeys = JSON.parse(readFileSync(DEAD_KEYS_PATH, 'utf8')) as Array<{ zh: string; en: string }>;
    const retired = new Set([...Object.values(retiredFile).flat().map(e => e.text), ...deadKeys.flatMap(d => [d.zh, d.en])]);
    const texts = uiTexts();
    const corpus = texts.join('\n');
    const units = inventory();
    const orphans = new Set((JSON.parse(readFileSync(ORPHAN_MIRRORS_PATH, 'utf8')) as Array<{ id: string }>).map(o => 'i18n-mirror:' + o.id));
    const unreachable = findUnreachableUnits(units, texts);
    const unexplained = unreachable.filter(id => {
      if (known.has(id) || orphans.has(id)) return false;
      const unit = units.find(u => u.id === id);
      return !(unit && isRetiredLabelKey(unit, retired, corpus));
    });
    expect(unexplained).toEqual([]);
  });

  if (import.meta.env.MODE === 'gaps') {
    // npm run content:gaps — drop listed units the interface now reaches. Never adds one.
    it('shrinks the known-gap list', () => {
      const known = JSON.parse(readFileSync(KNOWN_GAPS_PATH, 'utf8')) as string[];
      const unreachable = new Set(findUnreachableUnits(inventory(), uiTexts()));
      writeFileSync(KNOWN_GAPS_PATH, JSON.stringify(known.filter(id => unreachable.has(id)), null, 2) + '\n');
      expect(existsSync(KNOWN_GAPS_PATH)).toBe(true);
    });
    return;
  }

  it('keeps the known-gap list tight: every listed unit is still unreachable', () => {
    const known = JSON.parse(readFileSync(KNOWN_GAPS_PATH, 'utf8')) as string[];
    const unreachable = new Set(findUnreachableUnits(inventory(), uiTexts()));
    expect(known.filter(id => !unreachable.has(id))).toEqual([]);
  });

  it('keeps the orphan-mirror list tight: every listed mirror exists and is still unreachable', () => {
    const orphans = (JSON.parse(readFileSync(ORPHAN_MIRRORS_PATH, 'utf8')) as Array<{ id: string }>).map(o => 'i18n-mirror:' + o.id);
    const unreachable = new Set(findUnreachableUnits(inventory(), uiTexts()));
    expect(orphans.filter(id => !unreachable.has(id))).toEqual([]);
  });

  it('flags a unit whose text appears nowhere in the interface', () => {
    const units: ContentUnit[] = [
      { id: 'topic:seen', kind: 'topic', text: 'Pressure decay leakage | x', facts: [] },
      { id: 'topic:hidden', kind: 'topic', text: 'Never rendered anywhere', facts: [] }
    ];
    expect(findUnreachableUnits(units, ['Pressure decay leakage'])).toEqual(['topic:hidden']);
  });
});
