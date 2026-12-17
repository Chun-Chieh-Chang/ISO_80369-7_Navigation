import { describe, it, expect } from 'vitest';
import { STANDARD_CLAUSE_DETAILS } from './isoTopicsData';
import { CRITERION_SOURCES } from './criterionSources';
import { getClauseAcceptanceCriteria } from '../utils/i18nHelpers';

const cards = Object.values(STANDARD_CLAUSE_DETAILS) as any[];
/** Clause numbers written in a criterion, e.g. 6.1.3, H.4, E.5 (letters of sub-items excluded). */
const clauseTokens = (text: string): string[] => text.match(/\b(?:[A-M]\.\d+(?:\.\d+)*|6\.\d(?:\.\d)?)(?![\d.]*\d)\b/g) ?? [];
const NA_ZH = /^不適用/;
const NA_EN = /^Not applicable/;

describe('TC-CS Every acceptance criterion on a card traces to a clause of the standard', () => {
  it('TC-CS-SOURCE every card with criteria has one registry entry per criterion, in Chinese and English', () => {
    const bad = cards.flatMap(d => {
      const zh = getClauseAcceptanceCriteria(d, false);
      const en = getClauseAcceptanceCriteria(d, true);
      const src = CRITERION_SOURCES[d.id] ?? [];
      const problems: string[] = [];
      if (zh.length !== src.length) problems.push(`${d.id}: ${zh.length} criteria, ${src.length} sources`);
      if (en.length !== zh.length) problems.push(`${d.id}: ${zh.length} Chinese criteria, ${en.length} English`);
      return problems;
    });
    expect(bad).toEqual([]);
  });

  it('no source points at a card that does not exist', () => {
    Object.keys(CRITERION_SOURCES).forEach(id => expect(STANDARD_CLAUSE_DETAILS[id], id).toBeDefined());
  });

  it('TC-CS-REF every reference names an edition and a clause', () => {
    Object.entries(CRITERION_SOURCES).forEach(([id, list]) => list.forEach((s, i) => {
      expect(s.ref, `${id}[${i}]`).toMatch(/^ISO 80369-(7:2021|20:2024) \S/);
    }));
  });

  it('TC-CS-NA "not applicable" is declared in the registry and on screen, and only then', () => {
    const bad = cards.flatMap(d => (CRITERION_SOURCES[d.id] ?? []).flatMap((s, i) => {
      const zh = getClauseAcceptanceCriteria(d, false)[i] ?? '';
      const en = getClauseAcceptanceCriteria(d, true)[i] ?? '';
      const declared = s.kind === 'not-applicable';
      return declared !== NA_ZH.test(zh) || declared !== NA_EN.test(en) ? [`${d.id}[${i}] ${s.kind}: ${zh} | ${en}`] : [];
    }));
    expect(bad).toEqual([]);
  });

  it('TC-CS-REPORT report items say on screen that they do not decide pass or fail', () => {
    const bad = cards.flatMap(d => (CRITERION_SOURCES[d.id] ?? []).flatMap((s, i) => {
      if (s.kind !== 'report-item') return [];
      const zh = getClauseAcceptanceCriteria(d, false)[i];
      const en = getClauseAcceptanceCriteria(d, true)[i];
      return /非判定值/.test(zh) && /not an acceptance value|does not decide/i.test(en) ? [] : [`${d.id}[${i}]`];
    }));
    expect(bad).toEqual([]);
  });

  it('TC-CS-CITE a clause number written in a criterion appears in its source reference', () => {
    const bad = cards.flatMap(d => (CRITERION_SOURCES[d.id] ?? []).flatMap((s, i) =>
      [false, true].flatMap(isEn => {
        const text = getClauseAcceptanceCriteria(d, isEn)[i] ?? '';
        return clauseTokens(text).filter(tok => !s.ref.includes(tok)).map(tok => `${d.id}[${i}] ${isEn ? 'en' : 'zh'}: ${tok} not in "${s.ref}"`);
      })));
    expect(bad).toEqual([]);
  });
});
