# 05 內容基準與零遺失檢核 (Content Baseline)

建立日期：2026-12-16　適用版本：v8.45.1（介面改版前凍結）　對應需求：URS-11

## 1. 目的

介面要收斂成單一入口。本文件凍結改版前的全部內容，讓「零內容遺失」可以量測：

- **改版後不得少掉任何內容單元或工程事實**（數值、條次、圖號）。
- **改版前使用者到不了的內容（已知缺口）只能減少，不能增加。**

## 2. 兩層基準

| 層 | 檔案 | 內容 | 檢核方式 |
|---|---|---|---|
| 資料層 | `content-baseline.json` | 681 個內容單元、3,668 個工程事實 | `contentInventory.test.ts` · TC-QS-CONTENT（每次 `npm test` 自動執行） |
| 介面層 | `ui-content-baseline.json` | 實際點擊介面後可見的文字：中文 1,852 段、英文 1,746 段 | `scripts/compare-ui-content.cjs`（改版後重新爬取再比對） |
| 交叉 | `content-known-gaps.json` | 資料裡有、介面上到不了的 87 個單元 | `contentInventory.test.ts` · TC-QS-REACH（清單只能縮小） |

### 2.1 資料層的內容單元（共 681 個）

| 類別 | 數量 | 來源 |
|---|---|---|
| topic（主題） | 13 | `ISO_TOPICS`＋英文鏡像 |
| clause-detail（條文深度規格） | 39 | `STANDARD_CLAUSE_DETAILS`＋各語言取值函式 |
| test-clause（Clause 6 測試條文） | 6 | `ISO_CLAUSES` |
| fixture（夾具與規範圖） | 24 | `ANNEX_C_FIGURES` |
| matrix-row（對照矩陣列） | 23 | `buildMatrixRows()`（中英合為一單元） |
| report-item（B.5 報告必填項） | 14 | `ISO20_MANDATORY_REPORT_ITEMS` |
| report-count（各附錄報告項數） | 9 | `ISO20_REPORT_ELEMENT_COUNTS` |
| quant-source（數值出處） | 78 | `QUANTITATIVE_SOURCES` |
| reference-note（預處理、版次說明、免責聲明） | 3 | `isoData.ts`、`appMeta.ts` |
| i18n-key（介面字串，中英合為一單元） | 183 | `TRANSLATIONS` |
| i18n-mirror（英文鏡像與術語字典） | 276 | `i18nHelpers.ts` |
| slide（投影片） | 12 | `public/slides/index.html` |
| static-page（材料性價比頁） | 1 | `public/iso_80369_7_material_evaluation_matrix.html` |

「工程事實」是單元文字中的數字（小數逗號統一為小數點，保留尾零）與附錄／圖號（如 `C.6`、`H.4`）。措辭可以改；事實不能消失。

### 2.2 介面爬取的範圍

`scripts/ui-content-crawl.js` 在開發版頁面中執行：依序進入 3 個主頁籤、5 個畫面，中英文各一輪；每個畫面內觸發所有掛有點擊處理的元素（按鈕、卡片、SVG 節點、抽屜頁籤）與所有下拉選項，直到沒有新的操作。為了走到被前一動作隱藏的狀態，會重播已知操作，每個操作最多重播 2 次。

| 畫面 | 中文操作數 | 英文操作數 |
|---|---|---|
| 規範探索中心／主題條文導覽 | 306 | 161 |
| 規範探索中心／知識關聯圖譜 | 39 | 39 |
| 條文橫向對照 | 272 | 194 |
| 驗證工程工作台／夾具庫與力學檢驗 | 107 | 98 |
| 驗證工程工作台／DVP 驗證與報告匯出 | 25 | 24 |

**可重現性**：以 `?lang=en` 起始連跑兩次，兩次文字集合完全相同（差集 0）。以 `?lang=zh` 起始時，中文多 1 段。基準一律以 `?lang=zh` 起始擷取。

**不在爬取範圍內**（改版時須另行人工確認）：
- 匯出檔（Excel／CSV）的內容；
- 複製到剪貼簿的摘要；
- 搜尋框輸入後的結果（篩選只會減少畫面內容，不會帶出新內容）；
- 洩漏率計算器的數值輸入；
- 只在滑鼠懸停時出現的內容；
- PWA 安裝提示。

## 3. 已知缺口（87 個，改版前即存在）

| 類別 | 數量 | 原因 | 改版時的處置方向 |
|---|---|---|---|
| slide | 12 | 投影片在 App 外的獨立頁 | 納入單一入口（資源區）或改由資料產生 |
| static-page | 1 | 材料性價比頁在 App 外的獨立頁 | 併入夾具詳情 |
| fixture | 1 | `SML`（Commercial 全螺紋接頭）：夾具庫「全部」排除 Commercial，且沒有對應的篩選鈕 | 補上篩選類別，或明確標示為非標準件並可檢視 |
| i18n-key | 35 | 程式碼沒有引用的介面字串（死鍵），例如 `explorer.title`、`visualMap.*`、`dvp.check*` | 逐一判定：有內容價值的接回介面，其餘在取得同意後移除 |
| i18n-mirror | 38 | 術語字典 35 項的英文從未出現在畫面上；`figures.B.7`／`B.8` 沒有對應的圖；`figures.SML` 隨 SML 不可達 | 同上 |

完整清單見 `content-known-gaps.json`。

## 4. 操作程序

**日常（每次 `npm test`）**：TC-QS-CONTENT 與 TC-QS-REACH 自動執行。

**介面改版後**：
1. 啟動開發伺服器，開啟 `/?lang=zh`。
2. 另開終端機執行 `node scripts/ui-crawl-receiver.cjs docs/validation/ui-content-<版本>.json`。
3. 在頁面主控台執行：`await import('/ISO_80369-7_Navigation/scripts/ui-content-crawl.js'); await window.__uiCrawl({ postTo: 'http://127.0.0.1:3999/' })`。
4. 執行 `node scripts/compare-ui-content.cjs docs/validation/ui-content-baseline.json docs/validation/ui-content-<版本>.json`。結束代碼 0 為零遺失；非 0 會列出遺失的文字段。

> 新介面的導覽結構不同時，爬取腳本中的「主頁籤／子頁籤」選擇器需要隨之調整；比對規則不變。

**刻意移除內容時**：須先經使用者核准，再執行 `npm run content:baseline` 重建資料層基準與已知缺口，並在變更紀錄說明移除了什麼、為什麼。

## 5. 防護本身的驗證

- 暫時把 Annex B 報告項數 14 改成 15：TC-QS-CONTENT 失敗，並指出 `report-count:B` 遺失事實 `14`。
- 從介面基準刪掉含 `C.6` 的中文段再比對：比較腳本列出 37 段遺失，結束代碼 1。
- 單元測試涵蓋：措辭改寫視為通過；刪除單元、清空單元、少掉事實皆會報告；未出現在介面的單元會被標記。
