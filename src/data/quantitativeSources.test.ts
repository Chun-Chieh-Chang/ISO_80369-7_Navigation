import { describe, it, expect } from 'vitest';
import { STANDARD_CLAUSE_DETAILS } from './isoTopicsData';
import { QUANTITATIVE_SOURCES, getQuantSource } from './quantitativeSources';
import { translateQuantitativeCondition } from '../utils/i18nHelpers';

const cards = Object.values(STANDARD_CLAUSE_DETAILS);
/** The drawer shows the assembly torque / force / hold cells whenever pre-assembly applies. */
const showsAssembly = (id: string) => {
  const s = STANDARD_CLAUSE_DETAILS[id].preAssembly?.status;
  return s === 'standard_lock' || s === 'slip' || s === 'custom' || s === undefined;
};

describe('Every displayed quantitative value traces to its source', () => {
  it('TC-QS-SOURCE every quantitative condition on every card has a source and a kind', () => {
    const missing = cards.flatMap(d =>
      Object.entries(d.quantitativeConditions).filter(([, v]) => v).map(([k]) => `${d.id}.${k}`)
    ).filter(path => {
      const [id, key] = [path.slice(0, path.lastIndexOf('.')), path.slice(path.lastIndexOf('.') + 1)];
      return !getQuantSource(id, key);
    });
    expect(missing).toEqual([]);
  });

  it('cards that show the assembly cells have a source for them', () => {
    const missing = cards
      .filter(d => showsAssembly(d.id) && (d.preAssembly?.assemblyTorqueNm || d.quantitativeConditions.assemblyTorqueNm))
      .filter(d => !getQuantSource(d.id, 'assemblyTorqueNm'))
      .map(d => d.id);
    expect(missing).toEqual([]);
  });

  it('no source points at a card or field that does not exist', () => {
    Object.entries(QUANTITATIVE_SOURCES).forEach(([id, fields]) => {
      const d = STANDARD_CLAUSE_DETAILS[id];
      expect(d, id).toBeDefined();
      Object.keys(fields).forEach(key => {
        const shown = d.quantitativeConditions[key] || (key.startsWith('assembly') && d.preAssembly?.[key as 'assemblyTorqueNm']);
        expect(shown, `${id}.${key}`).toBeTruthy();
      });
    });
  });

  it('TC-QS-NOTSPEC every reference names an edition and a clause; "not specified" values say so on screen', () => {
    Object.entries(QUANTITATIVE_SOURCES).forEach(([id, fields]) => Object.entries(fields).forEach(([key, src]) => {
      expect(src.ref, `${id}.${key}`).toMatch(/^ISO 80369-(7:2021|20:2024) \S/);
      if (src.kind === 'not-specified') {
        expect(STANDARD_CLAUSE_DETAILS[id].quantitativeConditions[key], `${id}.${key}`).toMatch(/未規定|依應用標準/);
      }
    }));
  });

  it('dimension cards carry no measuring temperature the standard does not state', () => {
    ['iso7-clause-5', 'iso7-annex-b', 'iso7-annex-c'].forEach(id => {
      expect(STANDARD_CLAUSE_DETAILS[id].quantitativeConditions.temperatureC).toContain('標準未規定');
      expect(getQuantSource(id, 'temperatureC')?.kind).toBe('not-specified');
    });
  });

  it('TC-QS-EN every quantitative value renders in English without Chinese, keeping every number of the original', () => {
    const numbers = (t: string): string[] => t.match(/\d+(?:\.\d+)?/g) ?? [];
    const bad = cards.flatMap(d => Object.entries(d.quantitativeConditions)
      .filter(([, v]) => {
        if (!v) return false;
        const en = translateQuantitativeCondition(v, true);
        return /[\u4e00-\u9fff]|\(\s*\)/.test(en) || numbers(v).some(n => !numbers(en).includes(n));
      })
      .map(([k, v]) => `${d.id}.${k}: ${translateQuantitativeCondition(v, true)}`));
    expect(bad).toEqual([]);
  });

  it('pre-assembly values shown in the drawer keep every number in English', () => {
    const numbers = (t: string): string[] => t.match(/\d+(?:\.\d+)?/g) ?? [];
    const bad = cards.flatMap(d => (['assemblyTorqueNm', 'assemblyAxialForceN', 'holdTimeSec'] as const)
      .map(k => d.preAssembly?.[k])
      .filter((v): v is string => Boolean(v))
      .filter(v => {
        const en = translateQuantitativeCondition(v, true);
        return /[\u4e00-\u9fff]|\(\s*\)/.test(en) || numbers(v).some(n => !numbers(en).includes(n));
      })
      .map(v => `${d.id}: ${v} => ${translateQuantitativeCondition(v, true)}`));
    expect([...new Set(bad)]).toEqual([]);
  });
});
