/**
 * Source clause of every acceptance criterion shown on a clause card.
 *
 * A criterion is the line the drawer prints under "法定允收標準 / Statutory Acceptance Pass
 * Criteria". Each one must say where in ISO 80369-7:2021 or ISO 80369-20:2024 it comes from and
 * what sort of statement it is, so a reader never mistakes tool commentary for a requirement.
 * The registry lists entries in the same order as `acceptanceCriteriaZh`; a test fails if a card
 * gains, loses or reorders a criterion without this table being updated
 * (see criterionSources.test.ts). docs/validation/03-traceability-matrix.md is generated from it.
 */
export type CriterionKind =
  /** A pass/fail condition the standard states (shall / shall not, or a confirm step in a procedure). */
  | 'requirement'
  /** A statement from an informative annex or an annotation that is not a pass/fail condition. */
  | 'informative'
  /** An item the test report must record or disclose; it does not decide pass or fail. */
  | 'report-item'
  /** The clause or annex sets no acceptance value; the card says so. */
  | 'not-applicable';

export interface CriterionSource {
  /** Clause reference, starting with the edition, e.g. 'ISO 80369-7:2021 6.4 a)'. */
  ref: string;
  kind: CriterionKind;
}

const I7 = 'ISO 80369-7:2021';
const I20 = 'ISO 80369-20:2024';
const req = (ref: string): CriterionSource => ({ ref, kind: 'requirement' });
const info = (ref: string): CriterionSource => ({ ref, kind: 'informative' });
const report = (ref: string): CriterionSource => ({ ref, kind: 'report-item' });
const na = (ref: string): CriterionSource => ({ ref, kind: 'not-applicable' });

export const CRITERION_SOURCES: Record<string, CriterionSource[]> = {
  // ISO 80369-7:2021
  'iso7-clause-1': [na(`${I7} Clause 1 / 4.2`)],
  'iso7-clause-2': [req(`${I7} Clause 2`)],
  'iso7-clause-3': [na(`${I7} Clause 3`)],
  'iso7-clause-4': [req(`${I7} 4.1`), info(`${I7} 4.1 / G.2.2 / Table G.1`)],
  'iso7-clause-5': [req(`${I7} Clause 5 / Annex B / Figure B.1–B.8 / Table B.1–B.8`), info(`${I7} 3.1 / 3.2 / Table B.1 / Table B.2`)],
  'iso7-annex-a': [na(`${I7} Annex A`)],
  'iso7-annex-b': [req(`${I7} Clause 5 / Annex B`)],
  'iso7-annex-c': [req(`${I7} C.1`), req(`${I7} Annex C / Figure C.1 / Figure C.3`)],
  'iso7-annex-d': [na(`${I7} Annex D`)],
  'iso7-annex-e': [na(`${I7} Annex E`)],
  'iso7-annex-f': [na(`${I7} Annex F`)],
  'iso7-annex-g': [na(`${I7} Annex G`)],
  'iso7-annex-h': [na(`${I7} Annex H`)],
  'iso7-annex-i': [na(`${I7} Annex I`)],
  'iso7-annex-j': [na(`${I7} Annex J`)],
  'iso7-6.1': [req(`${I7} 6.1.3 / ${I20} C.4 f)`), req(`${I7} 6.1.2`), info(`${I7} 6.1.1 / 6.1.2 / 6.1.3`)],
  'iso7-6.2': [req(`${I7} 6.2`), info(`${I7} 6.2 / ${I20} Annex K`)],
  'iso7-6.3': [req(`${I7} 6.3 / 6.1.1 / 6.1.2 / 6.1.3 / ${I20} E.4 b) / E.5 h)`)],
  'iso7-6.4': [req(`${I7} 6.4 a) / Figure C.2 / Figure C.5`), req(`${I7} 6.4 b) / Figure C.3 / Figure C.6`)],
  'iso7-6.5': [req(`${I7} 6.5 / ${I20} G.4 d)`)],
  'iso7-6.6': [req(`${I7} 6.6 / Figure C.3 / Figure C.6 / ${I20} H.4 d)`), info(`${I7} 6.6 / ${I20} H.4 d) / H.5 l)`)],

  // ISO 80369-20:2024
  'iso20-clause-1': [na(`${I20} Clause 1`)],
  'iso20-clause-2': [na(`${I20} Clause 2 / B.3.5 / B.3.6`)],
  'iso20-clause-3': [na(`${I20} Clause 3`)],
  'iso20-clause-4': [req(`${I20} B.2.1 / B.2.2 / B.5 e)`)],
  'iso20-annex-a': [na(`${I20} Annex A`)],
  'iso20-annex-b': [req(`${I20} B.4 g)`), info(`${I7} 6.1.2 / ${I20} A.2.4 / B.5 h)`)],
  'iso20-annex-c': [req(`${I7} 6.1.3 / ${I20} C.4 f)`)],
  'iso20-annex-d': [req(`${I20} D.4 g)`), info(`${I7} 6.2 / ${I20} D.5 g)`)],
  'iso20-annex-e': [req(`${I7} 6.3 / 6.1.1 / ${I20} E.4 b) / E.4 c)`), report(`${I20} E.5 h) / E.5 i) / E.5 l)`)],
  'iso20-annex-f': [req(`${I7} 6.4 / ${I20} F.4 c)`)],
  'iso20-annex-g': [req(`${I7} 6.5 / ${I20} G.4 d)`)],
  'iso20-annex-h': [req(`${I7} 6.6 / ${I20} H.4 d)`), req(`${I20} H.4 d) / H.5 l)`)],
  'iso20-annex-i': [req(`${I20} I.4 d)`)],
  'iso20-annex-j': [info(`${I20} J.2`)],
  'iso20-annex-k': [req(`${I20} K.4 f)`)],
  'iso20-annex-l': [na(`${I20} Annex L`)],
  'iso20-annex-m': [na(`${I20} Annex M`)],
  'iso20-general-procedure': [na(`${I20} B.4–I.4, K.4`)]
};

export const getCriterionSource = (clauseId: string, index: number): CriterionSource | undefined =>
  CRITERION_SOURCES[clauseId]?.[index];

/** Short on-screen label for the kind, shown beside the source clause. Requirements need none. */
export const CRITERION_KIND_NOTE: Record<CriterionKind, { zh: string; en: string } | null> = {
  requirement: null,
  informative: { zh: '資訊性', en: 'informative' },
  'report-item': { zh: '報告記載項', en: 'report item' },
  'not-applicable': null
};
