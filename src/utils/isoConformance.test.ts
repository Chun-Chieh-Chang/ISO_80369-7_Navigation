import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ISO_CLAUSES, ANNEX_C_FIGURES, ISO20_REPORT_ELEMENT_COUNTS, ISO20_MANDATORY_REPORT_ITEMS, ISO20_EDITION_NOTE } from '../data/isoData';
import { ISO_TOPICS, STANDARD_CLAUSE_DETAILS } from '../data/isoTopicsData';
import {
  getRequiredReferenceConnector,
  getPreAssemblySpec,
  formatClauseFixtureMatrix,
  formatPreAssembly,
  ISO7_CLAUSE_REFERENCE_CONNECTORS
} from './isoHelpers';
import { findTopicForClause, resolveTopicClauses, resolveDefaultClauseId, resolveMatrixRowTarget, ISO20_ROW_PREFIX } from '../hooks/useClauseDetailDrawer';
import { getClauseTitle, getClauseObjective, getClauseTestProcedureSteps, getClauseAcceptanceCriteria } from './i18nHelpers';
import { TestClauseId } from '../types';

/**
 * Facts transcribed from the standards themselves, kept here so a future data edit
 * that drifts from ISO 80369-7:2021 / ISO 80369-20:2024 fails the build.
 *
 * Sources:
 *   ISO 80369-7:2021,  Clause 6 and Annex C (figure captions C.1 - C.6)
 *   ISO 80369-20:2024, Clause 4 Table 1, Annexes B - K (X.2, X.4, X.5)
 */

describe('ISO 80369-7:2021 Clause 6 - quantitative requirements', () => {
  it('6.1 fluid leakage: 300-330 kPa; 15-20 s decay, 30-35 s falling drop', () => {
    const c = ISO_CLAUSES['6.1'];
    expect(c.holdTimeSec).toEqual({ min: 15, max: 35 });
    expect(c.passCriteria).toContain('300');
    expect(c.passCriteria).toContain('330');
    expect(c.passCriteria).toContain('0.005');
  });

  it('6.2 sub-atmospheric air leakage: 80.0-88.0 kPa over 15-20 s', () => {
    const c = ISO_CLAUSES['6.2'];
    expect(c.holdTimeSec).toEqual({ min: 15, max: 20 });
    expect(c.passCriteria).toContain('80.0');
    expect(c.passCriteria).toContain('88.0');
  });

  it('6.1 / 6.2 map to the correct ISO 80369-20 annexes and allow a greater pressure', () => {
    const c61 = ISO_CLAUSES['6.1'];
    const c62 = ISO_CLAUSES['6.2'];
    for (const text of [c61.passCriteria, c61.passCriteriaZh]) {
      expect(text).toContain('6.1.2');
      expect(text).toContain('Annex B');
      expect(text).toContain('6.1.3');
      expect(text).toContain('Annex C');
    }
    expect(c61.passCriteria).toContain('greater applied pressure may be used');
    expect(c61.passCriteriaZh).toContain('更高的施加壓力');
    expect(c62.passCriteria).toContain('Annex D');
    expect(c62.passCriteriaZh).toContain('Annex D');
    expect(c62.passCriteria).toContain('greater applied sub-atmospheric pressure may be used');
    expect(c62.passCriteriaZh).toContain('更高的負壓');
  });

  it('drawer clause details for 6.1 / 6.2 carry the same annex mapping and greater-pressure note', () => {
    const d61 = STANDARD_CLAUSE_DETAILS['iso7-6.1'];
    const d62 = STANDARD_CLAUSE_DETAILS['iso7-6.2'];
    const a61 = d61.acceptanceCriteriaZh.join('\n');
    const a62 = d62.acceptanceCriteriaZh.join('\n');
    expect(d61.objectiveZh).toContain('擇一');
    expect(a61).toContain('6.1.2');
    expect(a61).toContain('Annex B');
    expect(a61).toContain('6.1.3');
    expect(a61).toContain('Annex C');
    expect(a61).toContain('更高的施加壓力');
    expect(a62).toContain('Annex D');
    expect(a62).toContain('更高的負壓');
  });

  it('Clause 3 descriptions list only terms the standards actually define', () => {
    // ISO 80369-7:2021 Clause 3 defines 8 terms; ISO 80369-20:2024 Clause 3 defines only "type test".
    // "reference connector", "leakage rate", "test sample", "assembly" and "pre-assembly" are not defined terms.
    const undefinedTerms = /reference connector|leakage rate|test sample|pre-assembly|\bassembly\b/i;
    const d7 = STANDARD_CLAUSE_DETAILS['iso7-clause-3'];
    const d20 = STANDARD_CLAUSE_DETAILS['iso20-clause-3'];
    expect(d7.objectiveZh).not.toMatch(undefinedTerms);
    expect(d20.objectiveZh).not.toMatch(undefinedTerms);
    for (const term of ['auxiliary dimension', 'normal use', 'rated', 'rigid material', 'semi-rigid material']) {
      expect(d7.objectiveZh).toContain(term);
    }
    expect(d20.objectiveZh).toContain('type test');
  });

  it('6.1 keyPhysics distinguishes air (6.1.2) from water (6.1.3)', () => {
    expect(ISO_CLAUSES['6.1'].keyPhysicsZh).toContain('非氣密測試');
  });

  it('6.3 stress cracking: assembled for not less than 48 h', () => {
    expect(ISO_CLAUSES['6.3'].holdTimeSec.min).toBe(48 * 3600);
  });

  it('6.4 axial load: 23-25 N slip / 32-35 N lock, hold 10-15 s', () => {
    const c = ISO_CLAUSES['6.4'];
    expect(c.testForceN).toEqual({ min: 23, max: 35 });
    expect(c.holdTimeSec).toEqual({ min: 10, max: 15 });
  });

  it('6.5 unscrewing: 0.018-0.020 N.m for 10-15 s, Luer lock only', () => {
    const c = ISO_CLAUSES['6.5'];
    expect(c.testTorqueNm).toEqual({ min: 0.018, max: 0.020 });
    expect(c.holdTimeSec).toEqual({ min: 10, max: 15 });
    expect(c.applicableTypes).toEqual(['lock']);
  });

  it('6.6 overriding: 0.15-0.17 N.m for 5-10 s, Luer lock only', () => {
    const c = ISO_CLAUSES['6.6'];
    expect(c.testTorqueNm).toEqual({ min: 0.15, max: 0.17 });
    expect(c.holdTimeSec).toEqual({ min: 5, max: 10 });
    expect(c.applicableTypes).toEqual(['lock']);
  });
});

describe('ISO 80369-7:2021 Annex C - reference connector identities', () => {
  // Each entry is the figure caption, verbatim in meaning.
  const CAPTIONS: Record<string, { gender: string; type: string; clauses: TestClauseId[]; worstCase: boolean }> = {
    // C.1 Female reference Luer lock connector for testing male Luer connectors for
    //     leakage, separation from unscrewing, stress cracking and non-interconnectable
    'C.1': { gender: 'female', type: 'lock', clauses: ['6.1', '6.2', '6.3', '6.5'], worstCase: false },
    // C.2 Male reference Luer slip connector for testing female Luer connectors for
    //     leakage, separation from axial load, stress cracking and non-interconnectable
    'C.2': { gender: 'male', type: 'slip', clauses: ['6.1', '6.2', '6.3', '6.4'], worstCase: false },
    // C.3 Female reference Luer lock connector for testing male Luer lock connector for
    //     separation from axial load and resistance to overriding
    'C.3': { gender: 'female', type: 'lock', clauses: ['6.4', '6.6'], worstCase: true },
    // C.4 Male reference Luer lock connector for testing female Luer connectors for
    //     leakage, separation from unscrewing, stress cracking and non-interconnectable
    'C.4': { gender: 'male', type: 'lock', clauses: ['6.1', '6.2', '6.3', '6.5'], worstCase: false },
    // C.5 Female reference Luer slip connector for testing male Luer connectors for
    //     leakage, separation from axial load, stress cracking and non-interconnectable
    'C.5': { gender: 'female', type: 'slip', clauses: ['6.1', '6.2', '6.3', '6.4'], worstCase: false },
    // C.6 Male reference connector for testing female Luer lock connector for
    //     separation from axial load and resistance to overriding
    'C.6': { gender: 'male', type: 'lock', clauses: ['6.4', '6.6'], worstCase: true }
  };

  Object.entries(CAPTIONS).forEach(([id, expected]) => {
    it(`Fig.${id} matches its Annex C caption`, () => {
      const fig = ANNEX_C_FIGURES[id];
      expect(fig, `${id} missing`).toBeDefined();
      expect(fig.gender).toBe(expected.gender);
      expect(fig.type).toBe(expected.type);
      expect([...fig.intendedClauses].sort()).toEqual([...expected.clauses].sort());
      expect(fig.isWorstCase).toBe(expected.worstCase);
    });
  });

  it('Fig.C.1 nominal lug 3,50 mm and Fig.C.3 worst-case lug 2,71 mm', () => {
    expect(ANNEX_C_FIGURES['C.1'].tabWidthMm).toBe(3.5);
    expect(ANNEX_C_FIGURES['C.3'].tabWidthMm).toBe(2.71);
  });
});

describe('Reference connector resolution', () => {
  it('never returns a figure outside the set the clause permits', () => {
    (Object.keys(ISO7_CLAUSE_REFERENCE_CONNECTORS) as TestClauseId[]).forEach(clauseId => {
      const permitted = ISO7_CLAUSE_REFERENCE_CONNECTORS[clauseId];
      (['male', 'female'] as const).forEach(gender => {
        (['lock', 'slip'] as const).forEach(type => {
          const fig = getRequiredReferenceConnector(clauseId, gender, type);
          if (fig) expect(permitted, `${clauseId} ${gender} ${type} -> ${fig.id}`).toContain(fig.id);
        });
      });
    });
  });

  it('pairs the device under test with an opposite-gender reference connector', () => {
    (Object.keys(ISO7_CLAUSE_REFERENCE_CONNECTORS) as TestClauseId[]).forEach(clauseId => {
      (['male', 'female'] as const).forEach(gender => {
        (['lock', 'slip'] as const).forEach(type => {
          const fig = getRequiredReferenceConnector(clauseId, gender, type);
          if (fig) expect(fig.gender).not.toBe(gender);
        });
      });
    });
  });

  it('resolves the documented worst-case pairings for 6.4 and 6.6', () => {
    expect(getRequiredReferenceConnector('6.4', 'male', 'lock')?.id).toBe('C.3');
    expect(getRequiredReferenceConnector('6.4', 'female', 'lock')?.id).toBe('C.6');
    expect(getRequiredReferenceConnector('6.4', 'male', 'slip')?.id).toBe('C.5');
    expect(getRequiredReferenceConnector('6.4', 'female', 'slip')?.id).toBe('C.2');
    expect(getRequiredReferenceConnector('6.6', 'male', 'lock')?.id).toBe('C.3');
    expect(getRequiredReferenceConnector('6.6', 'female', 'lock')?.id).toBe('C.6');
  });

  it('resolves the nominal pairings for 6.1 / 6.2 / 6.3 / 6.5', () => {
    (['6.1', '6.2', '6.3'] as TestClauseId[]).forEach(id => {
      expect(getRequiredReferenceConnector(id, 'male', 'lock')?.id).toBe('C.1');
      expect(getRequiredReferenceConnector(id, 'female', 'lock')?.id).toBe('C.4');
      expect(getRequiredReferenceConnector(id, 'male', 'slip')?.id).toBe('C.5');
      expect(getRequiredReferenceConnector(id, 'female', 'slip')?.id).toBe('C.2');
    });
    expect(getRequiredReferenceConnector('6.5', 'male', 'lock')?.id).toBe('C.1');
    expect(getRequiredReferenceConnector('6.5', 'female', 'lock')?.id).toBe('C.4');
  });

  it('returns nothing for lock-only clauses asked about a slip connector', () => {
    expect(getRequiredReferenceConnector('6.5', 'male', 'slip')).toBeUndefined();
    expect(getRequiredReferenceConnector('6.5', 'female', 'slip')).toBeUndefined();
    expect(getRequiredReferenceConnector('6.6', 'male', 'slip')).toBeUndefined();
    expect(getRequiredReferenceConnector('6.6', 'female', 'slip')).toBeUndefined();
  });

  it('marks 6.5 and 6.6 fixture summaries as lock only', () => {
    expect(formatClauseFixtureMatrix('6.5', true)).toContain('Lock only');
    expect(formatClauseFixtureMatrix('6.6', true)).toContain('Lock only');
    expect(formatClauseFixtureMatrix('6.4', true)).not.toContain('Lock only');
  });
});

describe('ISO 80369-20 annexes cited by ISO 80369-7:2021 Clause 6', () => {
  // "Check conformance by applying the tests of ISO 80369-20:2015, Annex X" - Annex I and K are never cited.
  const CITED: Record<string, string[]> = {
    '6.1': ['Annex B', 'Annex C'],
    '6.2': ['Annex D'],
    '6.3': ['Annex E'],
    '6.4': ['Annex F'],
    '6.5': ['Annex G'],
    '6.6': ['Annex H']
  };

  it('a topic dedicated to one performance clause links only the annex that clause cites', () => {
    Object.entries(CITED).forEach(([clause, annexes]) => {
      const topic = findTopicForClause(clause);
      expect(topic?.relatedISO7Clauses, clause).toEqual([clause]);
      expect([...(topic?.relatedISO20Annexes ?? [])].sort(), `topic ${topic?.id}`).toEqual([...annexes].sort());
    });
  });

  it('Annex I and Annex K are marked as not required by ISO 80369-7:2021', () => {
    for (const id of ['iso20-annex-i', 'iso20-annex-k']) {
      const d = STANDARD_CLAUSE_DETAILS[id];
      expect(d.titleZh, id).toContain('非 ISO 80369-7:2021 要求');
      expect(getClauseTitle(d, true), id).toContain('not required by ISO 80369-7:2021');
    }
  });

  it('6.2 English text never offers Annex K as a conformance method', () => {
    const d = STANDARD_CLAUSE_DETAILS['iso7-6.2'];
    [...getClauseTestProcedureSteps(d, true), ...getClauseAcceptanceCriteria(d, true)]
      .filter(line => line.includes('Annex K'))
      .forEach(line => expect(line).toContain('not cited'));
  });

  it('ISO 80369-20 Annex A is the rationale annex, not a dimensional method, and Clause 5 cites no ISO 80369-20 annex', () => {
    const a = STANDARD_CLAUSE_DETAILS['iso20-annex-a'];
    expect(a.titleZh).toContain('原理與指引');
    expect(getClauseTitle(a, true)).toContain('Rationale and Guidance');
    expect(ISO_TOPICS.find(t => t.id === 'dimensional-taper')?.relatedISO20Annexes).toEqual([]);
  });

  it('6.3 is judged by the 6.1.1 leakage test only, in both languages', () => {
    const d = STANDARD_CLAUSE_DETAILS['iso7-6.3'];
    const en = [...getClauseTestProcedureSteps(d, true), ...getClauseAcceptanceCriteria(d, true), getClauseObjective(d, true)].join('\n');
    expect(en).toContain('6.1.1');
    expect(en).not.toMatch(/optical magnification|examine .* for micro-cracks|No evidence of stress cracking/i);
  });
});

describe('Topic cards list the same reference connectors as the clause matrix', () => {
  const performanceClauses = Object.keys(ISO7_CLAUSE_REFERENCE_CONNECTORS);

  it('a topic citing only Clause 6 performance clauses lists exactly their Annex C figures', () => {
    ISO_TOPICS
      .filter(topic => topic.relatedISO7Clauses.length > 0 && topic.relatedISO7Clauses.every(c => performanceClauses.includes(c)))
      .forEach(topic => {
        const expected = new Set(topic.relatedISO7Clauses.flatMap(c => ISO7_CLAUSE_REFERENCE_CONNECTORS[c as TestClauseId]));
        expect([...topic.relatedRefConnectors].sort(), `topic ${topic.id}`).toEqual([...expected].sort());
      });
  });

  it('6.3 stress cracking covers slip connectors too (Figures C.1, C.2, C.4 and C.5)', () => {
    const topic = ISO_TOPICS.find(t => t.id === 'stress-cracking');
    expect([...(topic?.relatedRefConnectors ?? [])].sort()).toEqual(['C.1', 'C.2', 'C.4', 'C.5']);
  });

  it('Clauses 1-3 and Clause 5 cite no Annex C reference connector', () => {
    ['dimensional-taper', 'scope-normative-terms'].forEach(id => {
      expect(ISO_TOPICS.find(t => t.id === id)?.relatedRefConnectors, `topic ${id}`).toEqual([]);
    });
  });

  it('Clause 4.1 non-interconnectable evaluation uses Figures C.1, C.2, C.4 and C.5', () => {
    const topic = ISO_TOPICS.find(t => t.id === 'non-interchangeability');
    expect([...(topic?.relatedRefConnectors ?? [])].sort()).toEqual(['C.1', 'C.2', 'C.4', 'C.5']);
  });
});

describe('ISO 80369-20:2024 X.4 - pre-assembly differs by connector style', () => {
  it('lock: collar torque 0,08-0,12 N.m then 26,5-27,5 N, hold 5-6 s', () => {
    const p = getPreAssemblySpec('lock');
    expect(p.torqueNm).toEqual({ min: 0.08, max: 0.12 });
    expect(p.axialForceN).toEqual({ min: 26.5, max: 27.5 });
    expect(p.holdSec).toEqual({ min: 5, max: 6 });
    expect(p.maxRotationDeg).toBeUndefined();
  });

  it('slip: axial force first, torque not exceeding 0,10 N.m, rotation not exceeding 90 degrees', () => {
    const p = getPreAssemblySpec('slip');
    expect(p.torqueNm.max).toBe(0.10);
    expect(p.torqueNm.min).toBeUndefined();
    expect(p.axialForceN).toEqual({ min: 26.5, max: 27.5 });
    expect(p.maxRotationDeg).toBe(90);
  });
});

describe('ISO 80369-20:2024 X.5 - test report elements are not uniform', () => {
  it('records the per-annex counts read from the standard', () => {
    const byAnnex = Object.fromEntries(ISO20_REPORT_ELEMENT_COUNTS.map(a => [a.annex, a.count]));
    expect(byAnnex).toEqual({ B: 14, C: 12, D: 13, E: 12, F: 10, G: 11, H: 12, I: 11, K: 13 });
  });

  it('the shipped checklist is Annex B.5, whose 14 items run a) to n)', () => {
    expect(ISO20_MANDATORY_REPORT_ITEMS).toHaveLength(14);
    expect(ISO20_MANDATORY_REPORT_ITEMS[0].id).toBe('a');
    expect(ISO20_MANDATORY_REPORT_ITEMS[13].id).toBe('n');
    // Annex B is leakage by pressure decay; falling-drop liquid leakage is Annex C.
    expect(ISO20_MANDATORY_REPORT_ITEMS[0].exampleValueEn).toContain('pressure decay');
    expect(ISO20_MANDATORY_REPORT_ITEMS[0].exampleValueEn).not.toMatch(/positive pressure liquid/i);
  });
});

describe('ISO 80369-7:2021 clause numbering', () => {
  it('has no Clause 5 subclauses - Clause 5 is not subdivided', () => {
    ISO_TOPICS.forEach(topic => {
      topic.relatedISO7Clauses.forEach(c => {
        expect(c, `topic ${topic.id} cites a non-existent clause`).not.toMatch(/^Clause 5\.\d/);
      });
    });
  });

  it('every clause a topic cites resolves to a real clause record', () => {
    ISO_TOPICS.forEach(topic => {
      expect(resolveTopicClauses(topic).length, `topic ${topic.id}`).toBeGreaterThan(0);
      const fallbackOnly = resolveTopicClauses(topic).every(c => c.id.startsWith('topic-'));
      expect(fallbackOnly, `topic ${topic.id} resolves only to a synthesized clause`).toBe(false);
    });
  });
});

describe('Comparison matrix -> detail drawer bridge', () => {
  const MATRIX_ROW_IDS = [
    'Clause 1', 'Clause 2', 'Clause 3', 'Clause 4', 'Clause 5',
    '6.1', '6.2', '6.3', '6.4', '6.5', '6.6', 'Annex C'
  ];

  it('every performance clause row resolves to an owning topic', () => {
    MATRIX_ROW_IDS.forEach(id => {
      expect(findTopicForClause(id), `no topic owns matrix row "${id}"`).toBeDefined();
    });
  });

  it('prefers the dedicated topic over a cross-cutting one', () => {
    // 6.1 is listed by fluid-leakage, pre-assembly and the statistical-analysis topic.
    expect(findTopicForClause('6.1')?.id).toBe('fluid-leakage');
    expect(findTopicForClause('6.4')?.id).toBe('axial-separation');
    expect(findTopicForClause('6.6')?.id).toBe('overriding-torque');
  });

  it('lands on a clause tab that exists in the drawer', () => {
    MATRIX_ROW_IDS.forEach(id => {
      const topic = findTopicForClause(id);
      if (!topic) return;
      const target = STANDARD_CLAUSE_DETAILS[`iso7-${id.toLowerCase().replace(/\s+/g, '-')}`]
        ? `iso7-${id.toLowerCase().replace(/\s+/g, '-')}`
        : undefined;
      const active = resolveDefaultClauseId(topic, target);
      expect(active, `matrix row "${id}" opens the drawer with no active clause`).toBeTruthy();
      const tabs = resolveTopicClauses(topic).map(c => c.id);
      expect(tabs, `matrix row "${id}" active tab not among drawer tabs`).toContain(active);
    });
  });
});

describe('No surface presents the lock-only pre-assembly as universal', () => {
  // ISO 80369-20:2024 X.4 b) defines a slip branch in every annex except G and H.
  const LOCK_ONLY = new Set(['iso7-6.5', 'iso7-6.6', 'iso20-annex-g', 'iso20-annex-h']);

  it('every dual-type clause record states both assembly branches', () => {
    Object.entries(STANDARD_CLAUSE_DETAILS).forEach(([key, clause]) => {
      if (LOCK_ONLY.has(key)) return;
      const torque = clause.preAssembly?.assemblyTorqueNm;
      if (!torque) return;
      expect(torque, `${key} states only the locking torque`).toMatch(/Slip|滑動/);
    });
  });

  it('lock-only clauses keep the locking sequence alone', () => {
    ['iso7-6.5', 'iso20-annex-h'].forEach(key => {
      const torque = STANDARD_CLAUSE_DETAILS[key]?.preAssembly?.assemblyTorqueNm;
      if (torque) expect(torque, `${key}`).not.toMatch(/Slip|滑動/);
    });
  });

  it('the slip sequence caps torque at 0,10 N.m and rotation at 90 degrees', () => {
    const zh = formatPreAssembly('slip', false);
    const en = formatPreAssembly('slip', true);
    expect(zh).toContain('0.10');
    expect(zh).toContain('90');
    expect(en).toContain('0.10');
    expect(en).toContain('90');
    // The slip branch must not quote the locking collar torque.
    expect(zh).not.toContain('0.08');
    expect(en).not.toContain('0.08');
  });

  it('the lock sequence applies collar torque before axial force', () => {
    const en = formatPreAssembly('lock', true);
    expect(en.indexOf('Collar torque')).toBeLessThan(en.indexOf('axial force'));
    const enSlip = formatPreAssembly('slip', true);
    expect(enSlip.indexOf('Axial force')).toBeLessThan(enSlip.indexOf('rotate'));
  });
});

describe('ISO 80369-20:2024 annex coverage A - M', () => {
  // Annex titles as printed in the table of contents of ISO 80369-20:2024.
  const ANNEX_TITLES: Record<string, string> = {
    A: 'Rationale and guidance',
    B: 'Leakage by pressure decay test method',
    C: 'Falling drop positive-pressure liquid leakage test method',
    D: 'Subatmospheric-pressure air leakage test method',
    E: 'Stress cracking test method',
    F: 'Resistance to separation from axial load test method',
    G: 'Resistance to separation from unscrewing test method',
    H: 'Resistance to overriding test method',
    I: 'Disconnection by unscrewing test method',
    J: 'Modification of the test methods to generate variable data for statistical analysis',
    K: 'Air leakage during aspiration test method',
    L: 'Reference to the IMDRF essential principles',
    M: 'Alphabetized index of defined terms'
  };
  const LETTERS = Object.keys(ANNEX_TITLES);

  it('every annex A - M has a clause record whose English title carries the ISO title verbatim', () => {
    expect(LETTERS).toHaveLength(13);
    LETTERS.forEach(letter => {
      const d = STANDARD_CLAUSE_DETAILS[`iso20-annex-${letter.toLowerCase()}`];
      expect(d, `Annex ${letter} missing`).toBeDefined();
      expect(d.clauseNumber).toBe(`Annex ${letter}`);
      expect(d.standard).toBe('ISO 80369-20:2024');
      expect(getClauseTitle(d, true).toLowerCase(), `Annex ${letter}`).toContain(ANNEX_TITLES[letter].toLowerCase());
    });
  });

  it('every clause 1 - 4 and annex A - M opens from at least one topic in the drawer', () => {
    const reachable = new Set(ISO_TOPICS.flatMap(t => resolveTopicClauses(t).map(c => c.id)));
    ['1', '2', '3', '4'].forEach(n => expect(reachable, `Clause ${n}`).toContain(`iso20-clause-${n}`));
    LETTERS.forEach(letter => expect(reachable, `Annex ${letter}`).toContain(`iso20-annex-${letter.toLowerCase()}`));
  });

  it('comparison-matrix rows for annexes ISO 80369-7 does not cite open their own annex tab', () => {
    ['I', 'J', 'K', 'L', 'M'].forEach(letter => {
      const rowId = `${ISO20_ROW_PREFIX}Annex ${letter}`;
      const topic = findTopicForClause(rowId);
      expect(topic, rowId).toBeDefined();
      const target = resolveMatrixRowTarget(rowId);
      expect(target, rowId).toBe(`iso20-annex-${letter.toLowerCase()}`);
      expect(resolveTopicClauses(topic!).map(c => c.id), rowId).toContain(target);
    });
  });

  it('Annex L maps essential principles 5.3.3, 5.5.1 and 5.5.5 to Clause 4 and Annexes B to K', () => {
    const steps = getClauseTestProcedureSteps(STANDARD_CLAUSE_DETAILS['iso20-annex-l'], true);
    expect(steps).toHaveLength(3);
    ['5.3.3', '5.5.1', '5.5.5'].forEach((ep, i) => {
      expect(steps[i].startsWith(ep)).toBe(true);
      expect(steps[i]).toContain('Clause 4, Annexes B to K');
      expect(steps[i]).toContain('partially covered');
    });
  });

  it('Annex M lists the 13 defined terms with their sources', () => {
    const text = getClauseTestProcedureSteps(STANDARD_CLAUSE_DETAILS['iso20-annex-m'], true).join('\n');
    [
      'accessory 3.1', 'application 3.2', 'cone 3.3', 'connection 3.4', 'connector 3.5', 'small-bore 3.17',
      'socket 3.18', 'test method 3.19', 'manufacturer 3.9', 'medical device 3.10', 'procedure 3.13',
      'risk 3.18', 'type test 3.1'
    ].forEach(term => expect(text).toContain(term));
  });

  it('the edition note names Annex K as the only new test method', () => {
    for (const note of [ISO20_EDITION_NOTE.noteEn, ISO20_EDITION_NOTE.noteZh]) {
      expect(note).toContain('Annex K');
      expect(note).not.toMatch(/Annex(es)? I\s*[,/、]|Annex I \/ J|I, J and K/);
    }
    expect(ISO20_EDITION_NOTE.noteEn).toContain('Annexes B and D were technically revised');
  });
});

describe('No source text misstates ISO 80369-20 annexes', () => {
  const SRC = join(__dirname, '..');
  const files: string[] = [];
  const walk = (dir: string) => readdirSync(dir).forEach(name => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (/\.(ts|tsx)$/.test(name) && !/\.test\.ts$/.test(name)) files.push(full);
  });
  walk(SRC);

  const BANNED: Array<[RegExp, string]> = [
    [/修訂歷史|Revision History/, 'ISO 80369-20 has no revision-history annex'],
    [/General Apparatus Section 4|General (Test )?Procedure'/, 'ISO 80369-20 has no general apparatus/procedure clause'],
    [/\(Annex J\)/, 'Annex J is the statistical annex, not the assembly step'],
    [/Fig(ure)?\.? ?J\.1/, 'ISO 80369-20 Annex J has no figure'],
    [/Annex I(?![\s/]*K)(?:(?!Annex)[^\n]){0,40}(2024 ?(版)?新增|new in 2024|added in the 2024)|2024 ?(版)?新增 ?Annex I|2024 adds Annex I/, 'Annex I is not new in 2024'],
    [/測試要求矩陣|Summary of Testing Requirements|性能測試要求總覽/, 'ISO 80369-7 Annex E is the usability requirements summary'],
    // Procedure numbers that appear in neither ISO 80369-7:2021 nor ISO 80369-20:2024.
    [/rad\/s|\d\s*rpm|3\.0 ?± ?0\.5/, 'the standards set no rotation speed or loading rate for G / H'],
    [/(建議|recommended|Recommended)\s*23|23 ?(±|\+\/-) ?2 ?(°C|deg)|23°C 空氣|at 23°C/, 'Annex E allows 15-30 °C; it recommends no 23 °C'],
    [/目標 0\.16|[Tt]arget 0\.16/, 'ISO 80369-7 6.6 sets 0.15-0.17 N·m with no target value'],
    [/(≤|<=|not exceeding) ?10 N\/s/, 'Annex F.4 b) loads at approximately 10 N/s, not "at most"'],
    [/0\.001 N·m/, 'no torque resolution is specified'],
    [/\b50 N\b/, 'neither standard text available here specifies a 50 N mating force'],
    [/驟降 ?> ?30%|刮屑沾黏/, 'Annex H.4 d) judges overriding and cocking only']
  ];

  it('scans every non-test source file', () => {
    expect(files.length).toBeGreaterThan(10);
    files.forEach(file => {
      const text = readFileSync(file, 'utf-8');
      BANNED.forEach(([re, why]) => expect(re.test(text), `${file}: ${why}`).toBe(false));
    });
  });
});

describe('ISO 80369-20:2024 Annex B - H cards carry the values of ISO 80369-7:2021 Clause 6', () => {
  const card = (k: string) => STANDARD_CLAUSE_DETAILS[`iso20-annex-${k}`];
  // Annex letter -> [quantitative field, expected value] from ISO 80369-7:2021 6.1 - 6.6.
  const VALUES: Array<[string, string, string]> = [
    ['b', 'testPressureKpa', '300 - 330 kPa'], ['b', 'holdTimeSec', '15 - 20'],
    ['c', 'testPressureKpa', '300 - 330 kPa'], ['c', 'holdTimeSec', '30 - 35'],
    ['d', 'testPressureKpa', '80.0 - 88.0 kPa'], ['d', 'holdTimeSec', '15 - 20'],
    ['e', 'holdTimeHours', '≥ 48'],
    ['f', 'testForceN', '32 N - 35 N (Lock) / 23 N - 25 N (Slip)'], ['f', 'holdTimeSec', '10 - 15'],
    ['g', 'testTorqueNm', '0.018 - 0.020 N·m'], ['g', 'holdTimeSec', '10 - 15'],
    ['h', 'testTorqueNm', '0.15 - 0.17 N·m'], ['h', 'holdTimeSec', '5 - 10']
  ];

  it('quantitative conditions match ISO 80369-7:2021 Clause 6', () => {
    VALUES.forEach(([k, field, value]) => expect(card(k).quantitativeConditions[field], `Annex ${k} ${field}`).toContain(value));
  });

  it('every card cites its own X.4 procedure, preconditioning X.2.1 and has English steps and criteria', () => {
    ['b', 'c', 'd', 'e', 'f', 'g', 'h'].forEach(k => {
      const L = k.toUpperCase();
      const d = card(k);
      const zh = d.testProcedureStepsZh.join('\n');
      expect(zh, L).toContain(`${L}.4`);
      expect(zh, L).toContain(`${L}.2.1`);
      expect(zh, L).toContain('(20 ± 5)°C');
      expect(d.testProcedureStepsEn?.length, L).toBe(d.testProcedureStepsZh.length);
      expect(d.acceptanceCriteriaEn?.length, L).toBe(d.acceptanceCriteriaZh.length);
    });
  });

  it('Annexes B and D judge by pressure change and do not equate it with the 0.005 Pa·m³/s leakage rate', () => {
    ['b', 'd'].forEach(k => {
      const zh = card(k).acceptanceCriteriaZh.join('\n');
      expect(zh).toContain('壓力變化絕對值');
      expect(zh).not.toMatch(/對應 ≤ 0\.005|換算之洩漏率/);
    });
  });

  it('Annex F loads at approximately 10 N/s and Annex H judges overriding and cocking (H.4 d)', () => {
    expect(card('f').testProcedureStepsZh.join('\n')).toContain('約 10 N/s');
    const h = card('h').acceptanceCriteriaZh.join('\n');
    expect(h).toContain('H.4 d');
    expect(h).toContain('歪斜');
    expect(card('h').quantitativeConditions.testTorqueNm).toBe('0.15 - 0.17 N·m');
  });
});

describe('ISO 80369-7:2021 Annex D is the Table D.1 assessment, not a test method', () => {
  const d = STANDARD_CLAUSE_DETAILS['iso7-annex-d'];

  it('carries the original title and no test force', () => {
    expect(d.titleEn).toContain('Assessment of Medical Devices and Their Attributes with Connections');
    expect(d.type).toBe('general_principle');
    expect(d.quantitativeConditions).toEqual({});
  });

  it('lists the 10 Table D.1 connections and the 0 to 1 200 ml/min flowrate range', () => {
    const en = getClauseTestProcedureSteps(d, true).join('\n');
    ['syringe', 'needle', 'IV tubing set', 'IV tubing set port', 'retention mechanism', 'IV catheter',
      'IV catheter port', 'stopcock', 'adaptor', 'medication compounding adaptor'].forEach(c => expect(en).toContain(c));
    expect(en).toContain('0 to 1 200 ml/min');
  });
});

describe('ISO 80369-7:2021 coverage: Clauses 1 - 6 and Annexes A - J', () => {
  // Annex titles as printed in the table of contents of ISO 80369-7:2021.
  const ANNEX_TITLES: Record<string, string> = {
    A: 'Rationale and guidance',
    B: 'Luer connectors',
    C: 'Reference connectors',
    D: 'Assessment of medical devices and their attributes with connections within this application',
    E: 'Summary of the usability requirements for Luer connectors',
    F: 'Summary of Luer connector design requirements for intravascular or hypodermic applications',
    G: 'Summary of assessment of the design of the Luer connector for intravascular or hypodermic applications',
    H: 'Reference to the essential principles',
    I: 'Reference to the general safety and performance requirements',
    J: 'Alphabetized index of defined terms'
  };
  const LETTERS = Object.keys(ANNEX_TITLES);
  const CLAUSE_KEYS = ['clause-1', 'clause-2', 'clause-3', 'clause-4', 'clause-5', '6.1', '6.2', '6.3', '6.4', '6.5', '6.6'];
  const reachable = () => new Set(ISO_TOPICS.flatMap(t => resolveTopicClauses(t).map(c => c.id)));

  it('every clause 1 - 6.6 and annex A - J has a record that opens from a topic', () => {
    expect(LETTERS).toHaveLength(10);
    const ids = reachable();
    CLAUSE_KEYS.forEach(k => {
      expect(STANDARD_CLAUSE_DETAILS[`iso7-${k}`], k).toBeDefined();
      expect(ids, k).toContain(`iso7-${k}`);
    });
    LETTERS.forEach(letter => {
      const d = STANDARD_CLAUSE_DETAILS[`iso7-annex-${letter.toLowerCase()}`];
      expect(d, `Annex ${letter} missing`).toBeDefined();
      expect(d.standard).toBe('ISO 80369-7:2021');
      expect(getClauseTitle(d, true).toLowerCase(), `Annex ${letter}`).toContain(ANNEX_TITLES[letter].toLowerCase());
      expect(ids, `Annex ${letter}`).toContain(d.id);
    });
  });

  it('comparison-matrix rows for annexes F - J open their own annex tab', () => {
    ['F', 'G', 'H', 'I', 'J'].forEach(letter => {
      const rowId = `Annex ${letter}`;
      const topic = findTopicForClause(rowId);
      expect(topic, rowId).toBeDefined();
      expect(resolveMatrixRowTarget(rowId), rowId).toBe(`iso7-annex-${letter.toLowerCase()}`);
      expect(resolveTopicClauses(topic!).map(c => c.id), rowId).toContain(`iso7-annex-${letter.toLowerCase()}`);
    });
  });

  it('English text of annexes D - J and Clause 4 carries no untranslated Chinese', () => {
    ['annex-d', 'annex-e', 'annex-f', 'annex-g', 'annex-h', 'annex-i', 'annex-j', 'clause-4'].forEach(k => {
      const d = STANDARD_CLAUSE_DETAILS[`iso7-${k}`];
      const en = [getClauseTitle(d, true), getClauseObjective(d, true), ...getClauseTestProcedureSteps(d, true), ...getClauseAcceptanceCriteria(d, true)].join('\n');
      expect(en, k).not.toMatch(/[\u4e00-\u9fff]/);
    });
  });

  it('Clause 4 cites type tests (4.2) and the Table G.1 misconnection; Clause 5 covers Figures B.1 - B.8', () => {
    const c4 = getClauseTestProcedureSteps(STANDARD_CLAUSE_DETAILS['iso7-clause-4'], true).join('\n');
    expect(c4).toContain('4.2: conformance with this document is determined by type tests');
    expect(getClauseAcceptanceCriteria(STANDARD_CLAUSE_DETAILS['iso7-clause-4'], true).join('\n')).toContain('Table G.1');
    expect(STANDARD_CLAUSE_DETAILS['iso7-clause-5'].acceptanceCriteriaZh.join('\n')).toContain('B.1~B.8');
  });

  it('Annex F carries the Table F.1 values and Annex J the 31 terms', () => {
    const f = getClauseTestProcedureSteps(STANDARD_CLAUSE_DETAILS['iso7-annex-f'], true).join('\n');
    ['300 kPa', '80 kPa', '0 to 1 200 ml/min', '0 to 2.9 mm', '−40 °C to 60 °C', '23 N (Luer slip)', '32 N (Luer lock)', '> 3 433 MPa', '700 MPa < modulus < 3 433 MPa', 'N1 male misconnection possible; see G.2.2']
      .forEach(v => expect(f).toContain(v));
    const j = getClauseTestProcedureSteps(STANDARD_CLAUSE_DETAILS['iso7-annex-j'], true).join('\n');
    expect((j.match(/\b\d\.\d{1,2}\b/g) ?? []).length).toBe(31);
  });
});

describe('Every clause record is reachable', () => {
  it('no STANDARD_CLAUSE_DETAILS entry is orphaned from the topic drawer', () => {
    const ids = new Set(ISO_TOPICS.flatMap(t => resolveTopicClauses(t).map(c => c.id)));
    expect(Object.keys(STANDARD_CLAUSE_DETAILS).filter(k => !ids.has(k))).toEqual([]);
  });
});
