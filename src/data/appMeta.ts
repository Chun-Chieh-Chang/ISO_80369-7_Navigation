import { version } from '../../package.json';

/**
 * Release identity shown on every surface (page footer, detail drawer, exports) so a
 * printout or screenshot can be traced back to the tool version and data revision.
 */
export const APP_VERSION = version;

/** Editions every value in this tool was checked against. */
export const STANDARD_EDITIONS = ['ISO 80369-7:2021', 'ISO 80369-20:2024'] as const;

/** Date the clause data was last verified against the original standard text. */
export const DATA_VERIFIED_ON = '2026-12-15';

/**
 * Intended use: a reference tool. Conformance is never decided by this tool, and the
 * ISO text prevails (see docs/validation/01-intended-use.md).
 */
export const DISCLAIMER = {
  zh: '本工具為 ISO 80369-7:2021 與 ISO 80369-20:2024 之理解與測試規劃參考，非官方標準文本，亦不作為符合性判定依據；所有數值、程序與判定以 ISO 原文為準。標示「工程建議」或「標準未規定」者非標準要求。',
  en: 'This tool is a reference for understanding and planning tests to ISO 80369-7:2021 and ISO 80369-20:2024. It is not the official standard text and does not determine conformance; the ISO text prevails for every value, procedure and criterion. Items marked "engineering practice" or "not specified by the standard" are not requirements of the standard.',
  shortZh: '參考工具，非官方標準文本；判定以 ISO 原文為準',
  shortEn: 'Reference only, not the official standard text; the ISO text prevails'
} as const;

export const versionLabel = (isEn: boolean) =>
  isEn
    ? `v${APP_VERSION} · ${STANDARD_EDITIONS.join(' / ')} · data verified ${DATA_VERIFIED_ON}`
    : `v${APP_VERSION} · ${STANDARD_EDITIONS.join(' / ')} · 資料核對日 ${DATA_VERIFIED_ON}`;
