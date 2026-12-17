import { STANDARD_CLAUSE_DETAILS } from '../data/isoTopicsData';
import { QUANTITATIVE_SOURCES, QuantSourceKind } from '../data/quantitativeSources';
import { CRITERION_SOURCES, CriterionKind } from '../data/criterionSources';
import { getClauseAcceptanceCriteria } from './i18nHelpers';
import { APP_VERSION, DATA_VERIFIED_ON } from '../data/appMeta';

/**
 * Numbers in a displayed value, ignoring clause references such as "ISO 80369-7 6.1.2" or
 * "B.2.1" so that only the quantities themselves are compared.
 */
export const quantityNumbers = (value: string): number[] =>
  (value
    .replace(/ISO 80369-\d+(:\d{4})?( \d+(\.\d+)*)?/g, '')
    .replace(/\b[A-MX]\.\d+(\.\d+)?\b/g, '')
    .match(/\d+(?:\.\d+)?/g) ?? []).map(Number);

const KIND_LABEL: Record<QuantSourceKind, string> = {
  requirement: '標準要求',
  advisory: '工程建議',
  'not-specified': '標準未規定'
};

const VERIFIED_BY: Record<QuantSourceKind, string> = {
  requirement: 'TC-QS-GOLDEN（金值比對）',
  advisory: 'TC-QS-SOURCE（來源存在）',
  'not-specified': 'TC-QS-NOTSPEC（畫面標示未規定）'
};

const CRITERION_KIND_LABEL: Record<CriterionKind, string> = {
  requirement: '標準要求',
  informative: '資訊性 / 註記',
  'report-item': '報告記載項（非判定值）',
  'not-applicable': '不適用（不設判定值）'
};

const CRITERION_VERIFIED_BY: Record<CriterionKind, string> = {
  requirement: 'TC-CS-CITE（條次與來源一致）',
  informative: 'TC-CS-SOURCE（來源存在）',
  'report-item': 'TC-CS-REPORT（畫面標示非判定值）',
  'not-applicable': 'TC-CS-NA（畫面標示不適用）'
};

const cell = (text: string) => text.replace(/\|/g, '\\|').replace(/\n/g, ' ');

/**
 * Markdown traceability matrix: every quantitative value shown on a clause card, its
 * source clause, its kind, and the automated check that covers it. Written to
 * docs/validation/03-traceability-matrix.md; a test fails if that file is out of date.
 */
export const buildTraceabilityMatrix = (): string => {
  const rows = Object.entries(QUANTITATIVE_SOURCES).flatMap(([id, fields]) => {
    const card = STANDARD_CLAUSE_DETAILS[id];
    return Object.entries(fields).map(([key, src]) => {
      const value = card.quantitativeConditions[key] ?? card.preAssembly?.[key as 'assemblyTorqueNm'] ?? '';
      return `| ${card.standard} ${card.clauseNumber} | \`${key}\` | ${cell(value)} | ${cell(src.ref)} | ${KIND_LABEL[src.kind]} | ${VERIFIED_BY[src.kind]} |`;
    });
  });
  const counts = (['requirement', 'advisory', 'not-specified'] as const)
    .map(k => `${KIND_LABEL[k]} ${Object.values(QUANTITATIVE_SOURCES).flatMap(f => Object.values(f)).filter(s => s.kind === k).length}`)
    .join('、');

  const criterionRows = Object.entries(CRITERION_SOURCES).flatMap(([id, list]) => {
    const card = STANDARD_CLAUSE_DETAILS[id];
    const shown = getClauseAcceptanceCriteria(card, false);
    return list.map((src, i) =>
      `| ${card.standard} ${card.clauseNumber} | ${i + 1} | ${cell(shown[i] ?? '')} | ${cell(src.ref)} | ${CRITERION_KIND_LABEL[src.kind]} | ${CRITERION_VERIFIED_BY[src.kind]} |`);
  });
  const criterionCounts = (['requirement', 'informative', 'report-item', 'not-applicable'] as const)
    .map(k => `${CRITERION_KIND_LABEL[k]} ${Object.values(CRITERION_SOURCES).flat().filter(s => s.kind === k).length}`)
    .join('、');

  return [
    '# 03 追溯矩陣 (Traceability Matrix)',
    '',
    '> 本檔由 `src/utils/traceability.ts` 自動產生，請勿手動編輯。',
    '> 更新：`UPDATE_TRACEABILITY=1 npx vitest run src/utils/traceability.test.ts`；資料變更而未更新本檔時，測試 TC-TM-SYNC 會失敗。',
    '',
    `- 工具版本：v${APP_VERSION}`,
    `- 資料核對日：${DATA_VERIFIED_ON}`,
    `- 定量數值共 ${rows.length} 筆（${counts}）`,
    '',
    '| 卡片 | 欄位 | 畫面顯示值 | 來源條次 | 類別 | 自動驗證 |',
    '|---|---|---|---|---|---|',
    ...rows,
    '',
    '## 判據追溯（畫面「法定允收標準」每一條）',
    '',
    `- 判據共 ${criterionRows.length} 條（${criterionCounts}）`,
    '- 判據增減或改序而未更新 `criterionSources.ts` 時，TC-CS-SOURCE 失敗。',
    '',
    '| 卡片 | 序 | 畫面顯示判據（中文） | 來源條次 | 類別 | 自動驗證 |',
    '|---|---|---|---|---|---|',
    ...criterionRows,
    ''
  ].join('\n');
};
