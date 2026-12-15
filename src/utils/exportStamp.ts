import type ExcelJS from 'exceljs';
import { APP_VERSION, DISCLAIMER, versionLabel } from '../data/appMeta';

/** Excel header/footer codes treat '&' as a control character. */
const escapeHeaderFooter = (text: string) => text.replace(/&/g, '&&');

/**
 * Stamps every worksheet of an export with the tool version and the disclaimer:
 * a visible note below the content and a printed page footer, plus workbook metadata.
 * Call it after all content rows are written.
 */
export const stampWorkbook = (wb: ExcelJS.Workbook, isEn: boolean) => {
  const disclaimer = isEn ? DISCLAIMER.en : DISCLAIMER.zh;
  const label = versionLabel(isEn);
  wb.creator = `ISO 80369 Navigation System v${APP_VERSION}`;
  wb.description = `${label}\n${disclaimer}`;

  wb.worksheets.forEach(ws => {
    const lastCol = Math.max(ws.columnCount, 1);
    const rowNum = ws.rowCount + 2;
    if (lastCol > 1) ws.mergeCells(rowNum, 1, rowNum, lastCol);
    const cell = ws.getCell(rowNum, 1);
    cell.value = `${isEn ? 'Disclaimer' : '免責聲明'}: ${disclaimer}\n${label}`;
    cell.font = { name: 'Segoe UI', size: 10, italic: true, color: { argb: '475569' } };
    cell.alignment = { vertical: 'top', wrapText: true };
    ws.getRow(rowNum).height = 48;

    const footer = `&L&8${escapeHeaderFooter(isEn ? DISCLAIMER.shortEn : DISCLAIMER.shortZh)}&R&8v${APP_VERSION} · &P / &N`;
    ws.headerFooter = { ...ws.headerFooter, oddFooter: footer, evenFooter: footer };
  });
};
