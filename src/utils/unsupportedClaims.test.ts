import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { STANDARD_CLAUSE_DETAILS } from '../data/isoTopicsData';
import { getClauseAcceptanceCriteria } from './i18nHelpers';

const walk = (dir: string): string[] => readdirSync(dir).flatMap(f => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

// Statements an audit found in the cards that the ISO texts do not contain.
const UNSUPPORTED: [RegExp, string][] = [
  [/工程觀察項目/, 'engineering observation presented as a criterion (ISO 80369-20 E.5 h only lists a report item)'],
  [/微觀銀紋/, 'crazing criterion is not in ISO 80369-20 Annex E / ISO 80369-7 6.3'],
  [/因負壓會使微裂紋閉合/, 'invented rationale for excluding 6.2'],
  [/退件率最高/, 'unsupported rejection-rate claim'],
  [/≥ ?1\.2 ?mm/, 'invented collar thickness'],
  [/n ≥ 30|n >= 30/, 'ISO 80369-7/-20 set no sample size'],
  [/實驗室需通過 ISO 17025|ISO 17025 (accredited|認證)|17025 accreditation is expected/, 'ISO 80369-20 requires no laboratory accreditation'],
  [/儀校具備國家標準追溯性|national standard traceability/, 'Clause 2 contains no calibration requirement'],
  [/FDA 與歐盟 MDR 已全面強制|FDA and EU MDR now mandate/, 'unverified regulatory claim'],
  [/FDA 510\(k\) 審查(重點|需|常要求)|FDA 510\(k\) reviews? (commonly )?require|Mandatory core test for FDA/, 'unverified regulator expectation presented as fact'],
  [/± ?0\.005 ?mm/, 'tolerance not in ISO 80369-7 Annex C'],
  [/ISO 原文規範：`Hardened Stainless Steel`/, 'Annex C.1 says corrosion-resistant rigid materials, not hardened stainless steel'],
  [/1°43'9"/, 'taper angle is listed as (3,44°) in Tables B.1/B.2'],
];

describe('TC-QS-CLAIMS no statement attributed to the standard that the ISO text does not contain', () => {
  const files = walk('src').filter(f => /\.(ts|tsx)$/.test(f) && !/\.test\./.test(f));

  it('no known unsupported statement remains in any source file', () => {
    const hits = files.flatMap(f => {
      const text = readFileSync(f, 'utf-8');
      return UNSUPPORTED.filter(([re]) => re.test(text)).map(([re, why]) => `${f}: ${re} - ${why}`);
    });
    expect(hits).toEqual([]);
  });

  it('acceptance criteria hold standard requirements only, in Chinese and English', () => {
    const bad: string[] = [];
    for (const [id, c] of Object.entries(STANDARD_CLAUSE_DETAILS) as [string, any][]) {
      for (const lang of [false, true]) {
        for (const crit of getClauseAcceptanceCriteria(c, lang)) {
          if (/【(工程|實務|建議)|engineering (practice|suggestion|observation)|in practice|recommended/i.test(crit)) bad.push(`${id} (${lang ? 'en' : 'zh'}): ${crit}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('6.3 stress cracking: one acceptance criterion (6.1.1), unusual features only as a report item', () => {
    const c = (STANDARD_CLAUSE_DETAILS as any)['iso7-6.3'];
    expect(c.acceptanceCriteriaZh).toHaveLength(1);
    expect(c.acceptanceCriteriaZh[0]).toContain('6.1.1');
    expect(c.testProcedureStepsZh.join(' ')).toContain('E.5 h)');
    expect(getClauseAcceptanceCriteria(c, true)).toHaveLength(1);
  });
});
