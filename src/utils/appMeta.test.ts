import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import ExcelJS from 'exceljs';
import { APP_VERSION, DATA_VERIFIED_ON, DISCLAIMER, STANDARD_EDITIONS, versionLabel } from '../data/appMeta';
import { stampWorkbook } from './exportStamp';
import { exportMedicalGradeExcelReport } from './excelExporter';
import { TestConfigState } from '../types';

const pkg = JSON.parse(readFileSync('package.json', 'utf-8'));

describe('Release identity and intended-use disclaimer', () => {
  it('the displayed version is the package.json version and README states the same release', () => {
    expect(APP_VERSION).toBe(pkg.version);
    const readme = readFileSync('README.md', 'utf-8');
    expect(readme).toContain(`v${pkg.version}`);
    expect(readme).not.toMatch(new RegExp(`v8\\.\\d+\\.\\d+(?<!v${pkg.version.replace(/\./g, '\\.')})\\b`));
  });

  it('the version label names both standard editions and the data verification date', () => {
    for (const isEn of [true, false]) {
      const label = versionLabel(isEn);
      STANDARD_EDITIONS.forEach(e => expect(label).toContain(e));
      expect(label).toContain(DATA_VERIFIED_ON);
      expect(label).toContain(`v${APP_VERSION}`);
    }
    expect(DATA_VERIFIED_ON).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('the disclaimer states reference use and that the ISO text prevails, in both languages', () => {
    expect(DISCLAIMER.zh).toContain('以 ISO 原文為準');
    expect(DISCLAIMER.zh).toContain('不作為符合性判定依據');
    expect(DISCLAIMER.en).toContain('the ISO text prevails');
    expect(DISCLAIMER.en).toContain('does not determine conformance');
  });

  it('stampWorkbook puts the disclaimer and version on every worksheet, on screen and in the printed footer', () => {
    const wb = new ExcelJS.Workbook();
    wb.addWorksheet('a').addRow(['x', 'y', 'z']);
    wb.addWorksheet('b').addRow(['only']);
    stampWorkbook(wb, false);
    wb.worksheets.forEach(ws => {
      const note = String(ws.getCell(ws.rowCount, 1).value);
      expect(note).toContain(DISCLAIMER.zh);
      expect(note).toContain(`v${APP_VERSION}`);
      expect(ws.headerFooter.oddFooter).toContain(`v${APP_VERSION}`);
    });
    expect(wb.description).toContain(DISCLAIMER.zh);
  });

  it('the DVP Excel export is stamped on all of its worksheets', async () => {
    const config = {
      deviceType: 't-port', connectorGender: 'male', connectorType: 'lock', selectedClauseId: '6.6',
      selectedRefConnectorId: 'C.3', appliedAssemblyTorqueNm: 0, appliedTestTorqueNm: 0.16,
      appliedTestForceN: 35, appliedHoldTimeSec: 8, selectedMaterialId: 'pp-standard'
    } as unknown as TestConfigState;
    for (const lang of ['zh', 'en'] as const) {
      const wb = await exportMedicalGradeExcelReport(config, lang);
      expect(wb.worksheets.length).toBeGreaterThan(0);
      wb.worksheets.forEach(ws => {
        expect(String(ws.getCell(ws.rowCount, 1).value), `${lang} ${ws.name}`).toContain(lang === 'en' ? DISCLAIMER.en : DISCLAIMER.zh);
      });
    }
  });
});
