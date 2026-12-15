import { ISOTopic, StandardClauseDetail, PreAssemblyCondition } from '../types';

export const ISO_TOPICS: ISOTopic[] = [
  {
    id: 'fluid-leakage',
    titleZh: '1. 正壓流體洩漏測試 (Fluid Leakage)',
    titleEn: 'Liquid Leakage by Pressure',
    category: 'leakage',
    categoryZh: '洩漏與氣密',
    iconName: 'Droplets',
    shortSummaryZh: '評估 6% 魯爾錐面與螺紋在 300~330 kPa 加壓下的密封防漏能力 (水滴法無水滴 / 壓降法漏率 ≤ 0.005 Pa·m³/s)。',
    detailedDescriptionZh: '正壓流體洩漏測試為醫療級魯爾接頭最基礎且核心的驗證項目。接頭依標準預裝配程序（鎖定型先旋至 0.08~0.12 N·m 扭矩再施加 26.5~27.5 N 推力；滑動型先施加 26.5~27.5 N 推力再以 ≤0.10 N·m 扭矩微旋 ≤90°，維持 5~6 秒後釋放）旋合於標準參考金屬夾具後，於 300 kPa 至 330 kPa 下驗證防漏安全性（可採用更高的施加壓力）。依 ISO 80369-7 6.1.1，須以下列兩法【擇一】評估：若採用【氣壓壓降法（6.1.2，介質為空氣，屬氣密測試，程序見 ISO 80369-20 Annex B）】，持壓 15~20 秒且極限洩漏率必須遵循 ≤ 0.005 Pa·m³/s 規定。根據 ISO 80369-20:2024 最新修訂，已取消洩漏率 Q 的計算公式，改為直接記錄測試期間的壓力變化值（壓降 ΔP），透過理想氣體狀態方程 ΔP_max = (Q_max × Δt) / V 進行物理換算；若採用【水壓滴落法（6.1.3，介質為水，非氣密測試，程序見 ISO 80369-20 Annex C）】，持壓 30~35 秒且目視不得有足以形成落滴之水滴洩漏。注意：壓力、持壓時間與判定值皆由 ISO 80369-7 條文規定，ISO 80369-20 的 Annex B / C 僅規範測試程序。',
    keyParameters: [
      { label: '裝配扭矩 Assembly Torque', value: '0.08 - 0.12 (Lock) / ≤ 0.10 (Slip)', unit: 'N·m' },
      { label: '測試壓力 Test Pressure', value: '300 - 330', unit: 'kPa' },
      { label: '氣壓壓降極限 Max Leakage Rate', value: '≤ 0.005', unit: 'Pa·m³/s' },
      { label: '水滴法持壓 Hold Time', value: '30 - 35', unit: '秒' },
      { label: '壓降法持壓 Hold Time', value: '15 - 20', unit: '秒' },
      { label: '預處理環境 Preconditioning (ISO 80369-20)', value: '(20 ± 5)°C, (50 ± 10)% RH, ≥24h' },
      { label: '測試執行環境 Test Environment', value: '15°C – 30°C, 10% – 70% RH' },
      { label: '判定值來源 Source of Values', value: 'ISO 80369-7:2021 6.1.2 (氣壓法 / Annex B) 或 6.1.3 (水壓法 / Annex C)，擇一 (6.1.1)' }
    ],
    relatedISO7Clauses: ['6.1'],
    relatedISO20Annexes: ['Annex B', 'Annex C'],
    relatedRefConnectors: ['C.1', 'C.4', 'C.2', 'C.5'],
    engineeringRiskZh: '塑膠模具毛邊、錐度不均（非 6% 圓錐）、射出縮水造成圓度不良，均會直接導致加壓時流體自錐面隙縫滲漏。測試管路使用易膨脹軟管會造成體積 V 變大，致使壓降判定失真。',
    auditFocusZh: '確認測試設備壓力感測器精度（±0.3%），夾具是否有定期更換，乾燥拭紙檢驗是否有水痕擴散。若採用 Annex J 統計量化驗證（J.2.1），需直接記錄壓降實測值 ΔP 並計算單側公差上限（UTL）。',
    tags: ['300kPa', '正壓', '水壓', '6.1', 'Annex B', 'Annex C', '漏水滴落'],
    figures: [
      {
        id: 'ISO20-FIG-B1',
        titleZh: '壓降法正壓流體洩漏測試裝置圖',
        titleEn: 'Pressure Decay Positive Pressure Leakage Apparatus',
        standard: 'ISO 80369-20:2024 Annex B',
        figureType: 'apparatus',
        figureTypeZh: '測試裝置示意圖',
        descriptionZh: '本圖展示 ISO 80369-20 Annex B 氣壓衰減洩漏試驗架構，包含加壓源、精密調壓閥 (±0.3% 精度感測器)、截止閥 S1、金屬參考夾具 (Fig.C.1/C.2/C.4/C.5，依受測件公母與鎖定/滑動型擇一) 與受測魯爾接頭。加壓至 300~330 kPa 保持 15~20 秒量測壓力衰減量 ΔP。',
        descriptionEn: 'Illustrates the ISO 80369-20 Annex B pneumatic pressure decay leakage test apparatus, including the pressure source, precision pressure regulator (±0.3% accuracy sensor), stop valve S1, metal reference fixture (Fig.C.1/C.2/C.4/C.5, as appropriate to the connector under test), and the Luer connector under test. Pressurized to 300–330 kPa and held for 15–20 s to measure pressure drop ΔP.',
        selectionReasonZh: '🛠️ [物理測試架設藍圖] 入選原因：本圖為 ISO 80369-20 Annex B 氣壓衰減洩漏測試之實體儀器與管路架構圖。正壓流體洩漏 (6.1) 可採用此方法進行高精度自動化定量判定，故納入作為試驗設備與閥門控制指引。',
        selectionReasonEn: '🛠️ [Physical Test Apparatus Blueprint] Rationale: This is the physical instrument and piping schematic for ISO 80369-20 Annex B pneumatic pressure decay leakage testing. Positive-pressure fluid leakage (Clause 6.1) can be quantitatively verified with high precision using this method, making it the definitive reference for test equipment and valve control.',
        svgKey: 'ISO20-FIG-B1',
        keyCallouts: [
          { id: 'p_test', labelZh: '測試壓力範圍', labelEn: 'Test Pressure Range', valueZh: '300 ~ 330 kPa', valueEn: '300 ~ 330 kPa' },
          { id: 'gauge_acc', labelZh: '感測器精度', labelEn: 'Sensor Accuracy', valueZh: '±0.3%', valueEn: '±0.3%' },
          { id: 'hold_time', labelZh: '氣壓持壓時間', labelEn: 'Pneumatic Hold Time', valueZh: '15 ~ 20 秒', valueEn: '15 ~ 20 s' },
          { id: 'pass_criteria', labelZh: '判定基準', labelEn: 'Pass Criterion', valueZh: '洩漏率 ≤ 0.005 Pa·m³/s', valueEn: 'Leakage rate ≤ 0.005 Pa·m³/s' }
        ]
      },
      {
        id: 'ISO20-FIG-B2',
        titleZh: '儀器如何執行標準？解構壓力衰減測試的四個階段',
        titleEn: 'Four Stages of Pressure Decay Test Execution (Annex B.4)',
        standard: 'ISO 80369-20:2024 Annex B.4',
        figureType: 'analysis',
        figureTypeZh: '測試曲線分析圖',
        descriptionZh: '本附圖精確對照 ISO 80369-20 Annex B.4 條文，解構正壓氣壓衰減測試儀器執行的四個關鍵階段：充氣 (Fill 0~5s, 對應 B.4 c)、穩定 (Stabilize 5~15s, 熱平衡與材料蠕變隔離)、測試持壓 (Test 15~35s, 對應 B.4 d/e 量測 ΔP) 與排氣 (Exhaust 35s+)，並標示出 300~330 kPa 目標壓力視窗。',
        descriptionEn: 'Cross-referenced with ISO 80369-20 Annex B.4, this diagram deconstructs the four key phases of the pneumatic pressure decay test: Fill (0–5 s, per B.4 c), Stabilize (5–15 s, thermal equilibration and creep isolation), Test (15–35 s, per B.4 d/e measuring ΔP), and Exhaust (35 s+), with the 300–330 kPa target pressure window indicated.',
        selectionReasonZh: '📈 [數據曲線分析圖] 入選原因：本圖為 Annex B.4 測試執行的 4 階段時間-壓力動態響應曲線 (Fill-Stabilize-Test-Exhaust)，提供控制充氣持壓 15~20s 與評估 ΔP 壓降 (極限洩漏率 ≤ 0.005 Pa·m³/s) 之物理數據判讀依據。',
        selectionReasonEn: '📈 [Data Curve Analysis] Rationale: This diagram shows the 4-phase time-pressure dynamic response curve (Fill-Stabilize-Test-Exhaust) for Annex B.4 test execution, providing the physical data interpretation basis for controlling the 15–20 s hold time and evaluating ΔP pressure drop (limiting leakage rate ≤ 0.005 Pa·m³/s).',
        svgKey: 'ISO20-FIG-B2',
        keyCallouts: [
          { id: 'fill', labelZh: '1. 充氣 (Fill)', labelEn: '1. Fill', valueZh: '0~5s (對應 Annex B.4 c 施加壓力)', valueEn: '0–5 s (per Annex B.4 c — apply pressure)' },
          { id: 'stabilize', labelZh: '2. 穩定 (Stabilize)', labelEn: '2. Stabilize', valueZh: '5~15s (隔離氣源、熱平衡與蠕變穩定)', valueEn: '5–15 s (isolate pressure source; thermal & creep equilibrium)' },
          { id: 'test', labelZh: '3. 測試 (Test)', labelEn: '3. Test', valueZh: '15~35s (對應 Annex B.4 d/e 測量 ΔP)', valueEn: '15–35 s (per Annex B.4 d/e — measure ΔP)' },
          { id: 'exhaust', labelZh: '4. 排氣 (Exhaust)', labelEn: '4. Exhaust', valueZh: '35s 後 (測試結束釋放壓力)', valueEn: 'After 35 s (release pressure, end of test)' }
        ]
      },
      {
        id: 'ISO20-FIG-C1',
        titleZh: '水滴法正壓液體洩漏測試裝置圖',
        titleEn: 'Falling Drop Liquid Leakage Test Apparatus',
        standard: 'ISO 80369-20:2024 Annex C',
        figureType: 'apparatus',
        figureTypeZh: '測試裝置示意圖',
        descriptionZh: '展示 ISO 80369-20 Annex C 水壓滴落測試裝置。使用去離子水填充水槽，經由 300~330 kPa 空氣加壓，水平固定夾具與受測接頭，下方鋪設乾燥無塵紙，在 30~35 秒持壓過程中目視檢驗錐面配合處是否有水滴形成或落於紙上。',
        descriptionEn: 'Illustrates the ISO 80369-20 Annex C falling-drop liquid leakage test apparatus. De-aerated water fills the reservoir, pressurized to 300–330 kPa via air. The fixture and DUT connector are clamped horizontally, with dry absorbent paper placed underneath. During the 30–35 s hold period, the taper interface is visually inspected for water drop formation or dripping onto the paper.',
        selectionReasonZh: '🛠️ [物理測試架設藍圖] 入選原因：本圖為 ISO 80369-20 Annex C 水壓滴落測試之裝置示意圖。正壓流體洩漏 (6.1) 可採用此目視法於 300~330 kPa 下持壓 30~35s，提供水槽加壓與無塵紙水痕檢驗設定指引。',
        selectionReasonEn: '🛠️ [Physical Test Apparatus Blueprint] Rationale: This depicts the ISO 80369-20 Annex C water-pressure falling-drop test apparatus. For positive-pressure fluid leakage (Clause 6.1), this visual method applies 300–330 kPa for 30–35 s, providing setup guidance for the pressurized reservoir and dry-paper drip inspection.',
        svgKey: 'ISO20-FIG-C1',
        keyCallouts: [
          { id: 'media', labelZh: '測試介質', labelEn: 'Test Medium', valueZh: '去離子水 De-aerated Water', valueEn: 'De-aerated Water' },
          { id: 'press', labelZh: '施加水壓', labelEn: 'Applied Pressure', valueZh: '300 ~ 330 kPa', valueEn: '300 ~ 330 kPa' },
          { id: 'hold', labelZh: '水壓保持時間', labelEn: 'Hydraulic Hold Time', valueZh: '30 ~ 35 秒', valueEn: '30 ~ 35 s' },
          { id: 'paper', labelZh: '水滴檢測方式', labelEn: 'Drip Detection Method', valueZh: '乾燥拭紙無水痕擴散', valueEn: 'Dry absorbent paper — no water stain spread' }
        ]
      },
      {
        id: 'ISO7-FIG-B1',
        titleZh: '6% 公魯爾錐面 3.97mm CAD 幾何圖',
        titleEn: '6% Male Luer Slip Cone Geometry (Fig.B.1)',
        standard: 'ISO 80369-7:2021 Fig.B.1',
        figureType: 'connector_cad',
        figureTypeZh: '接頭幾何 CAD 圖',
        descriptionZh: '詳細呈現 6% 魯爾公錐體與母錐座配合處之 CAD 斷面圖。標記公錐小端直徑 (Ød 3.970~4.035 mm)、母錐大端內徑 (ØD 4.225~4.270 mm) 及 1:16.667 (雙邊 3.436°) 錐度角，證明防漏取決於微觀錐面靜摩擦緊密過盈配合。',
        descriptionEn: 'Detailed CAD cross-section of the 6% Luer male cone and female socket mating interface. Labels the male cone minor diameter (Ød 3.970–4.035 mm), female socket major bore (ØD 4.225–4.270 mm), and 1:16.667 taper angle (bilateral 3.436°), demonstrating that leak-tightness relies on microscopic taper static-friction interference fit.',
        selectionReasonZh: '🎯 [受測實體幾何規範] 入選原因：本圖為 ISO 80369-7 Fig.B.1 (6% 公魯爾錐體)，屬於 6.1 流體洩漏測試實施時的實體受測對象。6.1 液體防漏完全取決於 6% 微觀錐面靜摩擦過盈配合（Ød 3.970~4.035 mm），故納入作為產品端幾何驗證基準。',
        selectionReasonEn: '🎯 [Physical Connector Geometry Specification] Rationale: This is ISO 80369-7 Fig.B.1 (6% male Luer cone), the physical DUT geometry during Clause 6.1 fluid leakage testing. Liquid sealing depends entirely on the 6% micro-taper static-friction interference fit (Ød 3.970–4.035 mm), making it the baseline for product geometric verification.',
        svgKey: 'ISO7-FIG-B1',
        keyCallouts: [
          { id: 'taper', labelZh: '圓錐斜率', labelEn: 'Taper Ratio', valueZh: '6% (1 : 16.667)', valueEn: '6% (1 : 16.667)' },
          { id: 'length', labelZh: '配合長度', labelEn: 'Engagement Length', valueZh: '≥ 7.5 mm', valueEn: '≥ 7.5 mm' },
          { id: 'angle', labelZh: '半錐角度 α', labelEn: 'Half-cone Angle α', valueZh: '1.718°', valueEn: '1.718°' }
        ]
      }
    ]
  },
  {
    id: 'sub-atmospheric-air-leakage',
    titleZh: '2. 負壓空氣洩漏測試 (Sub-atmospheric Air Leakage)',
    titleEn: 'Air Leakage under Vacuum',
    category: 'leakage',
    categoryZh: '洩漏與氣密',
    iconName: 'Wind',
    shortSummaryZh: '在 80~88 kPa 真空負壓下保持 15~20 秒，驗證無空氣吸入管路（防氣栓危害）。',
    detailedDescriptionZh: '負壓空氣洩漏測試模擬抽吸藥液、體液引流或泵浦抽吸時管路內產生的負壓環境。若魯爾接頭氣密性不足，外部空氣會經由錐面縫隙被吸入輸液系統，可能引發靜脈空氣栓塞（Air Embolism）等重大醫療風險。依 ISO 80369-7 6.2，於 80.0~88.0 kPa 負壓下保持 15~20 秒，空氣洩漏率不得超過 0.005 Pa·m³/s（可採用更高的負壓），測試程序見 ISO 80369-20 Annex D；壓力、時間與判定值由 ISO 80369-7 條文規定。注意：ISO 80369-20:2024 新增之 Annex K（抽吸過程水下氣泡目視檢驗法）未被 ISO 80369-7:2021 6.2 引用，且 ISO 80369-7 未規定其負壓、測試時間與判定值，故 Annex K 不可作為 6.2 符合性證據，僅能作為輸送液體產品之補充評估。',
    keyParameters: [
      { label: '裝配扭矩 Assembly Torque', value: '0.08 - 0.12 (Lock) / ≤ 0.10 (Slip)', unit: 'N·m' },
      { label: '真空負壓 Test Vacuum', value: '80.0 - 88.0', unit: 'kPa' },
      { label: '保持時間 Hold Time', value: '15 - 20', unit: '秒' },
      { label: '洩漏極限 Max Leakage Rate', value: '≤ 0.005', unit: 'Pa·m³/s' },
      { label: '判定值來源 Source of Values', value: 'ISO 80369-7:2021 6.2 (程序見 ISO 80369-20 Annex D)' }
    ],
    relatedISO7Clauses: ['6.2'],
    // ISO 80369-7:2021 6.2 cites Annex D only; Annex K (new in ISO 80369-20:2024) is not a conformance route.
    relatedISO20Annexes: ['Annex D'],
    relatedRefConnectors: ['C.1', 'C.4', 'C.2', 'C.5'],
    engineeringRiskZh: '軟質塑膠在負壓下發生錐面向內微幅收縮變形，導致配合面局部脫離產生微氣孔吸氣。',
    auditFocusZh: '負壓量測衰減法（Vacuum Decay, Annex D）中的儀器容積校正與溫度穩定度。注意：真空衰減法與正壓衰減法（Annex B.4）在儀器動作控制上皆具備「充/抽氣-穩定-測試-排/復壓」四階段邏輯，但 Annex D 施加條件為 80~88 kPa 負壓真空，以避免外界空氣吸入。',
    tags: ['80kPa', '負壓', '真空', '氣栓', '6.2', 'Annex D'],
    figures: [
      {
        id: 'ISO20-FIG-D1',
        titleZh: '負壓空氣洩漏測試裝置圖 (Figure D.1 — 乾式定量真空衰減法原圖)',
        titleEn: 'Sub-atmospheric Vacuum Decay Leakage Test Apparatus (ISO 80369-20 Figure D.1)',
        standard: 'ISO 80369-20:2024 Annex D',
        figureType: 'apparatus',
        figureTypeZh: '測試裝置示意圖',
        descriptionZh: '忠實還原 ISO 80369-20 Figure D.1 官方線圖。管路與組件於【乾燥狀態】下運作。標示：1. 密封端件、2. 受測接頭、3. 金屬參考件 (C.1/C.2/C.4/C.5，依受測件擇一)、4. 隔離閥 (stop-valve)、5. 真空源 (-88.0 kPa)、6. 壓力計 (manometer)、7. 測試體積、8. 體積達成裝置。透由壓力計數值衰減進行定量驗證 (≤ 0.005 Pa·m³/s)。',
        descriptionEn: 'Faithfully reproduces the official ISO 80369-20 Figure D.1 line drawing. System operates in a dry state. Labeled components: 1. End cap, 2. Connector under test, 3. Metal reference connector (C.1/C.2/C.4/C.5, as appropriate), 4. Stop valve, 5. Vacuum source (−88.0 kPa), 6. Manometer, 7. Test volume, 8. Volume-setting device. Quantitative leakage verification (≤ 0.005 Pa·m³/s) is performed by monitoring the manometer reading decay.',
        selectionReasonZh: '🛠️ [物理測試架設藍圖 - 乾式定量壓力計] 入選原因：本圖為 ISO 80369-20 Annex D Figure D.1 官方原圖。測試介質為純空氣（乾燥狀態），透由壓力計 (標示 6) 精密記錄負壓絕對變化量，屬於定量驗證 (Variable Test)。',
        selectionReasonEn: '🛠️ [Physical Test Apparatus Blueprint — Dry Quantitative Manometer] Rationale: This is the official Figure D.1 from ISO 80369-20 Annex D. The test medium is pure air (dry state); the manometer (item 6) precisely records the absolute negative-pressure change as a quantitative (variable) verification.',
        svgKey: 'ISO20-FIG-D1',
        keyCallouts: [
          { id: 'key_1_2', labelZh: '1-2. 受測接頭與密封', labelEn: 'Items 1–2: End Cap & DUT', valueZh: 'Key 1 (Sealing) & Key 2 (Connector Under Test)', valueEn: 'Key 1 (Sealing) & Key 2 (Connector Under Test)' },
          { id: 'key_3', labelZh: '3. 參考金屬件', labelEn: 'Item 3: Reference Connector', valueZh: 'Key 3 (Reference Connector C.1 / C.2 / C.4 / C.5)', valueEn: 'Key 3 (Reference Connector C.1 / C.2 / C.4 / C.5)' },
          { id: 'key_4_5', labelZh: '4-5. 隔離閥與真空源', labelEn: 'Items 4–5: Stop Valve & Vacuum', valueZh: 'Key 4 (Stop-valve) & Key 5 (Vacuum Source)', valueEn: 'Key 4 (Stop-valve) & Key 5 (Vacuum Source)' },
          { id: 'key_6_8', labelZh: '6-8. 壓力計與測試體積', labelEn: 'Items 6–8: Manometer & Volume', valueZh: 'Key 6 (Manometer) & Key 7/8 (Test Volume Device)', valueEn: 'Key 6 (Manometer) & Key 7/8 (Test Volume Device)' }
        ]
      },
      {
        id: 'ISO20-FIG-K1',
        titleZh: '【補充參考，非 6.2 符合性方法】抽吸過程水下氣泡法氣密測試裝置圖 (Figure K.1)',
        titleEn: '[Supplementary — not a 6.2 conformance method] Air Leakage During Aspiration Test Apparatus (ISO 80369-20 Figure K.1)',
        standard: 'ISO 80369-20:2024 Annex K',
        figureType: 'apparatus',
        figureTypeZh: '測試裝置示意圖',
        descriptionZh: '忠實還原 ISO 80369-20 Figure K.1 官方線圖。受測件內部【注滿水】。標示：1. 密封端件、2. 注水受測接头、3. 注水參考接頭、4. 透明圓筒水槽容器 (填充 1/3 水)、5. 壓力計、6. 快速閥門、7. 真空幫浦。先等待最多 20 秒待初始氣泡停止，再於指定測試期間目視水槽內是否有連續氣泡流 (定性驗證)。負壓、測試期間與判定值須由適用之應用標準規定；ISO 80369-7:2021 未引用 Annex K、亦未規定上述參數，故本法不可取代 6.2 Annex D 之法定測試。',
        descriptionEn: 'Faithfully reproduces the official ISO 80369-20 Figure K.1 line drawing. Connectors under test are filled with water. Labeled components: 1. End cap, 2. Water-filled DUT connector, 3. Water-filled reference connector, 4. Transparent cylindrical water vessel (filled to 1/3), 5. Manometer, 6. Quick-acting valve, 7. Vacuum pump. After waiting up to 20 s for any initial bubble stream to stop, the vessel is visually inspected for a continuous bubble stream during the specified test period (qualitative pass/fail). Vacuum level, test period and acceptance criterion must come from the relevant application standard; ISO 80369-7:2021 does not cite Annex K or specify these values, so this method cannot replace the clause 6.2 Annex D test.',
        selectionReasonZh: '🛠️ [物理測試架設藍圖 - 濕式水下目視氣泡] 入選原因：本圖為 ISO 80369-20 Annex K Figure K.1 官方原圖。核心特徵為接頭內部注滿水 (Key 2/3)，並垂直連接上方透明圓筒水槽 (Key 4)，以目視氣泡流判定 Pass/Fail (定性測試)，貼合臨床液體抽吸情境。',
        selectionReasonEn: '🛠️ [Physical Test Apparatus Blueprint — Wet Visual Bubble Inspection] Rationale: This is the official Figure K.1 from ISO 80369-20 Annex K. The key feature is that both connectors are water-filled (items 2/3) and vertically connected to the overhead transparent cylindrical vessel (item 4), with pass/fail determined by visible bubble flow — a qualitative test closely mirroring clinical fluid aspiration scenarios.',
        svgKey: 'ISO20-FIG-K1',
        keyCallouts: [
          { id: 'key_1_3', labelZh: '1-3. 注水接頭組裝', labelEn: 'Items 1–3: Water-filled Assembly', valueZh: 'Key 1 (Sealing) & Key 2/3 (Connectors Filled with Water)', valueEn: 'Key 1 (Sealing) & Key 2/3 (Connectors Filled with Water)' },
          { id: 'key_4', labelZh: '4. 透明圓筒水槽', labelEn: 'Item 4: Transparent Vessel', valueZh: 'Key 4 (Cylindrical Vessel Filled 1/3 Capacity with Water)', valueEn: 'Key 4 (Cylindrical Vessel Filled 1/3 with Water)' },
          { id: 'key_5_6', labelZh: '5-6. 壓力計與快速閥', labelEn: 'Items 5–6: Manometer & Quick Valve', valueZh: 'Key 5 (Manometer) & Key 6 (Stop Valve)', valueEn: 'Key 5 (Manometer) & Key 6 (Stop Valve)' },
          { id: 'key_7', labelZh: '7. 真空幫浦源', labelEn: 'Item 7: Vacuum Pump', valueZh: 'Key 7 (Vacuum Pump Source — 負壓值依應用標準)', valueEn: 'Key 7 (Vacuum Pump Source — level per application standard)' }
        ]
      }
    ]
  },
  {
    id: 'overriding-torque',
    titleZh: '3. 抗過載滑牙測試 (Resistance to Overriding)',
    titleEn: 'Overriding Torque Resistance',
    category: 'mechanical',
    categoryZh: '機械強度',
    iconName: 'Zap',
    shortSummaryZh: '施加 0.15~0.17 N·m 破壞性高扭矩，配合 C.3 最壞情況 2.71mm 窄耳翼考驗套環抗膨脹強度。',
    detailedDescriptionZh: '醫護人員在臨床護理時常因緊張或習慣過度旋緊魯爾接頭。抗過載測試要求接頭在承受 0.15~0.17 N·m（相當於標準旋緊扭力 1.5 倍）的過載扭力下維持 5~10 秒，螺紋或套環不得發生滑牙、跳牙或結構裂解。此項目嚴格搭配 C.3（2.71mm 窄耳翼）或 C.6 金屬最壞情況夾具。',
    keyParameters: [
      { label: '測試扭矩 Test Torque', value: '0.15 - 0.17', unit: 'N·m' },
      { label: '保持時間 Hold Time', value: '5 - 10', unit: '秒' },
      { label: '極限夾具 Critical Fixture', value: 'Fig.C.3 (公件) / Fig.C.6 (母件)' },
      { label: '失敗模式 Failure Mode', value: '環向應力膨脹 (Hoop Expansion) 滑脫' }
    ],
    relatedISO7Clauses: ['6.6'],
    relatedISO20Annexes: ['Annex H'],
    relatedRefConnectors: ['C.3', 'C.6'],
    engineeringRiskZh: '材料剛性不足（如標準 PP 彈性模數 < 1200 MPa）會因斜面分力產生高額環向應力使套環膨脹，導致 2.71mm 耳翼瞬間跳牙。',
    auditFocusZh: '扭矩感測器轉速限制（扭矩施加速率控制）、C.3/C.6 金屬夾具螺紋與耳翼磨損狀態校正。',
    tags: ['0.17Nm', '滑牙', 'C.3', 'C.6', '環向應力', '6.6', 'Annex H'],
    figures: [
      {
        id: 'ISO20-FIG-H1',
        titleZh: '抗過載滑牙測試機台與環向應力膨脹機構圖',
        titleEn: 'Resistance to Overriding Test Rig & Hoop Stress Expansion',
        standard: 'ISO 80369-20:2024 Annex H',
        figureType: 'apparatus',
        figureTypeZh: '測試裝置示意圖',
        descriptionZh: '展示 ISO 80369-20 Annex H 過載扭矩測試機台與受測公鎖定接頭在 0.15~0.17 N·m 高扭矩下的力學受力圖。受測公套環在對接 C.3 (2.71mm 窄耳翼) 時，斜面分力產生強烈環向應力 (Hoop Stress)，若剛性不足將致套環膨脹而跳牙；母鎖定接頭則對接 C.6 最壞情況公螺紋考核抗剪切越過強度。',
        descriptionEn: 'Shows the ISO 80369-20 Annex H overriding torque test rig and the mechanical force diagram under 0.15–0.17 N·m high torque. Male lock engages C.3 (2.71 mm narrow lugs) inducing hoop stress, while female lock engages C.6 worst-case male thread to test shear override resistance.',
        selectionReasonZh: '🛠️ [物理測試架設藍圖] 入選原因：本圖為 ISO 80369-20 Annex H 抗過載扭矩測試機台。6.6 過載滑牙測試施加 0.15~0.17 N·m 破壞性扭矩，本圖解構環向張應力 (Hoop Stress) 致使套環膨脹跳牙之受力機構。',
        selectionReasonEn: '🛠️ [Physical Test Apparatus Blueprint] Rationale: This is the ISO 80369-20 Annex H overriding torque test rig. Clause 6.6 applies a destructive torque of 0.15–0.17 N·m; this diagram deconstructs the hoop tensile stress (σθ) mechanism that causes collar expansion and thread stripping.',
        svgKey: 'ISO20-FIG-H1',
        keyCallouts: [
          { id: 'torque', labelZh: '過載破壞扭矩', labelEn: 'Overriding Destructive Torque', valueZh: '0.15 ~ 0.17 N·m', valueEn: '0.15 ~ 0.17 N·m' },
          { id: 'rpm', labelZh: '伺服馬達轉速', labelEn: 'Servo Motor Speed', valueZh: '3.0 rpm ± 0.5 rpm', valueEn: '3.0 rpm ± 0.5 rpm' },
          { id: 'fixture', labelZh: '最壞情況夾具', labelEn: 'Worst-case Fixture', valueZh: 'Fig.C.3 (公受測) / Fig.C.6 (母受測)', valueEn: 'Fig.C.3 (for Male) / Fig.C.6 (for Female)' },
          { id: 'mechanic', labelZh: '應力失效模式', labelEn: 'Stress Failure Mode', valueZh: '環向張應力 σθ > 材料屈服極限', valueEn: 'Hoop tensile stress σθ > material yield limit' }
        ]
      },
      {
        id: 'ISO7-FIG-B3',
        titleZh: '公鎖定套環螺紋 CAD 幾何剖面圖 (Fig.B.3)',
        titleEn: 'Male Luer Lock Fixed Collar Thread Geometry (Fig.B.3)',
        standard: 'ISO 80369-7:2021 Fig.B.3',
        figureType: 'connector_cad',
        figureTypeZh: '接頭幾何 CAD 圖',
        descriptionZh: 'CAD 幾何剖面圖說明 ISO 80369-7 雙頭內螺紋 (Pitch 2.5mm，角度 25°~30°) 旋合咬合時之接觸面與頂部投影量 c (2.1mm)。',
        descriptionEn: 'CAD cross-section illustrating the contact surface and cone projection c (2.1 mm) when the ISO 80369-7 double-start internal thread (Pitch 2.5 mm, angle 25°–30°) engages.',
        selectionReasonZh: '🎯 [受測實體幾何規範] 入選原因：本圖為 ISO 80369-7 Fig.B.3 (公鎖定固定環螺紋)，屬於 6.6 過載滑牙測試的受測實體對象，提供螺紋節距 (2.5mm) 與錐體投影量 (c ≥ 2.1mm) 咬合幾何依據。',
        selectionReasonEn: '🎯 [Physical Connector Geometry Specification] Rationale: This is ISO 80369-7 Fig.B.3 (male lock fixed collar thread), the physical DUT geometry for Clause 6.6 overriding torque testing, providing the thread pitch (2.5 mm) and cone projection (c ≥ 2.1 mm) engagement geometry basis.',
        svgKey: 'ISO7-FIG-B3',
        keyCallouts: [
          { id: 'pitch', labelZh: '螺紋節距 Pitch', labelEn: 'Thread Pitch', valueZh: '2.5 mm', valueEn: '2.5 mm' },
          { id: 'proj', labelZh: '錐體投影量 c', labelEn: 'Cone Projection c', valueZh: '≥ 2.1 mm', valueEn: '≥ 2.1 mm' }
        ]
      }
    ]
  },
  {
    id: 'axial-separation',
    titleZh: '4. 抗軸向負載分離測試 (Resistance to Separation from Axial Load)',
    titleEn: 'Axial Load Pull-Off Resistance',
    category: 'mechanical',
    categoryZh: '機械強度',
    iconName: 'ArrowDownUp',
    shortSummaryZh: '施加 32~35 N（Lock）或 23~25 N（Slip）軸向強拉力，驗證螺紋與錐面抗拉脫分離能力。',
    detailedDescriptionZh: '測試醫用接頭在遭遇患者意外拉扯管路、病床移動或幫浦高壓推注產生的軸向拉拔力時，是否會突然脫開導致輸液中斷或藥物外噴。鎖定型（Lock）接頭需承受 32~35 N 軸向拉力，滑動型（Slip）需承受 23~25 N 拔動力，維持 10~15 秒不得脫離。',
    keyParameters: [
      { label: '鎖定型軸向力 Lock Force', value: '32 - 35', unit: 'N' },
      { label: '滑動型軸向力 Slip Force', value: '23 - 25', unit: 'N' },
      { label: '保持時間 Hold Time', value: '10 - 15', unit: '秒' },
      { label: '預旋扭矩 Pre-Torque', value: '0.08 - 0.12 (Lock) / ≤ 0.10 (Slip)', unit: 'N·m' }
    ],
    relatedISO7Clauses: ['6.4'],
    relatedISO20Annexes: ['Annex F'],
    relatedRefConnectors: ['C.3', 'C.6', 'C.2', 'C.5'],
    engineeringRiskZh: '公鎖定套環螺紋咬合深度不夠、螺牙倒角過大或耳翼剪切強度不足導致螺牙被直接拉平。',
    auditFocusZh: '拉力機對心精度（避免偏心拉扯），夾具同軸度與同心度偏差。',
    tags: ['32-35N', '23-25N', '軸向拉力', '脫離', '6.4', 'Annex F'],
    figures: [
      {
        id: 'ISO20-FIG-F1',
        titleZh: '萬能拉力試驗機軸向拉拔分離測試裝置圖',
        titleEn: 'Universal Testing Machine Axial Separation Apparatus',
        standard: 'ISO 80369-20:2024 Annex F',
        figureType: 'apparatus',
        figureTypeZh: '測試裝置示意圖',
        descriptionZh: '展現 ISO 80369-20 Annex F 軸向拉力分離測試。定速 ≤ 10 N/s 垂直施力至 32~35 N (Lock) 或 23~25 N (Slip)，持壓 10~15 秒，驗證受測接頭螺紋或錐面抗強拉拔能力，防止輸液管路拉扯斷開。',
        descriptionEn: 'Demonstrates the ISO 80369-20 Annex F axial separation pull-off test. Force is applied at a constant rate of <= 10 N/s vertically up to 32–35 N (Lock) or 23–25 N (Slip) and held for 10–15 s to verify the DUT connector\'s thread or taper resistance to strong pull-out forces, preventing IV line disconnection.',
        selectionReasonZh: '🛠️ [物理測試架設藍圖] 入選原因：本圖為 ISO 80369-20 Annex F 萬能拉力機軸向分離測試架構。6.4 軸向負載分離測試需定速 ≤ 10 N/s 施加 32~35 N (Lock) 或 23~25 N (Slip) 拉力持壓 10~15s，本圖提供抗拉脫測試裝置指引。',
        selectionReasonEn: '🛠️ [Physical Test Apparatus Blueprint] Rationale: This is the ISO 80369-20 Annex F universal testing machine axial separation apparatus. Clause 6.4 axial load separation testing requires applying 32–35 N (Lock) or 23–25 N (Slip) at <= 10 N/s and holding for 10–15 s; this diagram provides pull-out test setup guidance.',
        svgKey: 'ISO20-FIG-F1',
        keyCallouts: [
          { id: 'f_lock', labelZh: '鎖定型軸向拉力', labelEn: 'Lock Axial Pull Force', valueZh: '32 ~ 35 N (10~15秒)', valueEn: '32–35 N (10–15 s)' },
          { id: 'f_slip', labelZh: '滑動型軸向拉力', labelEn: 'Slip Axial Pull Force', valueZh: '23 ~ 25 N (10~15秒)', valueEn: '23–25 N (10–15 s)' },
          { id: 'rate', labelZh: '拉力加載速率', labelEn: 'Force Loading Rate', valueZh: '≤ 10 N/s', valueEn: '≤ 10 N/s' }
        ]
      }
    ]
  },
  {
    id: 'unscrewing-separation',
    titleZh: '5. 抗旋鬆分離測試 (Resistance to Separation from Unscrewing)',
    titleEn: 'Unscrewing Torque Self-Locking',
    category: 'mechanical',
    categoryZh: '機械強度',
    iconName: 'RotateCw',
    shortSummaryZh: '施加 0.018~0.02 N·m 反向旋鬆力，確認 6% 錐面摩擦自鎖能力，防止管路因震動自行解鎖。',
    detailedDescriptionZh: '驗證魯爾鎖定接頭在旋緊裝配後，其錐面間的靜摩擦力與螺紋自鎖角是否足以抵禦管路微幅擺動、患者活動產生的微小反向扭矩。在裝配後施加 0.018~0.020 N·m 的反向解開扭矩維持 10~15 秒，接頭不得自行鬆脫分離。',
    keyParameters: [
      { label: '反向扭矩 Reverse Torque', value: '0.018 - 0.020', unit: 'N·m' },
      { label: '保持時間 Hold Time', value: '10 - 15', unit: '秒' },
      { label: '物理機制 Physics', value: '6% 錐面摩擦自鎖力 (Self-locking taper)' }
    ],
    relatedISO7Clauses: ['6.5'],
    // ISO 80369-7:2021 6.5 cites Annex G only; Annex I is not a conformance route.
    relatedISO20Annexes: ['Annex G'],
    relatedRefConnectors: ['C.1', 'C.4'],
    engineeringRiskZh: '塑膠材料表面太滑（過度添加潤滑劑或脫模劑），造成靜摩擦係數過低而容易旋鬆。',
    auditFocusZh: '反向扭矩計微量程精度（0.001 N·m 分辨率），裝配後靜置時間控制。',
    tags: ['0.02Nm', '旋鬆', '自鎖', '6.5', 'Annex G'],
    figures: [
      {
        id: 'ISO20-FIG-G1',
        titleZh: '反向旋鬆扭矩測試示意圖 (Annex G；Annex I 僅供參考)',
        titleEn: 'Unscrewing Torque Apparatus (Annex G; Annex I for reference only)',
        standard: 'ISO 80369-20:2024 Annex G',
        figureType: 'apparatus',
        figureTypeZh: '測試裝置示意圖',
        descriptionZh: 'ISO 80369-7:2021 6.5 僅引用 ISO 80369-20 Annex G（施加 0.018~0.020 N·m 反向旋鬆扭矩維持 10~15 秒，不得分離）。圖中並列之 Annex I（旋鬆拆卸峰值扭矩）為另一試驗方法，ISO 80369-7:2021 未引用亦未規定其上限，不屬於 6.5 符合性測試，僅供易拆性之補充評估。',
        descriptionEn: 'ISO 80369-7:2021 clause 6.5 cites ISO 80369-20 Annex G only (apply 0.018–0.020 N·m unscrewing torque for 10–15 s; no separation). Annex I (peak disconnection torque), shown alongside, is a different test method; ISO 80369-7:2021 neither cites it nor sets a limit for it, so it is not part of 6.5 conformance and serves only as a supplementary ease-of-disconnection evaluation.',
        selectionReasonZh: '🛠️ [物理測試架設藍圖] 入選原因：本圖展示 6.5 抗旋鬆測試之 Annex G 試驗架構，評估 6% 圓錐靜摩擦自鎖力；Annex I 部分僅供參考，非 ISO 80369-7 要求。',
        selectionReasonEn: '🛠️ [Physical Test Apparatus Blueprint] Rationale: This diagram shows the Annex G test setup for clause 6.5 unscrewing resistance, which evaluates 6% taper static-friction self-locking. The Annex I portion is for reference only and is not required by ISO 80369-7.',
        svgKey: 'ISO20-FIG-G1',
        keyCallouts: [
          { id: 'annex_g', labelZh: 'Annex G 反旋扭矩', labelEn: 'Annex G Reverse Torque', valueZh: '0.018 ~ 0.020 N·m', valueEn: '0.018 ~ 0.020 N·m' },
          { id: 'annex_i', labelZh: 'Annex I 拆卸靜置 (僅供參考)', labelEn: 'Annex I Disconnection Dwell (reference only)', valueZh: '10 ~ 15 分鐘後量測峰值；ISO 80369-7 未規定上限', valueEn: 'Peak torque after 10–15 min dwell; no limit set by ISO 80369-7' }
        ]
      }
    ]
  },
  {
    id: 'stress-cracking',
    titleZh: '6. 應力龜裂測試 (Stress Cracking & Annex E)',
    titleEn: 'Stress Cracking (48h Assembly Hold)',
    category: 'durability',
    categoryZh: '耐久性與環境',
    iconName: 'ShieldAlert',
    shortSummaryZh: '裝配於參考接頭於 15–30°C 空氣中靜置 48 小時 (Annex E)，以 6.1.1 正壓流體洩漏驗證無龜裂洩漏。',
    detailedDescriptionZh: 'ISO 80369-7 6.3 與 ISO 80369-20 Annex E 規範：將接頭裝配於金屬參考接頭上，於 15–30°C (建議 23 ± 2°C) 空氣中組裝靜置 48 小時後，依 6.1.1 正壓流體洩漏測試評估密封性（排除 6.2 負壓測試）。',
    keyParameters: [
      { label: '測試靜置時間 Duration', value: '48', unit: '小時' },
      { label: '試驗環境 Ambient Environment', value: '15–30°C 空氣靜置 48h (建議 23°C)' },
      { label: '環境溫度 Temperature', value: '15 - 30', unit: '°C' }
    ],
    relatedISO7Clauses: ['6.3'],
    relatedISO20Annexes: ['Annex E'],
    relatedRefConnectors: ['C.1', 'C.4', 'C.2', 'C.5'],
    engineeringRiskZh: 'PC 或 Polycarbonate 材料對過盈裝配應力較為敏感，若射出成型殘留內應力過高，極易在 24–48 小時內發生應力開裂爆破。',
    auditFocusZh: '6.1.1 正壓流體洩漏（氣壓衰減或水壓落滴）為法定唯一合格判定依據；殘留應力可輔以偏光儀分析。',
    tags: ['48小時', '15-30°C空氣', '應力龜裂', '6.3', 'Annex E'],
    figures: [
      {
        id: 'ISO20-FIG-E1',
        titleZh: 'ISO 80369-20 Annex E 48小時應力龜裂試驗圖',
        titleEn: 'ISO 80369-20 Annex E 48h Stress Cracking Test Setup',
        standard: 'ISO 80369-20:2024 Annex E',
        figureType: 'apparatus',
        figureTypeZh: '測試裝置示意圖',
        descriptionZh: '說明 ISO 80369-20 Annex E 試驗。組裝件裝配於金屬參考接頭於 15–30°C 空氣環境中靜置 48 小時，驗證環向裝配應力下無開裂，並需通過 Annex B/C (6.1.1) 正壓洩漏測試。',
        descriptionEn: 'Describes the ISO 80369-20 Annex E test procedure. Assembled connectors are mounted on metal reference connectors and held in 15–30°C ambient air for 48 hours to verify absence of cracking under hoop stress, followed by the positive-pressure leakage test.',
        selectionReasonZh: '🛠️ [物理測試架設藍圖] 入選原因：本圖為 ISO 80369-20 Annex E 48小時應力龜裂試驗架構。6.3 應力龜裂測試將裝配件於空氣中靜置 48 小時，本圖提供環境靜置與試驗檢驗設定指引。',
        selectionReasonEn: '🛠️ [Physical Test Apparatus Blueprint] Rationale: This depicts the ISO 80369-20 Annex E 48-hour stress cracking test setup. Clause 6.3 stress cracking testing holds assemblies in 15–30°C ambient air for 48 h; this diagram provides the environmental conditioning and inspection setup guidance.',
        svgKey: 'ISO20-FIG-E1',
        keyCallouts: [
          { id: 'media', labelZh: '試驗條件', labelEn: 'Test Conditions', valueZh: '15–30°C 空氣環境 48h (ISO標準)', valueEn: '15–30°C ambient air, 48 h (ISO standard)' },
          { id: 'time', labelZh: '裝配靜置時間', labelEn: 'Conditioning Duration', valueZh: '≥ 48 小時', valueEn: '≥ 48 hours' },
          { id: 'temp', labelZh: '環境溫度', labelEn: 'Ambient Temperature', valueZh: '15°C ~ 30°C (建議 23°C)', valueEn: '15°C ~ 30°C (Recommended 23°C)' }
        ]
      }
    ]
  },
  {
    id: 'dimensional-taper',
    titleZh: '7. 6% 魯爾錐面與幾何尺寸 (Dimensional Requirements & 6% Taper)',
    titleEn: '6% Taper Dimensions & Gauging',
    category: 'dimensional',
    categoryZh: '幾何尺寸',
    iconName: 'Ruler',
    shortSummaryZh: '規範 6% 圓錐度（1:16.667）、錐面長度、螺紋距與耳翼厚度，保障物理介面全球相容性。',
    detailedDescriptionZh: 'ISO 80369-7 第 5 章精確規定了公魯爾（Male / Cone）與母魯爾（Female / Socket）鎖定與滑動接頭的所有關鍵幾何尺寸。包括 6% 錐度斜率（每毫米直徑遞減 0.06mm）、最小錐面接觸長度（7.5mm）、公套環內徑、螺紋 pitch（2.5mm）、耳翼角度等，確保全球不同廠商之醫療器材能無縫互換。',
    keyParameters: [
      { label: '圓錐斜率 Taper Ratio', value: '6% (1 : 16.667)', unit: '' },
      { label: '公錐小端直徑 Ød', value: '3.970 - 4.035', unit: 'mm' },
      { label: '最小配合長度 Min Length', value: '7.5', unit: 'mm' },
      { label: '標準耳翼寬度 Tab Width', value: '3.50 (C.1 標稱)', unit: 'mm' }
    ],
    relatedISO7Clauses: ['Clause 5'],
    // Clause 5 is verified against Annex B dimensions; ISO 80369-20 has no measurement annex
    // (its Annex A is "Rationale and guidance"), and no Annex C reference connector applies.
    relatedISO20Annexes: [],
    relatedRefConnectors: [],
    engineeringRiskZh: '模具公差控管不當導致錐度偏離 6%，會造成配合時產生單點環狀接觸，引發氣密洩漏或應力過度集中。',
    auditFocusZh: '三次元三維量測儀（CMM）或光學影像投影儀光學量測報告，極限環規塞規驗證。',
    tags: ['6%錐度', '尺寸', 'Clause 5', 'Annex B', 'CMM'],
    figures: [
      {
        id: 'ISO7-FIG-B1-B2',
        titleZh: '6% 魯爾公/母錐體斜率與關鍵尺寸 CAD 圖',
        titleEn: '6% Luer Cone & Socket Slope CAD Drawing',
        standard: 'ISO 80369-7:2021 Fig.B.1 & B.2',
        figureType: 'connector_cad',
        figureTypeZh: '接頭幾何 CAD 圖',
        descriptionZh: '展現 6% 圓錐 (1:16.667，單邊 α=1.718°) 幾何尺寸圖。標記小端直徑 (Ød 3.970~4.035mm)、最小配合長度 7.5mm 與倒角規格。',
        descriptionEn: 'Shows the 6% taper (1:16.667, half-angle α = 1.718°) geometry diagram. Labels the minor-end diameter (Ød 3.970–4.035 mm), minimum engagement length 7.5 mm, and chamfer specifications.',
        selectionReasonZh: '🎯 [受測實體幾何規範] 入選原因：本圖合併 6% 魯爾公錐 (Fig.B.1) 與母錐 (Fig.B.2) 幾何 CAD 尺寸，屬於 ISO 80369-7 第 5 章幾何尺寸與圓錐斜率 (1:16.667) 之核心產品檢驗基準。',
        selectionReasonEn: '🎯 [Physical Connector Geometry Specification] Rationale: This diagram combines the 6% male Luer cone (Fig.B.1) and female socket (Fig.B.2) CAD geometry, serving as the core product inspection reference for ISO 80369-7 Clause 5 dimensional requirements and taper ratio (1:16.667).',
        svgKey: 'ISO7-FIG-B1-B2',
        keyCallouts: [
          { id: 'ratio', labelZh: '錐度斜率', labelEn: 'Taper Ratio', valueZh: '1 : 16.667 (6%)', valueEn: '1 : 16.667 (6%)' },
          { id: 'min_l', labelZh: '最小長度 e', labelEn: 'Minimum Length e', valueZh: '≥ 7.5 mm', valueEn: '≥ 7.5 mm' }
        ]
      },
      {
        id: 'ISO7-FIG-B3-B6',
        titleZh: '魯爾鎖定螺紋距、投影量與耳翼 CAD 幾何圖 (Fig.B.3 & Fig.B.6)',
        titleEn: 'Luer Lock Thread Pitch & Projection Distance CAD',
        standard: 'ISO 80369-7:2021 Fig.B.3 & Fig.B.6',
        figureType: 'connector_cad',
        figureTypeZh: '接頭幾何 CAD 圖',
        descriptionZh: 'CAD 圖面標註公鎖定雙頭螺紋 (Pitch 2.5mm) 與母耳翼 (標稱 3.50mm) 配合，標註核心參數 c ≥ 2.1mm 及 t ≤ 3.2mm。',
        descriptionEn: 'CAD drawing annotating the male lock double-start thread (Pitch 2.5 mm) and female lug (nominal 3.50 mm) engagement, with key parameters c ≥ 2.1 mm and t ≤ 3.2 mm labeled.',
        selectionReasonZh: '🎯 [受測實體幾何規範] 入選原因：本圖合併公鎖定雙頭螺紋 (Fig.B.3) 與母耳翼 (Fig.B.6) 幾何 CAD 尺寸，屬於 ISO 80369-7 第 5 章雙頭螺紋 (Pitch 2.5mm) 與咬合幾何 (c ≥ 2.1mm) 之驗證依據。',
        selectionReasonEn: '🎯 [Physical Connector Geometry Specification] Rationale: This combines the male lock double-start thread (Fig.B.3) and female lug (Fig.B.6) CAD geometry, providing the ISO 80369-7 Clause 5 verification basis for thread pitch (2.5 mm) and engagement geometry (c ≥ 2.1 mm).',
        svgKey: 'ISO7-FIG-B3-B6',
        keyCallouts: [
          { id: 'p', labelZh: '雙頭螺紋 pitch', labelEn: 'Double-start Thread Pitch', valueZh: '2.5 mm', valueEn: '2.5 mm' },
          { id: 'c', labelZh: '錐體投影量 c', labelEn: 'Cone Projection c', valueZh: '≥ 2.1 mm', valueEn: '≥ 2.1 mm' }
        ]
      },
      {
        id: 'ISO7-FIG-B7',
        titleZh: '具直角凸耳母 Luer Lock 接頭 CAD 幾何圖 (Fig.B.7 — 變體 B)',
        titleEn: 'Female Luer Lock Connector Lugs CAD Geometry (ISO 80369-7 Fig.B.7 Variant B)',
        standard: 'ISO 80369-7:2021 Fig.B.7',
        figureType: 'connector_cad',
        figureTypeZh: '接頭幾何 CAD 圖',
        descriptionZh: '呈現 ISO 80369-7 Figure B.7 母魯爾鎖定接頭【直角凸耳變體 B】之 CAD 幾何尺寸與切向圓角公差。規範耳翼外徑 (ØD 7.70~7.90mm)、耳翼厚度 (t 1.40~1.70mm) 與 360° 圓角細節。',
        descriptionEn: 'Presents the CAD geometry and tangential radius tolerances of ISO 80369-7 Figure B.7 female Luer lock connector Variant B (right-angle lugs). Specifies lug OD (ØD 7.70–7.90 mm), lug thickness (t 1.40–1.70 mm), and 360° radius details.',
        selectionReasonZh: '🎯 [受測實體幾何規範] 入選原因：本圖為 ISO 80369-7 Fig.B.7 (母鎖定凸耳變體 B)，規範常見於射出成型藥液輸送管路接頭的倒角/圓角耳翼尺寸，提供 Clause 5 母鎖定接頭幾何檢驗依據。',
        selectionReasonEn: '🎯 [Physical Connector Geometry Specification] Rationale: This is ISO 80369-7 Fig.B.7 (female lock lug Variant B), specifying the chamfered/radiused lug dimensions common in injection-molded IV line connectors, providing the Clause 5 female lock connector geometry inspection basis.',
        svgKey: 'ISO7-FIG-B7',
        keyCallouts: [
          { id: 'dia', labelZh: '耳翼外徑 ØD', labelEn: 'Lug OD ØD', valueZh: '7.70 ~ 7.90 mm', valueEn: '7.70 ~ 7.90 mm' },
          { id: 'thick', labelZh: '耳翼厚度 t', labelEn: 'Lug Thickness t', valueZh: '1.40 ~ 1.70 mm', valueEn: '1.40 ~ 1.70 mm' },
          { id: 'variant', labelZh: '幾何特徵', labelEn: 'Geometry Feature', valueZh: '變體 B (Variant B 圓角凸耳)', valueEn: 'Variant B (radiused right-angle lugs)' }
        ]
      },
      {
        id: 'ISO7-FIG-B8',
        titleZh: '具直角凸耳母 Luer Lock 接頭 CAD 幾何圖 (Fig.B.8 — 變體 C)',
        titleEn: 'Female Luer Lock Connector Lugs CAD Geometry (ISO 80369-7 Fig.B.8 Variant C)',
        standard: 'ISO 80369-7:2021 Fig.B.8',
        figureType: 'connector_cad',
        figureTypeZh: '接頭幾何 CAD 圖',
        descriptionZh: '呈現 ISO 80369-7 Figure B.8 母魯爾鎖定接頭【直角凸耳變體 C】之 CAD 幾何尺寸與雙翼/外展圓弧公差。規範耳翼翼寬 (ØH 11.50~12.50mm) 與結構幾何加強區。',
        descriptionEn: 'Presents the CAD geometry and bilateral wing-arc tolerances of ISO 80369-7 Figure B.8 female Luer lock connector Variant C (right-angle lugs). Specifies wing span OD (ØH 11.50–12.50 mm) and structural reinforcement geometry.',
        selectionReasonZh: '🎯 [受測實體幾何規範] 入選原因：本圖為 ISO 80369-7 Fig.B.8 (母鎖定凸耳變體 C)，規範翅膀翼型 (Winged) 便於臨床人員旋緊手握之大尺寸耳翼幾何，提供 Clause 5 母鎖定接頭幾何檢驗依據。',
        selectionReasonEn: '🎯 [Physical Connector Geometry Specification] Rationale: This is ISO 80369-7 Fig.B.8 (female lock lug Variant C), specifying the winged lug geometry for clinical ease of grip during tightening, providing the Clause 5 female lock connector geometry inspection basis.',
        svgKey: 'ISO7-FIG-B8',
        keyCallouts: [
          { id: 'wing_width', labelZh: '雙翼外徑 ØH', labelEn: 'Wing Span OD ØH', valueZh: '11.50 ~ 12.50 mm', valueEn: '11.50 ~ 12.50 mm' },
          { id: 'thick', labelZh: '耳翼厚度 t', labelEn: 'Lug Thickness t', valueZh: '1.40 ~ 1.70 mm', valueEn: '1.40 ~ 1.70 mm' },
          { id: 'variant', labelZh: '幾何特徵', labelEn: 'Geometry Feature', valueZh: '變體 C (Variant C 翅膀雙翼)', valueEn: 'Variant C (winged bilateral lugs)' }
        ]
      }
    ]
  },
  {
    id: 'reference-connectors',
    titleZh: '8. 金屬參考接頭與夾具 (Reference Connectors C.1 ~ C.6)',
    titleEn: 'Reference Steel Connector Fixtures',
    category: 'assembly',
    categoryZh: '夾具與金屬件',
    iconName: 'Wrench',
    shortSummaryZh: '定義 ISO 80369-7 附錄 C 的 6 種標準鋼製金屬參考接頭（C.1~C.6），標準化法規測試檢驗條件。',
    detailedDescriptionZh: '為了排除測試受測物時對手件材質變形的干擾，ISO 80369-7 附錄 C 定義了硬化不鏽鋼等高剛性金屬製作的參考接頭（Fig.C.1 至 C.6，彈性模數 > 3433 MPa；ISO 要求硬化抗磨損，一般未處理 316 因基材過軟 <20HRC 且易咬死而無法單獨達標，實務須用熱處理 17-4PH/440C ≥45 HRC 或 316 經表面低溫氮化改質硬化）。其中 C.1/C.4 用於標準氣密性測試，而 C.3（母耳翼縮窄至 2.71mm）及 C.6 則為專門測試機械極限的最壞情況（Worst-case）夾具。',
    keyParameters: [
      { label: '材質要求 Material', value: 'ISO: 硬化不鏽鋼(抗磨損) / 17-4PH(≥45HRC)或316(須表面氮化)' },
      { label: '標稱母耳翼 C.1 Tab Width', value: '3.50', unit: 'mm' },
      { label: '極限母耳翼 C.3 Tab Width', value: '2.71 (縮窄 22%)', unit: 'mm' },
      { label: '表面粗糙度 Surface Finish', value: 'Ra ≤ 0.8', unit: 'μm' }
    ],
    relatedISO7Clauses: ['Annex C'],
    relatedISO20Annexes: [],
    relatedRefConnectors: ['C.1', 'C.2', 'C.3', 'C.4', 'C.5', 'C.6'],
    engineeringRiskZh: '誤用非標準的 360° 全螺紋 SML 連接器進行法規測試，雖然極易 Pass，但申報時會被 FDA / TFDA 認定無效並退件！',
    auditFocusZh: '參考金屬夾具的 ISO 17025 外部校正報告、幾何特徵磨損與表面咬合損壞檢查記錄。',
    tags: ['C.1', 'C.3', 'C.4', 'C.6', '參考夾具', 'Annex C'],
    figures: [
      {
        id: 'ISO7-FIG-C1-C3',
        titleZh: 'Annex C 金屬標準參考連接器 CAD 圖鑑 (Fig.C.1 ~ C.6)',
        titleEn: 'Annex C Stainless Steel Reference Fixture Schematics',
        standard: 'ISO 80369-7:2021 Annex C',
        figureType: 'fixture',
        figureTypeZh: '參考金屬件',
        descriptionZh: '硬化不鏽鋼高精密度法規測試專用金屬參考件 (Fig.C.1~C.6，一般 316 須經表面氮化防磨損咬死；鋼規常選 17-4PH/440C ≥45 HRC)。詳細解析 C.1 標稱件與 C.3 Worst-case 最壞情況件之幾何差異。',
        descriptionEn: 'High-precision hardened stainless steel reference gauges for regulatory testing (Fig.C.1–C.6; standard 316 SS requires surface nitriding to prevent galling; 17-4PH/440C at ≥45 HRC are preferred). Detailed analysis of geometric differences between the C.1 nominal fixture and the C.3 worst-case fixture.',
        selectionReasonZh: '📐 [標準參考金屬夾具] 入選原因：本圖展現 ISO 80369-7 附錄 C 硬化不鏽鋼測試專用金屬參考件 (C.1~C.6)，對比 C.1 標稱件與 C.3 Worst-case (2.71mm 耳翼) 最壞情況件，提供法規測試夾具依據。',
        selectionReasonEn: '📐 [Standard Reference Metal Fixture] Rationale: This diagram presents the ISO 80369-7 Annex C hardened stainless steel test reference gauges (C.1–C.6), contrasting the C.1 nominal piece with the C.3 worst-case (2.71 mm lug) piece, providing the normative test fixture basis.',
        svgKey: 'ISO7-FIG-C3',
        keyCallouts: [
          { id: 'material', labelZh: '夾具材質', labelEn: 'Fixture Material', valueZh: 'ISO: Hardened SS / 17-4PH(≥45HRC) 或 316(須氮化)', valueEn: 'ISO: Hardened SS / 17-4PH (≥45 HRC) or 316 (nitriding required)' },
          { id: 'roughness', labelZh: '表面粗糙度', labelEn: 'Surface Roughness', valueZh: 'Ra ≤ 0.8 μm', valueEn: 'Ra ≤ 0.8 μm' }
        ]
      }
    ]
  },
  {
    id: 'pre-assembly',
    titleZh: '9. 預裝配程序與旋緊扭矩 (Pre-assembly Procedure & Assembly Torque)',
    titleEn: 'Standard Pre-assembly Method',
    category: 'assembly',
    categoryZh: '夾具與金屬件',
    iconName: 'Sparkles',
    shortSummaryZh: '規範所有性能測試前之標準預裝配程序；鎖定型與滑動型施加順序相反：鎖定型先旋至 0.08~0.12 N·m 扭矩（螺紋咬合），再於維持該扭矩下施加 26.5~27.5 N 推力；滑動型先施加 26.5~27.5 N 推力，再於維持推力下以 ≤0.10 N·m 扭矩微旋 ≤90°。兩力同時維持 5~6 秒後釋放。',
    detailedDescriptionZh: 'ISO 80369-20:2024 各測試附錄的 X.4 b) 規範了物理性能測試前的標準預裝配程序，鎖定型與滑動型是兩套順序相反的程序：【鎖定型】先將受測接頭套環旋至 0.08~0.12 N·m 扭矩，再於維持該扭矩下施加 26.5~27.5 N 軸向推力；【滑動型】先施加 26.5~27.5 N 軸向推力，再於維持該推力下以不超過 0.10 N·m 扭矩旋轉不超過 90°。兩者皆維持 5~6 秒後釋放。僅 Annex G（抗旋鬆）與 Annex H（抗過旋）為鎖定型專用而只定義鎖定分支。在業界與國際標竿實驗室中（如 Enersol S15A 裝置），採用了非常優雅聰明的「雙軸懸浮線性導軌與校正重錘/槓桿機構 (Dead-weight & Biaxial Spindle Mechanism)」，使 27.5 N 垂直軸向力經由低摩擦線性滑軌垂直壓下，同時透過高精度定扭矩盤旋轉，達成 100% 無偏心、零傾角且完全同時作用的極致裝配精確度。',
    keyParameters: [
      { label: '標準裝配扭矩 Assembly Torque', value: '0.08 - 0.12 (Lock) / ≤ 0.10 (Slip)', unit: 'N·m' },
      { label: '裝配軸向推力 Axial Force', value: '26.5 - 27.5', unit: 'N' },
      { label: '裝配保持時間 Hold Time', value: '5 - 6', unit: '秒' },
      { label: '機構系統 Mechanism', value: '雙軸線性導軌重錘與定扭矩盤 (S15A 原理)' }
    ],
    relatedISO7Clauses: ['6.1', '6.2', '6.3', '6.4', '6.5', '6.6'],
    relatedISO20Annexes: ['Annex B–I, K (X.4 assembly)'],
    relatedRefConnectors: ['C.1', 'C.2', 'C.3', 'C.4', 'C.5', 'C.6'],
    engineeringRiskZh: '人工裝配無法精確同時施加軸向力與扭矩，易產生歪斜傾角（Cocked Assembly）導致密封面受力不均產生假洩漏或螺紋滑牙。',
    auditFocusZh: '檢視實驗室裝配裝置是否具備 27.5N 垂直重錘/線性滑軌與 0.12N·m 扭矩雙軸獨立運作結構，防範手持夾具之偏心誤差。',
    tags: ['0.12Nm', '裝配扭矩', '預裝配', '27.5N', 'S15A', '同時施加軸推力與扭力'],
    figures: [
      {
        id: 'ISO20-FIG-J1',
        titleZh: '軸向力 (27.5N) 與扭矩 (0.12N·m) 同時施加預裝配裝置原理圖 (Enersol S15A Concept)',
        titleEn: 'Simultaneous Axial Force & Assembly Torque Biaxial Device Schematic',
        standard: 'ISO 80369-20:2024 B.4–I.4, K.4 (assembly step)',
        figureType: 'apparatus',
        figureTypeZh: '測試裝置示意圖',
        descriptionZh: '示範國際標竿 ISO 80369-20 雙軸同時裝配裝置（如 Enersol S15A 原理）。利用垂直低摩擦線性導軌掛載 27.5 N 校正重錘垂直下壓，同時搭配頂部高精度 0.12 N·m 定扭矩輪旋轉，完全消除手持裝配的歪斜與傾角誤差。',
        descriptionEn: 'Demonstrates the ISO 80369-20 biaxial simultaneous assembly device (e.g., Enersol S15A concept). A 27.5 N calibrated dead-weight is suspended on a vertical low-friction linear rail to provide the downward axial force, while a precision 0.12 N·m torque wheel rotates simultaneously, completely eliminating the cocking and off-axis error of hand-tightening.',
        selectionReasonZh: '🛠️ [物理測試架設藍圖] 入選原因：本圖為 ISO 80369-20 通用預裝配程序雙軸同時加載裝置 (如 Enersol S15A 原理)。所有性能測試前均需以 27.5 N 軸向力與 0.12 N·m 扭矩預裝配 5~6s，本圖提供機構指引。',
        selectionReasonEn: '🛠️ [Physical Test Apparatus Blueprint] Rationale: This is the ISO 80369-20 general pre-assembly procedure biaxial simultaneous loading device (e.g., Enersol S15A concept). All performance tests require pre-assembly at 27.5 N axial force and 0.12 N·m torque for 5–6 s; this diagram provides the mechanism guidance.',
        svgKey: 'ISO20-FIG-J1',
        keyCallouts: [
          { id: 'pre_t', labelZh: '預裝配扭矩 (Assembly Torque)', labelEn: 'Assembly Torque', valueZh: '鎖定型 0.08 ~ 0.12 N·m / 滑動型 ≤ 0.10 N·m (微旋 ≤90°)', valueEn: 'Lock 0.08 - 0.12 N·m / Slip <= 0.10 N·m (rotate <= 90 deg)' },
          { id: 'pre_f', labelZh: '預裝配軸向推力 (Axial Force)', labelEn: 'Axial Assembly Force', valueZh: '26.5 ~ 27.5 N', valueEn: '26.5 ~ 27.5 N' },
          { id: 'pre_hold', labelZh: '持壓穩定時間 (Hold Time)', labelEn: 'Hold Time', valueZh: '5 ~ 6 秒', valueEn: '5 ~ 6 s' },
          { id: 'pre_mech', labelZh: '機構設計 (Biaxial Mechanism)', labelEn: 'Biaxial Mechanism', valueZh: '無摩擦線性導軌 + 校正重錘', valueEn: 'Frictionless linear rail + calibrated dead-weight' }
        ]
      }
    ]
  },
  {
    id: 'non-interchangeability',
    titleZh: '10. 防錯對接與不相容性規範 (Non-Interchangeability & Misconnection Safety)',
    titleEn: 'Cross-Application Non-Interchangeability',
    category: 'general',
    categoryZh: '通用法規與安全',
    iconName: 'Layers3',
    shortSummaryZh: '防止血管魯爾接頭（ISO 80369-7）誤接到神經軸麻醉（-6）、腸胃餵食（-3）或呼吸管路（-2）。',
    detailedDescriptionZh: 'ISO 80369 系列標準的核心初衷是避免醫療事故中的「管路誤接（Misconnection）」。ISO 80369-7（血管及皮下應用）透過專屬的幾何形狀與尺寸限制，確保其絕不可能與 ISO 80369-3（腸胃道）、ISO 80369-6（神經軸/脊椎麻醉）等其他醫療領域的接頭發生實質物理連接。',
    keyParameters: [
      { label: '適用標準 Target Standard', value: 'ISO 80369-7:2021 Clause 4' },
      { label: '防錯設計 Misconnection Proof', value: '3D CAD 碰撞分析 & 實體強制互接測試' },
      { label: '風險管制 Safety Risk', value: '預防靜脈藥物誤注入脊髓或腸胃道' }
    ],
    relatedISO7Clauses: ['Clause 4'],
    relatedISO20Annexes: ['ISO 80369-1 General Requirements'],
    relatedRefConnectors: ['C.1', 'C.4', 'C.2', 'C.5'],
    engineeringRiskZh: '設計衍生自魯爾接頭的非標零件時，外型尺寸無意中符合了腸胃道（-3）接頭，通過法規審查時會被要求補測 cross-misconnection。',
    auditFocusZh: 'ISO 14971 醫療器材風險管理文件中對於 Misconnection 的危害分析與 3D 幾何碰撞模擬紀錄。',
    tags: ['防錯對接', 'Misconnection', 'Clause 4', 'ISO 80369-1', '患者安全'],
    figures: [
      {
        id: 'ISO7-FIG-A1',
        titleZh: 'ISO 80369 跨領域小口徑連接器防誤插幾何矩陣',
        titleEn: 'ISO 80369 Non-Interchangeability Family Architecture Matrix',
        standard: 'ISO 80369 Series (ISO 80369-7 / -3 / -6 / -2)',
        figureType: 'mechanism',
        figureTypeZh: '物理機構/失效原理圖',
        descriptionZh: '解析 ISO 80369 家族化尺寸互斥矩陣：血管 (Luer -7)、腸餵 (ENFit -3)、神經軸麻醉 (NRFit -6) 與呼吸 (-2) 之幾何隔絕防呆原理。',
        descriptionEn: 'Analyzes the ISO 80369 family dimensional exclusion matrix: vascular (Luer -7), enteral (ENFit -3), neuraxial anesthesia (NRFit -6), and respiratory (-2) — geometric isolation and non-interchangeability principles.',
        selectionReasonZh: '📈 [防錯對接幾何矩陣] 入選原因：本圖展示 ISO 80369 家族化小口徑連接器防誤插矩陣 (血管-7、腸餵-3、神經軸-6、呼吸-2)，屬於 ISO 80369-7 Clause 4 跨領域防錯安全邏輯圖解。',
        selectionReasonEn: '📈 [Non-interchangeability Geometric Matrix] Rationale: This diagram presents the ISO 80369 family small-bore connector non-interchangeability matrix (vascular -7, enteral -3, neuraxial -6, respiratory -2), serving as the graphic illustration for ISO 80369-7 Clause 4 cross-application anti-misconnection safety logic.',
        svgKey: 'ISO7-FIG-A1',
        keyCallouts: [
          { id: 'luer', labelZh: 'ISO 80369-7', labelEn: 'ISO 80369-7', valueZh: '血管/皮下注射 (6% Luer)', valueEn: 'Vascular / Subcutaneous (6% Luer)' },
          { id: 'enfit', labelZh: 'ISO 80369-3', labelEn: 'ISO 80369-3', valueZh: '腸道餵食 (ENFit 反向鎖定)', valueEn: 'Enteral Feeding (ENFit reverse-lock)' },
          { id: 'nrfit', labelZh: 'ISO 80369-6', labelEn: 'ISO 80369-6', valueZh: '神經軸麻醉 (20% 大錐度 NRFit)', valueEn: 'Neuraxial Anesthesia (20% large-taper NRFit)' }
        ]
      }
    ]
  },
  {
    id: 'scope-normative-terms',
    titleZh: '11. 適用範圍、引用標準與術語定義 (Scope, References & Terms)',
    titleEn: 'Scope, Normative References & Definitions',
    category: 'general',
    categoryZh: '通用法規與安全',
    iconName: 'BookOpen',
    shortSummaryZh: '明確界定 ISO 80369-7 血管與皮下注射小口徑魯爾連接器之適用領域，引用 ISO 80369-1 及 ISO 80369-20，並規範核心術語。',
    detailedDescriptionZh: 'ISO 80369-7 Clause 1~3 奠定了血管應用小口徑連接器的法規基石。Clause 1 規定標準適用於血管（Intravascular）或皮下（Subcutaneous）輸液與注射設備之連接器；Clause 2 列出規範性引用文件（包含 ISO 80369-1 跨領域防錯與 ISO 80369-20 通用測試方法）；Clause 3 定義 auxiliary dimension、Luer connector、Luer slip connector、Luer lock connector、normal use、rated、rigid material、semi-rigid material 共 8 個術語，其餘術語引用自 ISO 80369-1 及 ISO 14971 等標準。',
    keyParameters: [
      { label: '適用標準 Target Standard', value: 'ISO 80369-7 Clause 1~3 / ISO 80369-20 Clause 1~3' },
      { label: '引用規範 References', value: 'ISO 80369-1, ISO 80369-20' },
      { label: '核心術語 Core Terms', value: 'Luer connector, Luer lock, Luer slip, normal use, rated, rigid / semi-rigid material' },
      { label: '術語索引 Term Index', labelEn: 'Index of Defined Terms', value: 'ISO 80369-20:2024 Annex M (13 terms)' }
    ],
    relatedISO7Clauses: ['Clause 1', 'Clause 2', 'Clause 3'],
    relatedISO20Annexes: ['Clause 1', 'Clause 2', 'Clause 3', 'Annex M'],
    relatedRefConnectors: [],
    engineeringRiskZh: '產品範疇誤劃分（如將腸胃道餵食接頭誤申報為 ISO 80369-7 血管魯爾），致使法規審查全盤退件。',
    auditFocusZh: '確認醫療器材標籤（Labeling）與使用說明書（IFU）聲稱之預期用途（Intended Use）符合 Clause 1 範疇。',
    tags: ['Clause 1', 'Clause 2', 'Clause 3', 'Annex M', 'Scope', '引用標準', '術語定義']
  },
  {
    id: 'statistical-analysis-annex-j',
    titleZh: '12. 變量數據統計分析 (Statistical Analysis of Variable Data — Annex J)',
    titleEn: 'Statistical Analysis of Variable Test Data',
    category: 'general',
    categoryZh: '通用法規與安全',
    iconName: 'BarChart2',
    shortSummaryZh: '將通過/失敗屬性測試轉化為可統計的連續變量數據，計算 UTL/LTL 容許限與 k 係數，提供量化合規證據（ISO 80369-20:2024 Annex J）。',
    detailedDescriptionZh: 'ISO 80369-20:2024 Annex J 提供了一種將傳統「Pass/Fail 屬性測試」升級為「測量至失效點（Variable Data）」的先進統計驗證方法。透過測量每個樣品的實際失效值（如最大耐受壓力、最大分離拉力、最大抗旋鬆扭矩），可以計算母體分佈的平均值（Mean）與標準差（SD），進而用統計容許限（Tolerance Limit）係數 k 計算單側上/下公差限（UTL/LTL）。依 A.2.12，變量數據通常可用較少樣本達到與屬性測試相同之統計檢定力。測試至失效時需特別注意：J.2.2 / J.2.4 / J.2.6 指出，以金屬等材料製成之受測接頭不建議測試至失效，以免損壞參考接頭。',
    keyParameters: [
      { label: '統計方法 Method', value: '容許限分析 (Tolerance Limit Analysis)' },
      { label: '常態性測試 Normality Test', labelEn: 'Normality Test', value: '依 ISO 5479 分析常態性；非常態則轉換或改用無母數法 (J.3.1)' },
      { label: '容許限 UTL/LTL', labelEn: 'Tolerance Limit UTL/LTL', value: '依 ISO 16269-6:2014 計算單側容許限 x̄ ± k·s (J.3.2)' },
      { label: 'k 係數 k-Factor', labelEn: 'k-Factor', value: '依 n、信賴水準 (1−α) 與比例 p 查 ISO 16269-6 附錄 C/D 表' },
      { label: '信賴水準與比例 (1−α), p', labelEn: 'Confidence (1−α) and proportion p', value: '依製造商 SOP 與失效風險決定；標準未規定固定值或最小樣本數' }
    ],
    relatedISO7Clauses: ['6.1', '6.2', '6.4', '6.5', '6.6'],
    relatedISO20Annexes: ['Annex J'],
    relatedRefConnectors: ['C.1', 'C.2', 'C.3', 'C.4', 'C.5', 'C.6'],
    engineeringRiskZh: '【重要】ISO 80369-20 J.2.2 / J.2.4 / J.2.6 指出：以金屬等材料製成之受測接頭不建議測試至失效，因可能損壞參考接頭。對塑膠受測件施加漸增負載至失效時，仍應定期檢查參考接頭磨損。',
    auditFocusZh: '(1) 常態性驗證報告（ISO 5479）；(2) k 係數查表來源（ISO 16269-6:2014）與信賴水準 (1−α)、比例 p 之 SOP 依據；(3) 計算 UTL = Mean + k × SD 之數學推導記錄；(4) 若採用 Annex J 統計分析，測試報告需完整附上原始數據、分佈圖與容許限計算書。',
    tags: ['Annex J', '統計分析', 'UTL', 'LTL', 'k係數', '容許限', '常態性', '變量數據'],
    figures: []
  },
  {
    id: 'annexes-rationale-summary',
    titleZh: '13. 標準原理背景、非互換性評估與測試修訂彙整 (Rationale, Assessment & Modifications)',
    titleEn: 'Rationale, Non-interchangeability & Modifications',
    category: 'general',
    categoryZh: '通用法規與安全',
    iconName: 'FileText',
    shortSummaryZh: '彙整 ISO 80369-7 Annex A 原理技術背景、Annex D 醫療器材及其連接屬性評估、Annex E 可用性要求摘要，以及 ISO 80369-20 Annex A 原理說明、Annex L IMDRF 基本原則對照，與 ISO 80369-7:2021 未引用之 Annex I / K（Annex K 為 2024 版新增）。',
    detailedDescriptionZh: '本單元彙整兩份 ISO 規範之附錄說明性章節：ISO 80369-7 Annex A 提供各項性能測試參數（如 300~330 kPa 水壓、32~35 N (Slip 23~25 N) 軸向拉力、0.15~0.17 N·m 扭矩）之科學原理與臨床設計背景；Annex D 說明醫療器材及其連接屬性之評估；Annex E 為魯爾接頭可用性要求摘要（使用者輪廓、使用情境、使用環境）。ISO 80369-20 Annex A 為各試驗方法之原理與指引 (Rationale and guidance)；Annex L 以 Table L.1 將 IMDRF 基本原則 5.3.3 / 5.5.1 / 5.5.5 對應至 Clause 4 與 Annex B~K（皆僅部分涵蓋）。Annex I（旋鬆拆卸）與 Annex K（抽吸過程空氣洩漏，2024 版新增）未被 ISO 80369-7:2021 Clause 6 引用，ISO 80369-7 亦未規定其試驗參數與判定值，故不可作為 ISO 80369-7 符合性證據。',
    keyParameters: [
      { label: '原理附錄 Rationale Annex', value: 'ISO 80369-7 Annex A / ISO 80369-20 Annex A' },
      { label: '評估附錄 Assessment Annex', value: 'ISO 80369-7 Annex D' },
      { label: '可用性要求摘要 Usability Summary', labelEn: 'Usability Requirements Summary', value: 'ISO 80369-7 Annex E' },
      { label: 'IMDRF 基本原則對照 IMDRF Principles', labelEn: 'IMDRF Essential Principles', value: 'ISO 80369-20 Annex L (Table L.1)' },
      { label: '非 ISO 80369-7 要求 Not cited', labelEn: 'Not cited by ISO 80369-7', value: 'ISO 80369-20 Annex I / Annex K' }
    ],
    relatedISO7Clauses: ['Annex A', 'Annex D', 'Annex E'],
    relatedISO20Annexes: ['Annex A', 'Annex I', 'Annex K', 'Annex L'],
    relatedRefConnectors: ['C.1', 'C.3', 'C.4', 'C.6'],
    engineeringRiskZh: '進行醫療器材風險管理時未引用 Annex A 原理說明，無法向認證機構（NB）證明測試參數之充足合理性。',
    auditFocusZh: '確認可用性工程檔案引用 ISO 80369-7 Annex E 之使用者輪廓與使用情境；基本原則對照表引用 ISO 80369-20 Annex L 時，須註明其僅部分涵蓋。',
    tags: ['Annex A', 'Annex D', 'Annex E', 'Annex I', 'Annex K', 'Annex L', '原理說明', '可用性', 'IMDRF']
  }
];

// Module-private SSOT constants — consumed only by STANDARD_CLAUSE_DETAILS below.
const PRE_ASSEMBLY_LOCK: PreAssemblyCondition = {
  status: 'standard_lock',
  labelZh: '標準鎖定預裝配',
  assemblyTorqueNm: '0.08 N·m - 0.12 N·m',
  assemblyAxialForceN: '26.5 N - 27.5 N',
  holdTimeSec: '5 - 6 秒',
  descriptionZh: '先將套環旋至 0.08~0.12 N·m 扭矩，再於維持該扭矩下施加 26.5~27.5 N 軸向推力，維持 5~6 秒後完全釋放 (Release)，確立 6% 錐面標準貼合。',
  apparatusZh: 'S15A 雙軸加載機構（扭矩+推力同動控制）'
};

const PRE_ASSEMBLY_NOT_APPLICABLE: PreAssemblyCondition = {
  status: 'not_applicable',
  labelZh: '不適用預裝配',
  descriptionZh: '此為標準導引、尺寸規範或金屬夾具定義，無需執行前置預裝配。'
};

export const STANDARD_CLAUSE_DETAILS: Record<string, StandardClauseDetail> = {
  'iso7-clause-1': {
    id: 'iso7-clause-1',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Clause 1',
    titleEn: 'Scope of ISO 80369-7',
    titleZh: 'Clause 1 適用範圍規範條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '明確規定 ISO 80369-7 標準適用於血管（Intravascular）或皮下（Subcutaneous）應用之小口徑魯爾連接器。',
    appliesToZh: '所有血管輸液管路、注射器、留置針、三通閥、套管針等醫療器材連接器',
    quantitativeConditions: {},
    fixtureRequiredZh: '法規適用性審查表',
    testProcedureStepsZh: [
      '核對醫療器材之預期用途（Intended Use）是否屬於血管或皮下輸液領域。',
      '確認產品連接介面是否採用 6% 魯爾錐度幾何結構。'
    ],
    acceptanceCriteriaZh: [
      '預期用途與結構界定符合 ISO 80369-7 範疇。'
    ],
    commonNonConformancesZh: [
      '將腸胃道餵食或神經軸麻醉管路誤劃分為 ISO 80369-7。'
    ],
    regulatoryTipZh: '上市前申報（510k/CE）首要步驟：確定法規分類與標準適用範圍。'
  },
  'iso7-clause-2': {
    id: 'iso7-clause-2',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Clause 2',
    titleEn: 'Normative References',
    titleZh: 'Clause 2 規範性引用文件條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '列出執行 ISO 80369-7 檢測時不可或缺的基礎引用規範。',
    appliesToZh: 'ISO 80369-1 (通用防錯要求) 與 ISO 80369-20 (通用測試方法)',
    quantitativeConditions: {},
    fixtureRequiredZh: '標準文本追溯紀錄',
    testProcedureStepsZh: [
      '確認引用之 ISO 80369-1 與 ISO 80369-20 為最新有效版本。'
    ],
    acceptanceCriteriaZh: [
      '檢測報告明確引用有效標準版本。'
    ],
    commonNonConformancesZh: [
      '引用已被廢止之舊版 ISO 594-1 / ISO 594-2 標準。'
    ],
    regulatoryTipZh: 'FDA 與歐盟 MDR 已全面強制要求過渡至 ISO 80369 系列。'
  },
  'iso7-clause-3': {
    id: 'iso7-clause-3',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Clause 3',
    titleEn: 'Terms and Definitions',
    titleZh: 'Clause 3 術語與定義條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '定義 auxiliary dimension、Luer connector、Luer slip connector、Luer lock connector、normal use、rated、rigid material、semi-rigid material 共 8 個術語；其餘術語引用自 ISO 80369-1 及 ISO 14971 等標準。',
    appliesToZh: '所有魯爾連接器技術文件與圖面說明',
    quantitativeConditions: {},
    fixtureRequiredZh: '規格書審查',
    testProcedureStepsZh: [
      '對照工程圖面標註之專有名詞與 Clause 3 定義一致。'
    ],
    acceptanceCriteriaZh: [
      '名詞定義精確符合國際標準。'
    ],
    commonNonConformancesZh: [
      '工程圖面上混用商業俗稱而導致法規審查誤解。'
    ],
    regulatoryTipZh: '建議於 DHF (Design History File) 專有名詞表統一對齊 Clause 3。'
  },
  'iso7-annex-a': {
    id: 'iso7-annex-a',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Annex A',
    titleEn: 'Rationale and Guidance',
    titleZh: '附錄 A 標準條文原理與技術背景說明',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '詳細闡述 300~330 kPa 測試壓力、32~35 N (Slip 23~25 N) 拉力及 0.15~0.17 N·m 扭矩等參數之臨床科學依據。',
    appliesToZh: '研發設計驗證與風險管理報告',
    quantitativeConditions: {},
    fixtureRequiredZh: '技術背景說明書',
    testProcedureStepsZh: [
      '研發團隊研讀 Annex A 以了解法規臨界參數之物理力學背景。'
    ],
    acceptanceCriteriaZh: [
      '設計管制文件符合 Annex A 原理邏輯。'
    ],
    commonNonConformancesZh: [
      '未能向公告機構證明安全邊限之合理性。'
    ],
    regulatoryTipZh: '編寫 ISO 14971 風險分析報告時最佳的技術佐證依據。'
  },
  'iso7-annex-b': {
    id: 'iso7-annex-b',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Annex B',
    titleEn: 'Dimensional Drawings for Luer Connectors',
    titleZh: '附錄 B 魯爾連接器幾何尺寸圖面規範 (Fig.B.1 ~ B.6)',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '提供 Fig.B.1 至 B.6 公母魯爾鎖定與滑動接頭之完整 CAD 尺寸與公差矩陣。',
    appliesToZh: '模具設計與生產品管全尺寸檢驗',
    quantitativeConditions: {
      temperatureC: '20°C - 30°C'
    },
    fixtureRequiredZh: '三次元 CMM 與光學投影儀',
    testProcedureStepsZh: [
      '按 Fig.B.1~B.6 標註量測錐度、螺紋 Pitch、耳翼寬度與投影量。'
    ],
    acceptanceCriteriaZh: [
      '尺寸數據 100% 落在 Annex B 公差範圍內。'
    ],
    commonNonConformancesZh: [
      '射出保壓不足致錐度偏離 6%。'
    ],
    regulatoryTipZh: '需檢附完整 2D 尺寸標註與 3D 包核圖作為 510(k) 附件。'
  },
  'iso7-annex-d': {
    id: 'iso7-annex-d',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Annex D',
    titleEn: 'Assessment of Non-interchangeability',
    titleZh: '附錄 D 跨領域非互換性評估實施細則',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '規範使用 3D CAD 包絡面軟體模擬與物理強制對接驗證不相容性。',
    appliesToZh: '新型與衍生型小口徑連接器',
    quantitativeConditions: {
      testForceN: '50 N (對撞推力)'
    },
    fixtureRequiredZh: 'CAD 碰撞分析軟體與物理卡入試驗機',
    testProcedureStepsZh: [
      '執行 CAD 3D 空間干涉分析。',
      '使用 50 N 推力執行對接試驗，驗證無流體通路建立。'
    ],
    acceptanceCriteriaZh: [
      '無法與 ISO 80369 其他子集接頭建立密合通路。'
    ],
    commonNonConformancesZh: [
      '未考量軟質材料彈性變形之物理干涉。'
    ],
    regulatoryTipZh: '防錯對接報告為 FDA / TFDA 審查必查重點。'
  },
  'iso7-annex-e': {
    id: 'iso7-annex-e',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Annex E',
    titleEn: 'Summary of the Usability Requirements for Luer Connectors (informative)',
    titleZh: '附錄 E 魯爾接頭可用性要求摘要 (參考性)',
    type: 'general_principle',
    typeZh: '原理說明 (參考性附錄)',
    objectiveZh: '摘要血管內或皮下應用魯爾接頭之可用性要求：E.1 使用者輪廓 (Table E.1)、E.2 使用情境 (Table E.2)、E.3 使用環境（設施、使用溫度）、E.4 其他屬性、E.5 通用使用者需求。本附錄不含性能測試項目或測試矩陣。',
    appliesToZh: '可用性工程 (IEC 62366-1) 與風險管理輸入',
    quantitativeConditions: {},
    fixtureRequiredZh: '不適用（說明性附錄，無試驗裝置）',
    testProcedureStepsZh: [
      '以 Table E.1 / E.2 界定產品之使用者族群與使用情境，作為可用性工程檔案之輸入。'
    ],
    acceptanceCriteriaZh: [
      '不適用（本附錄不設判定值；性能要求見 ISO 80369-7 Clause 6）。'
    ],
    commonNonConformancesZh: [
      '誤將 Annex E 當作性能測試矩陣；性能測試項目應依 ISO 80369-7 Clause 6 規劃。'
    ],
    regulatoryTipZh: '撰寫可用性工程檔案時可引用 Annex E 之使用者輪廓與使用情境；DVP 測試項目則依 Clause 6。'
  },
  'iso20-clause-1': {
    id: 'iso20-clause-1',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Clause 1',
    titleEn: 'Scope of Common Test Methods',
    titleZh: 'Clause 1 通用測試方法適用範圍',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '規定 ISO 80369 系列所有小口徑連接器通用實驗室測試方法之執行範疇。',
    appliesToZh: 'ISO 80369-2, -3, -5, -6, -7 所有應用領域',
    quantitativeConditions: {},
    fixtureRequiredZh: '實驗室品質系統',
    testProcedureStepsZh: [
      '確認試驗方法符合 ISO 80369-20 標準規範。'
    ],
    acceptanceCriteriaZh: [
      '試驗完全遵循通用測試方法執行。'
    ],
    commonNonConformancesZh: [
      '自訂非標準實驗程序導致數據不具比較性。'
    ],
    regulatoryTipZh: '實驗室需通過 ISO 17025 認證。'
  },
  'iso20-clause-2': {
    id: 'iso20-clause-2',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Clause 2',
    titleEn: 'Normative References',
    titleZh: 'Clause 2 規範性引用文件條文',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '列出實驗室執行測試時需引用之基礎量測與計量標準。',
    appliesToZh: '實驗室儀器校正與環境控制',
    quantitativeConditions: {},
    fixtureRequiredZh: '儀器校正證書',
    testProcedureStepsZh: [
      '核對壓力計、扭矩計與拉力機追溯認證。'
    ],
    acceptanceCriteriaZh: [
      '儀校具備國家標準追溯性。'
    ],
    commonNonConformancesZh: [
      '儀器逾期未校正。'
    ],
    regulatoryTipZh: '審查時需附儀校報告。'
  },
  'iso20-clause-3': {
    id: 'iso20-clause-3',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Clause 3',
    titleEn: 'Terms and Definitions',
    titleZh: 'Clause 3 通用測試術語與定義',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '定義 type test（型式試驗，3.1）一詞；cone、socket、connector、test method 等其餘術語引用自 ISO 80369-1 及 ISO 14971。',
    appliesToZh: '實驗室測試報告與數據紀錄',
    quantitativeConditions: {},
    fixtureRequiredZh: '報告專有名詞審查',
    testProcedureStepsZh: [
      '確保測試報告中名詞精確對齊。'
    ],
    acceptanceCriteriaZh: [
      '術語無歧義。'
    ],
    commonNonConformancesZh: [
      '混淆預裝配與測試加載狀態。'
    ],
    regulatoryTipZh: '報告品質合規基礎。'
  },
  'iso20-clause-4': {
    id: 'iso20-clause-4',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Clause 4',
    titleEn: 'General Requirements & Test Conditions',
    titleZh: 'Clause 4 通用測試要求與預處理條件',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: 'Clause 4 以 Table 1 列出各試驗方法與對應附錄（Annex B~I、K），說明可依 Annex J 修改為統計分析用之變量數據，且所有試驗皆為型式試驗 (type test)。溫濕度預處理與環境條件不在 Clause 4，而在各附錄 X.2（如 B.2.1 / B.2.2）。',
    appliesToZh: '所有 ISO 80369-20 附錄試驗',
    quantitativeConditions: {
      temperatureC: '預處理: (20 ± 5)°C / 測試執行: 15°C – 30°C (各附錄 X.2，如 B.2.1 / B.2.2)',
      holdTimeHours: '≥ 24 小時 (溫濕度預處理)',
      media: '相對濕度 RH: 預處理 (50 ± 10)% / 測試執行 10% – 70%'
    },
    fixtureRequiredZh: '恆溫恆濕預處理箱',
    testProcedureStepsZh: [
      '試驗品置於恆溫恆濕箱預處理 24 小時。',
      '在標準室溫環境下執行後續測試。'
    ],
    acceptanceCriteriaZh: [
      '預處理與環境條件紀錄符合各附錄 X.2 要求（非吸濕性材料可免預處理）。'
    ],
    commonNonConformancesZh: [
      '未經預處理直接進行吸濕塑膠測試。'
    ],
    regulatoryTipZh: '吸濕材料（如尼龍 PA）預處理為必查項目。'
  },
  'iso20-annex-j': {
    id: 'iso20-annex-j',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex J',
    titleEn: 'Modification of the Test Methods to Generate Variable Data for Statistical Analysis',
    titleZh: '附錄 J 試驗方法修改為變量數據以進行統計分析',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '將原本屬性 (Pass/Fail) 之試驗方法修改為量測至失效之變量數據方法，計算統計容許限 (UTL/LTL) 以證明符合應用標準之判定值。',
    appliesToZh: '可修改為變量數據之試驗方法 (J.2.1~J.2.7：Annex B、C、D、F、G、H、I；不含 Annex E)',
    quantitativeConditions: {},
    fixtureRequiredZh: '同各原試驗方法之裝置；統計計算工具',
    testProcedureStepsZh: [
      '依 J.2 對應之試驗方法量測至失效或量測實際值（如壓降、分離力、扭矩）。',
      '依 J.3 計算平均值、標準差與容許限係數 k，求得單側容許限。'
    ],
    acceptanceCriteriaZh: [
      '統計容許限 (UTL/LTL) 符合應用標準（如 ISO 80369-7 Clause 6）規定之判定值。'
    ],
    commonNonConformancesZh: [
      '未驗證數據常態性即套用容許限係數 k。'
    ],
    regulatoryTipZh: '變量數據通常可用較少樣本達到與屬性測試相同之統計檢定力。',
    testProcedureStepsEn: [
      'Run the matching J.2 test method to failure or to a measured value (e.g. pressure change, separation force, torque).',
      'Per J.3, calculate the mean, standard deviation and tolerance-limit factor k to obtain the one-sided tolerance limit.'
    ],
    acceptanceCriteriaEn: [
      'The statistical tolerance limit (UTL/LTL) meets the acceptance value of the application standard (e.g. ISO 80369-7 Clause 6).'
    ],
    commonNonConformancesEn: [
      'Applying the tolerance factor k without verifying normality of the data.'
    ]
  },
  'iso7-6.1': {
    id: 'iso7-6.1',
    standard: 'ISO 80369-7:2021',
    clauseNumber: '6.1',
    titleEn: 'Fluid Leakage Requirement',
    titleZh: '6.1 流體洩漏規範條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '驗證公母魯爾接頭在承受 300~330 kPa 內部正壓時不洩漏。依 6.1.1 以氣壓衰減法（6.1.2，空氣，屬氣密測試）或正壓液體落滴法（6.1.3，水，非氣密測試）【擇一】評估。',
    appliesToZh: '公鎖定（Male Lock）、母鎖定（Female Lock）、公滑動（Male Slip）、母滑動（Female Slip）',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      testPressureKpa: '300 kPa - 330 kPa',
      holdTimeSec: '30 - 35 秒 (水滴法) / 15 - 20 秒 (壓降法)',
      temperatureC: '15°C - 30°C',
      media: '水或空氣'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.1 / 母鎖配 Fig.C.4 ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2',
    testProcedureStepsZh: [
      '依標準預裝配程序將受測物與鋼製參考夾具裝配：鎖定型施加 0.08~0.12 N·m 扭矩與 26.5~27.5 N 軸向推力；滑動型施加 26.5~27.5 N 軸向推力並微旋 ≤90°（扭矩 ≤ 0.10 N·m），持壓 5~6 秒後釋放。',
      '向系統內注滿測試水，排出內部所有氣泡（水滴法）；或注入乾燥空氣（壓降法）。',
      '平穩加壓至 300–330 kPa。',
      '維持壓力：水滴法 30–35 秒（目視無水滴形成或脫落）；壓降法 15–20 秒（記錄壓降換算洩漏率）。'
    ],
    acceptanceCriteriaZh: [
      '【6.1.3 正壓水壓滴落法（程序：ISO 80369-20 Annex C）】於 300 kPa–330 kPa 水壓持壓 30–35 秒，目視配合錐面與表面無足以形成落滴之水滴洩漏。',
      '【6.1.2 正壓氣壓壓降法（程序：ISO 80369-20 Annex B）】於 300 kPa–330 kPa 氣壓持壓 15–20 秒，壓力衰減量換算之極限洩漏率必須 ≤ 0.005 Pa·m³/s。',
      '兩法皆可採用更高的施加壓力；壓力、持壓時間與判定值由 ISO 80369-7 6.1.2 / 6.1.3 條文規定（非 ISO 80369-20 附錄）。'
    ],
    commonNonConformancesZh: [
      '塑膠模具分模線毛邊（Parting Line Flash）導致錐面環狀密封點被切斷。',
      '射出成型保壓不足造成 6% 錐度縮水變形（Ovality/Sink marks）。'
    ],
    regulatoryTipZh: 'FDA 510(k) 審查重點：須明確列出預裝配條件（鎖定型 0.08-0.12 N·m 扭矩 + 26.5-27.5 N 推力；滑動型 26.5-27.5 N 推力 + ≤0.10 N·m 微旋 ≤90°）與測試壓力數據，且測試樣本數一般要求 n ≥ 30。',
    figureKey: 'ISO20-FIG-B2'
  },
  'iso20-annex-b': {
    id: 'iso20-annex-b',
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex B',
    titleEn: 'Leakage by Pressure Decay Test Method',
    titleZh: '附錄 B 壓降法流體洩漏測試方法實施細則',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '提供使用空氣介質測量加壓系統壓力衰減（Pressure Decay）的量化標準實驗步驟。',
    appliesToZh: '所有符合 ISO 80369 及 ISO 18250 系列之小口徑連接器',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      testPressureKpa: '300 - 330 kPa',
      holdTimeSec: '15 - 20 秒',
      temperatureC: '15°C - 30°C (溫濕度預處理: 20±5°C, 50±10% RH ≥24小時)'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.1 / 母鎖配 Fig.C.4 ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2',
    testProcedureStepsZh: [
      '受測物於 20±5°C、相對濕度 50±10% 環境下預處理至少 24 小時（吸濕性材料）。',
      '依標準預裝配程序旋合（鎖定型先旋至 0.08~0.12 N·m 扭矩再施加 26.5~27.5 N 推力；滑動型先施加 26.5~27.5 N 推力再以 ≤0.10 N·m 扭矩微旋 ≤90°，維持 5~6 秒後釋放）。',
      '注入空氣並加壓至 300~330 kPa，關閉閥門。',
      '記錄起始壓力，於 15~20 秒測試期結束時記錄終點壓力並計算壓降值 ΔP。'
    ],
    acceptanceCriteriaZh: [
      '絕對壓力衰減值不得超過各應用標準規定的臨界門檻（對應 ≤ 0.005 Pa·m³/s）。'
    ],
    commonNonConformancesZh: [
      '測試系統內部氣體熱脹冷縮造成假性壓力上升或驟降。',
      '自動化測試機台閥門微洩漏干擾數據。'
    ],
    regulatoryTipZh: 'ISO 80369-20:2024 版已將「壓力衰減 ΔP」直接作為合格判定基準，取代舊版繁瑣的公式換算。',
    figureKey: 'ISO20-FIG-B2'
  },
  'iso20-annex-c': {
    id: 'iso20-annex-c',
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex C',
    titleEn: 'Falling Drop Positive-Pressure Liquid Leakage Test Method',
    titleZh: '附錄 C 水滴法正壓液體洩漏測試方法實施細則',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '提供使用水介質目視觀察水滴滴落的標準流體洩漏實驗步驟。',
    appliesToZh: '所有小口徑連接器',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      testPressureKpa: '300 - 330 kPa',
      holdTimeSec: '30 - 35 秒',
      media: '蒸餾水/飲用水 (可添加亞甲藍色素)'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.1 / 母鎖配 Fig.C.4 ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2',
    testProcedureStepsZh: [
      '依標準預裝配程序將受測物與參考夾具旋合（鎖定型先旋至 0.08~0.12 N·m 扭矩再施加 26.5~27.5 N 推力；滑動型先施加 26.5~27.5 N 推力再以 ≤0.10 N·m 扭矩微旋 ≤90°，維持 5~6 秒後釋放）。',
      '向系統內注滿水並徹底排出氣泡，保持組裝件軸線水平。',
      '加壓至 300~330 kPa，維持水平狀態 30~35 秒。',
      '目視檢查接頭縫隙是否有水滴形成或脫落。'
    ],
    acceptanceCriteriaZh: [
      '測試期間無足形成或滴落之水滴。'
    ],
    commonNonConformancesZh: [
      '接頭外表未擦乾，前次測試殘留水痕誤判為洩漏。'
    ],
    regulatoryTipZh: '水滴法適合直觀品質抽檢，亞甲藍染色可大幅提升目視檢出率。'
  },
  'iso7-6.2': {
    id: 'iso7-6.2',
    standard: 'ISO 80369-7:2021',
    clauseNumber: '6.2',
    titleEn: 'Sub-atmospheric Pressure Air Leakage Requirement',
    titleZh: '6.2 負壓空氣洩漏規範條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '驗證魯爾接頭在抽真空負壓下，外界空氣不致滲入管路內，防止氣栓事故。',
    appliesToZh: '所有血管與皮下注射用魯爾接頭',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      testPressureKpa: '80.0 kPa - 88.0 kPa (真空負壓)',
      holdTimeSec: '15 秒 - 20 秒'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.1 / 母鎖配 Fig.C.4 ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2',
    testProcedureStepsZh: [
      '依 ISO 80369-20:2024 D.4 b) 標準預裝配程序旋緊裝配受測物與金屬夾具（鎖定型先旋至 0.08~0.12 N·m 扭矩再施加 26.5~27.5 N 推力；滑動型先施加 26.5~27.5 N 推力再以 ≤0.10 N·m 扭矩微旋 ≤90°，維持 5~6 秒後釋放）。',
      '連接真空抽氣系統，抽出內部空氣至 80.0~88.0 kPa 負壓。',
      '關閉閥門，持壓 15~20 秒，紀錄負壓衰減值。'
    ],
    acceptanceCriteriaZh: [
      '洩漏率不超過 0.005 Pa·m³/s（程序：ISO 80369-20 Annex D）。',
      '可採用更高的負壓；壓力、持壓時間與判定值由 ISO 80369-7 6.2 條文規定（非 ISO 80369-20 附錄）。'
    ],
    commonNonConformancesZh: [
      '軟質塑膠錐面在負壓吸力下內塌微幅脫離。'
    ],
    regulatoryTipZh: '高海拔地區高程影響大氣壓，測試時須對環境大氣壓進行校正補償。'
  },
  'iso20-annex-d': {
    id: 'iso20-annex-d',
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex D',
    titleEn: 'Subatmospheric-Pressure Air Leakage Test Method',
    titleZh: '附錄 D 負壓空氣洩漏測試方法實施細則',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '規範使用真空衰減法（Vacuum Decay）量測負壓漏氣量的實驗流程。',
    appliesToZh: '所有小口徑連接器',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      testPressureKpa: '80.0 - 88.0 kPa (真空負壓)',
      holdTimeSec: '15 - 20 秒'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.1 / 母鎖配 Fig.C.4 ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2',
    testProcedureStepsZh: [
      '乾式旋合裝配後封閉端點。',
      '施加 80~88 kPa 負壓真空並關閥。',
      '紀錄 15~20 秒內之壓差變化。'
    ],
    acceptanceCriteriaZh: [
      '負壓衰減換算之洩漏率 ≤ 0.005 Pa·m³/s。'
    ],
    commonNonConformancesZh: [
      '真空幫浦管路接頭自身洩漏。'
    ],
    regulatoryTipZh: 'ISO 80369-7:2021 6.2 僅引用 Annex D；2024 版新增之 Annex K（水下氣泡法）未被引用，不可取代本測試，僅可作為輸送液體產品之補充評估。'
  },
  'iso20-annex-k': {
    id: 'iso20-annex-k',
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex K',
    titleEn: 'Air Leakage During Aspiration Test Method (new in 2024; not required by ISO 80369-7:2021)',
    titleZh: '附錄 K 抽吸過程氣密測試方法 (2024 新增；非 ISO 80369-7:2021 要求)',
    type: 'test_method',
    typeZh: '實驗室測試方法 (補充參考)',
    objectiveZh: '將充水之受測接頭與參考接頭連接於上方透明水容器，施加負壓後目視檢查是否有連續氣泡流。注意：ISO 80369-7:2021 Clause 6 未引用本附錄，亦未規定其負壓、測試期間與判定值，故不可作為 ISO 80369-7 符合性證據。',
    appliesToZh: '輸送液體之小口徑連接器（僅限應用標準有規定時）；ISO 80369-7 魯爾接頭之 6.2 法定測試為 Annex D',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      testPressureKpa: '依應用標準規定 (ISO 80369-7:2021 未規定)',
      holdTimeSec: '依應用標準規定 (ISO 80369-7:2021 未規定)',
      media: '透明水容器 (填充約 1/3 容量)'
    },
    fixtureRequiredZh: '透明圓柱形水容器與真空幫浦系統',
    testProcedureStepsZh: [
      '封閉受測接頭貫通孔，依預裝配程序乾式裝配於參考接頭。',
      '於受測接頭與參考接頭內注水，連接至水容器下方 (Figure K.1)。',
      '施加應用標準規定之負壓，達到後維持並記錄。',
      '等待最多 20 秒待初始氣泡停止，隨後於規定測試期間觀察水容器內是否有持續氣泡產生。'
    ],
    acceptanceCriteriaZh: [
      '測試期間無連續產生的氣泡流，且初始氣泡流須停止（判定期間與負壓由應用標準規定）。'
    ],
    commonNonConformancesZh: [
      '水中溶解氣體在負壓下釋放產生微小氣泡干擾判讀。',
      '誤以 Annex K 取代 ISO 80369-7 6.2 規定之 Annex D 負壓衰減測試。'
    ],
    regulatoryTipZh: 'ISO 80369-20 A.2.13 指出輸送液體時 Annex K 可能比 Annex D 更合適，但 ISO 80369-7:2021 6.2 只引用 Annex D；提交法規時仍須以 Annex D 結果證明 6.2 符合性。',
    testProcedureStepsEn: [
      'Seal the through bore of the connector under test and dry-assemble it to the reference connector using the standard pre-assembly.',
      'Fill the connector under test and the reference connector with water and connect them below the water vessel (Figure K.1).',
      'Apply the sub-atmospheric pressure specified by the application standard; once reached, maintain and record it.',
      'Wait up to 20 s for any initial bubble stream to stop, then inspect the vessel for a continuous bubble stream during the specified test period.'
    ],
    acceptanceCriteriaEn: [
      'No continuous bubble stream during the test period, and the initial bubble stream stops (pressure and period are set by the application standard).'
    ],
    commonNonConformancesEn: [
      'Dissolved gas released under vacuum forms small bubbles that confuse the reading.',
      'Using Annex K in place of the Annex D sub-atmospheric pressure test required by ISO 80369-7 clause 6.2.'
    ]
  },
  'iso7-6.6': {
    id: 'iso7-6.6',
    preAssembly: PRE_ASSEMBLY_LOCK,
    standard: 'ISO 80369-7:2021',
    clauseNumber: '6.6',
    titleEn: 'Resistance to Overriding Requirement',
    titleZh: '6.6 抗過載（抗滑牙）規範條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '考核魯爾鎖定接頭在承受 0.15~0.17 N·m 破壞性高扭矩時，能否抵抗環向應力膨脹、耳翼剪切與螺紋越過，防止滑牙脫開。',
    appliesToZh: '所有魯爾鎖定接頭（公鎖定 Male Lock 與母鎖定 Female Lock）',
    quantitativeConditions: {
      testTorqueNm: '0.15 N·m - 0.17 N·m',
      holdTimeSec: '5 秒 - 10 秒',
      temperatureC: '20°C - 30°C'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.3 (2.71mm 窄耳翼最壞) / 母鎖配 Fig.C.6 (淺牙螺紋最壞) (僅限鎖定型)',
    testProcedureStepsZh: [
      '依受測品型別對準專用金屬最壞情況夾具：受測公鎖定接頭對準 Fig.C.3（2.71 mm 窄耳翼）；受測母鎖定接頭對準 Fig.C.6（最壞情況公螺紋）。',
      '以不超過 10 rpm 轉速連續旋緊，直至扭矩達到 0.15–0.17 N·m。',
      '在 0.15–0.17 N·m 扭矩下保持 5 至 10 秒。',
      '檢視螺紋或耳翼是否發生滑脫（Overriding）、跳牙、歪斜 (Cocking) 或套環破裂。'
    ],
    acceptanceCriteriaZh: [
      '在 0.15–0.17 N·m 下維持 5–10 秒，螺紋或耳翼不得越過、跳牙、滑脫或斷裂，且組件無歪斜 (No cocking)。',
      '受測物套環不得產生肉眼可見之塑性裂痕。'
    ],
    commonNonConformancesZh: [
      '選用 PP（標準聚丙烯）等低剛性材料，高扭力下套環受斜面分力影響膨脹（Hoop Expansion），2.71mm 窄耳翼瞬間脫開。',
      'T-Port 或 Stopcock 分叉結構剛性不均勻產生橢圓化（Ovalization）。',
      '母鎖定耳翼根部抗剪切截面積不足，在 Fig.C.6 鋼製淺牙下發生局部剪切脫落。'
    ],
    regulatoryTipZh: '此條文為法規退件率最高項目！建議公端優先選用高剛性 PC/Tritan 或加厚套環（≥ 1.2mm），母端耳翼根部需強化抗剪截面。'
  },
  'iso20-annex-h': {
    id: 'iso20-annex-h',
    preAssembly: PRE_ASSEMBLY_LOCK,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex H',
    titleEn: 'Resistance to Overriding Test Method',
    titleZh: '附錄 H 抗過載測試方法實施細則',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '詳細規範使用扭矩試驗機施加 0.15~0.17 N·m 扭矩的控制速率與數據擷取頻率。',
    appliesToZh: '具螺紋鎖定功能之小口徑連接器',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      testTorqueNm: '0.15 - 0.17 N·m (目標 0.16 N·m)',
      holdTimeSec: '5 - 10 秒',
      temperatureC: '15°C - 30°C'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.3 (2.71mm 窄耳翼最壞) / 母鎖配 Fig.C.6 (淺牙螺紋最壞) (僅限鎖定型)',
    testProcedureStepsZh: [
      '【預裝配階段】依 Annex H.4 a) 1)，將受測接頭與金屬夾具旋合至 0.08~0.12 N·m，並同時施加 26.5~27.5 N 軸推力持壓 5~6 秒後釋放，確立過盈定位。',
      '【過載加載階段】將專用金屬夾具（公件配 C.3 / 母件配 C.6）固定於自動扭矩測試儀之伺服馬達夾頭，設定旋轉轉速為 3.0 rpm ± 0.5 rpm（或 ≤ 10 rpm）。',
      '【定扭矩保持】啟動馬達旋緊至扭矩達 0.15~0.17 N·m（目標 0.16 N·m），觸發定扭矩保持模式維持 5~10 秒（不得施加額外輔助外力）。',
      '【數據監測與判定】持續監測 5~10 秒內扭矩衰減曲線，若扭矩驟降 > 30% 判定為滑牙失敗；卸載後檢查金屬夾具耳翼或螺紋無塑膠刮屑沾黏與歪斜。'
    ],
    acceptanceCriteriaZh: [
      '保持 5~10 秒期間扭矩曲線平穩無斷崖式下降。',
      '卸載後檢查金屬夾具耳翼無塑膠刮屑沾黏。'
    ],
    commonNonConformancesZh: [
      '手動旋緊速率不穩定，瞬間衝擊扭矩超過 0.20 N·m 導致誤判。',
      '未執行前置預裝配導致初始錐面未就位，偏心旋轉致螺牙早發性剪切。',
      'C.3 金屬夾具耳翼經多次測試後磨損變圓，未定期驗收直角特徵。'
    ],
    regulatoryTipZh: '【法規防雷指引】DVP 測試計畫書必須明確載明 Step a) 1) 之預裝配作業，切勿因簡化機台操作而誤報為「免裝配直接過載」，否則將遭審查官判定為方法偏離 (Method Deviation)。'
  },
  'iso7-6.4': {
    id: 'iso7-6.4',
    standard: 'ISO 80369-7:2021',
    clauseNumber: '6.4',
    titleEn: 'Resistance to Separation from Axial Load Requirement',
    titleZh: '6.4 抗軸向負載分離規範條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '確保魯爾接頭在承受強大軸向拉力時不被拉拔分離，保障輸液安全性。',
    appliesToZh: '鎖定型（L2, 32-35N）及滑動型（L1, 23-25N）接頭',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      testForceN: '32 N - 35 N (Lock) / 23 N - 25 N (Slip)',
      holdTimeSec: '10 秒 - 15 秒'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.3 (窄耳翼最壞) / 母鎖配 Fig.C.6 (淺牙最壞) ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2',
    testProcedureStepsZh: [
      '依標準程序將受測物裝配於參考夾具上（鎖定型施加 0.08~0.12 N·m 扭矩與 26.5~27.5 N 推力；滑動型施加 26.5~27.5 N 推力微旋 ≤90°，維持 5~6 秒）。',
      '將組裝件安裝至拉力試驗機上，確保載荷施加方向與接頭幾何軸線同軸（防止偏心彎矩）。',
      '以 ≤ 10 N/s 速率加載軸向拉力：鎖定型加載至 32 N ~ 35 N；滑動型加載至 23 N ~ 25 N。',
      '維持指定拉力載荷 10 至 15 秒。'
    ],
    acceptanceCriteriaZh: [
      '【鎖定型接頭 (Lock)】在 32 N 至 35 N 軸向拉力下維持 10–15 秒，接頭與參考夾具不得脫開分離。',
      '【滑動型接頭 (Slip)】在 23 N 至 25 N 軸向拉力下維持 10–15 秒，接頭與參考夾具不得脫開分離。'
    ],
    commonNonConformancesZh: [
      '公套環螺紋牙深不足，在軸向強拉下發生剪切失效。'
    ],
    regulatoryTipZh: '測試時拉力軸心同軸度要求高，偏心拉扯會產生額外彎矩導致早發性脫離。'
  },
  'iso20-annex-f': {
    id: 'iso20-annex-f',
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex F',
    titleEn: 'Resistance to Separation from Axial Load Test Method',
    titleZh: '附錄 F 抗軸向負載分離測試方法實施細則',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '詳細定義萬能拉力機加載速率（約 10 N/s）與軸向夾持規範。',
    appliesToZh: '所有小口徑連接器',
    quantitativeConditions: {
      testForceN: '32 N - 35 N (Lock) / 23 N - 25 N (Slip)',
      holdTimeSec: '10 - 15 秒',
      temperatureC: '15°C - 30°C'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.3 (窄耳翼最壞) / 母鎖配 Fig.C.6 (淺牙最壞) ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2',
    testProcedureStepsZh: [
      '裝配接頭並安裝於萬能材料試驗機特製夾具，確保拉伸軸向與接頭中心線精確同軸。',
      '校正載荷元（Load Cell）零點與位移傳感器。',
      '以 ≤ 10 N/s 速率加載至母標準指定載荷（如 ISO 80369-7 鎖定型 32~35 N，滑動型 23~25 N），維持 10~15 秒。',
      '即時記錄拉力-位移（Force vs Displacement）即時曲線。'
    ],
    acceptanceCriteriaZh: [
      '【母標準判定】在母標準指定載荷（Lock: 32~35 N, Slip: 23~25 N）與持載時間內，密封配合面未發生完全分離脫開。'
    ],
    commonNonConformancesZh: [
      '氣動夾頭夾持力過大導致受測物本體變形。'
    ],
    regulatoryTipZh: '建議於報告中同時檢附斷裂拉拔極限（Ultimate Separation Force）數據供 R&D 參考。'
  },
  'iso7-6.5': {
    id: 'iso7-6.5',
    preAssembly: PRE_ASSEMBLY_LOCK,
    standard: 'ISO 80369-7:2021',
    clauseNumber: '6.5',
    titleEn: 'Resistance to Separation from Unscrewing Requirement',
    titleZh: '6.5 抗旋鬆分離規範條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '驗證魯爾鎖定接頭在旋緊後，能否抵禦 0.018~0.020 N·m 之反向旋鬆力，維持 6% 錐面自鎖不鬆脫。',
    appliesToZh: '魯爾鎖定型接頭（Luer Lock Connectors）',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      testTorqueNm: '0.018 N·m - 0.020 N·m (反向)',
      holdTimeSec: '10 秒 - 15 秒'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.1 (母標稱件) / 母鎖配 Fig.C.4 (公標稱件) (僅限鎖定型)',
    testProcedureStepsZh: [
      '依規定施加 0.08~0.12 N·m 扭矩與 26.5~27.5 N 軸向推力（維持 5~6 秒後釋放）裝配接頭與金屬件。',
      '施加 0.018~0.020 N·m 的反向旋鬆扭矩。',
      '維持反向扭矩 10~15 秒，檢查接頭是否分離。'
    ],
    acceptanceCriteriaZh: [
      '在 0.02 N·m 反向扭矩下保持 10~15 秒，接頭未完全脫開分離。'
    ],
    commonNonConformancesZh: [
      '塑膠材料加入過量脫模劑致錐面摩擦力不足。'
    ],
    regulatoryTipZh: '微扭矩感測器需具有 0.001 N·m 以下之解析度。'
  },
  'iso20-annex-g': {
    id: 'iso20-annex-g',
    preAssembly: PRE_ASSEMBLY_LOCK,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex G',
    titleEn: 'Resistance to Separation from Unscrewing Test Method',
    titleZh: '附錄 G 抗旋鬆分離測試方法實施細則',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '規範抗旋鬆扭矩（Unscrewing Torque）測試之設備與操作。',
    appliesToZh: '鎖定型連接器',
    quantitativeConditions: {
      testTorqueNm: '0.018 - 0.020 N·m',
      holdTimeSec: '10 - 15 秒'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.1 (母標稱件) / 母鎖配 Fig.C.4 (公標稱件) (僅限鎖定型)',
    testProcedureStepsZh: [
      '按標準裝配後，施加指定反向扭矩並維持 10~15 秒。',
      '檢查接頭是否分離。'
    ],
    acceptanceCriteriaZh: [
      '接頭未完全解鎖分離。'
    ],
    commonNonConformancesZh: [
      '測試時夾持施力不勻產生側面彎矩。'
    ],
    regulatoryTipZh: 'ISO 80369-7:2021 6.5 僅引用本 Annex G；Annex I（旋鬆拆卸峰值扭矩）性質不同（量測拆卸易用性），不可取代本測試。'
  },
  'iso20-annex-i': {
    id: 'iso20-annex-i',
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex I',
    titleEn: 'Disconnection by Unscrewing Test Method (not required by ISO 80369-7:2021)',
    titleZh: '附錄 I 旋鬆拆卸測試方法 (非 ISO 80369-7:2021 要求)',
    type: 'test_method',
    typeZh: '實驗室測試方法 (補充參考)',
    objectiveZh: '確認每日需多次連接/拆卸之接頭能被使用者順利旋開：施加漸增旋鬆扭矩至分離並記錄峰值扭矩。注意：ISO 80369-7:2021 Clause 6 未引用本附錄、未規定扭矩上限與參考接頭，故不可作為 6.5 或其他 ISO 80369-7 條文之符合性證據（6.5 抗旋鬆分離應依 Annex G）。',
    appliesToZh: '鎖定型與滑動型接頭皆可（僅限應用標準有規定時）；ISO 80369-7 魯爾接頭未規定',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      restTimeMin: '10 - 15 分鐘 (靜置貼合)',
      maxAllowedUnscrewingTorque: '依應用標準規定 (ISO 80369-7:2021 未規定；0.24 N·m 為 I.3.4 量測設備最低量程，非判定值)'
    },
    fixtureRequiredZh: '依應用標準指定之參考接頭 (ISO 80369-7:2021 未指定)',
    testProcedureStepsZh: [
      '依標準預裝配程序裝配接頭（鎖定型先旋至 0.08~0.12 N·m 扭矩再施加 26.5~27.5 N 推力；滑動型先施加 26.5~27.5 N 推力再以 ≤0.10 N·m 扭矩微旋 ≤90°，維持 5~6 秒後釋放），靜置 10~15 分鐘使塑膠應力鬆弛穩定。',
      '以連續漸增扭矩旋鬆接頭，直至錐面分離脫開。',
      '記錄克服靜摩擦力之最大峰值扭矩（Peak Torque）。'
    ],
    acceptanceCriteriaZh: [
      '峰值拆卸扭矩未超過應用標準規定之上限值（ISO 80369-7:2021 未規定此上限）。'
    ],
    commonNonConformancesZh: [
      '錐面過度緊咬造成卡死，拆卸扭矩過大致使用者無法徒手旋開。',
      '誤以 Annex I（拆卸峰值扭矩）取代 ISO 80369-7 6.5 規定之 Annex G 抗旋鬆分離測試。'
    ],
    regulatoryTipZh: '可作為人因工程（IEC 62366）易拆性之補充證據；ISO 80369-7:2021 6.5 符合性仍須以 Annex G 結果證明。',
    testProcedureStepsEn: [
      'Dry-assemble the connector under test to the reference connector using the standard pre-assembly (lock: 0.08–0.12 N·m collar torque, then 26.5–27.5 N axial force; slip: 26.5–27.5 N axial force, then rotate ≤ 90° at ≤ 0.10 N·m; hold 5–6 s and release), then let it sit 10–15 min.',
      'Apply an increasing unscrewing torque until the connection separates, with no supplementary force in other directions.',
      'Record the peak torque at which the connector begins to loosen (sampling fast enough to capture the static-friction peak).'
    ],
    acceptanceCriteriaEn: [
      'Peak unscrewing torque does not exceed the limit set by the application standard (ISO 80369-7:2021 sets none).'
    ],
    commonNonConformancesEn: [
      'Over-tight taper engagement makes the connector hard to unscrew by hand.',
      'Using Annex I (peak disconnection torque) in place of the Annex G test required by ISO 80369-7 clause 6.5.'
    ]
  },
  'iso20-annex-e': {
    id: 'iso20-annex-e',
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex E',
    titleEn: 'Stress Cracking Test Method',
    titleZh: '附錄 E 應力龜裂測試方法實施細則',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '評估小口徑連接器在標準裝配應力下於室溫空氣中靜置至少 48 小時後，是否因環向應力引發微龜裂，並依據母標準通過隨後之正壓流體洩漏測試。',
    appliesToZh: '所有塑膠成型小口徑連接器',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      holdTimeHours: '≥ 48 小時',
      temperatureC: '15°C - 30°C (建議 23 ± 2°C)'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.1 / 母鎖配 Fig.C.4 ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2',
    testProcedureStepsZh: [
      '依標準預裝配程序將受測物裝配於參考金屬接頭上（鎖定型先旋至 0.08~0.12 N·m 扭矩再施加 26.5~27.5 N 推力；滑動型先施加 26.5~27.5 N 推力再以 ≤0.10 N·m 扭矩微旋 ≤90°，維持 5~6 秒後釋放）。',
      '於 15°C~30°C 室溫空氣環境（建議標準 23 ± 2°C, 50% RH）下組裝靜置保持至少 48 小時。',
      '依母標準規定進行流體洩漏測試（如 ISO 80369-7 條文 6.1.1 正壓測試，對應 Annex B 氣壓衰減或 Annex C 正壓液體落滴）驗證密封性。'
    ],
    acceptanceCriteriaZh: [
      '【法定允收標準】完成至少 48 小時應力載荷後，通過母標準指定之流體洩漏測試（如 ISO 80369-7 條文 6.1.1）。',
      '【試驗報告記載】依條文 E.5 記錄任何觀察到的異常特徵（如裂紋），但法定判定依據以流體密封性測試結果為準。'
    ],
    commonNonConformancesZh: [
      'PC 材質殘留內應力高，於 48 小時靜置期間受裝配過盈應力作用發生延遲性爆裂。'
    ],
    regulatoryTipZh: '標準明訂僅在乾燥空氣中靜置；若臨床需接觸脂質或消毒酒精，應額外進行耐化學介質應力龜裂 (ESCR) 評估，兩者不可混為一談。'
  },
  'iso7-annex-c': {
    id: 'iso7-annex-c',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Annex C',
    titleEn: 'Reference Connectors (Fig.C.1 to C.6)',
    titleZh: '附錄 C 金屬參考接頭規格總覽',
    type: 'reference_fixture',
    typeZh: '參考金屬件規範',
    objectiveZh: '提供 6 種標準化金屬參考接頭之精確三維幾何尺寸與材質規範，作為全球統一測試基準。',
    appliesToZh: '所有 ISO 80369-7 物理與機械性能測試',
    quantitativeConditions: {
      temperatureC: '20°C - 30°C'
    },
    fixtureRequiredZh: '硬化不鏽鋼精密夾具 (ISO: E > 3,433 MPa, Ra ≤ 0.8 µm / 實務: 17-4PH ≥45 HRC 或 316 氮化)',
    testProcedureStepsZh: [
      '檢驗金屬件校正證書，確認錐度 6% 及耳翼寬度（C.1: 3.50mm / C.3: 2.71mm）。',
      '每次測試前以無塵布清潔金屬表面。',
      '搭配扭矩起子進一步旋合裝配。'
    ],
    acceptanceCriteriaZh: [
      '金屬件符合 ISO 粗糙度 Ra ≤ 0.8 μm，無鏽蝕刮痕 (實務常用 17-4PH ≥45 HRC 或 316 表面氮化)。',
      '關鍵尺寸符合 Annex C 容許公差（如 ± 0.005 mm）。'
    ],
    commonNonConformancesZh: [
      '誤用第三方未經 ISO 17025 認證之廉價加工夾具，耳翼尺寸不精確。',
      '金屬件長期使用未校正，耳翼倒角磨損變圓。'
    ],
    regulatoryTipZh: 'FDA 510(k) 審查常要求隨附參考金屬件之量測校正報告與圖號追溯。'
  },
  'iso7-6.3': {
    id: 'iso7-6.3',
    standard: 'ISO 80369-7:2021',
    clauseNumber: '6.3',
    titleEn: 'Stress Cracking Requirement',
    titleZh: '6.3 應力龜裂規範條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '驗證塑膠魯爾接頭在維持標準裝配過盈應力下，於室溫空氣環境中靜置至少 48 小時後，能符合條文 6.1.1 正壓流體洩漏之密封性要求。',
    appliesToZh: '所有塑膠成型魯爾接頭 (PC, PP, Tritan, ABS 等)',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      assemblyAxialForceN: '26.5 N - 27.5 N',
      holdTimeHours: '≥ 48 小時',
      temperatureC: '15°C - 30°C (建議 23 ± 2°C)',
      media: '乾燥室溫空氣環境 (15°C - 30°C, 10% - 70% RH)'
    },
    fixtureRequiredZh: '公鎖配 Fig.C.1 / 母鎖配 Fig.C.4 ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2',
    testProcedureStepsZh: [
      '依標準預裝配程序將受測物裝配於 Annex C 參考金屬夾具上（鎖定型先旋至 0.08~0.12 N·m 扭矩再施加 26.5~27.5 N 推力；滑動型先施加 26.5~27.5 N 推力再以 ≤0.10 N·m 扭矩微旋 ≤90°，維持 5~6 秒後釋放）。',
      '於 15°C~30°C 室溫空氣環境（建議標準 23 ± 2°C, 50% RH）下組裝靜置保持至少 48 小時。',
      '依條文 6.1.1 規定進行正壓流體洩漏測試（6.1.2 氣壓正壓衰減 或 6.1.3 正壓液體落滴）驗證密封性（註：法規嚴格排除 6.2 負壓測試，因負壓會使微裂紋閉合導致誤判）。'
    ],
    acceptanceCriteriaZh: [
      '【法定允收標準】靜置至少 48 小時後，必須 100% 通過條文 6.1.1 正壓流體洩漏測試（無液體落滴或壓降未達臨界值）。',
      '【工程觀察項目】靜置後記錄表面是否有微觀銀紋 (Crazing) 或開裂等異常特徵（法規合格性判定以 6.1.1 正壓流體洩漏測試為唯一法定依據）。'
    ],
    commonNonConformancesZh: [
      'Polycarbonate (PC) 射出殘留內應力高，靜置期間受裝配應力作用發生應力爆裂。'
    ],
    regulatoryTipZh: '標準嚴格限定以 6.1.1 正壓（氣壓衰減/水壓落滴）驗收，絕對不可誤用 6.2 負壓驗收；射出件殘留內應力偏高時，建議於模具開發階段進行退火 (Annealing) 與偏光應力檢驗。'
  },
  'iso7-clause-5': {
    id: 'iso7-clause-5',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Clause 5',
    titleEn: 'Dimensional Requirements for Luer Connectors',
    titleZh: 'Clause 5 幾何尺寸與 6% 圓錐度規範條文',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '精確規範公母魯爾接頭之 6% 錐度 (1:16.667)、配合長度 (≥7.5mm) 與螺紋節距，保障全球產品互換性。',
    appliesToZh: '所有 ISO 80369-7 魯爾鎖定 (Lock) 與滑動 (Slip) 連接器',
    quantitativeConditions: {
      temperatureC: '20°C - 30°C'
    },
    fixtureRequiredZh: '三次元 CMM / 6% 光學投影儀 / 通止規 (無附錄 C 夾具)',
    testProcedureStepsZh: [
      '使用 3D CMM 或高精度光學投影儀量測公錐體小端直徑與斜率。',
      '測量母錐座開口直徑、最大與最小配合長度。',
      '檢測鎖定螺紋牙深、Pitch (2.5mm) 及耳翼厚度。'
    ],
    acceptanceCriteriaZh: [
      '所有幾何尺寸需 100% 落在 ISO 80369-7 Fig.B.1~B.6 公差範圍內。'
    ],
    commonNonConformancesZh: [
      '射出成型保壓不足致 6% 錐度角度偏離，產生局部過盈與單點洩漏。'
    ],
    regulatoryTipZh: 'FDA 510(k) 審查需提供全尺寸量測報告 (Full Dimensional Inspection Report)。'
  },
  'iso7-clause-4': {
    id: 'iso7-clause-4',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-7:2021',
    clauseNumber: 'Clause 4',
    titleEn: 'Non-interchangeability Requirements',
    titleZh: 'Clause 4 跨領域小口徑連接器非互換性防呆要求',
    type: 'requirement',
    typeZh: '法規要求條文',
    objectiveZh: '確保血管用魯爾接頭絕不可能與腸餵 (-3)、神經軸麻醉 (-6) 等其他醫療管路接頭發生實質物理連接。',
    appliesToZh: '所有小口徑醫療連接器',
    quantitativeConditions: {},
    fixtureRequiredZh: '3D CAD 碰撞防呆模型與物理互接試驗機',
    testProcedureStepsZh: [
      '建立 ISO 80369 家族接頭之 3D CAD 空間包絡面。',
      '執行軟體虛擬對接與碰撞干涉分析。',
      '使用 50 N 物理對力進行強制卡入測試。'
    ],
    acceptanceCriteriaZh: [
      '不同領域接頭間無法建立可傳輸流體的密合通路。'
    ],
    commonNonConformancesZh: [
      '自訂衍生結構無意中落入 ISO 80369-3 (ENFit) 之包絡線公差。'
    ],
    regulatoryTipZh: '需於 ISO 14971 風險管理報告中檢附跨領域 Misconnection 危害分析紀錄。'
  },
  'iso20-annex-a': {
    id: 'iso20-annex-a',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex A',
    titleEn: 'Rationale and Guidance',
    titleZh: '附錄 A 原理與指引 (Rationale and guidance，參考性)',
    type: 'general_principle',
    typeZh: '原理說明 (參考性附錄)',
    objectiveZh: '說明 ISO 80369-20 各試驗方法（Annex B~K）之設計原理與沿革，供未參與標準制定者理解各要求之背景；本附錄不含任何試驗程序或尺寸量測方法。',
    appliesToZh: '理解 ISO 80369-20 各試驗方法之背景（非試驗方法）',
    quantitativeConditions: {},
    fixtureRequiredZh: '不適用（說明性附錄，無試驗裝置）',
    testProcedureStepsZh: [
      '閱讀 A.2 各附錄之原理說明（如 A.2.11 Annex I、A.2.13 Annex K），作為選用與解讀試驗方法之依據。'
    ],
    acceptanceCriteriaZh: [
      '不適用（本附錄不設判定值；判定值由應用標準如 ISO 80369-7 Clause 6 規定）。'
    ],
    commonNonConformancesZh: [
      '誤將 ISO 80369-20 Annex A 當作尺寸量測方法引用；ISO 80369-7 Clause 5 尺寸應依 ISO 80369-7 Annex B 圖表驗證。'
    ],
    regulatoryTipZh: '尺寸符合性 (ISO 80369-7 Clause 5) 之依據為 ISO 80369-7 Annex B 圖表，而非 ISO 80369-20 Annex A。',
    testProcedureStepsEn: [
      'Read the A.2 rationale for each annex (e.g. A.2.11 Annex I, A.2.13 Annex K) when selecting and interpreting test methods.'
    ],
    acceptanceCriteriaEn: [
      'Not applicable: this annex sets no acceptance values; they come from the application standard (e.g. ISO 80369-7 Clause 6).'
    ],
    commonNonConformancesEn: [
      'Citing ISO 80369-20 Annex A as a dimensional measurement method; ISO 80369-7 Clause 5 dimensions are verified against ISO 80369-7 Annex B.'
    ]
  },
  'iso20-annex-l': {
    id: 'iso20-annex-l',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex L',
    titleEn: 'Reference to the IMDRF Essential Principles',
    titleZh: '附錄 L IMDRF 基本原則對照 (Reference to the IMDRF essential principles，參考性)',
    type: 'general_principle',
    typeZh: '原理說明 (參考性附錄)',
    objectiveZh: '以 Table L.1 列出本標準條文對應 IMDRF/GRRP WG/N47:2018 之基本原則：5.3.3、5.5.1、5.5.5 均對應 Clause 4 與 Annex B~K，且皆僅部分涵蓋。未列於表中之基本原則，表示本標準未處理。',
    appliesToZh: '技術文件之基本原則符合性對照表 (Essential Principles checklist)',
    quantitativeConditions: {},
    fixtureRequiredZh: '不適用（說明性附錄，無試驗裝置）',
    testProcedureStepsZh: [
      '5.3.3 → Clause 4、Annex B~K：僅部分涵蓋；本標準不規定製造要求，僅處理預期連接之有效性（依預期使用時不洩漏）。',
      '5.5.1 → Clause 4、Annex B~K：僅部分涵蓋；本標準僅處理預期連接之有效性。',
      '5.5.5 → Clause 4、Annex B~K：僅部分涵蓋；本標準不規定製造要求，僅處理預期連接之有效性。'
    ],
    acceptanceCriteriaZh: [
      '不適用（本附錄不設判定值）。'
    ],
    commonNonConformancesZh: [
      '在基本原則對照表中將 ISO 80369-20 宣稱為完全符合 5.3.3 / 5.5.1 / 5.5.5；Table L.1 明載僅部分涵蓋。'
    ],
    regulatoryTipZh: '引用 Annex L 時須同時引用應用標準（如 ISO 80369-7）及製造相關證據，以補足 Table L.1 所述之未涵蓋部分。',
    testProcedureStepsEn: [
      '5.3.3 → Clause 4, Annexes B to K: partially covered; this document gives no requirements on manufacture and addresses the effectiveness of the intended connection (it does not leak when used as intended).',
      '5.5.1 → Clause 4, Annexes B to K: partially covered; this document only addresses the effectiveness of the intended connection.',
      '5.5.5 → Clause 4, Annexes B to K: partially covered; this document gives no requirements on manufacture and addresses the effectiveness of the intended connection.'
    ],
    acceptanceCriteriaEn: [
      'Not applicable: this annex sets no acceptance values.'
    ],
    commonNonConformancesEn: [
      'Claiming full conformity to essential principles 5.3.3 / 5.5.1 / 5.5.5 on the strength of ISO 80369-20 alone; Table L.1 states partial coverage only.'
    ]
  },
  'iso20-annex-m': {
    id: 'iso20-annex-m',
    preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE,
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'Annex M',
    titleEn: 'Alphabetized Index of Defined Terms',
    titleZh: '附錄 M 定義術語字母索引 (Alphabetized index of defined terms，參考性)',
    type: 'general_principle',
    typeZh: '原理說明 (參考性附錄)',
    objectiveZh: '列出本標準以斜體標示之 13 個定義術語及其出處：本標準僅自行定義 type test (3.1)；其餘引自 ISO 80369-1 (accessory、application、cone、connection、connector、small-bore、socket、test method) 與 ISO 14971:2019 (manufacturer、medical device、procedure、risk)。',
    appliesToZh: '試驗報告與技術文件之術語引用',
    quantitativeConditions: {},
    fixtureRequiredZh: '不適用（說明性附錄，無試驗裝置）',
    testProcedureStepsZh: [
      'ISO 80369-1 (第三版，出版時為 FDIS)：accessory 3.1、application 3.2、cone 3.3、connection 3.4、connector 3.5、small-bore 3.17、socket 3.18、test method 3.19。',
      'ISO 14971:2019：manufacturer 3.9、medical device 3.10、procedure 3.13、risk 3.18。',
      'ISO 80369-20:2024：type test 3.1。'
    ],
    acceptanceCriteriaZh: [
      '不適用（本附錄不設判定值）。'
    ],
    commonNonConformancesZh: [
      '沿用 2015 版之 male / female 用語；2024 版已改為 cone / socket。'
    ],
    regulatoryTipZh: '術語出處條號依 ISO 80369-1 第三版；若引用 ISO 80369-1:2018 舊版，條號可能不同，應核對所引版本。',
    testProcedureStepsEn: [
      'ISO 80369-1 (third edition, at FDIS stage when published): accessory 3.1, application 3.2, cone 3.3, connection 3.4, connector 3.5, small-bore 3.17, socket 3.18, test method 3.19.',
      'ISO 14971:2019: manufacturer 3.9, medical device 3.10, procedure 3.13, risk 3.18.',
      'ISO 80369-20:2024: type test 3.1.'
    ],
    acceptanceCriteriaEn: [
      'Not applicable: this annex sets no acceptance values.'
    ],
    commonNonConformancesEn: [
      'Keeping the 2015 terms male / female; the 2024 edition uses cone / socket.'
    ]
  },
  'iso20-general-procedure': {
    id: 'iso20-general-procedure',
    standard: 'ISO 80369-20:2024',
    clauseNumber: 'B.4–I.4, K.4',
    titleEn: 'Assembly Step Shared by Annexes B–I and K',
    titleZh: '各附錄共通裝配步驟 (B.4–I.4、K.4 彙整)',
    type: 'test_method',
    typeZh: '實驗室測試方法',
    objectiveZh: '彙整 Annex B~I 與 Annex K 各自 X.4 程序中重複出現之裝配步驟（本系統彙整，ISO 80369-20 無獨立「通用程序」條文）。Annex G、H 僅有鎖定型分支。',
    appliesToZh: '所有 ISO 80369-20 性能測試試驗',
    quantitativeConditions: {
      assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)',
      testForceN: '26.5 - 27.5 N (軸向推力)',
      holdTimeSec: '5 - 6 秒'
    },
    fixtureRequiredZh: '校正定扭矩起子 (0.08~0.12 N·m) & 軸向推力機構 (26.5~27.5 N)',
    testProcedureStepsZh: [
      '清潔受測物與金屬參考夾具錐面。',
      '鎖定型先旋至 0.08~0.12 N·m 扭矩再施加 26.5~27.5 N 推力；滑動型先施加 26.5~27.5 N 推力再以 ≤0.10 N·m 扭矩微旋 ≤90°，維持 5~6 秒後釋放。',
      '保持推力與扭矩 5–6 秒後鎖定測試狀態。'
    ],
    acceptanceCriteriaZh: [
      '每次測試前之基準裝配應力高精度一致。'
    ],
    commonNonConformancesZh: [
      '手動裝配扭矩不勻導致洩漏測試數據離散度過高。'
    ],
    regulatoryTipZh: '自動化扭矩測試機台需隨附裝配力學實時曲線紀錄。'
  }
};

