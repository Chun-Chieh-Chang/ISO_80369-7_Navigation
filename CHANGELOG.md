# Changelog

All notable changes to the ISO 80369-7 & ISO 80369-20 Navigation App will be documented in this file.

## [Unreleased]

### 修正：英文版仍顯示中文與殘缺句（第 3 步）

- **常見失效模式**：條文抽屜在英文版一律顯示中文（沒有英文取值函式）。新增 `getClauseCommonNonConformances`，抽屜改用；有英文清單的條文（原本 12 個）現在會顯示英文。
- **補齊英文**：27 個條文的 `testProcedureStepsEn` / `acceptanceCriteriaEn` / `commonNonConformancesEn` 共 52 組、70 句（`isoTopicsData.ts`）。原先這些項目在英文版走字典後備，會把中文刪掉後留下殘句（如「Standard。」「3D CMM 。」），爬取檢查看不出（沒有中文字元），本次一併修正。
- **圖面**：抽屜的圖面重點改用 `titleEn` / `valueEn`（「水下目視氣泡法」）；DVP 頁圖面說明補傳 `descriptionEn`（Annex B/D/E/F/G/H 六段）；壓降四階段標籤（Fill / Stabilize / Test / Exhaust）英文化。
- **防護**：新增 `src/utils/englishCoverage.test.ts`（每個條文的步驟、判定、失效模式在英文版無中文且無殘句；圖面說明無中文）。
- **爬取程式**：項目數改為等清單穩定後再讀（先前中文版曾漏掉 6 個夾具畫面）；新增 `__uiCrawl({ lang, screens })` 只重訪指定畫面。
- **除役標籤**：`build-retired-labels.cjs` 新增 `fragment`（舊後備留下的殘句）與 `reworded`（改寫但事實相同）兩類，英文共 161 筆、逐筆檢核。
- 結果：英文版含中文的畫面片段 69 → 2（僅語言切換鈕「中文」「切換至繁體中文」，依設計保留中文）。

### 變更：已知缺口 82 → 0（第 2 步）

- **投影片 12 張、材料評估矩陣頁**：新增資源頁爬取（`scripts/ui-resources-crawl.js`、`merge-resources-crawl.cjs`），把資源選單所連的靜態頁文字併入 `ui-content-current.json` 的 `resources`，13 筆缺口轉為可達。
- **35 個無元件使用的 i18n 鍵**：逐鍵驗證沒有現行元件引用，連同理由記於 `docs/validation/ui-dead-keys.json`（由 `scripts/build-dead-keys.cjs` 產生）。字串保留在 `translations.ts`，未刪除。其中 `explorer.overloadAlert`（「免前置裝配」）與 ISO 80369-20 H.4 a) 相反；H.4 a) 的數值仍由主題資料顯示。
- **33 筆英文對照表孤兒項**：`terms.*` 31 筆的中文原字串已不在任何現行檔案（逐筆驗證），`figures.B.7/B.8` 已被圖面自身的 descriptionEn 取代且無最壞情況敘述；記於 `docs/validation/ui-orphan-mirrors.json`（`scripts/build-orphan-mirrors.cjs`）。
- `content-known-gaps.json` 為空；測試新增「孤兒清單須維持緊縮」一項。
- 已知限制：英文版仍有 69 個含中文的畫面片段（改版前 87 個），屬原本就未翻譯的內容，不在 82 缺口之內。

### 修正：啟用 React 型別檢查

- 安裝 `@types/react`、`@types/react-dom`（^19）。此前 React 型別為 any，tsc 不檢查元件屬性。
- 啟用後發現並修正 5 個型別錯誤：
  - 主題關聯圖的英文夾具卡片誤讀不存在的 `fig.descriptionEn`，一律退回顯示圖名；改用 `getFigureDescription()`，6 張卡片現顯示英文說明。
  - `keyParameters` 型別補上選用欄位 `valueEn`（3 處讀取；現有資料皆無此欄，顯示不變）。
  - 夾具庫分組按鈕的 id 改為具名型別 `GroupFilter`。
- 驗收：tsc 0 errors（未新增任何 ts-ignore）；以錯誤屬性的探針確認 tsc 會報錯；vitest 311/311；build 成功；中英文 Console 0 錯誤。

### 變更：單一入口工作區（第 1 步）

#### 背景
原本 3 個主頁籤、5 個子頁籤各自有搜尋、篩選與分類，同一條文可從多處打開。改為一個入口，且不得遺失任何內容。

#### 變更
- 頁首只留：搜尋框（Enter 開啟最符合的一項）、DVP、資源選單（投影片、材料性價比頁）、語言切換。
- 左側一份清單涵蓋條文 23 列、主題 13 個、夾具與規範圖 24 幅；條文與主題統一為 6 類測試性質，夾具依所屬標準分組並顯示圖數。
- 右側內容區：條文總表（首頁）、單一項目的完整內容或 DVP 報告。條文規格只由一個元件呈現。
- 全部畫面狀態寫在網址上（項目、規格頁籤、搜尋、篩選、DVP 公母／鎖滑）；重新整理與上一頁／下一頁皆還原畫面與語言。
- Commercial 全螺紋接頭 `SML` 現在可從清單打開（改版前到不了）。
- 新增 `src/workspace/`（`entityIndex.ts`、`urlState.ts`、`Workspace.tsx`、`WorkspaceHeader.tsx`、`EntityNavigator.tsx`、`TopicSummaryCard.tsx`）；`ClauseDetailDrawer`、`TopicVisualMap`、`ConnectorInspector`、`ClauseComparisonMatrix` 增加內嵌用參數。

#### 零遺失檢核
- 介面爬取比對：中文 1,852 → 1,997 段、英文 1,746 → 1,890 段，**遺失 0**；刻意退役的導覽／篩選／展開標籤 中 37、英 87 筆，逐筆列於 `docs/validation/ui-retired-labels.json` 並由 `scripts/build-retired-labels.cjs` 驗證。
- 已知缺口 87 → 82（`SML` 等 6 個變可達；既有死鍵 `nav.connectors` 因同字分類鈕退役而顯露，列入）。
- 爬取腳本改為依網址逐一造訪工作區的每個畫面；新增 `npm run content:gaps`（只縮小缺口清單）。

#### 驗收
tsc 0 errors；vitest 311/311；vite build 成功（唯一警告為既有 chunk size 提示）；中英文 Console 0 錯誤；375 px 無水平捲動；網址重新載入還原 6/6；搜尋 60/60。

#### 已知限制
- `Header.tsx`、`TopicClauseExplorer.tsx` 已不被載入，檔案保留待決定。

### 新增：單一入口改版前的內容基準（零遺失檢核）

#### 背景
介面將收斂為單一入口。改版前先凍結全部內容，讓「零內容遺失」可以量測，而不是靠目視判斷。

#### 新增
- `src/utils/contentInventory.ts`：列出 13 類共 681 個內容單元與 3,668 個工程事實（數字、附錄／圖號），涵蓋 App 外的投影片與材料性價比頁。
- `contentInventory.test.ts`（TC-QS-CONTENT、TC-QS-REACH）：不得少掉單元或事實；介面到不了的單元只能減少。
- `scripts/ui-content-crawl.js`、`ui-crawl-receiver.cjs`、`compare-ui-content.cjs`：實際點擊所有畫面擷取可見文字（中 1,852 段／英 1,746 段），改版後重爬比對。
- `docs/validation/05-content-baseline.md`、URS-11。
- `npm run content:baseline`：僅在核准移除內容時重建基準。

#### 重構（行為不變）
- 對照矩陣列資料由元件內的 `useMemo` 抽出為 `src/data/comparisonMatrixRows.ts` 的 `buildMatrixRows()`，函式本體與原碼逐行相同。
- `i18nHelpers.ts` 匯出唯讀的 `I18N_CONTENT_MAPS` 供清冊讀取。

#### 基準揭露的既有缺口（87 個，未修改）
- 12 張投影片與材料性價比頁在 App 外。
- Commercial 夾具 `SML` 在夾具庫無法顯示。
- 35 個介面字串沒有任何程式引用。
- 38 筆英文鏡像或術語未出現在畫面上。

#### 驗收
tsc 0 errors；vitest 118/118；兩次爬取文字集合差集 0；兩種刻意破壞皆被偵測。

## [v8.45.1] - 2026-12-16

### 修正：移除標準原文沒有的判據與敘述（含 ISO 80369-7 6.3 應力龜裂）

#### 背景
使用者指出 6.3 應力龜裂卡片的第 2 項判據「工程觀察項目：微觀銀紋 (Crazing) 或開裂」不在 ISO 規範中。逐一對照 ISO 80369-7:2021 與 ISO 80369-20:2024 原文，並全盤檢查 39 張卡片之判據、常見不合格、法規提示（中文與英文各一份）。

#### 修正（皆對照原文確認）
- **6.3 應力龜裂**：判據僅剩「靜置 ≥ 48 h 後符合 6.1.1」。原文 E.5 h) 只把「觀察到之任何異常特徵」列為**報告記載事項**，不是判據，也沒有 crazing / 銀紋字樣，改列於程序步驟 4。刪除無依據之「負壓會使微裂紋閉合」理由與「法規嚴格排除 6.2」說法。ISO 80369-20 Annex E 卡片同步去除「如裂紋」。
- **自創數值與要求**：6.1「樣本數一般要求 n ≥ 30」（兩份標準均未規定樣本數）、6.6「法規退件率最高」「≥ 1.2 mm」、Annex C「± 0.005 mm」「17-4PH ≥ 45 HRC」被當成 ISO 條件、ISO 80369-20 Clause 1「需通過 ISO 17025 認證」、Clause 2「儀校具備國家標準追溯性」（Clause 2 實際只引用 ISO 14971:2019 與 ISO 80369-1）。
- **未證實之法規主張**：「FDA 與歐盟 MDR 已全面強制」「FDA 510(k) 審查需 / 常要求 / 重點」「報告缺項將直接退件」，改為「送件實務建議（非標準要求）」或刪除。
- **英文版**：同步修正；另更正 Annex B 圖號範圍（B.1–B.8）與錐度角（原文為 (3,44°)，非 1°43'9"）。
- **參考接頭材質**：C.1 為「耐腐蝕剛性材料、Ra ≤ 0.8 μm」，未指定鋼種或硬化；原誤標為「ISO 原文規範：Hardened Stainless Steel」。材質比較表欄位由「ISO 合規判定」改為「適用性（工程評估）」。
- 自動化機台「需隨附曲線紀錄」改為工程建議。

#### 防再發
- 新增 `unsupportedClaims.test.ts`（TC-QS-CLAIMS）：掃描 13 類已知無依據敘述；判據不得含工程 / 實務項目（中英文）；6.3 僅一項判據。以修正前資料執行時 3 項測試皆失敗。

#### 驗收
tsc 0 errors；vitest 106/106；build 成功；瀏覽器中英文 6.3 卡片僅一項判據、Console 0 錯誤。

## [v8.45.0] - 2026-12-15

### 新增：品保導向強化——免責聲明與版本標示、數值來源分類、工具確效文件、字級 ≥ 13px

#### 背景
依資深品保觀點檢視：工具本身未確效 (ISO 13485 4.1.6)、公開網站無免責聲明、數值未區分「標準要求」與「工程建議」。使用者選定第一批實施項目，預期用途定位為「參考工具」。

#### 新增
- **免責聲明與版本標示**：頁尾、詳細規格抽屜、DVP 頁面（含列印）與兩份 Excel 匯出之每個工作表，皆顯示免責聲明與「v8.45.0 · 標準版次 · 資料核對日」；版本號直接讀取 `package.json`（`src/data/appMeta.ts`、`src/utils/exportStamp.ts`）。
- **數值來源分類**：`src/data/quantitativeSources.ts` 為 78 個顯示數值標註原文條次與類別（標準要求 72、標準未規定 6）；抽屜每個數值下方以顏色標示。
- **工具確效文件** `docs/validation/`：預期用途、確效計畫（風險評估、URS-01~10 → 測試）、自動產生之追溯矩陣、確效報告。
- **金值比對測試**：依原文手動輸入之數值表，逐一比對 72 個「標準要求」數值；故意植入錯誤可被攔截。

#### 修正
- ISO 80369-7 Annex B、Annex C、Clause 5 之「20°C - 30°C」量測溫度：原文未規定，改為「標準未規定」。
- 英文版裝配扭矩僅顯示「Lock」、數值遺失（多數試驗卡片）；移除未使用且無依據之「20°C ± 2°C 標準計量室」翻譯。
- 抽屜未顯示 `holdTimeHours`、`restTimeMin`、`media`、`maxAllowedUnscrewingTorque`（如 Annex E ≥ 48 h、Annex I 10–15 min）。
- 列印表格字級 11px → 13px；141 處 `text-[10/11/12px]` 改為 `text-[13px]`（畫面原已由 CSS 強制 13px，外觀不變）。
- 頁尾英文「Built in compliance with」改為「Based on」；DVP Excel 副標「適用 DHF 驗證檔案存檔」改為「參考用工作底稿，依實驗室程序審核後使用」。

#### 驗收
- `tsc --noEmit`：0 errors ✅；`vitest run`：103/103 PASS ✅；`vite build`：成功 ✅
- 瀏覽器：中英文來源標示、頁尾 / 抽屜 / DVP 免責聲明、兩份 Excel 共 5 個工作表皆有標示、手機 375 px 無溢出、1 159 個可見文字元素皆 ≥ 13px、Console 0 錯誤 ✅

#### 未包含
- 公開網站重現標準內容之版權與授權：待法務評估。
- 其餘建議（版次差異分析、X.5 報告要件、風險管理匯出、送件範本、列印版等）待後續分批。

## [v8.44.7] - 2026-12-15

### 修正：條文橫向對照移除重複之「條文」欄；部署流程升級至 Node 24

#### 症狀
1. 「條文橫向對照」第一欄「條文」顯示每列內部 id，與「測試名稱 & 主題」標題、「ISO 80369-7 條文」欄重複；ISO 80369-20 專屬列更顯示內部前綴「ISO20 Annex I」。
2. v8.44.6 推送後 GitHub Pages 部署連續失敗：`deploy-pages@v4` 找不到 `upload-pages-artifact@v3` 已上傳之 `github-pages` artifact；GitHub 狀態頁無事故。

#### 根因
1. 第一欄直接渲染列 id（供開啟規格、圖面預覽與篩選之內部鍵），非使用者資訊；手機卡片標籤與 Excel A 欄沿用同一欄位。
2. 執行環境將 Node 20 之 Pages actions 強制改以 Node 24 執行，v3 / v4 組合無法取得 artifact；`checkout@v4`、`setup-node@v4` 亦觸發 Node 20 棄用警告；建置使用之 Node 20 已於 2026-04 停止維護。

#### 修正
- 電腦版表格刪除第一欄（10 → 9 欄，展開列 colSpan 同步調整）；手機卡片移除重複編號標籤；Excel 匯出 A 欄改為「測試名稱 & 主題」。內部 id 保留不顯示。
- `.github/workflows/deploy.yml`：`upload-pages-artifact@v5`、`deploy-pages@v5`、`checkout@v7`、`setup-node@v7`，建置 `node-version: 24`。

#### 驗收
- `tsc --noEmit`：0 errors ✅；`vitest run`：84/84 PASS ✅；`vite build`：成功 ✅
- 瀏覽器實測：表頭 9 欄、每列 9 格、無「ISO20 Annex」字樣；手機 23 張卡片無編號標籤；攔截實際匯出 Excel，23 列 A 欄皆為標題 ✅；Console 0 錯誤 ✅
- CI：Node v24.22.3 建置，部署成功，無棄用警告 ✅

## [v8.44.6] - 2026-12-15

### 修正：Annex B~H 卡片數值逐一對照原文、改寫 ISO 80369-7 Annex D，並補齊 ISO 80369-7 Annex F~J

#### 症狀
ISO 80369-20 Annex B~H 卡片含原文沒有的數值（3.0 rpm、0.1 rad/s、目標 0.16 N·m、建議 23 ± 2°C、≤ 10 N/s、0.001 N·m、扭矩驟降 > 30%）；ISO 80369-7 Annex D 卡片描述為「50 N 對撞推力、3D CAD 非互換性評估」；ISO 80369-7 Annex F~J 完全缺漏。

#### 根因（逐條對照 `isodoc/ISO_80369-7_2021_en.pdf`、`isodoc/ISO_80369-20_2024_en.pdf`）
1. **Annex B / D 判定**：2024 版以壓力變化絕對值與應用標準規定值比較 (B.4 g、D.4 g)；卡片卻寫成「對應 / 換算 ≤ 0.005 Pa·m³/s」。ISO 80369-7 6.1.2 / 6.2 的 0.005 Pa·m³/s 引用 2015 版，未給 2024 版所需之壓力變化門檻與測試容積。
2. **自創數值**：Annex E 只規定 15~30 °C、RH 10~70% (E.2.2)，無 23 °C 建議；Annex F.4 b 為「約 10 N/s」非「≤ 10 N/s」；Annex G / H 未規定轉速或加載速率；6.6 無目標值；6.6 溫度誤植 20~30 °C；預處理英文誤植 (23 ± 2) °C / (50 ± 5)% RH。
3. **Annex H 判定**：H.4 d 只判定螺紋 / 耳翼未完全越過及無歪斜；「扭矩曲線平穩」「無塑膠刮屑」「肉眼可見塑性裂痕」非原文。
4. **ISO 80369-7 Annex D**：原文為 Table D.1 器材及其連接屬性評估（10 類器材，參考性）；CAD 非互接分析實屬 Annex G.2.1；「50 N」無原文依據。
5. **涵蓋缺漏**：ISO 80369-7 Annex F（設計要求 Table F.1）、G（設計評估 Table G.1）、H（ISO 16142-1 基本原則）、I（EU MDR GSPR）、J（術語索引 31 項）無卡片、無對照列；Clause 4 未載 4.2 型式試驗；Clause 5 只列 Fig.B.1~B.6（原文 B.1~B.8）；`iso7-annex-b`、`iso20-clause-4` 無任何主題可開啟。

#### 修正
- 改寫 Annex B~H 卡片（中英文步驟與判定逐項標註 X.2 / X.4 條次及 ISO 80369-7 Clause 6 數值）；同步修正 6.3~6.6 卡片、主題圖說、DVP 畫面、Excel 匯出與英文模板中之自創數值。
- 改寫 ISO 80369-7 Annex D 卡片為 Table D.1 內容；Clause 4 卡片改引 ISO 80369-1:2018 Annex B、4.1 NOTE 1~6、4.2 型式試驗與 Table G.1 已知誤接。
- 新增 ISO 80369-7 Annex F / G / H / I / J 卡片（Table F.1 依原文頁面影像核對）與 5 個對照列；Annex B 掛至錐度尺寸主題，ISO 20 Clause 4 掛至 Clause 1~3 主題。

#### 驗收
- `tsc --noEmit`：0 errors ✅
- `vitest run`：84/84 PASS ✅（新增 12 項；以舊資料執行時其中 13 項失敗，證明可攔截）
- `vite build`：成功；唯一警告為既有 chunk size 提示 ✅
- 瀏覽器實測：中英文 Annex D / F / H、ISO 7 Annex F~J 對照列正確，Console 0 錯誤 ✅

## [v8.44.5] - 2026-12-15

### 修正：ISO 80369-20:2024 Annex A~M 全面對齊原文，補齊 Annex L / M

#### 症狀
「條文橫向對照」Annex A/D/E 列之 ISO 80369-20 欄顯示「Annex J (修訂歷史)」；系統缺 Annex L、M，且多處宣稱 Annex I / J 為 2024 版新增。

#### 根因（逐條對照 `isodoc/ISO_80369-20_2024_en.pdf` 目錄、Foreword 與各附錄原文）
1. **缺漏**：Annex L（IMDRF 基本原則對照）、Annex M（定義術語索引）無卡片、無對照列。
2. **錯誤對應**：Annex J 被標為「修訂歷史」；ISO 80369-7 Annex E（可用性要求摘要）被描述為「測試矩陣」；Annex C 列引用不存在之「General Apparatus Section 4」；預裝配推力標為「(Annex J)」、預裝配示意圖標為不存在之「Fig.J.1」。
3. **版次誤述**：Foreword 僅列 Annex K 為新增試驗方法，並載明 Annex B / D 判定依據由洩漏率改為壓力變化；原說明卻稱「2024 版另增 Annex I / J / K」「Annex B~H 與定量參數兩版一致」。
4. **Annex J 內容**：原文未規定 n ≥ 30、Shapiro-Wilk 或 95/95；金屬警語原指「金屬製受測接頭不建議測試至失效以免損壞參考接頭」。
5. **ISO 80369-20 Clause 4**：實為 Table 1 試驗方法索引；預處理條件在各附錄 X.2。

#### 修正
- 新增 `iso20-annex-l`、`iso20-annex-m` 卡片（中英文；Table L.1 與術語表依原文頁面影像核對），分別掛於主題 13、11。
- 條文橫向對照新增 ISO 20 Annex I / J / K / L / M 列，可開啟對應完整規格；修正 Clause 4、Annex C、Annex A/D/E 列；無圖面之列不再顯示無關之 Annex B 預覽圖。
- 版次說明、Annex I 標題、Annex J 主題、ISO 80369-7 Annex E 卡片、ISO 80369-20 Clause 4 卡片、共通裝配步驟卡片依原文改寫；Annex F/G/H 英文標題改為原文用語。
- 說明性附錄卡片不再顯示「ISO 80369-7 Annex C」檢具標籤。

#### 驗收
- `tsc --noEmit`：0 errors ✅
- `vitest run`：72/72 PASS ✅（新增 7 項防回歸測試：A~M 13 個附錄標題逐字比對、抽屜可達、對照列導向、L/M 內容、版次說明、原始碼禁用字串掃描）
- `vite build`：成功；唯一警告為既有之 chunk size 提示（變更前即存在）✅
- 瀏覽器實測：中英文對照列與 L / M / Annex E 卡片正確，Annex K 預覽圖載入，Console 0 錯誤 ✅

## [v8.44.4] - 2026-10-22

### 修正：參考檢具與引用附錄對齊 ISO 80369-7:2021 原文，主題卡片不再隱藏資訊

#### 症狀
「規範探索中心」6.3 應力龜裂卡片只列 C.1、C.4，「條文橫向對照」則列 C.1/C.4/C.2/C.5；全盤檢查後發現同類矛盾遍及多張卡片與英文說明，並有引用未被 ISO 80369-7 引用之附錄的情形。

#### 根因
1. **卡片截斷**：`TopicClauseExplorer` 以 `slice(0, 2)` / `slice(0, 1)` 只顯示前 2 個檢具、前 1 個附錄，6.1/6.2/6.4 的滑動型檢具 C.2/C.5 與 6.1 的 Annex C 全被隱藏；關鍵參數亦只顯示前 2 項且無提示（13 張卡片皆受影響），數值以「…」截斷。
2. **手寫資料未受測試約束**：卡片的 `relatedRefConnectors` / `relatedISO20Annexes` 為手動維護，條文對照則由已受測的 SSOT 推導，兩者因此漂移。

#### 修正（皆逐條對照 `isodoc/` 內 ISO 80369-7:2021 與 ISO 80369-20:2024 原文）
- **Annex C 檢具**：6.3 應力龜裂與 Clause 4.1 防誤接改為 C.1/C.2/C.4/C.5；預裝配涵蓋 6.6 與六個檢具；Clause 1–3、Clause 5 不對應任何檢具；修正英文 C.3 公差（+0.025/0 mm、0/−2°）、C.6 螺紋描述及 6.4/6.6 鎖定/滑動型檢具配對。
- **Annex K / Annex I**：6.2 僅引用 Annex D、6.5 僅引用 Annex G；Annex K、I（2024 版新增）標示為「非 ISO 80369-7:2021 要求、不可作為符合性證據」，移除虛構之 80–88 kPa 與「≤ 0.24 N·m」判定值（後者為 I.3.4 量測設備最低量程）。
- **Annex A**：ISO 80369-20 Annex A 為「原理與指引」，非幾何量測法；Clause 5 改為依 ISO 80369-7 Annex B 圖表驗證。
- **6.3 英文內容**：以 6.1.1 洩漏測試為唯一判定；目視異常僅依 Annex E.5 h) 記錄；溫度改為 15–30 °C。
- **Annex J（中文）**：由「修訂歷史」更正為「變量數據統計分析方法」。
- **主題卡片**：顯示全部檢具與附錄；關鍵參數超過 2 項時顯示「另有 N 項參數未顯示，點此展開全部」並可原地展開；數值改為換行不截斷。

#### 驗收
- `tsc --noEmit`：0 errors ✅
- `vitest run`：65/65 PASS ✅（新增 9 項防回歸測試：卡片檢具與附錄必須與 Clause 6 引用一致）
- 瀏覽器實測：13 張卡片檢具/附錄與條文對照一致；13 張卡片皆正確顯示隱藏參數數量，展開後完整呈現；Console 0 錯誤。

## [v8.44.3] - 2026-10-20

### 修復：深度規格抽屜「全螢幕檢視 / 滑鼠懸浮圖片」畫面高頻閃爍

#### 症狀
點「📖 完整規格」開啟抽屜後，按下圖片右上角 ⛶ 放大全螢幕檢視，只要滑鼠在畫面內移動，整片黑色遮罩就在「全螢幕」與「卡片區域」之間以約 30 Hz 高速閃跳。

#### 根因（已在瀏覽器實測重現）
1. **全螢幕遮罩被渲染在 `.neo-card`（ISOStandardFigureRenderer 根節點）內部**，而該卡片同時帶有 `overflow-hidden` 與 `.neo-card:hover { transform: translateY(-4px) }`。父層的 `transform` 會讓 `position: fixed` 的後代改以該父層為 containing block，`overflow-hidden` 也隨之對其生效。
2. 於是出現回授環：滑鼠在遮罩上 → 遮罩是卡片的後代 → 卡片進入 `:hover` 加上 transform → 遮罩被重新錨定並裁切成卡片範圍（實測由 `0,0,480,885` 塌縮為 `33,2148,408,1306`）→ 滑鼠落在卡片範圍外 → `:hover` 解除 → 遮罩彈回全螢幕 → 再次進入 `:hover` … 無限循環。
3. 附帶問題：全螢幕遮罩 `backdrop-blur-md` 與抽屜根層 `backdrop-blur-xs` 形成巢狀 backdrop-filter；卡片 hover 位移又使該模糊區域持續重繪。

#### 修正
- `ISOStandardFigureRenderer.tsx`：全螢幕縮放 Modal 與圖別說明 Modal 改以 `createPortal(..., document.body)` 輸出，成為真正的視口覆蓋層，不再受卡片 hover transform 影響；`z-50` → `z-[100]`（確保蓋過 z-50 抽屜）；移除遮罩上無意義的巢狀 `backdrop-blur`。
- `index.css`：新增 `.neo-card.no-lift:hover`（`transform: none`、陰影維持 hover 回饋），供內嵌覆蓋層或大型圖面的卡片停用 Hover Lift；圖面卡與圖別 Modal 內卡加上 `no-lift`，滑鼠滑過圖片時畫布不再位移 4px。其餘頁面卡片的 Hover Lift 設計不變。

#### 驗收
- `tsc --noEmit`：0 errors ✅
- `vitest run`：56/56 PASS ✅
- 瀏覽器實測：以 `requestAnimationFrame` 連續取樣 1.5 s（91 幀），修正前遮罩在 2 個狀態間來回切換；修正後僅 1 個狀態（`0,0,480,885`，等同視口），滑鼠在覆蓋層上移動不再觸發任何位移；圖片卡 hover 期間幾何固定為 `[33,247,408,1306]`，transform 恆為 `none`。

## [v8.44.2] - 2026-10-03

### 依賴弱點修補（npm audit）
- 執行 `npm audit fix`（僅更動 `package-lock.json`，`package.json` 不變）：`vitest`/`@vitest/mocker` 4.1.10 → 4.1.11、`brace-expansion` → 5.0.12、`fast-uri` → 3.1.8、`nanoid` → 3.3.19、`postcss` → 8.5.28。弱點 5 個（2 高 / 3 中）→ 2 個（皆中度）。
- **刻意不處理的 2 個**：`uuid <11.1.1`（GHSA-w5hq-g745-h8pq）經 `exceljs@4.4.0`（已是最新版）引入。唯一修法 `npm audit fix --force` 會將 `exceljs` 降至 3.4.0（破壞性降版）。該弱點僅影響「提供 `buf` 參數的 uuid v3/v5/v6」，而 `exceljs` 只呼叫無參數的 `uuid.v4()`（`cf-rule-ext-xform.js`），專案實際不可觸及，待 `exceljs` 上游更新依賴後再升。
- 驗收：`tsc --noEmit` 0 errors；`vitest run` 56/56 PASS；`vite build` PASS。

## [v8.44.1] - 2026-10-03

### 洩漏測試（6.1 / 6.2）條文對應與術語描述查核修正
依 `isodoc/` 內 ISO 80369-7:2021 與 ISO 80369-20:2024 全文逐項比對後修正（`5028f62`、`f2288c3`、`33308ba`）。

#### 內容修正
- **6.1 / 6.2 判定標準**：補上標準原文「可採用更高的施加壓力（A greater applied pressure may be used）」（中英文皆補，6.2 為更高負壓）。
- **6.1.1 二擇一與條文對應明確化**：6.1.2 氣壓衰減法（空氣、屬氣密測試）→ ISO 80369-20 Annex B；6.1.3 正壓液體落滴法（水、非氣密測試）→ Annex C；6.2 負壓空氣洩漏 → Annex D。
- **數值出處標示**：註明壓力、持壓時間與判定值由 ISO 80369-7 條文規定，ISO 80369-20 Annex B / C / D 僅規範測試程序；兩個專題頁新增「判定值來源」參數列。
- **深度規格抽屜**（`iso7-6.1`、`iso7-6.2`）同步補齊上述說明。
- **第 3 章術語描述不實**：ISO 80369-7 Clause 3 僅定義 8 個術語（auxiliary dimension、Luer connector、Luer slip connector、Luer lock connector、normal use、rated、rigid material、semi-rigid material）；ISO 80369-20:2024 Clause 3 僅定義 type test。原描述將 `reference connector`、`leakage rate`、`Test sample`、`Assembly`、`Pre-assembly` 誤稱為標準定義術語，共 8 處（isoTopicsData、i18nHelpers、ClauseComparisonMatrix）已改為與標準一致。

#### 用字統一
- `leak rate` → `leakage rate`（標準原文僅用 `leakage rate`），共 19 行。`Max Leak Rate` 同為資料標籤、翻譯值與英文字典鍵，三處同步修改；`maxLeakRate` 程式識別字不動。

#### 驗收
- `tsc --noEmit`：0 errors ✅
- `vitest run`：56/56 PASS ✅（新增 4 項回歸測試：條文與 Annex 對應及更高壓力註記、6.1 氣密/非氣密區分、抽屜資料一致性、第 3 章不得列出未定義術語）
- `vite build`：PASS ✅
- 全 `src` 內 `leak rate` 殘留：0

## [v8.44.0] - 2026-10-02

### 互動動效活化 + 全面盤點清理（SSOT / MECE 同步）

#### 互動動效（per interaction-effects-plan，6 項全數到位）
- **Hover Lift**：`.neo-card:hover` 加 `translateY(-4px)`，陰影同步加深（0.25s ease-out）。
- **Stagger 入場**：Topic 卡片依序淡入上浮（`fadeUp` 0.5s、間隔 0.08s、`backwards` fill）。
- **Page Transition**：`App.tsx` 以 `key={activeTab}` 觸發重掛載，內容區 `pageIn` 0.4s 淡入上浮。
- **Accordion 展開**：附件圖表樹改常駐渲染，`max-height 0→800px` + opacity 過渡，箭頭 `rotate(90deg)`。
- **Spotlight Hover**：Topic 卡片滑鼠徑向光斑（`--mx/--my` CSS 變數），`@media (hover: hover)` 閘控。
- **Sliding Pill**：Header hub/sub-tabs 與 View Mode 切換器三處滑動指示條；`useLayoutEffect` 量測並於視窗 resize 時重量測。

#### 修復
- 附件圖表樹 JSX 清除 5 個多餘 `</div>`（先前變更未通過 tsc 即遺留）。
- 三處滑動指示條修復 resize 後滑塊停留在舊座標的缺陷。

#### 死碼與資源清理（手術刀式，逐一驗證 0 引用後移除）
- **依賴**：移除 `xlsx`（0 import）與重複列出的 `vite`（dependencies 留 devDependencies）、`workbox-window`（build 驗證通過）。
- **資料/工具死碼**：`PLASTIC_MATERIALS`、`FAILURE_MODES`（isoData.ts）、`PRE_ASSEMBLY_SLIP`（isoTopicsData.ts）、`getTopicEngineeringRisk`/`getTopicAuditFocus`（i18nHelpers.ts）。
- **型別孤兒**：`PlasticMaterial`、`ComplianceAuditResult`、`FailureModeInfo`、`StandardMappingNode`、`StandardMappingEdge`。保留 `PreAssemblySpec`（getPreAssemblySpec 回傳型別，DvpGenerator/測試在用）與 `DeviceType`（TestConfigState 在用）。
- **CSS**：移除 Legacy aliases（`.glass-panel`、`.premium-card`）與 0 使用的 `.tech-value`、`.touch-target`。
- **靜態資源**：刪除 `public/assets/diagrams/` 13 張孤兒 PNG 與空目錄 `public/slides/assets/`、根目錄誤 commit 的 `upload_*.jpg` 與 `vite_dev.log`。
- **匯出收緊**：`TOPIC_I18N`/`CLAUSE_I18N`/`FIGURE_I18N`/`TERM_DICTIONARY_EN`/`PRE_ASSEMBLY_LOCK`/`PRE_ASSEMBLY_NOT_APPLICABLE`/`ClauseDetailDrawerController` 降為模組私有。

#### 文件 SSOT 同步
- **DESIGN.md 全文重寫**：由過時的藍色 Morandi 系統改寫為現行奶茶–焦糖米 Neumorphic（Inset Focus）＋ v8.44.0 動效規範。
- **README.md**：組件數 9、測試數 55、版本 v8.44.0、Slide 11/12 大綱對齊實際投影片。
- **index.html / vite.config.ts**：title 補「& 20」雙標準；`theme-color`/manifest 由舊藍 `#2563eb` 改為品牌深紫 `#252035`／奶茶底 `#e8d4b8`。
- **translations.ts**：UI 版本徽章 v8.17.0 → v8.44.0（落後 26 個版本的過時字串）。
- 一次性稽核報告（MECE_AUDIT / contrast-audit / presentation-strategy-brief）移入 `docs/archive/`；已實作完畢之 `interaction-effects-plan.md` 移除（存於 git 歷史 deafaf4）。
- `tsconfig.json` 補 `exclude`（node_modules/dist/scratch/scripts）。

#### 驗收
- `tsc --noEmit`：0 errors ✅
- `vitest run`：55/55 PASS ✅
- `vite build` + `build:standalone`：PASS ✅
- Browser Console：0 error ✅；1440/768/375 三視口無水平溢出

## [v8.43.0] - 2026-09-19

### 科普學堂 Slide 11/12 研發/QC 技術培訓高密度文案脫油重構
- Slide 11 重構為「工程全鏈路・R&D / QC / RA 協同實務」；Slide 12 重構為「培訓精華・技術第一性原理」，剔除感性公關文案。
- 方案 B `[ISO 法定]` vs `[模具/品保/儀校實務]` 標籤解耦分流；Ra ≤ 0.8 µm 參考夾具表面粗糙度參數溯源修正；公接頭尖端外徑 Ød 3.970~4.035 mm 幾何名詞修正。
- 詳細 RCA/CAPA 見 DEV_LOG.md v8.43.0 條目。

## [v8.42.1] - 2026-09-19

### 附件圖表樹預設收合與對比度校正
- Annex figures tree 所有 drawer 節點預設收合（collapse all）。
- 深化 slate-400/500 與 neo-muted 奶茶可讀性對比度；ConnectorInspector 徽章元素對比度修正。

## [色系遷移里程碑] - 2026-09-15 ~ 2026-09-17

### 色系遷移里程碑（記錄於此以免斷鏈）
- `b85a74d` Inset Focus neumorphic 設計系統全面導入 → `49e5312` 黛紫灰–霧斯紫 → `ff4a62c` 奶茶–焦糖米（定案）→ `d4d68b6` muted 對比度深化。

## [v8.42.0] - 2026-09-08

### Preassembly Fallback 描述漏洞全面修復 — Lock-only 條文與行政類條文 UI 修正

#### P0 嚴重（同 iso7-6.6 同款 Bug）
- **iso7-6.5（抗旋鬆分離）** 與 **iso20-annex-g（抗旋鬆測試方法）**：兩者 `appliesToZh` / `fixtureRequiredZh` 皆標示「僅限鎖定型」，但缺少 `preAssembly` 屬性導致 ClauseDetailDrawer 走 fallback 分支，誤顯滑動型預裝配流程。
- **修正**：補齊 `preAssembly: PRE_ASSEMBLY_LOCK`（同 iso7-6.6 做法），drawer 階段一右上角顯示「標準程序」藍標 + Lock 專用 💡 描述。

#### P1 體驗瑕疵（16 個行政/尺寸類條文）
- iso7-clause-1~5、iso7-annex-a/b/c/d/e、iso20-clause-1~4、iso20-annex-a/j：本為適用範圍/引用文件/尺寸公差/防呆/統計類非性能條文，但因缺 `preAssembly` 屬性，UI 仍渲染錯誤的「階段一：前置預裝配條件」藍色參數卡片與 💡 描述。
- **UI 層修正（ClauseDetailDrawer.tsx L266-L328）**：新增 `not_applicable` 分支 — 灰底背景 + 「不適用 / N/A」徽章 + 斜體說明文字，而非錯位的參數卡。
- **數據層修正**：16 個條文補齊 `preAssembly: PRE_ASSEMBLY_NOT_APPLICABLE`。

#### P2 中等（2 個 Annex 缺 assembly 參數卡片）
- **iso20-annex-d**（負壓真空衰減法）與 **iso20-annex-k**：`quantitativeConditions` 缺少 `assemblyTorqueNm` + `assemblyAxialForceN`，階段一缺扭矩/推力卡片。
- **修正**：補入 `assemblyTorqueNm: '0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°)'` + `assemblyAxialForceN: '26.5 N - 27.5 N'`。

#### 盤點與清理
- **刪除死檔**：4 張孤兒 testing_blueprint PNG（test_page_1/3/6/11，全站零引用）。
- **刪除本地資源**：`sync.ffs_db`（FreeFileSync 同步資料庫，已在 .gitignore）。
- **版本跳躍**：package.json 8.41.0 → 8.42.0；CHANGELOG / README 同步更新。

#### 驗收
- `tsc --noEmit`：0 errors ✅
- `vitest run`：52/52 PASS ✅
- `vite build`：PASS ✅
- Browser Console：0 error ✅

## [v8.41.0] - 2026-09-08

### UI/UX Redesign — Header, Excel Export Consolidation & Dead Code Cleanup

#### Header Redesign (v8.19.0)
- **Two-tier dark brand bar**: Replaced 3-tier white header with dark navy brand bar (`#0D1B2E`, 52px) + white nav strip (44px). Breaks from generic SaaS white-header pattern.
- **Editorial underline active state**: Hub tabs now use `border-b-2 border-blue-600` underline instead of filled blue pill — more document/editorial feel aligned with ISO standards tooling.
- **Removed decorative noise**: Eliminated `animate-pulse` dot, `font-mono` on meta labels, sub-badges on hub tabs, and heavy sub-tab container.
- **Added** `FlaskConical` icon for Workbench hub.
- **`index.css`**: Body background `#EFF2F6` (cooler precision grey); heading `letter-spacing: -0.015em`; simplified `.premium-card` shadow; `.tech-value` class scoping mono font to measurement values only.

#### Button Cleanup (v8.19.1)
- **Removed** Mouldex external link button from brand bar — reduces chrome clutter.

#### Excel Export Consolidation (v8.19.2)
- **DvpGenerator**: `exportReportChecklistCSV()` function and standalone CSV button removed.
- **`excelExporter.ts`**: Sheet 4 added — `'報告要件檢核表 (.5)' / 'Report Checklist (.5)'` — all 14 ISO 80369-20 mandatory items with bilingual fields, checkmark column, blue header, alternating row fill.
- Result: Single Excel workbook now contains all 4 sheets (Annex B.5 Items, DVP Matrix, Preconditioning, Report Checklist).

#### Comparison Matrix Excel Upgrade (v8.19.3)
- **`ClauseComparisonMatrix.tsx`**: `exportCSV()` → `exportExcel()` using ExcelJS native `.xlsx` workbook.
- Format: navy title row, blue column headers, alternating data rows, A4 Landscape, autoFilter.
- **Translation**: `'匯出 CSV 對照表'` → `'匯出 Excel 對照表'` / `'Export CSV Matrix'` → `'Export Excel Matrix'`.

#### Codebase Audit & Dead Code Removal (v8.41.0)
- **Removed** dead translation keys `dvp.exportCsv` (ZH + EN) — CSV button was removed in v8.19.2 but keys lingered.
- **Confirmed** `iso_80369_7_material_evaluation_matrix.html` is active (linked from `ConnectorInspector.tsx:335`).
- **Confirmed** `slides-standalone.html` is an intentional offline bundle (not orphaned).
- **Version bump**: `8.40.6` → `8.41.0`.

## [v8.40.6] - 2026-09-07

### Horizontal Info-Loss Audit & P0 Fix: ISO20-FIG-J1 Missing Image
- **Root Cause Identified (RCA)**: Systematic horizontal audit across all 25+ svgKey mappings revealed `ISO20-FIG-J1` (Pre-assembly Biaxial Device) had `null` image paths in **both** `getBlueprintImagePath()` and `getTestingBlueprintImagePath()`, causing a blank figure panel in the "Standard Pre-assembly Procedure" topic — complete visual information loss.
- **Fix (`ISOStandardFigureRenderer.tsx`)**: Added `case 'ISO20-FIG-J1'` → `test_page_2.png` (axial 26.5~27.5N + torque 0.08~0.12 N·m biaxial device diagram) in both switch functions.
- **Orphan Image Identification**: Catalogued 5 orphan `test_page_*.png` files; confirmed `test_page_2.png` is the correct Fig.J image; flagged `test_page_6.png` (vacuum leakage supplement) and `test_page_11.png` (preconditioning conditions) as reserved for future topics.
- **Audit Result**: 14/14 ISO7 blueprint figures ✅ + 10/10 ISO20 testing figures ✅ (including J1 now fixed). TypeScript `tsc --noEmit` zero errors.

## [v8.40.5] - 2026-09-07

### High-Fidelity Pressure Decay Curve (ISO20-FIG-B2) — 4-Stage Timeline & Dual-Mode Toggle
- **Dual-Mode Image Toggling (`ISOStandardFigureRenderer.tsx`)**:
  - **Official Blueprint mode**: Routes to `pressure_decay_explanation.png` (5.88 MB high-resolution diagram).
  - **Testing Curve mode**: Routes to `iso20_pressure_decay_four_stages.png` (1.62 MB 4-stage curve).
  - Auto-fallback via `useEffect` when `svgKey` changes between display modes.
- **High-Fidelity 4-Stage Timeline Panel**: Embedded below the figure for ISO20-FIG-B2, showing:
  - Stage 1 Fill (0~5 s): Rapid pressurization to 300~330 kPa target window.
  - Stage 2 Stabilize (5~15 s): Isolate source, ~10 s for adiabatic equilibrium & viscoelastic creep relaxation.
  - Stage 3 Test (15~35 s): Precision sensor (±0.3%) records ΔP over 15~20 s hold (Annex B.4 d/e).
  - Stage 4 Exhaust (35 s+): Vent pressurized circuit, remove DUT, complete cycle.
- **Statutory Pass Criteria Header**: `Qmax ≤ 0.005 Pa·m³/s | Target: 300~330 kPa` pinned to the panel top.
- **figureKey mapping**: `iso7-6.1` and `iso20-annex-b` topics now carry `figureKey: 'ISO20-FIG-B2'`.
- **User Confirmed**: Visual rendering verified by user at 2026-09-07 18:07, PDCA loop closed.

## [v8.40.4] - 2026-09-07

### Minimalist Multi-Tiered Architecture & SSOT / MECE Zero-Distortion Audit
- **Minimalist Multi-Tiered Hub Restructuring (`Header.tsx`, `TopicClauseExplorer.tsx`)**:
  - Re-architected top-level navigation into 3 Core Primary Hubs with progressive sub-tabs:
    - `📘 規範探索中心 (Standards Explorer)`: `📋 主題條文導覽 (Topic Explorer)` + `🕸️ 知識關聯圖譜 (Knowledge Graph)`.
    - `⚖️ 條文橫向對照 (Clause Matrix)`: Side-by-side comparative analysis of ISO 80369-7 vs ISO 80369-20.
    - `🛠️ 驗證工程工作台 (Engineering Workbench)`: `📐 夾具庫與力學檢驗 (Fixture & Mechanics)` + `📋 DVP 驗證與報告匯出 (DVP Report)`.
  - Replaced 8,800+ px vertical sprawl with high-signal Compact Topic Cards Grid (800px viewport fit, -90% vertical clutter) while preserving instant access to all 13 topics.
- **Level 3 Deep-Dive Specification Drawer (`ClauseDetailDrawer.tsx`)**:
  - Smooth slide-in drawer on demand, ensuring **100% Zero Information Loss & Zero Distortion**:
    - Full normative objective and applicability scope.
    - Standardized "Specified Metal Reference Fixture" notation (`公鎖配 Fig.C.1 / 母鎖配 Fig.C.4 ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2`).
    - Dual-phase engineering load conditions: Phase 1 Pre-assembly (26.5~27.5 N + 0.08~0.12 N·m, 5~6 s) vs Phase 2 Challenge Load.
    - Standard procedure steps 1~4, statutory acceptance pass criteria, common molding failure modes, and regulatory audit tips.
    - Integrated interactive CAD vector blueprint renderer with key callouts and critical dimension callout cards.
    - Dynamic pneumatic leakage decay calculator ($\Delta P_{\max} = \frac{Q_{\max} \cdot \Delta t}{V}$) for pressure decay evaluations.
- **SSOT & MECE Systematic Resolution**:
  - **Single Source of Truth (SSOT)**: `allStandardFigures` derived directly from `ANNEX_C_FIGURES` in `isoData.ts`, eliminating redundant hardcoded figure arrays and preventing duplicate entries under Annex A, Annex B, Annex C, and ISO 80369-20.
  - **Mutually Exclusive, Collectively Exhaustive (MECE)**: Aligned filter pills with all 6 categories (`leakage`, `mechanical`, `durability`, `dimensional`, `assembly`, `general`), providing 100% coverage across all 13 topics with zero orphans.
  - **Clause Key Normalization**: Resolved spacing in clause keys (`c.toLowerCase().replace(/\s+/g, '-')`), seamlessly linking `Annex C` to `iso7-annex-c` and `General Apparatus Section 4` to `iso20-general-procedure`.
- **Quality Assurance & Verification**:
  - 20/20 unit tests pass in `vitest` with newly introduced SSOT, MECE, and Zero-Loss assertions.
  - TypeScript zero error compilation (`tsc --noEmit`).
  - Production bundle build validated.
  - Automated browser subagent usability verification completed with zero console errors.

## [v8.40.3] - 2026-09-07

### Standardized "Specified Metal Reference Fixture" Notation & Cross-View Symmetry
- **Root Cause & Notation Ambiguity Resolution**:
  - Previously, fixture descriptions suffered from subject-object confusion (e.g. using `Fig.C.1 (母鎖定)` which led users to wonder if the fixture or the DUT is female).
  - Column headers varied between views (`必要金屬參考夾具` in matrix vs `指定金屬參考接頭` in DVP generator and Excel export).
  - The Topic Clause Explorer detail cards lacked an explicit, dedicated card for the required reference fixture.
- **Unified Standardized Grammar (SSOT)**:
  - Strict DUT-oriented pairing: `[受測物] 配 [夾具號] (特徵) ｜ [滑動型分流]`
  - **Clause 6.1 / 6.2 / 6.3 & ISO 20 Annex B, C, D, E**:
    - ZH: `公鎖配 Fig.C.1 / 母鎖配 Fig.C.4 ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2`
    - EN: `Male Lock: Fig. C.1 / Female Lock: Fig. C.4 | Male Slip: Fig. C.5 / Female Slip: Fig. C.2`
  - **Clause 6.4 & ISO 20 Annex F**:
    - ZH: `公鎖配 Fig.C.3 (窄耳翼最壞) / 母鎖配 Fig.C.6 (淺牙最壞) ｜ 公滑配 Fig.C.5 / 母滑配 Fig.C.2`
    - EN: `Male Lock: Fig. C.3 (Worst-case) / Female Lock: Fig. C.6 (Worst-case) | Male Slip: Fig. C.5 / Female Slip: Fig. C.2`
  - **Clause 6.5 & ISO 20 Annex G, I**:
    - ZH: `公鎖配 Fig.C.1 (母標稱件) / 母鎖配 Fig.C.4 (公標稱件) (僅限鎖定型)`
    - EN: `Male Lock: Fig. C.1 (Nominal) / Female Lock: Fig. C.4 (Nominal) (Lock only)`
  - **Clause 6.6 & ISO 20 Annex H**:
    - ZH: `公鎖配 Fig.C.3 (2.71mm 窄耳翼最壞) / 母鎖配 Fig.C.6 (淺牙螺紋最壞) (僅限鎖定型)`
    - EN: `Male Lock: Fig. C.3 (2.71mm Worst-case) / Female Lock: Fig. C.6 (Worst-case) (Lock only)`
- **Cross-View Horizontal Realignment**:
  - **`ClauseComparisonMatrix.tsx`**: Fully refreshed with synchronized bilingual strings.
  - **`TopicClauseExplorer.tsx`**: Added dedicated amber glassmorphic card for `必要金屬參考夾具 (Specified Metal Reference Fixture)` across all clauses.
  - **`isoTopicsData.ts`**: All 18 clauses/annexes updated to strictly follow the unified notation.
  - **`i18nHelpers.ts`**: `CLAUSE_I18N` updated with 100% symmetric English strings.
  - **`translations.ts` & `excelExporter.ts`**: Harmonized column headers to `必要金屬參考夾具` / `Specified Metal Reference Fixture`.
- **Verification**: `vitest` (17/17 tests pass), `tsc --noEmit` (0 errors), `vite build` (success), browser subagent smoke test (0 console errors).

### Horizontal First Audit & Full Typology Coverage: Clauses 6.1 through 6.5 Fixture Completeness
- **Root Cause (RCA)**:
  - *Data Fragmentation*: Technical metadata was split across `isoData.ts` (physics model), `isoTopicsData.ts` (prose details), and `ClauseComparisonMatrix.tsx` (view table).
  - *Male/Lock Bias*: Historical manual inputs focused primarily on male lock failures (e.g. hoop expansion), inadvertently omitting slip counter-fixtures (Fig. C.2 / Fig. C.5) and female pairings from `fixtureRequiredZh` in Clauses 6.1, 6.2, 6.3, and 6.4.
  - *Lack of Horizontal Traceability Scan*: When Clause 6.6 / Slide 9 was amended in earlier versions, cross-clause audit was not systematically run across all clause definitions in `isoTopicsData.ts`.
- **Corrective & Preventive Action (CAPA)**:
  - **Full Typology Fixture Coverage (`src/data/isoTopicsData.ts`)**:
    - `iso7-6.1` (Fluid Leakage): `Fig.C.1 (母鎖定: 公鎖受測) / Fig.C.4 (公鎖定: 母鎖受測) / Fig.C.5 (母滑動: 公滑受測) / Fig.C.2 (公滑動: 母滑受測)`.
    - `iso7-6.2` (Sub-atmospheric Leakage): Harmonized across all Lock and Slip fixtures.
    - `iso7-6.3` (Stress Cracking): Harmonized across all Lock and Slip fixtures.
    - `iso7-6.4` (Axial Separation): Explicitly decoupled Lock worst-case (C.3/C.6) from Slip nominal (C.5/C.2).
    - `iso7-6.5` (Unscrewing): Explicitly labeled male DUT to Fig. C.1 and female DUT to Fig. C.4.
  - **Comparison Matrix Harmonization (`src/components/ClauseComparisonMatrix.tsx`)**:
    - Standardized Clause 6.5 fixture display to explicitly differentiate male/female DUT counter-fixtures in both EN and ZH locales.
  - **Physics Precision (`src/data/isoData.ts`)**:
    - Updated Clause 6.4 physics rationale to encompass both 23–25 N (Slip with C.5/C.2) and 32–35 N (Lock with C.3/C.6).
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.40.1] - 2026-09-07

### SSOT Alignment: Restore Fig. C.6 Worst-Case Fixture in Clause 6.6 Comparison Matrix
- **Root Cause (RCA)**:
  - In the "ISO 80369-7 vs ISO 80369-20 Comparison Matrix" (`ClauseComparisonMatrix.tsx`), the fixture column for Clause 6.6 was sourced directly from `STANDARD_CLAUSE_DETAILS['iso7-6.6'].fixtureRequiredZh`, which only specified `Fig.C.3 母參考接頭（2.71 mm 窄耳翼最壞情況夾具）`.
  - Under ISO 80369-7:2021 Clause 6.6, overriding resistance applies to both male and female Luer lock connectors:
    - Male lock DUT pairs with Fig. C.3 (female reference connector with 2.71 mm worst-case narrow lugs).
    - Female lock DUT pairs with Fig. C.6 (male reference connector with worst-case internal thread).
  - Consequently, the UI table omitted Fig. C.6, leading to incomplete regulatory test guidance for female Luer lock components.
- **Corrective & Preventive Action (CAPA)**:
  - **Single Source of Truth (`src/data/isoTopicsData.ts`)**:
    - Updated `iso7-6.6` and `iso20-annex-h` `fixtureRequiredZh` to explicitly state: `Fig.C.3 母參考接頭（公件受測：2.71 mm 窄耳翼） / Fig.C.6 公參考接頭（母件受測：最壞情況淺牙螺紋）`.
    - Broadened `appliesToZh` to include both male and female Luer lock connectors.
    - Updated procedure steps and criteria to reflect both Fig. C.3 and Fig. C.6.
  - **Comparison Matrix (`src/components/ClauseComparisonMatrix.tsx`)**:
    - Updated Clause 6.6 and Annex C rows to explicitly display both Fig. C.3 and Fig. C.6 in both English and Traditional Chinese modes.
  - **Data Physics & i18n (`src/data/isoData.ts`, `src/utils/i18nHelpers.ts`, `src/i18n/translations.ts`)**:
    - Harmonized key physics notes, English translation mappings, and DVP audit checklist notes to state dual male/female worst-case pairings.
- **Verification**: Browser verification passed with screenshot, `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.40.0] - 2026-09-07

### SSOT Standards Audit & Reference Connector Integration: Full Blueprint Restoration & Slides Harmonization
- **Root Cause (RCA)**:
  - Deep SSOT audit against `isodoc/ISO_80369-7_2021_en.pdf` (Annex C, Clause 4.1, Clause 6) and `ISO_80369-20:2024` revealed:
    1. *Blueprint Mapping Gap*: `ISOStandardFigureRenderer.tsx`'s `getBlueprintImagePath` omitted switch branches for `ISO7-FIG-B1`, `B2`, and `C3` through `C6`, causing the CAD blueprint renderer to display a false "no blueprint" warning when inspecting reference connectors C.3–C.6, despite official artwork (`page_11.png` to `page_14.png`) existing in `public/assets/blueprint/`.
    2. *Terminology Inaccuracy*: Fig. C.4 male lock reference connector was mistakenly labeled with "external thread" (外螺紋). In physical reality and standard schematics, male lock connectors utilize an internal-threaded collar (套環內螺紋).
    3. *Slide Deck Deviations*: Slide 7 inverted the gender of Fig. C.1 (`C.1/C.2 鋼製公頭` when C.1 is a female lock fixture), cited non-standard C.3 tab width tolerance (`±0.03 mm` instead of $+0.025/0\text{ mm}$), and omitted the C.6 male worst-case fixture. Slide 6 convolved Part 7 Annex C reference fixtures with Part 20 test method text.
- **Corrective & Preventive Action (CAPA)**:
  - **CAD Blueprint Restoration (`src/components/ISOStandardFigureRenderer.tsx`)**:
    - Restored 100% 1-to-1 blueprint mapping for `ISO7-FIG-B1` (`page_1.png`), `B2` (`page_2.png`), `C1` (`page_9.png`), `C2` (`page_10.png`), `C3` (`page_11.png`), `C4` (`page_12.png`), `C5` (`page_13.png`), and `C6` (`page_14.png`).
  - **Data Core Precision (`src/data/isoData.ts`)**:
    - Renamed C.4 to "套環內螺紋 (Collar Internal Thread, Pitch 2.5 mm)".
    - Quantified C.6 worst-case dimensions (major root $\varnothing 8\pm 0.025\text{ mm}$, minor crest $\varnothing 7.2\text{ mm}$, $30^{\circ}$ flank angles).
    - Added dual-standard lengths to C.2 and C.5 ($\ge 7.5\text{ mm}$ for performance vs $\ge 10.5\text{ mm}$ for Clause 4.1 / ISO 80369-1 non-interchangeability).
    - Recorded Annex C.4 & C.5 Note 2 limitation (collar OD not applicable for misconnection testing).
  - **Fixture Inspector (`src/components/ConnectorInspector.tsx`)**:
    - Decoupled ISO statutory material requirements (corrosion-resistant rigid materials, $E > 3,433\text{ MPa}$) from engineering best practices (hardened stainless steel to prevent galling).
  - **Slide Deck Alignment (`public/slides/index.html` & `public/slides-standalone.html`)**:
    - Corrected Slide 7 fixture gender pairings and C.3 tolerance ($2.710 \sim 2.735\text{ mm}$).
    - Balanced Slide 9 Clause 6.6 fixture requirements (C.3 for male lock DUT, C.6 for female lock DUT).
    - Recompiled `public/slides-standalone.html` (27.19 MB).
  - **Asset Cleanup**: Removed unreferenced thumbnail scratch directories (`crop_inspect`, `thumbs`, `titleblocks`, and preview cuts), saving storage.
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.


### Standards Harmonization & SSOT Regulatory Alignment: Fixed 4 Contradictions on Clause 6.3 & Annex E
- **Root Cause (RCA)**:
  - User conducted a thorough, first-principles critique of the cards for `ISO 80369-7:2021 §6.3` and `ISO 80369-20:2024 Annex E`, identifying 4 core contradictions resulting from mixed drafting sources:
    1. *Fatal Acceptance Criteria Violation*: Clause 6.3 cards permitted 6.2 vacuum leakage verification. ISO 80369-7:2021 §6.3 strictly mandates compliance with 6.1.1 (positive-pressure fluid leakage). Vacuum closes micro-cracks rather than opening them.
    2. *Temperature Contradiction*: Temperature was inconsistent across cards (`20°C - 30°C` vs `15°C - 30°C`, with step 2 specifying `23°C` and step 3 specifying `20-30°C`). Standard temperature range in ISO 80369-20:2024 Annex E.2.2 is `15 °C to 30 °C` (with standard lab conditioning at `23 ± 2 °C, 50% RH`).
    3. *Title Mislabeling*: "Environmental (耐環境)" was incorrectly prefixed to Clause 6.3. The standard title is strictly "Stress cracking" (evaluating assembly hoop stress creep in air, unlike ESCR chemical immersion tests).
    4. *Acceptance Criteria Hierarchy*: Both cards prioritized visual inspection ("目視無裂紋"). By standard, the sole statutory acceptance criterion is passing 6.1.1 fluid leakage; visual inspection is an engineering observation record (Annex E.5.h).
- **Corrective & Preventive Action (CAPA)**:
  - **Data Cleansing (`src/data/isoTopicsData.ts`)**:
    - Purged Clause 6.2 vacuum leakage references from `iso7-6.3` procedures; strictly mandated Clause 6.1.1 positive-pressure fluid leakage (Annex B or Annex C).
    - Unified conditioning temperature to `15°C - 30°C (建議 23 ± 2°C)` across `iso7-6.3`, `iso20-annex-e`, and `topic-stress-cracking`.
    - Corrected titles to "6.3 應力龜裂規範條文 (Stress Cracking Requirement)".
    - Segregated acceptance criteria into statutory standards (`通過 6.1.1 正壓流體洩漏測試`) and engineering observation records (`顯微目視無微裂紋、龜裂或爆裂`).
    - Purged false "chemical media" references from objectives.
    - Harmonized Clause 6.4 axial separation pull force across all topics and figures to include both Lock (32~35 N) and Slip (23~25 N) tolerances.
  - **Matrix & Data Core (`src/data/isoData.ts` & `src/components/ClauseComparisonMatrix.tsx`)**:
    - Purged legacy "hold for 10s" placeholder in Clause 6.1 data model; fully aligned to Clause 6.1.2 (15~20 s for pressure decay) and Clause 6.1.3 (30~35 s for falling drop).
    - Updated Clause 6.3 data models, physics descriptions, and matrix display headers to "6.3 應力龜裂 (Stress Cracking)".
  - **Localization Dictionary (`src/utils/i18nHelpers.ts`)**:
    - Harmonized English summaries, risk descriptions, and criteria helpers with the normative requirements across Clauses 6.1, 6.3, and 6.4.
  - **Presentation Slides (`public/slides/index.html` & `public/slides-standalone.html`)**:
    - Harmonized Slides 7, 9, 10, and 11 to reflect exact normative tolerances (`32~35 N / 23~25 N`, `300~330 kPa`, `80~88 kPa`, `0.15~0.17 N·m`), eliminating single-point approximations.
    - Recompiled `public/slides-standalone.html` (27.18 MB).
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.38.1] - 2026-09-05

### UI/UX & MECE Layout Optimization: Deduplicated Author Signature on Slide 12
- **Root Cause (RCA)**:
  - On Slide 12, the author signature (`Created by Wesley Chang, QC Dept. @Mouldex, Sept-2026.`) was displayed simultaneously in the blue summary banner badge and again in the bottom slide footer immediately below it. The user identified this duplicate presentation as a violation of MECE (Mutually Exclusive, Collectively Exhaustive).
- **Corrective & Preventive Action (CAPA)**:
  - **Footer Deduplication**: Removed the redundant author text prefix from Slide 12's footer in `public/slides/index.html`, retaining the clean standard slide page counter `<span>第 12 / 12 頁（全篇完）</span>`.
  - **Single Signature Placement**: The author signature is now exclusively and elegantly displayed inside the concluding glassmorphism badge on the blue manifesto card.
  - **Standalone Rebuild**: Recompiled `public/slides-standalone.html` to reflect the clean footer layout.
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.38.0] - 2026-09-05

### Visual & Commercial Alignment: Slide 4 Part 7 Core Card Upgraded to Authentic Mouldex C09 Series
- **Root Cause (RCA)**:
  - Slide 4's "ISO 80369-7 血管靜脈點滴" card was still referencing a legacy Industrial Spec check valve image (`iso_80369_7_check_valve_cv7.jpg`), which conflicted with the goal of presenting a unified OEM brand identity. The user provided a screenshot of this card with the instruction: "截圖內容也改用 Mouldex 產品取代".
- **Corrective & Preventive Action (CAPA)**:
  - **Slide 4 Core Card Image Replacement**:
    - Replaced `../assets/real_connectors/iso_80369_7_check_valve_cv7.jpg` with `../assets/real_connectors/mouldex_male_luer_lock_c09.jpg`.
    - Updated Lightbox target and title to `ISO 80369-7 血管靜脈點滴帶鎖接頭 (凱益 Mouldex C09 系列 Male Luer Lock)`.
    - Updated `alt` tag to `ISO 80369-7 血管靜脈點滴帶鎖接頭 - 凱益 Mouldex C09 系列`.
  - **Complete MECE Asset Cleanup**:
    - Identified and purged all remaining orphaned non-Mouldex assets in `public/assets/real_connectors/` (`iso_80369_7_check_valve_cv7.jpg`, `iso_80369_7_check_valve_lcv.jpg`, `iso_80369_7_female_panel_mount_ilb7.jpg`, `iso_80369_7_male_bond_in_bnp7.jpg`).
    - The real connector asset library is now 100% composed of authentic Mouldex medical products (`mouldex_male_luer_lock_c09.jpg`, `mouldex_female_adapter_d10.jpg`, `mouldex_male_luer_slip_d09.jpg`, `mouldex_male_rotating_nut_sa0145.jpg`).
  - **Single-File Re-compilation**: Re-generated `public/slides-standalone.html` (27.19 MB) with updated base64 inlined assets.
  - **Documentation Alignment**: Synchronized `presentation-strategy-brief.md` to reflect 100% Mouldex asset library.
- **Verification**: All automated tests pass (`17/17 PASS`), TypeScript check clean, Vite production bundle build successful.

## [v8.37.0] - 2026-09-05

### Visual & Commercial Alignment: Slide 1 Connector Showcase Upgraded to Authentic Mouldex Products
- **Root Cause (RCA)**:
  - Slide 1's physical connector showcase ("看看病房裡真實的小接頭長什麼樣") was still utilizing 3D render images from Industrial Spec (`iso_80369_7_male_luer_ciml7.jpg` and `iso_80369_7_female_luer_cfl7.jpg`). The user explicitly instructed: "截圖中的圖片也改為選用 Mouldex 的產品".
- **Corrective & Preventive Action (CAPA)**:
  - **Slide 1 Header & Image Replacement**:
    - Header updated from `(Industrial Spec 實體產品)` to `(凱益 Mouldex 醫療級實體產品)`.
    - **Male Connector Card**: Replaced with Mouldex C09 Series Male Luer Lock (`mouldex_male_luer_lock_c09.jpg`).
    - **Female Connector Card**: Replaced with Mouldex D10 Series Female Adapter (`mouldex_female_adapter_d10.jpg`).
    - Updated Lightbox triggers and alt tags to reflect official Mouldex product nomenclature.
  - **MECE Asset Cleanup**: Deleted obsolete standalone render files (`iso_80369_7_male_luer_ciml7.jpg`, `iso_80369_7_female_luer_cfl7.jpg`) to prevent asset bloat.
  - **Single-File Re-compilation**: Re-built `public/slides-standalone.html` (27.26 MB) with all assets bundled.
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.36.0] - 2026-09-05

### Standards & Commercial Alignment: MECE Connector Taxonomy, Mouldex Product Promotion & Horizontal Pre-assembly Parameter Harmonization
- **Root Cause (RCA)**:
  - Previous Slide 5 presented 4 sample cards that collapsed into **L2 Luer Lock**, omitting **L1 Luer Slip**. Furthermore, the user requested promoting **Mouldex Co., Ltd.** with authentic commercial images.
  - Additionally, pre-assembly conditions in Slide 1 only specified "27 N axial force and 0.1 N·m" without the explicit physical term "Torque" and standard tolerances (26.5~27.5 N & 0.08~0.12 N·m). The user instructed: "推力之外還缺扭矩的陳述，應水平展開檢查，包含檢索介面".
- **Corrective & Preventive Action (CAPA)**:
  - **MECE 2x2 Taxonomy Architecture**:
    - Cross-cutting dimensions: **Locking Mechanism** (L1 Slip vs L2 Lock) × **Gender** (Male 6% taper vs Female 6% cavity).
    - **Quadrant 1 (L1 Male Slip, Fig B.1)**: Mouldex D09 Series (`mouldex_male_luer_slip_d09.jpg`). Smooth 6% taper, friction retention 23~25 N.
    - **Quadrant 2 (L2 Female Lock with Ears, Fig B.6)**: Mouldex D10 Series (`mouldex_female_adapter_d10.jpg`). Rectangular lugs Y ≥ 2.71mm.
    - **Quadrant 3 (L2 Male Lock - Fixed Collar, Fig B.3)**: Mouldex C09 Series (`mouldex_male_luer_lock_c09.jpg`). Dual internal thread, retention 32~35 N, unscrewing 0.02 N·m, overriding 0.17 N·m.
    - **Quadrant 4 (L2 Male Lock - Rotatable Collar, Fig B.4)**: Mouldex SA Series (`mouldex_male_rotating_nut_sa0145.jpg`). 360° rotating collar preventing line kinks.
  - **Triple-Tab Engineering Blueprint Suite**:
    - Tab 1: 📷 **Mouldex Real Product Showcase (MECE 2×2)**.
    - Tab 2: 📐 **Official L1 Slip Standards (Figure B.1 Male & Figure B.2 Female)**.
    - Tab 3: 📐 **Official L2 Lock Standards (Figure B.3 Male Fixed & Figure B.6 Female Lugs)**.
  - **Horizontal Scan & Harmonization of Pre-assembly Conditions**:
    - **Slides**: Slide 1, Slide 7, and Slide 10 updated to `26.5~27.5 N 軸向推力與 0.08~0.12 N·m 旋緊扭矩`.
    - **Search & Matrix UI (`ClauseComparisonMatrix.tsx`)**: All clause parameter strings updated with explicit `Torque: 0.08–0.12 N·m + Axial Force: 26.5–27.5 N, hold 5–6 s then release` (and Chinese equivalent `扭矩: 0.08–0.12 N·m + 軸向推力: 26.5–27.5 N，維持 5–6 秒後釋放`).
    - **DVP Generator (`DvpGenerator.tsx`)**: `renderPreAssembly` explicitly displays both `Torque` and `Axial Force` labels with dedicated color-coded styling.
    - **Data Layer (`isoTopicsData.ts`)**: Harmonized pre-assembly test steps for 6.4, 6.5, Annex I, Annex E, and added missing `assemblyAxialForceN` to 6.3.
    - **Export Utility (`excelExporter.ts`)**: CSV/Excel export pre-assembly string harmonized with `Torque: ... + Axial Force: ...`.
  - **Single-File Compilation**: Re-compiled `public/slides-standalone.html` (27.38 MB) with all 4 authentic Mouldex product images, blueprints, and updated pre-assembly text.
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.35.0] - 2026-09-05

### UI/UX Refinement: Purge Model Prefix Codes from Slide Cards & Lightbox
- **Root Cause (RCA)**:
  - Slide cards displayed industrial mold/catalog prefix codes (`CIML7`, `CFL7`, `ILB7`, `BNP7`) ahead of component names (e.g. `CIML7 帶鎖公接頭`). These prefixes are injection-molding vendor catalog acronyms (Coaxial Internal Male Luer, Coaxial Female Luer, Instrument Luer Bulkhead, Bond-in Port) that add cognitive noise for clinical and cross-disciplinary audiences without standard regulatory necessity.
- **Corrective & Preventive Action (CAPA)**:
  - **Slide 5 Card Titles & Lightbox**:
    - `CIML7 帶鎖公接頭（點滴插頭）` ➔ `帶鎖公接頭（點滴插頭）`
    - `CFL7 雙耳母接頭（留置針接口）` ➔ `雙耳母接頭（留置針接口）`
    - `ILB7 儀器面板專用母接頭` ➔ `儀器面板專用母接頭`
    - `BNP7 軟管一體膠合公接頭` ➔ `軟管一體膠合公接頭`
    - Purged prefix codes from image `alt` attributes, lightbox parameter strings, and presentation speaker notes.
  - **Slide 1 Alignment**:
    - Cleaned `CIML7` and `CFL7` from hero card titles and lightbox modal headers.
  - **Single-File Compilation**:
    - Recompiled `public/slides-standalone.html` to mirror the pure Chinese naming system.
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.34.0] - 2026-09-05

### Developer-Centric Paradigm: Purge Artificial Testing Lab Role & Restore DVP Synergy
- **Root Cause (RCA)**:
  - Splitting standards by assigning -7 to manufacturers and -20 to third-party testing labs was an artificial dichotomy that obscured the objective engineering reality. In medical device R&D, the manufacturer/developer is the sole primary player who must strictly comply with **both** standards simultaneously — regardless of whether testing is conducted in-house or outsourced.
- **Corrective & Preventive Action (CAPA)**:
  - **Slide 1 Overhaul**:
    - Removed third-party testing lab roles. Refocused the comparison card onto the single developer role:
      - **📘 ISO 80369-7 (What & Criteria)**: Design basis & acceptance thresholds (micro-tolerances, non-interchangeability, 6 performance pass/fail lines).
      - **🔬 ISO 80369-20 (How to verify)**: Test procedures & measurement SOPs (Annex C stainless steel fixtures, 27N/0.1N·m assembly SOP).
    - Upgraded hero bar to: 「開發者合規閉環：翻開 -7 定尺寸與合格線 ⟷ 依據 -20 架治具驗證極限，兩本合璧才能完成產品的設計確效 (DVP)！」
    - Updated Slide 1 presentation notes.
  - **Slide 6 Alignment**:
    - Example 3 rewritten to depict the engineer's daily practice of holding both standards in hand to achieve DVP closure.
  - **Single-File Bundle**: Re-compiled `public/slides-standalone.html` (27.05 MB).
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.33.0] - 2026-09-05

### Standard Purity Alignment: Complete Purge of 50 N (SSOT Traceability)
- **Root Cause (RCA)**:
  - Slide 10 formerly included a 50 N impact test from ISO 80369-1:2018 Annex B under the banner of "大考之三". In ISO 80369-7 and ISO 80369-20, the 50 N parameter does not exist. ISO 80369-7 Clause 5 establishes non-interchangeability primarily through **CAD dimensional and interference analysis**, rendering physical 50 N testing unnecessary in standard Luer validation. Mixing Part 1's 50 N into this deck diluted standard purity and caused professional confusion.
- **Corrective & Preventive Action (CAPA)**:
  - **Slide 10 Overhaul**:
    - Purged all references to "50 N" and "ISO 80369-1 Annex B".
    - Restructured the right card to strictly focus on **ISO 80369-7 Clause 5: Non-interchangeability via 3D CAD Spatial Interference Analysis**, highlighting that design-phase micro-tolerances render misconnection physically impossible without needing brute force.
    - Updated Slide 10 title to: 「大考之三：組裝後緊繃靜置 ≥ 48 小時耐應力龜裂，條文 5 三維幾何物理防呆互斥！」
    - Updated presentation notes and strategy brief.
  - **Single-File Bundle**: Re-compiled `public/slides-standalone.html` (27.05 MB).
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.32.0] - 2026-09-05

### Ecosystem Stakeholder Integration: Player Roles & 3-Way Closed Loop
- **Design Intent**:
  - Beyond explaining the technical distinction between -7 and -20, incorporate the active "Players" (Manufacturer, Testing Lab, Regulatory Authority, and Healthcare/Patients) and their 3-way closed loop dynamic.
- **Changes**:
  - **Slide 1**:
    - Left comparison matrix updated to explicitly feature:
      - 🏭 **Player 1 (Manufacturer / Candidate)**: Reads -7 to sculpt micro-tolerances, select medical plastics, and align with the 6 acceptance criteria.
      - 🔬 **Player 2 (Third-party Testing Lab / Invigilator)**: Reads -20 to mount Annex C stainless steel fixtures, enforce 27N/0.1N·m assembly SOP, and output objective test scores.
    - Hero bar upgraded to: 「三者動態閉環：廠商看 -7 造接頭 ➔ 檢驗所依 -20 測極限 ➔ 監管局 (FDA) 審查雙標準吻合度發照 ➔ 醫護病患安心盲插！」
    - Slide 1 presentation notes updated to reflect player roles and closed-loop narration.
  - **Slide 6 (Analogy Slide)**:
    - Example 3 rewritten to align with the players: Manufacturer (Candidate) ➔ Testing Lab (Invigilator) ➔ Regulators & Clinical Staff (License & Safety Beneficiaries).
  - **Single-File Bundle**: Re-compiled `public/slides-standalone.html` (27.05 MB) to mirror the SSOT.
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.31.0] - 2026-09-05

### Slide 1 Cognitive Clarity: ISO 80369-7 vs -20 Relationship Restructure
- **Root Cause (RCA)**:
  - Previously, Slide 1 used ambiguous badges (`-7: 告訴你管子長什麼樣` vs `-20: 鐵面無私的及格大考`), which misled readers by implying -20 establishes pass/fail criteria. In reality, Clause 6 of ISO 80369-7 sets acceptance criteria (What & Criteria), while ISO 80369-20 only standardizes laboratory testing procedures (How to test) across all medical connector series.
- **Corrective & Preventive Action (CAPA)**:
  - Restructured the bottom of Slide 1 left card into a dual-column comparison matrix clearly articulating:
    - **ISO 80369-7**: 專科考卷 (What & Criteria) — 血管/皮下專用，規範幾何尺寸、防呆要求與及格分數線。
    - **ISO 80369-20**: 共用考場 (How to test) — 全系列通用，不設分數線，提供標準治具與物理量測 SOP（附錄 B~J）。
    - **Summary Hero Bar**: 「-7 決定尺寸與驗收標準 ⟷ -20 提供共用實驗室量測手法」。
  - Updated presentation notes for Slide 1.
  - Re-compiled `public/slides-standalone.html` to mirror the SSOT.
- **Verification**: `npm test` 17/17 PASS, `npm run lint` PASS, `npm run build` PASS.

## [v8.30.0] - 2026-09-05

### Presentation Entry Navigation & Service Worker Interception Fix
- **Root Cause (RCA)**:
  1. **Workbox Navigation Fallback Interception**: `vite-plugin-pwa` registered a catch-all `NavigationRoute(createHandlerBoundToURL("index.html"))` without a denylist. When users clicked "🎬 投影片演示" to open the slides in a new tab, the Service Worker intercepted the navigation request and returned the SPA `index.html` (the app homepage) instead of the actual slide deck.
  2. **Direct Link Precision**: The previous navigation link pointed to `slides/slides-standalone.html` (a 27 MB monolithic file) or directory root, which suffered from path ambiguities and caching conflicts.
  3. **Orphan Artifact**: `public/index.html` (a historical redirect stub from v8.28.1) existed alongside the root `index.html`, violating MECE architecture principles.
- **Corrective & Preventive Action (CAPA)**:
  1. Configured `navigateFallbackDenylist: [/.*\/slides(\/.*)?$/, /^\/slides(\/.*)?$/, /slides-standalone\.html/]` in `vite.config.ts`, ensuring Service Worker completely bypasses slide URLs and allows direct navigation.
  2. Updated `Header.tsx` presentation link to `${import.meta.env.BASE_URL}slides/index.html` for instant loading of the lightweight (~120 KB) slide deck in a new tab.
  3. Removed redundant `public/index.html` to eliminate potential static routing collisions.
- **Verification**:
  - `dist/sw.js` inspected: confirmed `{denylist:[...]}` generated correctly.
  - `npm run lint`: PASS (0 errors).
  - `npm test`: 17/17 PASS (zero regression).
  - `npm run build`: PASS.

## [v8.29.0] - 2026-09-05

### MECE Asset Cleanup & Documentation Synchronization
- **Duplicate Asset Removal (MECE)**: Eliminated redundant `public/slides/assets/real_connectors/` (6 JPGs, ~213 KB) — canonical source is `public/assets/real_connectors/`.
- **Orphaned Image Purge**: Removed 9 unused images not referenced by `public/slides/index.html`:
  - `blueprint/page_{1,2,11,12,13,14}.png` (6 files, ~6 MB)
  - `testing_blueprint/test_page_{2,3}.png` (2 files, ~8 MB)
- **Documentation Alignment**:
  - `README.md`: Rewritten to reflect dual-architecture (React SPA + Static Slides).
  - `CHANGELOG.md`: Completed missing entries for v8.24.0–v8.28.2.
  - `package.json`: Version bump 8.17.0 → 8.29.0.
  - `metadata.json`: Updated description to match current feature set.
- **Estimated disk savings**: ~18 MB (orphaned blueprint/testing images).
- **Tests**: 17/17 unit tests passing ✅ (zero regression).

## [v8.28.2] - 2026-09-05

### React App Restoration
- **Critical Revert**: Restored React interactive application (`src/`, `package.json`, `vite.config.ts`, etc.) from v8.27.0 base.
- The React SPA is the primary feature (clause search, DVP generator, connector inspector, bilingual i18n).
- Static slides (`public/slides/`) remain as supplementary visual content.
- GitHub Pages workflow re-enabled with full Vite build pipeline.

## [v8.28.1] - 2026-09-05

### Root Index Redirect
- Added `public/index.html` that auto-redirects (0 s meta-refresh) to `./slides/`.
- Provides a landing card with "ISO 80369 醫療接頭救命科普堂" branding and a CTA button.

## [v8.28.0] - 2026-09-05

### Architecture Simplification — Static-Only Mode
- **Removed** React SPA: `src/`, `index.html` (Vite entry), `package.json`, `vite.config.ts`, `tsconfig.json`, `.env.example`, `metadata.json`.
- **Simplified** `.github/workflows/deploy.yml` to zero-build static deployment (`./public` → GitHub Pages).
- **Updated** `.gitignore` and `README.md` to reflect pure-static architecture.
- **Note**: This was reverted in v8.28.2 after the React app was identified as core functionality.

## [v8.27.0] - 2026-09-04

### Slide 2 Visual Balance Fix
- Increased `feature-list` gap: 10 px → 18 px for breathing room between items.
- Upgraded `feature-item` typography: font-size 15 → 15.5 px, line-height 1.6 → 1.75.
- Enlarged `feature-bullet`: 24 → 28 px diameter, font-weight 800 → 900.
- Improved Slide 2 right-card text density; Slide 7 benefits proportionally.
- Rebuilt `slides-standalone.html` (27.1 MB).

## [v8.26.0] - 2026-09-04

### Slide 11 Vertical Balance + MECE Cleanup
- **Layout fix**: Changed `slide-body` from Flex-column to CSS Grid (`auto 1fr`) so bottom 3-card row fills remaining height, eliminating hollow whitespace gap.
- **Typography upgrade**: Step titles 16 → 17 px / 800 → 900 wt; card titles 18 → 19 px; body text 13.5 → 15 px.
- **Header spacing**: Tightened `margin-bottom` 18 → 12 px, `padding-bottom` 14 → 10 px.
- **MECE**: Deleted unauthorized copy `public/slides.html` (violated SSOT principle).
- **Standalone rebuild**: `slides-standalone.html` regenerated (27.1 MB).

## [v8.24.0] - 2026-09-04

### Build MECE Enforcement
- Added `build:standalone` npm script (`scripts/build_standalone.cjs`).
- Added Vite plugin in `vite.config.ts` that automatically removes `dist/slides-standalone.html` after build to prevent bundling the 27 MB offline bundle into GitHub Pages artifact.
- Added `package.json` dependency on `node` (already available, no new npm packages).

---
*Earlier changelog entries (v8.1.0–v8.23.0) are preserved in git history and DEV_LOG.md.*
