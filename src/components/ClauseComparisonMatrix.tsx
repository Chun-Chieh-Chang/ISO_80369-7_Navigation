import React, { useState } from 'react';
import { ISO_TOPICS, STANDARD_CLAUSE_DETAILS } from '../data/isoTopicsData';
import { ISO_CLAUSES } from '../data/isoData';
import { ISOStandardFigureRenderer } from './ISOStandardFigureRenderer';
import { getClauseSvgKey, getAnnexCFigure, formatClauseFixtureMatrix, formatPreAssemblyForClause, formatPreAssemblyBothTypes } from '../utils/isoHelpers';
import { useLanguage } from '../i18n/LanguageContext';
import { ClauseDetailDrawer } from './ClauseDetailDrawer';
import { useClauseDetailDrawer, findTopicForClause, ISO20_ROW_PREFIX } from '../hooks/useClauseDetailDrawer';
import { Table, Search, FileSpreadsheet, Filter, Info, CheckCircle2, AlertTriangle, ArrowUpDown, ChevronDown, ChevronUp, Eye, Sparkles, BookOpen } from 'lucide-react';
import ExcelJS from 'exceljs';

/** Shape of one derived comparison-matrix row (SSOT projection of ISO_CLAUSES). */
interface MatrixClauseRow {
  id: string;
  title: string;
  iso7: string;
  iso20: string;
  category: string;
  categoryZh: string;
  type: string;
  assemblyTorque: string;
  testPressure: string;
  testForce: string;
  testTorque: string;
  holdTime: string;
  fixture: string;
  criteria: string;
  risk: string;
  /** Clause 6.4 carries two legal load levels (Slip/L1 vs Lock/L2) selected in-row. */
  isClause64?: boolean;
  /** Shown when the clause applies no direct load of its own (e.g. 6.3 conditions, then tests to 6.1.1). */
  testLoadNote?: string;
}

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
  const clausesList = React.useMemo<MatrixClauseRow[]>(() => {
    const clause5Detail = STANDARD_CLAUSE_DETAILS['iso7-clause-5'];
    const c61Data = ISO_CLAUSES['6.1'];
    const c61Detail = STANDARD_CLAUSE_DETAILS['iso7-6.1'];
    const c62Data = ISO_CLAUSES['6.2'];
    const c62Detail = STANDARD_CLAUSE_DETAILS['iso7-6.2'];
    const c63Data = ISO_CLAUSES['6.3'];
    const c63Detail = STANDARD_CLAUSE_DETAILS['iso7-6.3'];
    const c64Data = ISO_CLAUSES['6.4'];
    const c64Detail = STANDARD_CLAUSE_DETAILS['iso7-6.4'];
    const c65Data = ISO_CLAUSES['6.5'];
    const c65Detail = STANDARD_CLAUSE_DETAILS['iso7-6.5'];
    const c66Data = ISO_CLAUSES['6.6'];
    const c66Detail = STANDARD_CLAUSE_DETAILS['iso7-6.6'];

    const isEn = language === 'en';
    return [
      {
        id: 'Clause 1',
        title: isEn ? 'Clause 1 Scope' : 'Clause 1 適用範圍 (Scope)',
        iso7: 'Clause 1',
        iso20: 'Clause 1',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Regulatory Scope Matrix' : '法規審查對照表',
        criteria: isEn 
          ? 'Specifies small-bore connectors intended for use in intravascular or subcutaneous applications'
          : '明確界定適用於血管（Intravascular）或皮下（Subcutaneous）注射/輸液設備之小口徑魯爾連接器範疇',
        risk: isEn ? 'Misclassification of intended use leads to regulatory rejection' : '產品預期用途劃分錯誤致審查退件'
      },
      {
        id: 'Clause 2',
        title: isEn ? 'Clause 2 Normative References' : 'Clause 2 規範性引用文件 (Normative References)',
        iso7: 'Clause 2',
        iso20: 'Clause 2',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Standards Traceability Register' : '標準追溯文件',
        criteria: isEn
          ? 'Mandatory reference to ISO 80369-1 (general requirements) and ISO 80369-20 (test methods)'
          : '強制引用 ISO 80369-1 (通用防錯要求) 與 ISO 80369-20 (通用測試方法) 規範版本',
        risk: isEn ? 'Citing superseded ISO 594 legacy standards' : '引用被廢止之舊版 ISO 594 標準'
      },
      {
        id: 'Clause 3',
        title: isEn ? 'Clause 3 Terms & Definitions' : 'Clause 3 術語與定義 (Terms & Definitions)',
        iso7: 'Clause 3',
        iso20: 'Clause 3',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'DHF Nomenclature Glossary' : 'DHF 專有名詞對照表',
        criteria: isEn
          ? 'Defines 8 terms: auxiliary dimension, Luer connector, Luer slip connector, Luer lock connector, normal use, rated, rigid material, semi-rigid material'
          : '定義 auxiliary dimension、Luer connector、Luer slip connector、Luer lock connector、normal use、rated、rigid material、semi-rigid material 共 8 個術語',
        risk: isEn ? 'Inconsistent nomenclature causing regulatory RFIs' : '圖面名詞與國際標準歧異導致審查補件'
      },
      {
        id: 'Clause 4',
        title: isEn ? 'Clause 4 General & Pre-assembly Procedure' : 'Clause 4 通用要求與預裝配程序 (General & Pre-assembly)',
        iso7: 'Clause 4',
        iso20: isEn ? 'B.4–I.4, K.4 (assembly step of each annex)' : 'B.4–I.4、K.4 (各附錄裝配步驟)',
        category: 'assembly',
        categoryZh: isEn ? 'Assembly' : '裝配',
        type: isEn ? 'Lock & Slip' : 'Lock & Slip',
        assemblyTorque: formatPreAssemblyBothTypes(isEn),
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: isEn ? '5 – 6 s' : '5 – 6 秒',
        fixture: isEn ? 'Rig capable of simultaneously applying 27.5 N axial force and 0.12 N·m torque (ISO 80369-20:2024, X.3.3), plus rotation control to 90° for slip' : '可同時施加 27.5 N 軸向推力與 0.12 N·m 扭矩之加載機構 (ISO 80369-20:2024, X.3.3)，滑動型另需 90° 旋轉角度控制',
        criteria: isEn
          ? 'Pre-assembly per ISO 80369-20:2024 X.4 b): lock applies collar torque 0.08–0.12 N·m first (to engage threads), then adds 26.5–27.5 N axial force while maintaining torque; slip applies 26.5–27.5 N first, then rotates ≤90° at ≤0.10 N·m while maintaining axial force. Both loads held simultaneously for 5–6 s then fully released prior to test.'
          : '性能測試前必須依 ISO 80369-20:2024 X.4 b) 執行標準預裝配，鎖定型與滑動型順序相反：鎖定型先旋至 0.08~0.12 N·m 扭矩（螺紋咬合），再於維持該扭矩下加 26.5~27.5 N 推力；滑動型先加 26.5~27.5 N 推力，再於維持推力下以 ≤0.10 N·m 扭矩微旋 ≤90°。兩力同時維持 5~6 秒確立 6% 錐面配合後完全釋放。',
        risk: isEn ? 'Failure to perform quantitative pre-assembly causes false leakage' : '預裝配未定量加壓致使假洩漏或螺紋損傷'
      },
      {
        id: 'Clause 5',
        title: isEn ? 'Clause 5 Dimensional Requirements (6% Taper)' : 'Clause 5 幾何尺寸與 6% 圓錐度驗證 (Dimensional Requirements)',
        iso7: 'Clause 5 (Figures B.1~B.8)',
        // ISO 80369-20 has no dimensional method; its Annex A is "Rationale and guidance".
        iso20: isEn ? 'N/A (verify against ISO 80369-7 Annex B)' : '不適用 (依 ISO 80369-7 Annex B 圖表驗證)',
        category: 'dimensional',
        categoryZh: isEn ? 'Dimensions' : '尺寸',
        type: 'Lock & Slip',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'CMM / Optical Comparator / Gauges (No Annex C Fixture)' : '三次元 CMM / 6% 光學投影儀 / 通止規 (無附錄 C 夾具)',
        criteria: isEn ? '6% (1:16.667) taper, engagement length >= 7.5mm, thread pitch 2.5mm' : (clause5Detail?.acceptanceCriteriaZh?.join('；') || '圓錐度 6% (1:16.667)、配合長度 ≥ 7.5mm、螺紋 Pitch 2.5mm'),
        risk: isEn ? 'Injection sinkage or taper deviation' : (clause5Detail?.commonNonConformancesZh?.join('；') || '射出保壓不足致錐度偏離 6% 或螺紋厚度超差')
      },
      {
        id: '6.1',
        title: isEn ? '6.1 Fluid Leakage (6.1.2 Decay vs 6.1.3 Liquid)' : '6.1 流體洩漏 (6.1.2 氣壓衰減法 vs 6.1.3 正壓液體法)',
        iso7: 'Clause 6.1',
        iso20: isEn ? 'Annex B (Pneumatic) / Annex C (Hydraulic)' : 'Annex B (氣壓) / Annex C (水壓)',
        category: c61Data?.category || 'leakage',
        categoryZh: isEn ? 'Leakage' : '洩漏',
        type: 'Lock & Slip',
        assemblyTorque: formatPreAssemblyForClause('6.1', isEn),
        testPressure: '300–330 kPa',
        testForce: '-',
        testTorque: '-',
        holdTime: isEn ? 'Decay (6.1.2): 15–20 s / Liquid (6.1.3): 30–35 s' : '氣壓法 (6.1.2): 15–20 秒　/　水壓法 (6.1.3): 30–35 秒（二選一）',
        fixture: formatClauseFixtureMatrix('6.1', isEn),
        criteria: isEn ? (c61Data?.passCriteria || 'Hydraulic (6.1.3): No falling drop of water over 30-35 s at 300-330 kPa. Pneumatic (6.1.2): Leakage rate <= 0.005 Pa*m3/s over 15-20 s at 300-330 kPa.') : (c61Data?.passCriteriaZh || '【正壓液體洩漏 (6.1.3 水壓法)】加壓 300~330 kPa 持壓 30~35s，目視無水滴滲漏滴落；【壓力衰減洩漏 (6.1.2 氣壓法)】加壓 300~330 kPa 持壓 15~20s 測 ΔP，洩漏率 ≤ 0.005 Pa·m³/s'),
        risk: isEn ? 'Molding flash or taper shrink deformation' : (c61Detail?.commonNonConformancesZh?.join('；') || '射出成型毛邊、6% 錐度縮水變形')
      },
      {
        id: '6.2',
        title: isEn ? '6.2 Sub-atmospheric Air Leakage (Vacuum)' : '6.2 負壓空氣洩漏 (Sub-atmospheric Air Leakage)',
        iso7: 'Clause 6.2',
        // ISO 80369-7:2021 6.2 cites Annex D only (Annex K is not a conformance route).
        iso20: isEn ? 'Annex D (Vacuum Decay)' : 'Annex D (負壓衰減)',
        category: c62Data?.category || 'leakage',
        categoryZh: isEn ? 'Leakage' : '洩漏',
        type: 'Lock & Slip',
        assemblyTorque: formatPreAssemblyForClause('6.2', isEn),
        testPressure: isEn ? '80.0–88.0 kPa Vacuum' : '80.0–88.0 kPa 真空',
        testForce: '-',
        testTorque: '-',
        holdTime: isEn ? `${c62Data?.holdTimeSec.min}–${c62Data?.holdTimeSec.max} s` : `${c62Data?.holdTimeSec.min}–${c62Data?.holdTimeSec.max} 秒`,
        fixture: formatClauseFixtureMatrix('6.2', isEn),
        criteria: isEn ? (c62Data?.passCriteria || 'Shall not exceed a leakage rate of 0.005 Pa*m3/s over 15-20 s at 80.0-88.0 kPa vacuum (Annex D)') : (c62Data?.passCriteriaZh || '在 80.0 kPa–88.0 kPa 負壓真空下保持 15–20 秒，空氣洩漏率不超過 0.005 Pa·m³/s (Annex D)'),
        risk: isEn ? 'Micro-void formation during vacuum causing air embolism' : (c62Detail?.commonNonConformancesZh?.join('；') || '負壓時錐面微幅收縮脫離產生微氣孔致氣栓')
      },
      {
        id: '6.3',
        title: isEn ? '6.3 Stress Cracking (48h conditioning)' : '6.3 應力龜裂 (Stress Cracking)',
        iso7: 'Clause 6.3',
        iso20: isEn ? 'Annex E (48 h Assembly Hold)' : 'Annex E (裝配靜置 48h)',
        category: c63Data?.category || 'durability',
        categoryZh: isEn ? 'Durability' : '耐久',
        type: 'Lock & Slip',
        assemblyTorque: formatPreAssemblyForClause('6.3', isEn),
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        testLoadNote: isEn ? 'N/A — condition ≥ 48 h, then test to 6.1.1' : 'N/A — 靜置 ≥ 48 小時後依 6.1.1 測試',
        holdTime: isEn ? '≥ 48 Hours' : '≥ 48 小時',
        fixture: formatClauseFixtureMatrix('6.3', isEn),
        criteria: isEn ? 'Meet the requirements of Clause 6.1.1 after 48 h assembly hold per ISO 80369-20 Annex E (No visual crack requirement in ISO standard)' : '依 6.1.1 執行洩漏測試並合格即可（法規無目視裂紋要求）',
        risk: isEn ? 'Residual injection stress causing delayed hoop cracking' : (c63Detail?.commonNonConformancesZh?.join('；') || 'PC/PMMA 材質射出殘留內應力高，受長效過盈應力作用發生爆裂')
      },
      {
        id: '6.4',
        title: isEn ? '6.4 Resistance to Separation from Axial Load' : '6.4 抗軸向負載分離 (Resistance to Separation from Axial Load)',
        iso7: 'Clause 6.4',
        iso20: 'Annex F',
        category: c64Data?.category || 'mechanical',
        categoryZh: isEn ? 'Mechanical' : '機械',
        type: `Lock (${c64Data?.testForceN?.max || 35}N) / Slip (${c64Data?.testForceN?.min || 23}N)`,
        assemblyTorque: formatPreAssemblyForClause('6.4', isEn),
        testPressure: '-',
        testForce: '23–25 N (Slip/L1) / 32–35 N (Lock/L2)',
        testTorque: '-',
        holdTime: isEn ? `${c64Data?.holdTimeSec.min}–${c64Data?.holdTimeSec.max} s` : `${c64Data?.holdTimeSec.min}–${c64Data?.holdTimeSec.max} 秒`,
        fixture: formatClauseFixtureMatrix('6.4', isEn),
        criteria: isEn ? (c64Data?.passCriteria || 'Shall remain assembled without separation while subjected to axial load for 10-15 s.') : (c64Data?.passCriteriaZh || '在 23 N–25 N（Slip/L1）或 32 N–35 N（Lock/L2）軸向拉力下維持 10–15 秒，接頭不得脫開分離'),
        risk: isEn ? 'Insufficient thread engagement depth leading to sheared lugs' : (c64Detail?.commonNonConformancesZh?.join('；') || '螺紋咬合深度不足，耳翼被直接剪切拉平'),
        isClause64: true
      },
      {
        id: '6.5',
        title: isEn ? '6.5 Resistance to Separation from Unscrewing' : '6.5 抗旋鬆分離 (Resistance to Separation from Unscrewing)',
        iso7: 'Clause 6.5',
        // ISO 80369-7:2021 6.5 cites Annex G only (Annex I is not a conformance route).
        iso20: isEn ? 'Annex G (Unscrewing)' : 'Annex G (反旋)',
        category: c65Data?.category || 'mechanical',
        categoryZh: isEn ? 'Mechanical' : '機械',
        type: 'Lock only',
        assemblyTorque: formatPreAssemblyForClause('6.5', isEn),
        testPressure: '-',
        testForce: '-',
        testTorque: `${(c65Data?.testTorqueNm?.min ?? 0.018).toFixed(3)}–${(c65Data?.testTorqueNm?.max ?? 0.020).toFixed(3)} N·m` + (isEn ? ' (Reverse)' : ' (反向)'),
        holdTime: isEn ? `${c65Data?.holdTimeSec.min}–${c65Data?.holdTimeSec.max} s` : `${c65Data?.holdTimeSec.min}–${c65Data?.holdTimeSec.max} 秒`,
        fixture: formatClauseFixtureMatrix('6.5', isEn),
        criteria: isEn ? (c65Data?.passCriteria || 'Shall not separate from the reference connector when subjected to an unscrewing torque of between 0.018 N·m and 0.020 N·m for 10–15 s.') : (c65Data?.passCriteriaZh || '裝配後施加 0.018 N·m–0.020 N·m 的反向旋鬆扭矩維持 10–15 秒，接頭不得自行旋鬆脫開'),
        risk: isEn ? 'Excessive mold release agents causing self-loosening' : (c65Detail?.commonNonConformancesZh?.join('；') || '材料表面太滑（脫模劑/潤滑劑過量）致自鎖失敗')
      },
      {
        id: '6.6',
        title: isEn ? '6.6 Resistance to Overriding' : '6.6 抗過載滑牙測試 (Resistance to Overriding)',
        iso7: 'Clause 6.6',
        iso20: 'Annex H',
        category: c66Data?.category || 'mechanical',
        categoryZh: isEn ? 'Mechanical' : '機械',
        type: 'Lock only',
        assemblyTorque: formatPreAssemblyForClause('6.6', isEn),
        testPressure: '-',
        testForce: '-',
        testTorque: `${c66Data?.testTorqueNm?.min || 0.15}–${c66Data?.testTorqueNm?.max || 0.17} N·m`,
        holdTime: isEn ? `${c66Data?.holdTimeSec.min}–${c66Data?.holdTimeSec.max} s` : `${c66Data?.holdTimeSec.min}–${c66Data?.holdTimeSec.max} 秒`,
        fixture: formatClauseFixtureMatrix('6.6', isEn),
        criteria: isEn ? 'Threads/lugs shall not override reference connector and show no cocking under 0.15–0.17 N·m torque for 5–10 s (ISO 80369-20 Annex H.4 d)' : (c66Data?.passCriteriaZh || '施加 0.15 N·m–0.17 N·m 破壞性扭矩維持 5–10 秒，螺紋或耳翼不得越過滑脫（不滑牙），且接頭無歪斜 (No cocking)（ISO 80369-20 Annex H.4 d）'),
        risk: isEn ? 'Polymer hoop expansion leading to thread override' : (c66Detail?.commonNonConformancesZh?.join('；') || 'PP 等低剛性材料環向膨脹 (Hoop Expansion) 脫牙')
      },
      {
        id: 'Annex C',
        title: isEn ? 'Annex C Standard Reference Connectors' : 'Annex C 金屬標準參考連接器 (Reference Connectors)',
        iso7: 'Annex C (Figures C.1~C.6)',
        iso20: isEn ? 'X.3.2 of Annexes B–I, K (reference connector per application part)' : 'Annex B~I、K 之 X.3.2 (依應用標準指定參考接頭)',
        category: 'assembly',
        categoryZh: isEn ? 'Fixtures' : '夾具',
        type: 'Fig.C.1 ~ Fig.C.6',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Hardened SS Precision Fixtures (E > 3,433 MPa, Ra ≤ 0.8 µm / 17-4PH ≥45 HRC or Nitrided 316)' : '硬化不鏽鋼精密夾具 (ISO: E > 3,433 MPa, Ra ≤ 0.8 µm / 實務: 17-4PH ≥45 HRC 或 316 氮化)',
        criteria: isEn ? 'Complies with ISO 80369-7 Annex C reference connectors; Fig. C.3 has 2.71mm worst-case lug; Fig. C.6 has worst-case thread' : '符合 ISO Annex C 精密金屬測試夾具 (硬化處理/Ra≤0.8μm)，Fig.C.3 具備 2.71mm 最壞情況窄耳翼，Fig.C.6 具備最壞情況公螺紋',
        risk: isEn ? 'Failure to calibrate fixtures voids all verification data' : '未定期校正參考夾具尺寸導致全盤測試結果無效'
      },
      {
        id: 'Annex A/D/E',
        title: isEn ? 'Annex A / D / E Rationale, Device Assessment & Usability Summary' : 'Annex A / D / E 原理說明、器材評估與可用性要求摘要',
        iso7: 'Annex A, D, E',
        iso20: isEn ? 'Annex A (Rationale and guidance)' : 'Annex A (原理與指引)',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Regulatory Guidance & Standards Register' : '法規綜合說明文件',
        criteria: isEn ? 'ISO 80369-7: rationale (Annex A), assessment of devices and their connection attributes (Annex D), usability requirements summary: user profile, use scenarios, use environments (Annex E). ISO 80369-20 Annex A: rationale for each test method.' : 'ISO 80369-7：原理說明 (Annex A)、醫療器材及其連接屬性評估 (Annex D)、可用性要求摘要：使用者輪廓、使用情境、使用環境 (Annex E)。ISO 80369-20 Annex A：各試驗方法之原理與指引。',
        risk: isEn ? 'Missing scientific justifications in risk management files' : '風險管理文件中漏引 Annex A 科學說明'
      },
      {
        id: 'Annex F',
        title: isEn ? 'Annex F Summary of Luer Connector Design Requirements' : 'Annex F 魯爾接頭設計要求摘要',
        iso7: 'Annex F',
        iso20: isEn ? '— (no counterpart)' : '— (無對應)',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Regulatory documentation' : '法規文件',
        criteria: isEn ? 'Table F.1, 33 criteria: 300 kPa max / 80 kPa sub-atmospheric, 0 to 1 200 ml/min, bore 0 to 2.9 mm, −40 °C to 60 °C, rigid > 3 433 MPa, semi-rigid 700 to 3 433 MPa.' : 'Table F.1 共 33 項：最大 300 kPa / 負壓 80 kPa、0~1 200 ml/min、內徑 0~2.9 mm、−40~60 °C、剛性 > 3 433 MPa、半剛性 700~3 433 MPa。',
        risk: isEn ? 'Using the item 17 forces (23 N / 32 N, ISO 594) as the 6.4 criterion' : '誤以項目 17 之 23 N / 32 N（ISO 594）作為 6.4 判定值'
      },
      {
        id: 'Annex G',
        title: isEn ? 'Annex G Summary of Design Assessment' : 'Annex G 魯爾接頭設計評估摘要',
        iso7: 'Annex G',
        iso20: isEn ? '— (no counterpart)' : '— (無對應)',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Regulatory documentation' : '法規文件',
        criteria: isEn ? 'CAD non-interconnectable analysis; Table G.1: male Luer to N1 male misconnection possible (acceptable risk, G.2.2); female slip to E1 female and to N2 male not interconnectable (G.2.3, G.2.4).' : 'CAD 非互接分析；Table G.1：公魯爾 ↔ N1 公接頭可能誤接（可接受風險，G.2.2）；母滑動 ↔ E1 母接頭、N2 公接頭不可互接（G.2.3、G.2.4）。',
        risk: isEn ? 'Risk file omits the known male Luer to N1 male misconnection' : '風險檔案漏列公魯爾 ↔ N1 公接頭已知誤接'
      },
      {
        id: 'Annex H',
        title: isEn ? 'Annex H Reference to the Essential Principles (ISO 16142-1)' : 'Annex H 基本原則對照 (ISO 16142-1)',
        iso7: 'Annex H',
        iso20: isEn ? '— (no counterpart)' : '— (無對應)',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Regulatory documentation' : '法規文件',
        criteria: isEn ? 'Essential principles 8.5, 12.1, 17.4, 17.5 → Clauses 4, 5, 6; partially covered.' : '基本原則 8.5、12.1、17.4、17.5 → Clause 4、5、6；僅部分涵蓋。',
        risk: isEn ? 'Claiming full coverage of these principles' : '宣稱完全涵蓋上述基本原則'
      },
      {
        id: 'Annex I',
        title: isEn ? 'Annex I Reference to the EU MDR GSPR' : 'Annex I EU MDR GSPR 對照',
        iso7: 'Annex I',
        iso20: isEn ? '— (no counterpart)' : '— (無對應)',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Regulatory documentation' : '法規文件',
        criteria: isEn ? 'GSPR 10.5, 14.1, 20.4, 20.5 → Clauses 4, 5, 6 (partially covered); Machinery Directive EHSR 1.5.4 → Clauses 4, 5, 6.' : 'GSPR 10.5、14.1、20.4、20.5 → Clause 4、5、6（僅部分涵蓋）；機械指令 EHSR 1.5.4 → Clause 4、5、6。',
        risk: isEn ? 'Citing this document for a GSPR not listed in Table I.1' : '引用本標準作為 Table I.1 未列 GSPR 之證據'
      },
      {
        id: 'Annex J',
        title: isEn ? 'Annex J Alphabetized Index of Defined Terms' : 'Annex J 定義術語字母索引',
        iso7: 'Annex J',
        iso20: isEn ? '— (no counterpart)' : '— (無對應)',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Regulatory documentation' : '法規文件',
        criteria: isEn ? '31 terms: 8 defined in Clause 3 (3.1 to 3.8); others from ISO 80369-1:2018, ISO 14971:2019, ISO 80369-20:2015 and IEC 62366-1:2015.' : '31 個術語：8 個由 Clause 3 定義 (3.1~3.8)；其餘引自 ISO 80369-1:2018、ISO 14971:2019、ISO 80369-20:2015、IEC 62366-1:2015。',
        risk: isEn ? 'Mixing male / female (ISO 80369-7) with cone / socket (ISO 80369-20:2024) without a note' : '混用 male / female 與 cone / socket 而未註明對應'
      },
      {
        id: `${ISO20_ROW_PREFIX}Annex I`,
        title: isEn ? 'Annex I Disconnection by Unscrewing (not cited by ISO 80369-7)' : 'Annex I 旋鬆拆卸測試 (ISO 80369-7 未引用)',
        iso7: isEn ? '— (not cited)' : '— (未引用)',
        iso20: 'Annex I',
        category: 'mechanical',
        categoryZh: isEn ? 'Supplementary' : '補充參考',
        type: isEn ? 'Per application part' : '依應用標準',
        assemblyTorque: isEn ? 'Per I.4 a): lock / slip, as in the Clause 4 row' : '依 I.4 a)：鎖定型 / 滑動型，同 Clause 4 列',
        testPressure: '-',
        testForce: '-',
        testTorque: isEn ? 'Increasing to separation; record peak' : '漸增至分離，記錄峰值',
        holdTime: isEn ? 'Rest 10–15 min after assembly' : '裝配後靜置 10–15 分鐘',
        fixture: isEn ? 'Reference connector per application part; torque means ≥ 0.24 N·m (I.3.4)' : '依應用標準之參考接頭；扭矩量測能力 ≥ 0.24 N·m (I.3.4)',
        criteria: isEn ? 'Peak unscrewing torque must not exceed the limit of the application part. ISO 80369-7:2021 sets no limit; clause 6.5 uses Annex G.' : '峰值旋鬆扭矩不得超過應用標準上限；ISO 80369-7:2021 未規定上限，6.5 仍依 Annex G。',
        risk: isEn ? 'Using Annex I in place of Annex G for clause 6.5' : '誤以 Annex I 取代 6.5 規定之 Annex G'
      },
      {
        id: `${ISO20_ROW_PREFIX}Annex J`,
        title: isEn ? 'Annex J Variable Data for Statistical Analysis' : 'Annex J 試驗方法修改為變量數據以進行統計分析',
        iso7: isEn ? '— (optional for 6.1, 6.2, 6.4–6.6)' : '— (可選用於 6.1、6.2、6.4~6.6)',
        iso20: 'Annex J',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Apparatus of the original method; statistics software' : '同原試驗方法裝置；統計軟體',
        criteria: isEn ? 'Normality per ISO 5479; one-sided tolerance limit x̄ ± k·s per ISO 16269-6:2014 must meet the application-part limit (J.2, J.3).' : '依 ISO 5479 檢驗常態性；依 ISO 16269-6:2014 計算單側容許限 x̄ ± k·s，須符合應用標準判定值 (J.2、J.3)。',
        risk: isEn ? 'Testing metal connectors to failure can damage the reference connector' : '金屬受測接頭測試至失效可能損壞參考接頭'
      },
      {
        id: `${ISO20_ROW_PREFIX}Annex K`,
        title: isEn ? 'Annex K Air Leakage During Aspiration (new in 2024; not cited by ISO 80369-7)' : 'Annex K 抽吸過程空氣洩漏 (2024 新增；ISO 80369-7 未引用)',
        iso7: isEn ? '— (not cited; 6.2 uses Annex D)' : '— (未引用；6.2 依 Annex D)',
        iso20: 'Annex K',
        category: 'leakage',
        categoryZh: isEn ? 'Supplementary' : '補充參考',
        type: isEn ? 'Per application part' : '依應用標準',
        assemblyTorque: isEn ? 'Per K.4 b): lock / slip, as in the Clause 4 row' : '依 K.4 b)：鎖定型 / 滑動型，同 Clause 4 列',
        testPressure: isEn ? 'Sub-atmospheric, per application part' : '負壓，依應用標準',
        testForce: '-',
        testTorque: '-',
        holdTime: isEn ? 'Test period per application part (after ≤ 20 s settling)' : '依應用標準 (初始氣泡 ≤ 20 秒停止後計時)',
        fixture: isEn ? 'Transparent water vessel above the connector, vacuum source, gauge ±1 % (Figure K.1)' : '接頭上方透明水槽、真空源、±1% 壓力計 (Figure K.1)',
        criteria: isEn ? 'No continuous stream of bubbles during the test period (K.4 f).' : '測試期間無連續氣泡流 (K.4 f)。',
        risk: isEn ? 'Using Annex K in place of Annex D for clause 6.2' : '誤以 Annex K 取代 6.2 規定之 Annex D'
      },
      {
        id: `${ISO20_ROW_PREFIX}Annex L`,
        title: isEn ? 'Annex L Reference to the IMDRF Essential Principles' : 'Annex L IMDRF 基本原則對照',
        iso7: isEn ? '— (ISO 80369-7 Annex H / I are its own equivalents)' : '— (ISO 80369-7 另有 Annex H / I 對照)',
        iso20: 'Annex L (Table L.1)',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Regulatory documentation' : '法規文件',
        criteria: isEn ? 'Essential principles 5.3.3, 5.5.1, 5.5.5 (IMDRF/GRRP WG/N47:2018) → Clause 4, Annexes B to K; each only partially covered.' : 'IMDRF/GRRP WG/N47:2018 基本原則 5.3.3、5.5.1、5.5.5 → Clause 4、Annex B~K；皆僅部分涵蓋。',
        risk: isEn ? 'Claiming full coverage of these principles from ISO 80369-20 alone' : '僅憑 ISO 80369-20 宣稱完全符合上述基本原則'
      },
      {
        id: `${ISO20_ROW_PREFIX}Annex M`,
        title: isEn ? 'Annex M Alphabetized Index of Defined Terms' : 'Annex M 定義術語字母索引',
        iso7: isEn ? '— (ISO 80369-7 Annex J is its own index)' : '— (ISO 80369-7 另有 Annex J 術語索引)',
        iso20: 'Annex M',
        category: 'general',
        categoryZh: isEn ? 'General' : '一般',
        type: isEn ? 'All Connectors' : '所有接頭',
        assemblyTorque: '-',
        testPressure: '-',
        testForce: '-',
        testTorque: '-',
        holdTime: '-',
        fixture: isEn ? 'Regulatory documentation' : '法規文件',
        criteria: isEn ? '13 defined terms: type test (3.1) defined here; others from ISO 80369-1 and ISO 14971:2019.' : '13 個定義術語：type test (3.1) 為本標準定義；其餘引自 ISO 80369-1 與 ISO 14971:2019。',
        risk: isEn ? 'Using the 2015 male / female terms instead of cone / socket' : '沿用 2015 版 male / female 用語而非 cone / socket'
      }
    ];
  }, [language]);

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
      ? [{ key: 'id', width: 10 }, { key: 'iso7', width: 26 }, { key: 'iso20', width: 18 }, { key: 'type', width: 14 }, { key: 'asm', width: 30 }, { key: 'load', width: 22 }, { key: 'hold', width: 14 }, { key: 'fixture', width: 20 }, { key: 'criteria', width: 48 }]
      : [{ key: 'id', width: 10 }, { key: 'iso7', width: 26 }, { key: 'iso20', width: 18 }, { key: 'type', width: 14 }, { key: 'asm', width: 32 }, { key: 'load', width: 24 }, { key: 'hold', width: 12 }, { key: 'fixture', width: 20 }, { key: 'criteria', width: 50 }];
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
      ? ['Clause', 'ISO 80369-7 Clause', 'ISO 80369-20 Annex', 'Type', 'Pre-assembly Condition', 'Test Load', 'Hold Time', 'Reference Fixture', 'PASS Criteria']
      : ['條文號', 'ISO 80369-7 條文', 'ISO 80369-20 附錄', '適用類型', '預裝配條件', '定量加載考驗', '保持時間', '指定金屬夾具', '合格 PASS 標準'];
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
      [c.id, c.iso7, c.iso20, c.type, c.assemblyTorque, testLoad, c.holdTime, c.fixture, c.criteria].forEach((val, i) => {
        const cell = row.getCell(i + 1);
        cell.value = val;
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } };
        cell.alignment = { vertical: 'middle', wrapText: true };
        cell.border = thinBorder;
        if (i === 0) { cell.font = { name: 'Segoe UI', size: 9.5, bold: true, color: { argb: '1E3A8A' } }; cell.alignment = { vertical: 'middle', horizontal: 'center' }; }
        else if (i === 8) { cell.font = { name: 'Segoe UI', size: 8.5, color: { argb: '334155' } }; }
        else { cell.font = { name: 'Segoe UI', size: 9, color: { argb: '1E293B' } }; }
      });
    });
    ws.autoFilter = `A3:I${3 + clausesList.length}`;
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
                      <span className="bg-blue-600 text-white font-mono font-bold text-xs px-2.5 py-0.5 rounded-md shadow-2xs">
                        {clause.id}
                      </span>
                      <span className="bg-[var(--neo-inset)] text-[var(--neo-text)] text-[12px] font-bold px-2 py-0.5 rounded-md">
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
                    <span className="text-slate-400 block text-[11px]">{language === 'en' ? 'ISO 80369-7 Clause:' : 'ISO 80369-7 條文:'}</span>
                    <strong className="text-blue-900">{clause.iso7}</strong>
                  </div>
                  <div className="bg-indigo-50/50 p-2 rounded-xl border border-indigo-100">
                    <span className="text-indigo-500 block text-[11px]">{language === 'en' ? 'ISO 80369-20 Annex:' : 'ISO 80369-20 附錄:'}</span>
                    <strong className="text-indigo-900">{clause.iso20}</strong>
                  </div>
                </div>

                {/* Parameter Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="bg-blue-50/40 p-2.5 rounded-xl border border-blue-100/80">
                    <span className="font-bold text-blue-900 block text-[11px] mb-0.5">{language === 'en' ? 'Pre-assembly Condition:' : '預裝配前置條件:'}</span>
                    <span className="font-mono text-slate-800">{clause.assemblyTorque}</span>
                  </div>
                  <div className="bg-indigo-50/40 p-2.5 rounded-xl border border-indigo-100/80">
                    <span className="font-bold text-indigo-900 block text-[11px] mb-0.5">{language === 'en' ? 'Applied Test Load:' : '實測考驗負載:'}</span>
                    {clause.isClause64 ? (
                      <div className="space-y-1.5">
                        <span className="block text-[10px] font-semibold text-slate-500">{t.comparisonMatrix.testTypeToggleLabel}</span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => setSelectedType64('lock')}
                            aria-pressed={selectedType64 === 'lock'}
                            className={`px-2 py-1 rounded-lg text-[10px] font-medium transition-all cursor-pointer ${
                              selectedType64 === 'lock' ? 'bg-blue-600 text-white shadow-xs' : 'neo-tray text-[var(--neo-muted)]'
                            }`}
                          >
                            {t.comparisonMatrix.filterLock}
                          </button>
                          <button
                            onClick={() => setSelectedType64('slip')}
                            aria-pressed={selectedType64 === 'slip'}
                            className={`px-2 py-1 rounded-lg text-[10px] font-medium transition-all cursor-pointer ${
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
                    <span className="font-bold text-amber-900 block text-[11px] mb-0.5">{language === 'en' ? 'Hold Time & Fixture:' : '持壓時間 & 金屬夾具:'}</span>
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
                        <p className="text-[10px] text-slate-500 leading-snug">{t.figureTier.quickHint}</p>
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
                <th className="py-3 px-4 w-12 text-center">{t.comparisonMatrix.colClause}</th>
                <th className="py-3 px-4 min-w-[160px]">{t.comparisonMatrix.colTestName}</th>
                <th className="py-3 px-4">{t.comparisonMatrix.colIso7}</th>
                <th className="py-3 px-4">{t.comparisonMatrix.colIso20}</th>
                <th className="py-3 px-4">
                  <div>{t.comparisonMatrix.colPreAssembly}</div>
                  <span className="text-[10px] text-blue-600 font-normal block normal-case">{t.comparisonMatrix.colPreAssemblySub}</span>
                </th>
                <th className="py-3 px-4">
                  <div>{t.comparisonMatrix.colTestLoad}</div>
                  <span className="text-[10px] text-indigo-700 font-normal block normal-case">{t.comparisonMatrix.colTestLoadSub}</span>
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
                      <td className="py-3 px-4 font-bold font-mono text-center text-blue-700 bg-[var(--neo-inset)]/50">
                        {clause.id}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">
                        <div>{clause.title}</div>
                        <span className="text-[11px] font-mono text-slate-400 font-normal block mt-0.5">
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
                                className={`px-2 py-1 rounded-lg text-[10px] font-medium transition-all cursor-pointer ${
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
                                className={`px-2 py-1 rounded-lg text-[10px] font-medium transition-all cursor-pointer ${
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
                        <td colSpan={10} className="p-4 sm:p-6">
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

                            <p className="text-[11px] text-slate-500 leading-snug -mt-1">{t.figureTier.quickHint}</p>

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
