import { describe, it, expect } from 'vitest';
import { STANDARD_CLAUSE_DETAILS } from '../data/isoTopicsData';
import { ANNEX_C_FIGURES } from '../data/isoData';
import {
  getClauseTestProcedureSteps,
  getClauseAcceptanceCriteria,
  getClauseCommonNonConformances,
  getFigureDescription,
  getFigureWorstCaseReason
} from './i18nHelpers';

const CJK = /[一-鿿]/;
// What the old dictionary fallback left behind: a sentence with its Chinese stripped out.
const STRIPPED = /^[\s,.，。；:：()（）0-9~–-]*$|^[A-Za-z0-9 ./()%°≤≥·-]{0,24}[。，；]/;

describe('TC-EN-COVERAGE English mode shows English', () => {
  const clauses = Object.entries(STANDARD_CLAUSE_DETAILS);

  it.each(clauses)('%s: steps, criteria and non-conformances are English', (_id, clause) => {
    const items = [
      ...getClauseTestProcedureSteps(clause, true),
      ...getClauseAcceptanceCriteria(clause, true),
      ...getClauseCommonNonConformances(clause, true)
    ];
    expect(items.filter(t => CJK.test(t))).toEqual([]);
    expect(items.filter(t => STRIPPED.test(t))).toEqual([]);
  });

  it('shows no Chinese in figure descriptions or worst-case reasons', () => {
    const bad = Object.entries(ANNEX_C_FIGURES).filter(([, f]) =>
      CJK.test(getFigureDescription(f, true)) || CJK.test(getFigureWorstCaseReason(f, true)));
    expect(bad.map(([id]) => id)).toEqual([]);
  });
});
