import React, { useState } from 'react';
import { buildMatrixRows, MatrixClauseRow } from '../data/comparisonMatrixRows';
import { ISOStandardFigureRenderer } from './ISOStandardFigureRenderer';
import { getClauseSvgKey, getAnnexCFigure } from '../utils/isoHelpers';
import { useLanguage } from '../i18n/LanguageContext';
import { ClauseDetailDrawer } from './ClauseDetailDrawer';
import { useClauseDetailDrawer, findTopicForClause, ISO20_ROW_PREFIX } from '../hooks/useClauseDetailDrawer';
import { Table, Search, FileSpreadsheet, Filter, Info, CheckCircle2, AlertTriangle, ArrowUpDown, ChevronDown, ChevronUp, Eye, Sparkles, BookOpen } from 'lucide-react';
import ExcelJS from 'exceljs';
import { stampWorkbook } from '../utils/exportStamp';

export const ClauseComparisonMatrix: React.FC = () => {
  const { language, t } = useLanguage();
  const isEn = language === 'en';
  const [filterType, setFilterType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [expandedClauseId, setExpandedClauseId] = useState<string | null>(null);
  const [selectedType64, setSelectedType64] = useState<'lock' | 'slip'>('lock');
  // Tier 2 escalation: the same drawer the topic explorer opens.
  const drawer = useClauseDetailDrawer();

  // Dynamically derive clausesList from Single Source of Truth (ISO_CLAUSES & STANDARD_CLAUSE_DETAILS)
  // Rows derive from the SSOT (ISO_CLAUSES & STANDARD_CLAUSE_DETAILS); see data/comparisonMatrixRows.ts
  const clausesList = React.useMemo<MatrixClauseRow[]>(() => buildMatrixRows(language === 'en'), [language]);

  const filteredClauses = clausesList.filter(c => {
    let matchesCat = false;
    if (filterType === 'all') {
      matchesCat = true;
    } else if (filterType === 'general') {
      matchesCat = c.category === 'general' || c.category === 'assembly' || c.id === 'Clause 4' || c.id === 'Clause 1' || c.id === 'Clause 2' || c.id === 'Clause 3';
    } else if (filterType === 'dimensional') {
      matchesCat = c.category === 'dimensional' || c.id === 'Annex C';
    } else if (filterType === 'leakage') {
      matchesCat = c.category === 'leakage';
    } else if (filterType === 'mechanical') {
      matchesCat = c.category === 'mechanical';
    } else if (filterType === 'durability') {
      matchesCat = c.category === 'durability' || c.category === 'crack';
    } else if (filterType === 'assembly') {
      matchesCat = c.category === 'assembly' || c.id === 'Clause 4' || c.id === 'Annex C';
    } else {
      matchesCat = c.category === filterType;
    }

    const q = searchTerm.toLowerCase();
    const matchesSearch = !q ||
      c.title.toLowerCase().includes(q) ||
      c.iso7.toLowerCase().includes(q) ||
      c.iso20.toLowerCase().includes(q) ||
      c.criteria.toLowerCase().includes(q) ||
      c.fixture.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const exportExcel = async () => {
    const isEn = language === 'en';
    const wb = new ExcelJS.Workbook();
    wb.creator = 'ISO 80369 Navigation System';
    wb.created = new Date();
    const wsName = isEn ? 'Comparison Matrix' : '條文對照矩陣';
    const ws = wb.addWorksheet(wsName);
    ws.pageSetup = { paperSize: 9, orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.3, footer: 0.3 } };
    ws.columns = isEn
      ? [{ key: 'title', width: 40 }, { key: 'iso7', width: 26 }, { key: 'iso20', width: 18 }, { key: 'type', width: 14 }, { key: 'asm', width: 30 }, { key: 'load', width: 22 }, { key: 'hold', width: 14 }, { key: 'fixture', width: 20 }, { key: 'criteria', width: 48 }]
      : [{ key: 'title', width: 40 }, { key: 'iso7', width: 26 }, { key: 'iso20', width: 18 }, { key: 'type', width: 14 }, { key: 'asm', width: 32 }, { key: 'load', width: 24 }, { key: 'hold', width: 12 }, { key: 'fixture', width: 20 }, { key: 'criteria', width: 50 }];
    const thinBorder: Partial<ExcelJS.Borders> = { top: { style: 'thin', color: { argb: 'E2E8F0' } }, left: { style: 'thin', color: { argb: 'E2E8F0' } }, bottom: { style: 'thin', color: { argb: 'E2E8F0' } }, right: { style: 'thin', color: { argb: 'E2E8F0' } } };
    ws.mergeCells('A1:I1');
    const t1 = ws.getCell('A1');
    t1.value = isEn ? '  ISO 80369-7 vs ISO 80369-20 Cross Comparison Matrix' : '  ISO 80369-7 (條文) vs ISO 80369-20 (測試細則) 橫向對照矩陣';
    t1.font = { name: 'Segoe UI', size: 13, bold: true, color: { argb: 'FFFFFF' } };
    t1.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '0F172A' } };
    t1.alignment = { vertical: 'middle', horizontal: 'left' };
    ws.getRow(1).height = 34;
    ws.mergeCells('A2:I2');
    const t2 = ws.getCell('A2');
    t2.value = isEn ? `  Generated: ${new Date().toISOString().split('T')[0]} · ISO 80369-7:2021 · ISO 80369-20:2024` : `  匯出日期：${new Date().toISOString().split('T')[0]} · ISO 80369-7:2021 · ISO 80369-20:2024`;
    t2.font = { name: 'Segoe UI', size: 9, italic: true, color: { argb: '94A3B8' } };
    t2.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '0F172A' } };
    t2.alignment = { vertical: 'middle', horizontal: 'left' };
    ws.getRow(2).height = 18;
    const hdrs = isEn
      ? ['Test Name & Topic', 'ISO 80369-7 Clause', 'ISO 80369-20 Annex', 'Type', 'Pre-assembly Condition', 'Test Load', 'Hold Time', 'Reference Fixture', 'PASS Criteria']
      : ['測試名稱 & 主題', 'ISO 80369-7 條文', 'ISO 80369-20 附錄', '適用類型', '預裝配條件', '定量加載考驗', '保持時間', '指定金屬夾具', '合格 PASS 標準'];
    const hRow = ws.getRow(3);
    hRow.height = 28;
    hdrs.forEach((text, i) => {
      const cell = hRow.getCell(i + 1);
      cell.value = text;
      cell.font = { name: 'Segoe UI', size: 9.5, bold: true, color: { argb: 'FFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '2563EB' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = { bottom: { style: 'medium', color: { argb: '1D4ED8' } }, right: { style: 'thin', color: { argb: '64748B' } } };
    });
    clausesList.forEach((c, idx) => {
      const rowNum = idx + 4;
      const row = ws.getRow(rowNum);
      row.height = 32;
      const bg = idx % 2 === 0 ? 'FFFFFF' : 'F8FAFC';
      const testLoad = c.testPressure !== '-' ? c.testPressure : (c.testTorque !== '-' ? c.testTorque : c.testForce);
      [c.title, c.iso7, c.iso20, c.type, c.assemblyTorque, testLoad, c.holdTime, c.fixture, c.criteria].forEach((val, i) => {
        const cell = row.getCell(i + 1);
        cell.value = val;
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } };
        cell.alignment = { vertical: 'middle', wrapText: true };
        cell.border = thinBorder;
        if (i === 0) { cell.font = { name: 'Segoe UI', size: 9.5, bold: true, color: { argb: '1E3A8A' } }; cell.alignment = { vertical: 'middle', wrapText: true }; }
        else if (i === 8) { cell.font = { name: 'Segoe UI', size: 8.5, color: { argb: '334155' } }; }
        else { cell.font = { name: 'Segoe UI', size: 9, color: { argb: '1E293B' } }; }
      });
    });
    ws.autoFilter = `A3:I${3 + clausesList.length}`;
    stampWorkbook(wb, isEn);
    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isEn ? 'ISO_80369_Comparison_Matrix.xlsx' : 'ISO_80369_條文對照矩陣.xlsx';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="neo-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[13px] font-bold px-3 py-1 rounded-lg flex items-center gap-1.5 shadow-2xs">
                <Table className="w-4 h-4 text-emerald-600" />
                {t.comparisonMatrix.badge}
              </span>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                {t.comparisonMatrix.title}
              </h2>
            </div>
            <p className="text-[13px] text-slate-500 mt-1">
              {t.comparisonMatrix.subtitle}
            </p>
          </div>

          <button
            onClick={exportExcel}
            className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm shadow-emerald-600/20 transition-all shrink-0 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{t.comparisonMatrix.exportCsv}</span>
          </button>
        </div>

        {/* Filter & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-[var(--neo-border)]">
          <div className="flex flex-wrap items-center gap-1.5 py-1 w-full sm:w-auto">
            <span className="text-slate-400 font-semibold text-xs shrink-0">{t.comparisonMatrix.filterLabel}</span>
            {[
              { id: 'all', label: t.comparisonMatrix.catAll },
              { id: 'general', label: t.comparisonMatrix.catGeneral },
              { id: 'dimensional', label: t.comparisonMatrix.catDimensional },
              { id: 'leakage', label: t.comparisonMatrix.catLeakage },
              { id: 'mechanical', label: t.comparisonMatrix.catMechanical },
              { id: 'durability', label: t.comparisonMatrix.catEndurance },
              { id: 'assembly', label: t.comparisonMatrix.catFixtures }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilterType(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap shrink-0 min-h-[36px] flex items-center ${
                  filterType === f.id ? 'bg-blue-600 text-white shadow-xs font-bold' : 'neo-tray text-[var(--neo-muted)] hover:text-[var(--neo-text)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.comparisonMatrix.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="neo-input w-full pl-9 pr-3 py-2 rounded-xl text-xs transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Dual Layout */}
      <div className="space-y-4 md:hidden">
          {filteredClauses.map((clause) => {
            const svgKey = getClauseSvgKey(clause.id);
            const isExpanded = expandedClauseId === clause.id && Boolean(svgKey);
            const figInfo = getAnnexCFigure(svgKey);

            return (
              <div
                key={clause.id}
                className="neo-card rounded-2xl p-4 sm:p-5 space-y-3 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2 border-b border-[var(--neo-border)] pb-2.5">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="bg-[var(--neo-inset)] text-[var(--neo-text)] text-[13px] font-bold px-2 py-0.5 rounded-md">
                        {clause.categoryZh}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 mt-1.5">
                      {clause.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {svgKey && <button
                      onClick={() => setExpandedClauseId(isExpanded ? null : clause.id)}
                      className="p-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl text-xs font-bold shrink-0 flex items-center space-x-1 border border-blue-200 cursor-pointer min-h-[36px]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{isExpanded ? t.figureTier.quickClose : t.figureTier.quickLabel}</span>
                      <span className="sm:hidden">{isExpanded ? t.figureTier.quickCloseShort : t.figureTier.quickLabelShort}</span>
                    </button>}
                    {findTopicForClause(clause.id) && (
                      <button
                        onClick={() => drawer.openClause(clause.id)}
                        title={t.figureTier.fullLabel}
                        className="p-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl text-xs font-bold shrink-0 flex items-center space-x-1 cursor-pointer min-h-[36px]"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{t.figureTier.fullLabel}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Standard Mapping Info */}
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="neo-tray p-2 rounded-xl">
                    <span className="text-slate-400 block text-[13px]">{language === 'en' ? 'ISO 80369-7 Clause:' : 'ISO 80369-7 條文:'}</span>
                    <strong className="text-blue-900">{clause.iso7}</strong>
                  </div>
                  <div className="bg-indigo-50/50 p-2 rounded-xl border border-indigo-100">
                    <span className="text-indigo-500 block text-[13px]">{language === 'en' ? 'ISO 80369-20 Annex:' : 'ISO 80369-20 附錄:'}</span>
                    <strong className="text-indigo-900">{clause.iso20}</strong>
                  </div>
                </div>

                {/* Parameter Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="bg-blue-50/40 p-2.5 rounded-xl border border-blue-100/80">
                    <span className="font-bold text-blue-900 block text-[13px] mb-0.5">{language === 'en' ? 'Pre-assembly Condition:' : '預裝配前置條件:'}</span>
                    <span className="font-mono text-slate-800">{clause.assemblyTorque}</span>
                  </div>
                  <div className="bg-indigo-50/40 p-2.5 rounded-xl border border-indigo-100/80">
                    <span className="font-bold text-indigo-900 block text-[13px] mb-0.5">{language === 'en' ? 'Applied Test Load:' : '實測考驗負載:'}</span>
                    {clause.isClause64 ? (
                      <div className="space-y-1.5">
                        <span className="block text-[13px] font-semibold text-slate-500">{t.comparisonMatrix.testTypeToggleLabel}</span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => setSelectedType64('lock')}
                            aria-pressed={selectedType64 === 'lock'}
                            className={`px-2 py-1 rounded-lg text-[13px] font-medium transition-all cursor-pointer ${
                              selectedType64 === 'lock' ? 'bg-blue-600 text-white shadow-xs' : 'neo-tray text-[var(--neo-muted)]'
                            }`}
                          >
                            {t.comparisonMatrix.filterLock}
                          </button>
                          <button
                            onClick={() => setSelectedType64('slip')}
                            aria-pressed={selectedType64 === 'slip'}
                            className={`px-2 py-1 rounded-lg text-[13px] font-medium transition-all cursor-pointer ${
                              selectedType64 === 'slip' ? 'bg-cyan-600 text-white shadow-xs' : 'neo-tray text-[var(--neo-muted)]'
                            }`}
                          >
                            {t.comparisonMatrix.filterSlip}
                          </button>
                        </div>
                        <span className="font-mono text-slate-800 block">{selectedType64 === 'slip' ? '23–25 N (Slip/L1)' : '32–35 N (Lock/L2)'}</span>
                      </div>
                    ) : (
                      <span className="font-mono text-slate-800">{clause.testPressure !== '-' ? (language === 'en' ? `Pressure ${clause.testPressure}` : `壓力 ${clause.testPressure}`) : clause.testForce !== '-' ? (language === 'en' ? `Force ${clause.testForce}` : `拉力 ${clause.testForce}`) : clause.testTorque !== '-' ? (language === 'en' ? `Torque ${clause.testTorque}` : `扭矩 ${clause.testTorque}`) : (clause.testLoadNote || '—')}</span>
                    )}
                  </div>
                  <div className="bg-amber-50/40 p-2.5 rounded-xl border border-amber-100/80">
                    <span className="font-bold text-amber-900 block text-[13px] mb-0.5">{language === 'en' ? 'Hold Time & Fixture:' : '持壓時間 & 金屬夾具:'}</span>
                    <span className="text-slate-800">{clause.holdTime !== '-' ? (language === 'en' ? `Hold ${clause.holdTime}` : `持壓 ${clause.holdTime}`) : ''} ({clause.fixture})</span>
                  </div>
                </div>

                {/* Pass Criteria & Risk */}
                <div className="space-y-1.5 pt-1 text-xs">
                  <div className="flex items-start space-x-1.5 text-emerald-800 bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-200/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-emerald-950 font-bold">{language === 'en' ? 'PASS Criteria:' : 'Pass 合格標準:'}</strong>
                      <span className="text-slate-700 leading-relaxed">{clause.criteria}</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-1.5 text-rose-800 bg-rose-50/50 p-2.5 rounded-xl border border-rose-200/60">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-rose-950 font-bold">{language === 'en' ? 'Non-conformance Risk:' : '常見不合格風險:'}</strong>
                      <span className="text-slate-700 leading-relaxed">{clause.risk}</span>
                    </div>
                  </div>
                </div>

                {/* Inline SVG Figure Drawer for Mobile Card */}
                {isExpanded && (
                  <div className="pt-2 border-t border-[var(--neo-border)]">
                    <div className="neo-tray p-3 rounded-2xl space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2 text-xs font-bold text-slate-800">
                          <Sparkles className="w-4 h-4 text-indigo-700" />
                          <span>{clause.title} — {t.figureTier.quickHeading}</span>
                        </div>
                        <p className="text-[13px] text-slate-500 leading-snug">{t.figureTier.quickHint}</p>
                      </div>
                      <div className="border border-[var(--neo-border)] rounded-xl overflow-hidden bg-[var(--neo-surface)]">
                        <ISOStandardFigureRenderer
                          svgKey={svgKey}
                          titleZh={figInfo?.nameZh || clause.title}
                          titleEn={figInfo?.name || clause.iso7}
                          standard={figInfo?.standardOwner || `${clause.iso7} / ${clause.iso20}`}
                          figureTypeZh={figInfo?.annexGroup || (isEn ? 'Test Method Diagram' : '測試方法圖解')}
                          descriptionZh={figInfo?.descriptionZh || clause.criteria}
                          descriptionEn={figInfo?.description || clause.criteria}
                          keyCallouts={figInfo?.svgHighlights}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Full Table View (Desktop >= 768px) */}
        <div className="neo-card rounded-2xl overflow-hidden hidden md:block">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
              <tr className="bg-[var(--neo-inset)] border-b border-[var(--neo-border)] text-[var(--neo-muted)] font-bold uppercase tracking-wider">
                <th className="py-3 px-4 min-w-[160px]">{t.comparisonMatrix.colTestName}</th>
                <th className="py-3 px-4">{t.comparisonMatrix.colIso7}</th>
                <th className="py-3 px-4">{t.comparisonMatrix.colIso20}</th>
                <th className="py-3 px-4">
                  <div>{t.comparisonMatrix.colPreAssembly}</div>
                  <span className="text-[13px] text-blue-600 font-normal block normal-case">{t.comparisonMatrix.colPreAssemblySub}</span>
                </th>
                <th className="py-3 px-4">
                  <div>{t.comparisonMatrix.colTestLoad}</div>
                  <span className="text-[13px] text-indigo-700 font-normal block normal-case">{t.comparisonMatrix.colTestLoadSub}</span>
                </th>
                <th className="py-3 px-4">{t.comparisonMatrix.colHoldTime}</th>
                <th className="py-3 px-4 min-w-[150px]">{t.comparisonMatrix.colFixture}</th>
                <th className="py-3 px-4 min-w-[200px]">{t.comparisonMatrix.colCriteria}</th>
                <th className="py-3 px-4 w-28 text-center">{t.comparisonMatrix.colDiagram}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredClauses.map((clause) => {
                const svgKey = getClauseSvgKey(clause.id);
                const isExpanded = expandedClauseId === clause.id && Boolean(svgKey);
                const figInfo = getAnnexCFigure(svgKey);

                return (
                  <React.Fragment key={clause.id}>
                    <tr
                      onClick={() => setExpandedClauseId(isExpanded ? null : clause.id)}
                      className={`cursor-pointer transition ${isExpanded ? 'bg-blue-50/70 border-l-4 border-l-blue-600' : 'hover:bg-[var(--neo-inset)]'}`}
                    >
                      <td className="py-3 px-4 font-bold text-slate-900">
                        <div>{clause.title}</div>
                        <span className="text-[13px] font-mono text-slate-400 font-normal block mt-0.5">
                          {clause.type}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-blue-900 text-xs">
                        {clause.iso7}
                      </td>
                      <td className="py-3 px-4 font-mono text-indigo-900 text-xs font-semibold">
                        {clause.iso20}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-800">
                        {clause.assemblyTorque}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">
                        {clause.isClause64 ? (
                          <div className="space-y-1.5">
                            <div className="flex gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedType64('lock');
                                }}
                                aria-pressed={selectedType64 === 'lock'}
                                className={`px-2 py-1 rounded-lg text-[13px] font-medium transition-all cursor-pointer ${
                                  selectedType64 === 'lock' ? 'bg-blue-600 text-white shadow-xs' : 'neo-tray text-[var(--neo-muted)]'
                                }`}
                              >
                                {t.comparisonMatrix.filterLock}
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedType64('slip');
                                }}
                                aria-pressed={selectedType64 === 'slip'}
                                className={`px-2 py-1 rounded-lg text-[13px] font-medium transition-all cursor-pointer ${
                                  selectedType64 === 'slip' ? 'bg-cyan-600 text-white shadow-xs' : 'neo-tray text-[var(--neo-muted)]'
                                }`}
                              >
                                {t.comparisonMatrix.filterSlip}
                              </button>
                            </div>
                            <span className={selectedType64 === 'slip' ? 'text-cyan-600' : 'text-blue-600'}>
                              {selectedType64 === 'slip' ? '23–25 N (L1)' : '32–35 N (L2)'}
                            </span>
                          </div>
                        ) : (
                          <>
                            {clause.testPressure !== '-' && <span className="text-blue-600">{clause.testPressure}</span>}
                            {clause.testForce !== '-' && <span className="text-emerald-600">{clause.testForce}</span>}
                            {clause.testTorque !== '-' && <span className="text-amber-600">{clause.testTorque}</span>}
                            {clause.testPressure === '-' && clause.testForce === '-' && clause.testTorque === '-' && (
                              <span className="text-slate-500 font-sans font-normal">{clause.testLoadNote || '—'}</span>
                            )}
                          </>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-800">
                        {clause.holdTime}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800">
                        {clause.fixture}
                      </td>
                      <td className="py-3 px-4 text-[var(--neo-text)] leading-relaxed bg-[var(--neo-inset)]/30">
                        {clause.criteria}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {svgKey && <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedClauseId(isExpanded ? null : clause.id);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 mx-auto ${
                            isExpanded
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'neo-tray text-[var(--neo-muted)] hover:text-[var(--neo-text)]'
                          }`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{isExpanded ? t.figureTier.quickCloseShort : t.figureTier.quickLabelShort}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>}
                        {findTopicForClause(clause.id) && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              drawer.openClause(clause.id);
                            }}
                            className="mt-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 mx-auto bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white border border-indigo-200 cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>{t.figureTier.fullLabel}</span>
                          </button>
                        )}
                      </td>
                    </tr>

                    {/* Inline Embedded Figure Drawer */}
                    {isExpanded && (
                      <tr className="bg-[var(--neo-inset)]/90 border-b-2 border-blue-200">
                        <td colSpan={9} className="p-4 sm:p-6">
                          <div className="neo-card rounded-2xl p-4 sm:p-5 space-y-4">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                              <div className="flex items-center space-x-2">
                                <span className="bg-amber-100 text-amber-800 font-bold text-xs px-2.5 py-1 rounded-md border border-amber-200 shrink-0">
                                  {t.figureTier.quickLabel}
                                </span>
                                <span className="bg-indigo-100 text-indigo-800 font-mono font-bold text-xs px-2.5 py-1 rounded-md border border-indigo-200">
                                  {isEn ? `${clause.iso7} Embedded CAD Blueprint` : `${clause.iso7} 內嵌規範圖示 (SVG CAD / 3D Render)`}
                                </span>
                                <h4 className="font-bold text-slate-900 text-sm">{clause.title} — {isEn ? 'Standard Test Apparatus & CAD Blueprint' : '規範實驗裝置與 CAD 圖解'}</h4>
                              </div>
                              <span className="text-xs text-slate-400 font-mono">
                                {isEn ? 'R&D Risk: ' : '研發防呆風險: '}<strong className="text-rose-600 font-sans">{clause.risk}</strong>
                              </span>
                            </div>

                            <p className="text-[13px] text-slate-500 leading-snug -mt-1">{t.figureTier.quickHint}</p>

                            {/* Embedded ISO Figure Renderer */}
                            <div className="w-full flex justify-center py-2">
                              <ISOStandardFigureRenderer
                                svgKey={svgKey}
                                titleZh={figInfo?.nameZh || clause.title}
                                titleEn={figInfo?.name || clause.iso7}
                                standard={figInfo?.standardOwner || 'ISO 80369-20:2024'}
                                figureTypeZh={figInfo?.annexGroup || (isEn ? 'Test Method Diagram' : '測試方法圖解')}
                                descriptionZh={figInfo?.descriptionZh || clause.criteria}
                                descriptionEn={figInfo?.description || clause.criteria}
                                keyCallouts={figInfo?.svgHighlights}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tier 2: same deep-dive drawer the topic explorer opens */}
      <ClauseDetailDrawer
        isOpen={drawer.isOpen}
        onClose={drawer.close}
        topic={drawer.topic}
        relatedClauses={drawer.relatedClauses}
        activeClauseId={drawer.activeClauseId}
        setActiveClauseId={drawer.setActiveClauseId}
      />
    </div>
  );
};
