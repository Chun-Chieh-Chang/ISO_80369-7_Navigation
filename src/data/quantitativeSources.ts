/**
 * Source of every quantitative condition shown on a clause card.
 *
 * Each value displayed in the detail drawer must trace to the clause of the standard it
 * comes from and say whether it is a requirement of the standard, engineering practice,
 * or something the standard leaves open. A test fails if a card shows a value that has
 * no entry here (see quantitativeSources.test.ts), and docs/validation/03-traceability-matrix.md
 * is generated from this table.
 */
export type QuantSourceKind = 'requirement' | 'advisory' | 'not-specified';

export interface QuantSource {
  /** Clause reference in the standard, e.g. 'ISO 80369-7:2021 6.4'. */
  ref: string;
  kind: QuantSourceKind;
}

const I7 = 'ISO 80369-7:2021';
const I20 = 'ISO 80369-20:2024';
const req = (ref: string): QuantSource => ({ ref, kind: 'requirement' });
const notSpecified = (ref: string): QuantSource => ({ ref, kind: 'not-specified' });

/** Assembly per the X.4 step of the annex that runs the test (lock and slip procedures). */
const assembly = (step: string) => ({
  assemblyTorqueNm: req(`${I20} ${step}`),
  assemblyAxialForceN: req(`${I20} ${step}`)
});

export const QUANTITATIVE_SOURCES: Record<string, Record<string, QuantSource>> = {
  // Dimensional cards: ISO 80369-7 states no measuring temperature and cites no ISO 1.
  'iso7-clause-5': { temperatureC: notSpecified(`${I7} Clause 5 / Annex B`) },
  'iso7-annex-b': { temperatureC: notSpecified(`${I7} Annex B`) },
  'iso7-annex-c': { temperatureC: notSpecified(`${I7} Annex C`) },

  'iso20-clause-4': {
    temperatureC: req(`${I20} X.2.1 / X.2.2`),
    holdTimeHours: req(`${I20} X.2.1`),
    media: req(`${I20} X.2.1 / X.2.2`)
  },
  'iso20-general-procedure': {
    assemblyTorqueNm: req(`${I20} B.4–I.4, K.4`),
    testForceN: req(`${I20} B.4–I.4, K.4`),
    holdTimeSec: req(`${I20} B.4–I.4, K.4`)
  },

  'iso7-6.1': {
    ...assembly('B.4 b) / C.4 a)'),
    testPressureKpa: req(`${I7} 6.1.2 / 6.1.3`),
    holdTimeSec: req(`${I7} 6.1.2 / 6.1.3`),
    temperatureC: req(`${I20} B.2.2 / C.2.2`),
    media: req(`${I7} 6.1.2 / 6.1.3`)
  },
  'iso20-annex-b': {
    ...assembly('B.4 b)'),
    testPressureKpa: req(`${I7} 6.1.2`),
    holdTimeSec: req(`${I7} 6.1.2`),
    temperatureC: req(`${I20} B.2.1 / B.2.2`)
  },
  'iso20-annex-c': {
    ...assembly('C.4 a)'),
    testPressureKpa: req(`${I7} 6.1.3`),
    holdTimeSec: req(`${I7} 6.1.3`),
    media: req(`${I20} C.3.7`)
  },

  'iso7-6.2': {
    ...assembly('D.4 b)'),
    testPressureKpa: req(`${I7} 6.2`),
    holdTimeSec: req(`${I7} 6.2`)
  },
  'iso20-annex-d': {
    ...assembly('D.4 b)'),
    testPressureKpa: req(`${I7} 6.2`),
    holdTimeSec: req(`${I7} 6.2`)
  },
  'iso20-annex-k': {
    ...assembly('K.4 b)'),
    testPressureKpa: notSpecified(`${I7} Clause 6`),
    holdTimeSec: notSpecified(`${I7} Clause 6`),
    media: req(`${I20} K.3.7`)
  },

  'iso7-6.3': {
    ...assembly('E.4 a)'),
    holdTimeHours: req(`${I20} E.4 b)`),
    temperatureC: req(`${I20} E.2.2`),
    media: req(`${I20} E.2.2`)
  },
  'iso20-annex-e': {
    ...assembly('E.4 a)'),
    holdTimeHours: req(`${I20} E.4 b)`),
    temperatureC: req(`${I20} E.2.2`)
  },

  'iso7-6.4': {
    ...assembly('F.4 a)'),
    testForceN: req(`${I7} 6.4`),
    holdTimeSec: req(`${I7} 6.4`)
  },
  'iso20-annex-f': {
    ...assembly('F.4 a)'),
    testForceN: req(`${I7} 6.4`),
    holdTimeSec: req(`${I7} 6.4`),
    temperatureC: req(`${I20} F.2.2`)
  },

  'iso7-6.5': {
    ...assembly('G.4 a)'),
    testTorqueNm: req(`${I7} 6.5`),
    holdTimeSec: req(`${I7} 6.5`)
  },
  'iso20-annex-g': {
    ...assembly('G.4 a)'),
    testTorqueNm: req(`${I7} 6.5`),
    holdTimeSec: req(`${I7} 6.5`)
  },

  'iso7-6.6': {
    ...assembly('H.4 a)'),
    testTorqueNm: req(`${I7} 6.6`),
    holdTimeSec: req(`${I7} 6.6`),
    temperatureC: req(`${I20} H.2.2`)
  },
  'iso20-annex-h': {
    ...assembly('H.4 a)'),
    testTorqueNm: req(`${I7} 6.6`),
    holdTimeSec: req(`${I7} 6.6`),
    temperatureC: req(`${I20} H.2.2`)
  },

  'iso20-annex-i': {
    ...assembly('I.4 a)'),
    restTimeMin: req(`${I20} I.4 b)`),
    maxAllowedUnscrewingTorque: notSpecified(`${I7} Clause 6`)
  }
};

export const getQuantSource = (clauseId: string, key: string): QuantSource | undefined =>
  QUANTITATIVE_SOURCES[clauseId]?.[key];
