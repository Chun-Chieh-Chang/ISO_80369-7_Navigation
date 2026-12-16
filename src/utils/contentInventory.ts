/**
 * Content inventory: every unit of content the tool holds, with the engineering
 * facts (numbers and clause / annex / figure references) each one states.
 *
 * It is the zero-loss contract for restructuring the interface: a frozen baseline
 * (docs/validation/content-baseline.json) is compared against the live inventory by
 * contentInventory.test.ts. Wording may change; a unit or a fact may not disappear.
 */
import { ISO_TOPICS, STANDARD_CLAUSE_DETAILS } from '../data/isoTopicsData';
import {
  ISO_CLAUSES,
  ANNEX_C_FIGURES,
  ISO20_PRECONDITIONING,
  ISO20_EDITION_NOTE,
  ISO20_REPORT_ELEMENT_COUNTS,
  ISO20_MANDATORY_REPORT_ITEMS
} from '../data/isoData';
import { QUANTITATIVE_SOURCES } from '../data/quantitativeSources';
import { DISCLAIMER } from '../data/appMeta';
import { buildMatrixRows } from '../data/comparisonMatrixRows';
import { TRANSLATIONS } from '../i18n/translations';
import {
  I18N_CONTENT_MAPS,
  getTopicShortSummary,
  getTopicDetailedDescription,
  getClauseObjective,
  getClauseAppliesTo,
  getClauseTitle,
  getClauseType,
  getClauseRegulatoryTip,
  getClauseFixture,
  getClauseTestProcedureSteps,
  getClauseAcceptanceCriteria,
  getFigureWorstCaseReason,
  getFigureDescription
} from './i18nHelpers';

export type ContentKind =
  | 'topic'
  | 'clause-detail'
  | 'test-clause'
  | 'fixture'
  | 'matrix-row'
  | 'report-item'
  | 'report-count'
  | 'quant-source'
  | 'reference-note'
  | 'i18n-key'
  | 'i18n-mirror'
  | 'slide'
  | 'static-page';

export interface ContentUnit {
  /** Stable id: `<kind>:<key>`. */
  id: string;
  kind: ContentKind;
  /** Every string the unit carries, in both languages, joined. */
  text: string;
  /** Normalised engineering facts found in `text`, sorted and unique. */
  facts: string[];
}

/** HTML pages served outside the React app, passed in by the caller (no I/O here). */
export interface StaticPages {
  slidesHtml?: string;
  materialMatrixHtml?: string;
}

/** Collect every string and number leaf of a value, depth first. */
export const collectText = (value: unknown): string[] => {
  if (value === null || value === undefined || typeof value === 'boolean') return [];
  if (typeof value === 'string') return value.trim() ? [value.trim()] : [];
  if (typeof value === 'number') return [String(value)];
  if (Array.isArray(value)) return value.flatMap(collectText);
  if (typeof value === 'object') return Object.values(value as Record<string, unknown>).flatMap(collectText);
  return [];
};

const NUMBER = /\d+(?:[.,]\d+)?/g;
const REFERENCE = /\b(?:Fig(?:ure)?\.?\s*)?[A-M]\.\d+(?:\.\d+)?\b/g;

/**
 * Facts a reader relies on: numbers (decimal comma normalised to a point, trailing
 * zeros kept because 0.020 and 0.02 are written differently on purpose) and
 * annex / figure references such as C.6 or H.4.
 */
export const extractFacts = (text: string): string[] => {
  const facts = new Set<string>();
  for (const n of text.match(NUMBER) ?? []) facts.add(n.replace(',', '.'));
  for (const r of text.match(REFERENCE) ?? []) facts.add(r.replace(/^Fig(?:ure)?\.?\s*/, ''));
  return [...facts].sort();
};

const unit = (kind: ContentKind, key: string, parts: unknown[]): ContentUnit => {
  const text = parts.flatMap(collectText).join(' | ');
  return { id: `${kind}:${key}`, kind, text, facts: extractFacts(text) };
};

/** Flatten a nested translation table into `path -> string`. */
const flattenKeys = (obj: Record<string, unknown>, prefix = ''): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) Object.assign(out, flattenKeys(v as Record<string, unknown>, path));
    else out[path] = collectText(v).join(' | ');
  }
  return out;
};

/** Visible text of an HTML fragment: scripts and styles dropped, tags removed. */
export const htmlToText = (html: string): string =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<img[^>]*\balt="([^"]*)"[^>]*>/gi, ' $1 ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

/** One unit per `data-slide="N"` section of the slide deck. */
const slideUnits = (html: string): ContentUnit[] => {
  const marks = [...html.matchAll(/<section class="slide[^"]*" data-slide="(\d+)"/g)];
  return marks.map((m, i) => {
    const end = i + 1 < marks.length ? marks[i + 1].index : html.indexOf('</body>');
    return unit('slide', m[1], [htmlToText(html.slice(m.index, end > 0 ? end : undefined))]);
  });
};

export const buildContentInventory = (pages: StaticPages = {}): ContentUnit[] => {
  const units: ContentUnit[] = [];

  for (const topic of ISO_TOPICS) {
    units.push(unit('topic', topic.id, [
      topic,
      getTopicShortSummary(topic, true),
      getTopicDetailedDescription(topic, true)
    ]));
  }

  for (const [key, clause] of Object.entries(STANDARD_CLAUSE_DETAILS)) {
    units.push(unit('clause-detail', key, [
      clause,
      ...[true, false].flatMap(isEn => [
        getClauseTitle(clause, isEn),
        getClauseObjective(clause, isEn),
        getClauseAppliesTo(clause, isEn),
        getClauseType(clause, isEn),
        getClauseRegulatoryTip(clause, isEn),
        getClauseFixture(clause, isEn),
        getClauseTestProcedureSteps(clause, isEn),
        getClauseAcceptanceCriteria(clause, isEn)
      ])
    ]));
  }

  for (const [key, clause] of Object.entries(ISO_CLAUSES)) units.push(unit('test-clause', key, [clause]));

  for (const [key, fig] of Object.entries(ANNEX_C_FIGURES)) {
    units.push(unit('fixture', key, [fig, getFigureWorstCaseReason(fig, true), getFigureDescription(fig, true)]));
  }

  // Rows are keyed by id; zh and en renderings of the same row form one unit.
  const zhRows = buildMatrixRows(false);
  const enRows = buildMatrixRows(true);
  zhRows.forEach((row, i) => units.push(unit('matrix-row', row.id, [row, enRows[i]])));

  for (const item of ISO20_MANDATORY_REPORT_ITEMS) units.push(unit('report-item', item.id, [item]));
  for (const row of ISO20_REPORT_ELEMENT_COUNTS) units.push(unit('report-count', row.annex, [row]));

  for (const [clause, keys] of Object.entries(QUANTITATIVE_SOURCES)) {
    for (const [key, source] of Object.entries(keys)) units.push(unit('quant-source', `${clause}.${key}`, [source]));
  }

  units.push(unit('reference-note', 'preconditioning', [ISO20_PRECONDITIONING]));
  units.push(unit('reference-note', 'edition-note', [ISO20_EDITION_NOTE]));
  units.push(unit('reference-note', 'disclaimer', [DISCLAIMER]));

  // A key is one unit across both languages: losing either side is losing content.
  const zh = flattenKeys(TRANSLATIONS.zh as unknown as Record<string, unknown>);
  const en = flattenKeys(TRANSLATIONS.en as unknown as Record<string, unknown>);
  for (const key of [...new Set([...Object.keys(zh), ...Object.keys(en)])].sort()) {
    units.push(unit('i18n-key', key, [zh[key], en[key]]));
  }

  // English mirrors held apart from the records they translate.
  for (const [map, entries] of Object.entries(I18N_CONTENT_MAPS)) {
    for (const [key, value] of Object.entries(entries)) units.push(unit('i18n-mirror', `${map}.${key}`, [value]));
  }

  if (pages.slidesHtml) units.push(...slideUnits(pages.slidesHtml));
  if (pages.materialMatrixHtml) {
    units.push(unit('static-page', 'material-evaluation-matrix', [htmlToText(pages.materialMatrixHtml)]));
  }

  return units;
};

/** What a baseline stores per unit: enough to prove nothing went missing. */
export interface BaselineUnit {
  id: string;
  kind: ContentKind;
  facts: string[];
}

export interface ContentLossReport {
  /** Baseline units no longer present. */
  missingUnits: string[];
  /** Baseline units now holding no text at all. */
  emptiedUnits: string[];
  /** Facts a unit stated in the baseline and no longer states. */
  missingFacts: Array<{ id: string; facts: string[] }>;
}

export const compareToBaseline = (baseline: BaselineUnit[], current: ContentUnit[]): ContentLossReport => {
  const byId = new Map(current.map(u => [u.id, u]));
  const report: ContentLossReport = { missingUnits: [], emptiedUnits: [], missingFacts: [] };
  for (const base of baseline) {
    const now = byId.get(base.id);
    if (!now) {
      report.missingUnits.push(base.id);
      continue;
    }
    if (!now.text) report.emptiedUnits.push(base.id);
    const have = new Set(now.facts);
    const lost = base.facts.filter(f => !have.has(f));
    if (lost.length) report.missingFacts.push({ id: base.id, facts: lost });
  }
  return report;
};

/**
 * Units whose text a user cannot reach: none of the unit's strings (8 characters or
 * more, or its short labels when it has nothing longer) appears in the crawled
 * interface text. A string split across elements still
 * counts when its first 24 characters appear.
 */
export const findUnreachableUnits = (units: ContentUnit[], uiTexts: string[]): string[] => {
  const corpus = uiTexts.join('\n');
  const seen = (s: string) => corpus.includes(s) || (s.length >= 24 && corpus.includes(s.slice(0, 24)));
  return units
    .filter(u => {
      const strings = u.text.split(' | ').map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
      const long = strings.filter(s => s.length >= 8);
      // A unit made only of short labels ("秒", "Torque") is judged on those labels.
      return !(long.length ? long : strings).some(seen);
    })
    .map(u => u.id);
};
