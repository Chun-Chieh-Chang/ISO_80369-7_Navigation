import React, { useState, useEffect } from 'react';
import { ISOTopic, StandardClauseDetail } from '../types';
import { ISOStandardFigureRenderer } from './ISOStandardFigureRenderer';
import { useLanguage } from '../i18n/LanguageContext';
import { 
  X, Wrench, Gauge, CheckCircle2, AlertTriangle, ShieldCheck, 
  Copy, Check, FileText, Activity, Droplets, Wind, Zap, 
  ArrowDownUp, RotateCw, ShieldAlert, Ruler, Sparkles, Layers3
} from 'lucide-react';
import { 
  getClauseObjective, 
  getClauseAppliesTo, 
  getClauseFixture, 
  getClauseTitle, 
  getClauseType,
  getClauseRegulatoryTip,
  getClauseTestProcedureSteps,
  getClauseAcceptanceCriteria,
  getClauseCommonNonConformances,
  translateQuantitativeCondition,
  getTopicDetailedDescription,
  translateHighlightText,
  formatUnit
} from '../utils/i18nHelpers';
import { getAnnexCFigure } from '../utils/isoHelpers';
import { APP_VERSION, DISCLAIMER } from '../data/appMeta';
import { getQuantSource, QuantSource, QuantSourceKind } from '../data/quantitativeSources';
import { getCriterionSource, CRITERION_KIND_NOTE } from '../data/criterionSources';
import { fmt } from '../data/isoValues';

const KIND_STYLE: Record<QuantSourceKind, { zh: string; en: string; cls: string }> = {
  requirement: { zh: '標準要求', en: 'Requirement', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  advisory: { zh: '工程建議', en: 'Engineering practice', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  'not-specified': { zh: '標準未規定', en: 'Not specified', cls: 'bg-slate-100 text-slate-700 border-slate-300' }
};

/** Shows where a value comes from and whether the standard requires it. */
const SourceChip: React.FC<{ source?: QuantSource; isEn: boolean }> = ({ source, isEn }) => {
  if (!source) return null;
  const style = KIND_STYLE[source.kind];
  return (
    <span data-testid="quant-source" data-kind={source.kind} className={`mt-1 block w-fit rounded border px-1.5 py-0.5 font-sans font-semibold text-[13px] leading-snug ${style.cls}`}>
      {isEn ? style.en : style.zh} · {source.ref}
    </span>
  );
};

/** Challenge-phase fields in display order; every quantitative key a card may carry. */
const CHALLENGE_FIELDS: Array<{ key: string; zh: string; en: string; border: string; label: string; value: string; wide?: boolean }> = [
  { key: 'testPressureKpa', zh: '測試壓力:', en: 'Pressure:', border: 'border-blue-200', label: 'text-blue-600', value: 'text-blue-900' },
  { key: 'testTorqueNm', zh: '測試扭矩:', en: 'Torque:', border: 'border-amber-200', label: 'text-amber-700', value: 'text-amber-900' },
  { key: 'testForceN', zh: '測試拉力:', en: 'Force:', border: 'border-emerald-200', label: 'text-emerald-700', value: 'text-emerald-900' },
  { key: 'holdTimeSec', zh: '考驗時間:', en: 'Hold Time:', border: 'border-[var(--neo-border)]', label: 'text-[var(--neo-muted)]', value: 'text-slate-800' },
  { key: 'holdTimeHours', zh: '持續時間:', en: 'Duration:', border: 'border-[var(--neo-border)]', label: 'text-[var(--neo-muted)]', value: 'text-slate-800' },
  { key: 'restTimeMin', zh: '靜置時間:', en: 'Rest Time:', border: 'border-[var(--neo-border)]', label: 'text-[var(--neo-muted)]', value: 'text-slate-800' },
  { key: 'temperatureC', zh: '溫度:', en: 'Temp:', border: 'border-[var(--neo-border)]', label: 'text-[var(--neo-muted)]', value: 'text-slate-800' },
  { key: 'media', zh: '介質 / 環境:', en: 'Medium / Environment:', border: 'border-[var(--neo-border)]', label: 'text-[var(--neo-muted)]', value: 'text-slate-800', wide: true },
  { key: 'maxAllowedUnscrewingTorque', zh: '扭矩上限:', en: 'Torque Limit:', border: 'border-[var(--neo-border)]', label: 'text-[var(--neo-muted)]', value: 'text-slate-800', wide: true }
];

interface ClauseDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  topic: ISOTopic | null;
  relatedClauses: StandardClauseDetail[];
  activeClauseId: string | null;
  setActiveClauseId: (id: string) => void;
  /**
   * Render in the page flow (the workspace detail pane) instead of as a modal overlay.
   * Close then means "back to the overview"; ESC is left to the page.
   */
  inline?: boolean;
}

export const ClauseDetailDrawer: React.FC<ClauseDetailDrawerProps> = ({
  isOpen,
  onClose,
  topic,
  relatedClauses,
  activeClauseId,
  setActiveClauseId,
  inline = false
}) => {
  const { language, t } = useLanguage();
  const isEn = language === 'en';
  const [copied, setCopied] = useState(false);
  const [selectedFigureKey, setSelectedFigureKey] = useState<string | null>(null);

  // Pressure Decay Calculator State
  const [calcVolume, setCalcVolume] = useState<number>(8.5);
  const [calcTime, setCalcTime] = useState<number>(20);

  useEffect(() => {
    setSelectedFigureKey(null);
  }, [activeClauseId, topic?.id]);

  // ESC key to close drawer
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !inline) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose, inline]);

  if (!isOpen || !topic) return null;

  const activeClause = relatedClauses.find(c => c.id === activeClauseId) || relatedClauses[0];
  const assemblySource = activeClause ? getQuantSource(activeClause.id, 'assemblyTorqueNm') : undefined;
  const effectiveFigureKey = selectedFigureKey || activeClause?.figureKey || topic?.figures?.[0]?.svgKey;

  const handleCopy = () => {
    if (!activeClause) return;
    const text = `[${activeClause.standard} §${activeClause.clauseNumber}] ${getClauseTitle(activeClause, isEn)}
${isEn ? 'Objective' : '規範目的'}: ${getClauseObjective(activeClause, isEn)}
${isEn ? 'Applies To' : '適用對象'}: ${getClauseAppliesTo(activeClause, isEn)}
${isEn ? 'Fixture' : '必要夾具'}: ${getClauseFixture(activeClause, isEn)}
${isEn ? 'Acceptance Criteria' : '法定允收標準'}: ${getClauseAcceptanceCriteria(activeClause, isEn).join('; ')}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderIcon = (iconName: string, className = "w-5 h-5") => {
    switch (iconName) {
      case 'Droplets': return <Droplets className={className} />;
      case 'Wind': return <Wind className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'ArrowDownUp': return <ArrowDownUp className={className} />;
      case 'RotateCw': return <RotateCw className={className} />;
      case 'ShieldAlert': return <ShieldAlert className={className} />;
      case 'Ruler': return <Ruler className={className} />;
      case 'Wrench': return <Wrench className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Layers3': return <Layers3 className={className} />;
      default: return <FileText className={className} />;
    }
  };

  const isLeakageTopic = topic.id === 'fluid-leakage' || topic.id === 'sub-atmospheric-air-leakage' || topic.id === 'stress-cracking' || topic.category === 'leakage';

  return (
    <div className={inline ? 'w-full' : 'fixed inset-0 z-50 overflow-hidden flex justify-center bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in'}>
      {/* Backdrop click to close - only visible on edges */}
      {!inline && (
        <div
          className="absolute inset-0 cursor-pointer"
          onClick={onClose}
          aria-label="Close drawer"
        />
      )}

      {/* Drawer Container - Full Width with Max Container */}
      <aside
        role={inline ? 'region' : 'dialog'}
        aria-modal={inline ? undefined : true}
        aria-label={isEn ? (topic.titleEn || topic.titleZh) : topic.titleZh}
        className={inline
          ? 'relative w-full neo-card rounded-2xl overflow-hidden flex flex-col'
          : 'relative w-full max-w-[1600px] bg-[var(--neo-surface)] shadow-2xl flex flex-col h-full z-10 border-x border-[var(--neo-border)]'}
      >
        
        {/* Drawer Header */}
        <div className="bg-[var(--neo-inset)] border-b border-[var(--neo-border)] shrink-0">
          <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3 truncate">
              <div className="p-2 bg-blue-600 text-white rounded-xl shadow-xs shrink-0">
                {renderIcon(topic.iconName, "w-5 h-5")}
              </div>
              <div className="truncate">
                <span className="text-[13px] font-bold text-blue-600 uppercase tracking-wide flex items-center gap-1.5">
                  <span className="text-sm">📖</span>
                  {isEn ? `${topic.category} Deep-Dive Specification` : `${topic.categoryZh} 法規深度規格`}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 truncate">
                  {isEn ? (topic.titleEn || topic.titleZh) : topic.titleZh}
                </h3>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold neo-tray text-[var(--neo-text)] border border-[var(--neo-border)] transition cursor-pointer min-h-[34px]"
                title="Copy details"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">{isEn ? 'Copied' : '已複製'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>{isEn ? 'Copy' : '複製規格'}</span>
                  </>
                )}
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition cursor-pointer"
                title={isEn ? 'Close (ESC)' : '關閉 (ESC)'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Clause Selector Tabs (If multiple related clauses) */}
        {relatedClauses.length > 1 && (
          <div className="bg-[var(--neo-inset)] border-b border-[var(--neo-border)] shrink-0">
            <div className="max-w-5xl mx-auto px-5 py-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="text-xs font-bold text-slate-500 mr-1 shrink-0">
                {isEn ? 'Linked Clauses:' : '相關連動條文:'}
              </span>
              {relatedClauses.map((clause) => {
                const isActive = activeClause?.id === clause.id;
                return (
                  <button
                    key={clause.id}
                    onClick={() => setActiveClauseId(clause.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 shrink-0 cursor-pointer min-h-[30px] ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-[var(--neo-surface)] text-[var(--neo-text)] hover:bg-[var(--neo-inset)] border border-[var(--neo-border)]'
                    }`}
                  >
                    <span className="font-mono">{clause.standard.includes('80369-7') ? 'ISO 7' : 'ISO 20'}</span>
                    <span>§{clause.clauseNumber}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Drawer Scrollable Body - 100% Zero Information Loss */}
        <div className={inline ? '' : 'flex-1 overflow-y-auto'}>
          <div className="max-w-5xl mx-auto p-5 sm:p-8 space-y-6">
          
          {/* Active Clause Main Card */}
          {activeClause && (
            <section className="space-y-5">
              
              {/* Clause Title & Badges */}
              <div className="neo-tray p-4 rounded-2xl space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-blue-100 text-blue-900 border border-blue-200">
                      {activeClause.standard}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-indigo-100 text-indigo-900 border border-indigo-200">
                      §{activeClause.clauseNumber}
                    </span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700">
                    {getClauseType(activeClause, isEn)}
                  </span>
                </div>
                <h4 className="text-base font-extrabold text-slate-900 leading-snug">
                  {getClauseTitle(activeClause, isEn)}
                </h4>
              </div>

              {/* Objective & Applies To */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="neo-tray p-3.5 rounded-xl space-y-1">
                  <span className="text-xs font-bold text-[var(--neo-muted)] uppercase tracking-wide block">
                    {isEn ? 'Standard Objective:' : '規範核心目的 (Objective):'}
                  </span>
                  <p className="text-slate-800 leading-relaxed">{getClauseObjective(activeClause, isEn)}</p>
                </div>
                <div className="neo-tray p-3.5 rounded-xl space-y-1">
                  <span className="text-xs font-bold text-[var(--neo-muted)] uppercase tracking-wide block">
                    {isEn ? 'Applies To:' : '適用物件產品 (Applies To):'}
                  </span>
                  <p className="text-slate-800 leading-relaxed">{getClauseAppliesTo(activeClause, isEn)}</p>
                </div>
              </div>

              {/* Specified Metal Reference Fixture (SSOT Standardized) */}
              {getClauseFixture(activeClause, isEn) && (
                <div className="bg-amber-50/70 p-3.5 rounded-xl border border-amber-200 space-y-1.5 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                      <Wrench className="w-4 h-4 text-amber-700 shrink-0" />
                      {isEn ? 'Specified Metal Reference Fixture:' : '必要金屬參考夾具 (Specified Metal Reference Fixture):'}
                    </span>
                    {activeClause.type !== 'general_principle' && (
                      <span className="px-2 py-0.5 rounded-full text-[13px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                        ISO 80369-7 Annex C
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-amber-950 font-mono leading-relaxed">
                    {getClauseFixture(activeClause, isEn)}
                  </p>
                </div>
              )}

              {/* Dual-Phase Engineering Conditions: Pre-assembly vs Test Load Challenge */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  {isEn ? 'Quantitative Test & Pre-assembly Conditions:' : '量化實驗與工況條件 (Quantitative Conditions):'}
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  
                  {/* Phase 1: Pre-assembly Condition */}
                  <div className={`${activeClause.preAssembly?.status === 'not_applicable' ? 'bg-slate-100/70 border border-slate-200' : 'bg-blue-50/50 border border-blue-100'} rounded-xl p-3.5 space-y-2 flex flex-col justify-between`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-bold flex items-center gap-1.5 ${activeClause.preAssembly?.status === 'not_applicable' ? 'text-slate-600' : 'text-blue-900'}`}>
                        <Wrench className={`w-3.5 h-3.5 ${activeClause.preAssembly?.status === 'not_applicable' ? 'text-slate-400' : 'text-blue-600'}`} />
                        {isEn ? 'Phase 1: Pre-assembly' : '階段一：前置預裝配條件'}
                      </span>
                      {activeClause.preAssembly?.status === 'direct_overload' && (
                        <span className="px-2 py-0.5 rounded-full text-[13px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                          {isEn ? 'Direct Overload' : '免預裝配 / 直加過載'}
                        </span>
                      )}
                      {(activeClause.preAssembly?.status === 'standard_lock' || activeClause.preAssembly?.status === 'slip') && (
                        <span className="px-2 py-0.5 rounded-full text-[13px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
                          {isEn ? 'Standard' : '標準程序'}
                        </span>
                      )}
                      {activeClause.preAssembly?.status === 'not_applicable' && (
                        <span className="px-2 py-0.5 rounded-full text-[13px] font-bold bg-slate-200 text-slate-600 border border-slate-300">
                          {isEn ? 'N/A' : '不適用'}
                        </span>
                      )}
                    </div>

                    {activeClause.preAssembly?.status === 'direct_overload' ? (
                      <p className="text-[13px] text-amber-900 leading-relaxed bg-[var(--neo-pill)]/80 p-2.5 rounded-lg border border-amber-200">
                        {isEn ? (activeClause.preAssembly.descriptionEn || `Directly tighten to ${fmt('overridingTorque', { sep: '-' })} without 27.5 N pre-assembly push force.`) : (activeClause.preAssembly.descriptionZh || `考核公套環極限抗滑牙能力，由未旋緊初始狀態直接連續旋緊至 ${fmt('overridingTorque', { sep: '~' })}，不執行前置 27.5 N 軸向推力預裝配。`)}
                      </p>
                    ) : activeClause.preAssembly?.status === 'not_applicable' ? (
                      <p className="text-[13px] text-slate-500 leading-relaxed bg-[var(--neo-pill)]/70 p-2.5 rounded-lg border border-[var(--neo-border)] italic">
                        {isEn ? (activeClause.preAssembly.descriptionEn || 'This clause covers scope, references, dimensions, fixtures, or administrative requirements — no physical connector pre-assembly is required.') : (activeClause.preAssembly.descriptionZh || '此條文為適用範圍、引用文件、尺寸公差、金屬夾具或行政規範等項目，無需執行實體接頭前置預裝配作業。')}
                      </p>
                    ) : (
                      <div className="space-y-2">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 font-mono text-xs">
                          {(activeClause.preAssembly?.assemblyTorqueNm || activeClause.quantitativeConditions.assemblyTorqueNm) && (
                            <div className="bg-[var(--neo-surface)] px-2 py-1.5 rounded-lg border border-blue-200">
                              <span className="text-[13px] text-slate-400 block font-sans">{isEn ? 'Torque:' : '裝配扭矩:'}</span>
                              <span className="font-bold text-slate-800">
                                {translateQuantitativeCondition(activeClause.preAssembly?.assemblyTorqueNm || activeClause.quantitativeConditions.assemblyTorqueNm, isEn)}
                              </span>
                              <SourceChip source={assemblySource} isEn={isEn} />
                            </div>
                          )}
                          {(activeClause.preAssembly?.assemblyAxialForceN || activeClause.quantitativeConditions.assemblyAxialForceN) && (
                            <div className="bg-[var(--neo-surface)] px-2 py-1.5 rounded-lg border border-blue-200">
                              <span className="text-[13px] text-slate-400 block font-sans">{isEn ? 'Axial Force:' : '軸向推力:'}</span>
                              <span className="font-bold text-slate-800">
                                {translateQuantitativeCondition(activeClause.preAssembly?.assemblyAxialForceN || activeClause.quantitativeConditions.assemblyAxialForceN, isEn)}
                              </span>
                              <SourceChip source={assemblySource} isEn={isEn} />
                            </div>
                          )}
                          <div className="bg-[var(--neo-surface)] px-2 py-1.5 rounded-lg border border-blue-200">
                            <span className="text-[13px] text-slate-400 block font-sans">{isEn ? 'Hold Time:' : '保持時間:'}</span>
                            <span className="font-bold text-slate-800">
                              {translateQuantitativeCondition(activeClause.preAssembly?.holdTimeSec || (isEn ? `${fmt('preAssemblyHold', { sep: ' - ' })}` : `${fmt('preAssemblyHold', { sep: ' - ', unit: ' 秒' })}`), isEn)}
                            </span>
                            <SourceChip source={assemblySource} isEn={isEn} />
                          </div>
                        </div>
                        <p className="text-[13px] text-blue-900/80 leading-relaxed">
                          💡 {isEn ? (activeClause.preAssembly?.descriptionEn || `Lock: collar torque ${fmt('preAssemblyTorqueLock')} first (to engage threads), then ${fmt('preAssemblyForce')} axial force while maintaining torque. Slip: ${fmt('preAssemblyForce')} axial force first, then rotate ≤90° at ${fmt('preAssemblyTorqueSlip')} while maintaining axial force. Both loads held simultaneously for ${fmt('preAssemblyHold')} then fully released.`) : (activeClause.preAssembly?.descriptionZh || `鎖定型：先旋至 ${fmt('preAssemblyTorqueLock', { sep: '~' })} 扭矩（螺紋咬合），再於維持該扭矩下施加 ${fmt('preAssemblyForce', { sep: '~' })} 推力。滑動型：先施加 ${fmt('preAssemblyForce', { sep: '~' })} 推力，再於維持推力下以 ${fmt('preAssemblyTorqueSlip')} 扭矩微旋 ≤90°。兩力同時維持 ${fmt('preAssemblyHold', { sep: '~', unit: ' 秒' })}後完全釋放。`)}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Phase 2: Test Challenge Load */}
                  <div className="neo-tray rounded-xl p-3.5 space-y-2 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5">
                        <Gauge className="w-3.5 h-3.5 text-indigo-600" />
                        {isEn ? 'Phase 2: Challenge Load' : '階段二：定量考驗負載'}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[13px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {isEn ? 'Test Load' : '實測考驗'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 font-mono text-xs">
                      {CHALLENGE_FIELDS.filter(f => activeClause.quantitativeConditions[f.key]).map(f => (
                        <div key={f.key} className={`bg-[var(--neo-surface)] px-2 py-1.5 rounded-lg border ${f.border} ${f.wide ? 'col-span-full' : ''}`}>
                          <span className={`text-[13px] block font-sans ${f.label}`}>{isEn ? f.en : f.zh}</span>
                          <span className={`font-bold ${f.value}`}>
                            {translateQuantitativeCondition(activeClause.quantitativeConditions[f.key], isEn)}
                          </span>
                          <SourceChip source={getQuantSource(activeClause.id, f.key)} isEn={isEn} />
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Standard Test Procedure Steps */}
              {getClauseTestProcedureSteps(activeClause, isEn).length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    {isEn ? 'Standard Test Procedure Steps:' : '標準實驗流程步驟 (Standard Procedure Steps):'}
                  </span>
                  <div className="space-y-1.5">
                    {getClauseTestProcedureSteps(activeClause, isEn).map((step, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-[var(--neo-text)] neo-tray p-2.5 rounded-xl">
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Acceptance Criteria */}
              {getClauseAcceptanceCriteria(activeClause, isEn).length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    {isEn ? 'Statutory Acceptance Pass Criteria:' : '法定允收標準 (Pass Criteria):'}
                  </span>
                  <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-3.5 space-y-1.5">
                    {getClauseAcceptanceCriteria(activeClause, isEn).map((criteria, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-emerald-950">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-semibold">
                          {criteria}
                          {(() => {
                            const src = getCriterionSource(activeClause.id, idx);
                            if (!src || src.kind === 'not-applicable') return null;
                            const note = CRITERION_KIND_NOTE[src.kind];
                            return (
                              <span className="block text-[13px] font-normal text-slate-500 mt-0.5">
                                {isEn ? 'Source: ' : '依據：'}{src.ref}{note ? ` · ${isEn ? note.en : note.zh}` : ''}
                              </span>
                            );
                          })()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Common Non-conformances */}
              {getClauseCommonNonConformances(activeClause, isEn).length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    {isEn ? 'Common Engineering & Molding Failure Modes:' : '常見工程與射出失效模式 (Common Non-conformances):'}
                  </span>
                  <div className="bg-rose-50/50 border border-rose-200 rounded-xl p-3.5 space-y-1.5">
                    {getClauseCommonNonConformances(activeClause, isEn).map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-rose-950">
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Regulatory Tip */}
              {getClauseRegulatoryTip(activeClause, isEn) && (
                <div className="bg-blue-50/80 border border-blue-200/80 rounded-xl p-3.5 flex items-start space-x-2.5 text-xs text-blue-950">
                  <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <strong className="block text-blue-900 font-bold">{isEn ? 'Regulatory Audit Tip:' : '法規審查與確效指引:'}</strong>
                    <p className="leading-relaxed">{getClauseRegulatoryTip(activeClause, isEn)}</p>
                  </div>
                </div>
              )}

              {/* Embedded ISO Figure Renderer (If figure available for this clause or topic) */}
              {effectiveFigureKey && (() => {
                const figInfo = getAnnexCFigure(effectiveFigureKey);
                const topicFig = topic.figures?.find(f => f.svgKey === effectiveFigureKey || f.id === effectiveFigureKey);
                return (
                  <div className="pt-2 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        {isEn ? 'Standard Apparatus CAD Blueprint & Testing Curve:' : '規範實驗裝置、CAD 藍圖與測試動態曲線:'}
                      </span>
                      {topic.figures && topic.figures.length > 1 && (
                        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                          {topic.figures.map(fig => {
                            const isFigActive = effectiveFigureKey === fig.svgKey || effectiveFigureKey === fig.id;
                            return (
                              <button
                                key={fig.id}
                                onClick={() => setSelectedFigureKey(fig.svgKey)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 shrink-0 cursor-pointer ${
                                  isFigActive
                                    ? 'bg-blue-600 text-white shadow-xs'
                                    : 'neo-tray text-[var(--neo-muted)] border border-[var(--neo-border)]'
                                }`}
                              >
                                <span>{fig.svgKey === 'ISO20-FIG-B2' ? '📈' : '📐'}</span>
                                <span className="font-mono">{fig.id}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    <div className="neo-tray p-3 rounded-2xl flex justify-center">
                      <ISOStandardFigureRenderer
                        svgKey={effectiveFigureKey}
                        titleZh={figInfo?.nameZh || topicFig?.titleZh || getClauseTitle(activeClause, false)}
                        titleEn={figInfo?.name || topicFig?.titleEn || getClauseTitle(activeClause, true)}
                        standard={figInfo?.standardOwner || topicFig?.standard || activeClause.standard}
                        figureTypeZh={figInfo?.annexGroup || topicFig?.figureTypeZh || "規範圖解"}
                        descriptionZh={figInfo?.descriptionZh || topicFig?.descriptionZh || getClauseObjective(activeClause, false)}
                        descriptionEn={figInfo?.description || topicFig?.descriptionEn || getClauseObjective(activeClause, true)}
                        keyCallouts={figInfo?.svgHighlights || topicFig?.keyCallouts}
                      />
                    </div>

                    {/* Critical Dimensions & Geometric Features if available */}
                    {figInfo?.svgHighlights && figInfo.svgHighlights.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                          {isEn ? 'Critical Dimensions & Geometric Tolerances:' : '幾何特徵與關鍵公差量測 (Critical Dimensions):'}
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
                          {figInfo.svgHighlights.map((hl, idx) => (
                            <div key={idx} className="neo-tray p-2.5 rounded-xl">
                              <span className="text-[13px] text-slate-400 block font-sans">{isEn ? (hl.titleEn || translateHighlightText(hl.title, true)) : hl.title}</span>
                              <span className="font-bold text-slate-800 mt-0.5 block">{isEn ? (hl.valueEn || translateHighlightText(hl.value, true)) : hl.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

            </section>
          )}

          {/* Interactive Calculator (If Leakage Topic) */}
          {isLeakageTopic && (
            <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-blue-950 rounded-2xl p-4 text-white space-y-3 shadow-lg border border-blue-800/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-blue-800/50 pb-2">
                <div className="flex items-center space-x-2">
                  <span className="bg-blue-600 text-white font-mono font-bold text-[13px] px-2 py-0.5 rounded shadow-xs">
                    ISO 80369-20:2024 Annex B.4 / D.4
                  </span>
                  <h4 className="text-xs font-bold text-blue-100 flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-blue-400" />
                    {t.explorer.calculatorTitle}
                  </h4>
                </div>
                <span className="text-[13px] text-blue-300 font-mono">Q<sub>max</sub>{` = ${fmt('leakRateLimit', { prefix: '' })}`}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-xs">
                {/* Controls */}
                <div className="md:col-span-6 space-y-2 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                  <div className="flex items-center justify-between">
                    <label className="text-slate-300 font-medium">{t.explorer.calcVolume}</label>
                    <input
                      type="number"
                      min="0.5"
                      max="100"
                      step="0.5"
                      value={calcVolume}
                      onChange={(e) => setCalcVolume(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                      className="w-24 px-2 py-1 bg-slate-900 border border-slate-600 rounded text-right font-mono font-bold text-blue-300 focus:outline-none focus:border-blue-400"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-slate-300 font-medium">{t.explorer.calcTime}</label>
                    <input
                      type="number"
                      min="5"
                      max="60"
                      step="1"
                      value={calcTime}
                      onChange={(e) => setCalcTime(Math.max(1, parseFloat(e.target.value) || 1))}
                      className="w-24 px-2 py-1 bg-slate-900 border border-slate-600 rounded text-right font-mono font-bold text-blue-300 focus:outline-none focus:border-blue-400"
                    />
                  </div>
                  <div className="text-[13px] text-slate-300 font-mono pt-1">
                    {isEn ? 'Formula: ΔP max (Pa) = (5000 × Δt) / V (mL)' : '換算公式: ΔP max (Pa) = (5000 × Δt) / V (mL)'}
                  </div>
                </div>

                {/* Output */}
                <div className="md:col-span-6 bg-blue-900/40 p-3 rounded-xl border border-blue-700/50 flex flex-col justify-between space-y-2">
                  <span className="text-[13px] text-blue-200 font-semibold">{t.explorer.calcAllowableDecay}</span>
                  <div className="grid grid-cols-3 gap-2 text-center font-mono">
                    <div className="bg-slate-900/80 p-2 rounded-lg border border-blue-500/30">
                      <span className="text-[13px] text-slate-300 block">Pa</span>
                      <span className="text-xs font-black text-amber-300">{Math.round((5000 * calcTime) / calcVolume).toLocaleString()}</span>
                    </div>
                    <div className="bg-slate-900/80 p-2 rounded-lg border border-blue-500/30">
                      <span className="text-[13px] text-slate-300 block">kPa</span>
                      <span className="text-xs font-black text-emerald-300">{((5 * calcTime) / calcVolume).toFixed(2)}</span>
                    </div>
                    <div className="bg-slate-900/80 p-2 rounded-lg border border-blue-500/30">
                      <span className="text-[13px] text-slate-300 block">mbar</span>
                      <span className="text-xs font-black text-sky-300">{(((5000 * calcTime) / calcVolume) / 100).toFixed(1)}</span>
                    </div>
                  </div>
                  <p className="text-[13px] text-blue-300/80 leading-tight">
                    {isEn 
                      ? `Criteria: during hold time ${calcTime}s, measured decay ΔP ≤ ${((5 * calcTime) / calcVolume).toFixed(2)} kPa → Pass.` 
                      : `判定原則：持壓 ${calcTime}s 期間實測壓降 ΔP ≤ ${((5 * calcTime) / calcVolume).toFixed(2)} kPa → 合格 (Pass)。`}
                  </p>
                </div>
              </div>
            </div>
          )}

          </div>
        </div>

        {/* Drawer Footer */}
        <div className="bg-[var(--neo-inset)] border-t border-[var(--neo-border)] shrink-0">
          <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between text-xs text-slate-500">
            <span className="text-[13px] leading-snug pr-3">{isEn ? DISCLAIMER.shortEn : DISCLAIMER.shortZh} · v{APP_VERSION}</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-lg transition cursor-pointer min-h-[32px]"
            >
              {isEn ? 'Close (ESC)' : '關閉視窗 (ESC)'}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
