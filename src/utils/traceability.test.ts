import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { STANDARD_CLAUSE_DETAILS } from '../data/isoTopicsData';
import { QUANTITATIVE_SOURCES } from '../data/quantitativeSources';
import { buildTraceabilityMatrix, quantityNumbers } from './traceability';

const MATRIX_PATH = 'docs/validation/03-traceability-matrix.md';

/**
 * Golden values typed from the original text of ISO 80369-7:2021 and ISO 80369-20:2024,
 * independent of the card data. Key: `${field} @ ${source ref}`; value: the set of numbers
 * the displayed value must contain, no more and no fewer.
 */
const LOCK_SLIP_TORQUE = [0.08, 0.12, 0.10, 90]; // X.4: lock 0.08-0.12 N·m; slip ≤ 0.10 N·m over ≤ 90°
const AXIAL = [26.5, 27.5]; // X.4: 26.5-27.5 N
const TEST_ENV = [15, 30]; // X.2.2: 15-30 °C
const GOLDEN: Record<string, number[]> = {
  'assemblyAxialForceN @ *': AXIAL,
  'holdTimeSec @ ISO 80369-20:2024 B.4–I.4, K.4': [5, 6],
  'testForceN @ ISO 80369-20:2024 B.4–I.4, K.4': AXIAL,
  'holdTimeSec @ ISO 80369-7:2021 6.1.2': [15, 20],
  'holdTimeSec @ ISO 80369-7:2021 6.1.3': [30, 35],
  'holdTimeSec @ ISO 80369-7:2021 6.1.2 / 6.1.3': [30, 35, 15, 20],
  'holdTimeSec @ ISO 80369-7:2021 6.2': [15, 20],
  'holdTimeSec @ ISO 80369-7:2021 6.4': [10, 15],
  'holdTimeSec @ ISO 80369-7:2021 6.5': [10, 15],
  'holdTimeSec @ ISO 80369-7:2021 6.6': [5, 10],
  'testPressureKpa @ ISO 80369-7:2021 6.1.2': [300, 330],
  'testPressureKpa @ ISO 80369-7:2021 6.1.3': [300, 330],
  'testPressureKpa @ ISO 80369-7:2021 6.1.2 / 6.1.3': [300, 330],
  'testPressureKpa @ ISO 80369-7:2021 6.2': [80.0, 88.0],
  'testForceN @ ISO 80369-7:2021 6.4': [32, 35, 23, 25],
  'testTorqueNm @ ISO 80369-7:2021 6.5': [0.018, 0.020],
  'testTorqueNm @ ISO 80369-7:2021 6.6': [0.15, 0.17],
  'temperatureC @ ISO 80369-20:2024 B.2.2 / C.2.2': TEST_ENV,
  'temperatureC @ ISO 80369-20:2024 E.2.2': TEST_ENV,
  'temperatureC @ ISO 80369-20:2024 F.2.2': TEST_ENV,
  'temperatureC @ ISO 80369-20:2024 H.2.2': TEST_ENV,
  // X.2.2 test environment plus X.2.1 preconditioning (20 ± 5) °C, (50 ± 10) % RH, ≥ 24 h
  'temperatureC @ ISO 80369-20:2024 B.2.1 / B.2.2': [15, 30, 20, 5, 50, 10, 24],
  'temperatureC @ ISO 80369-20:2024 X.2.1 / X.2.2': [20, 5, 15, 30],
  'holdTimeHours @ ISO 80369-20:2024 X.2.1': [24],
  'holdTimeHours @ ISO 80369-20:2024 E.4 b)': [48],
  'restTimeMin @ ISO 80369-20:2024 I.4 b)': [10, 15],
  'media @ ISO 80369-20:2024 X.2.1 / X.2.2': [50, 10, 10, 70],
  'media @ ISO 80369-20:2024 E.2.2': [15, 30, 10, 70],
  'media @ ISO 80369-20:2024 K.3.7': [1, 3], // vessel filled about one third
  'media @ ISO 80369-20:2024 C.3.7': [], // distilled or potable water
  'media @ ISO 80369-7:2021 6.1.2 / 6.1.3': [] // air (6.1.2) / water (6.1.3)
};

const sameSet = (a: number[], b: number[]) => {
  const x = [...new Set(a)].sort((p, q) => p - q);
  const y = [...new Set(b)].sort((p, q) => p - q);
  return x.length === y.length && x.every((v, i) => Math.abs(v - y[i]) < 1e-9);
};

describe('Traceability: requirement values match the standard', () => {
  it('TC-QS-GOLDEN every value classed as a requirement carries exactly the numbers of its source clause', () => {
    const problems: string[] = [];
    Object.entries(QUANTITATIVE_SOURCES).forEach(([id, fields]) => {
      const card = STANDARD_CLAUSE_DETAILS[id];
      Object.entries(fields).forEach(([key, src]) => {
        if (src.kind !== 'requirement') return;
        const shown = card.quantitativeConditions[key] ?? card.preAssembly?.[key as 'assemblyTorqueNm'];
        if (!shown) return; // assembly cells taken from preAssembly are checked below
        const got = quantityNumbers(shown);
        if (key === 'assemblyTorqueNm') {
          const ok = got.every(n => LOCK_SLIP_TORQUE.includes(n)) && [0.08, 0.12].every(n => got.includes(n));
          if (!ok) problems.push(`${id}.${key}: "${shown}"`);
          return;
        }
        const expected = GOLDEN[`${key} @ ${src.ref}`] ?? GOLDEN[`${key} @ *`];
        if (!expected) problems.push(`${id}.${key}: no golden value for "${key} @ ${src.ref}"`);
        else if (!sameSet(got, expected)) problems.push(`${id}.${key}: "${shown}" has ${got.join(', ')}; expected ${expected.join(', ')}`);
      });
    });
    expect(problems).toEqual([]);
  });

  it('TC-QS-GOLDEN pre-assembly values shown on cards match X.4', () => {
    Object.values(STANDARD_CLAUSE_DETAILS).forEach(d => {
      const p = d.preAssembly;
      if (!p) return;
      if (p.assemblyTorqueNm) {
        const got = quantityNumbers(p.assemblyTorqueNm);
        expect(got.length > 0 && got.every(n => LOCK_SLIP_TORQUE.includes(n)), `${d.id}: ${p.assemblyTorqueNm}`).toBe(true);
      }
      if (p.assemblyAxialForceN) expect(sameSet(quantityNumbers(p.assemblyAxialForceN), AXIAL), `${d.id}: ${p.assemblyAxialForceN}`).toBe(true);
      if (p.holdTimeSec) expect(sameSet(quantityNumbers(p.holdTimeSec), [5, 6]), `${d.id}: ${p.holdTimeSec}`).toBe(true);
    });
  });

  it('quantityNumbers ignores clause references', () => {
    expect(quantityNumbers('300 - 330 kPa (ISO 80369-7 6.1.2)')).toEqual([300, 330]);
    expect(quantityNumbers('預處理: (20 ± 5)°C / 測試執行: 15°C – 30°C (各附錄 X.2，如 B.2.1 / B.2.2)')).toEqual([20, 5, 15, 30]);
  });

  it('TC-TM-SYNC docs/validation/03-traceability-matrix.md matches the data', () => {
    const built = buildTraceabilityMatrix();
    if (process.env.UPDATE_TRACEABILITY) writeFileSync(MATRIX_PATH, built, 'utf-8');
    expect(existsSync(MATRIX_PATH), `${MATRIX_PATH} missing: run with UPDATE_TRACEABILITY=1`).toBe(true);
    expect(readFileSync(MATRIX_PATH, 'utf-8').replace(/\r\n/g, '\n')).toBe(built);
  });
});
