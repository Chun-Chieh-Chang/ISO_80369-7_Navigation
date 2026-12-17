# 05 內容基準與零遺失檢核 (Content Baseline)

建立日期：2026-12-16　適用版本：v8.45.1（介面改版前凍結）；2026-12-17 於 v8.45.2 經使用者核准重建資料層基準（見下）　對應需求：URS-11

> **2026-12-17 重建紀錄（v8.45.2）**：判據逐條對照原文後，移除原文沒有的「100%」（Clause 5、Annex B 之判據），故資料層基準少 3 處事實「100」；其餘 +28 個單元為先前新增之工作區介面字串。已知缺口清單未重建，仍為 0。核准：使用者於 2026-12-17 以「move forward」確認，並於待裁事項第 3 題再次選擇維持。

## 1. 目的

介面要收斂成單一入口。本文件凍結改版前的全部內容，讓「零內容遺失」可以量測：

- **改版後不得少掉任何內容單元或工程事實**（數值、條次、圖號）。
- **改版前使用者到不了的內容（已知缺口）只能減少，不能增加。**

## 2. 兩層基準

| 層 | 檔案 | 內容 | 檢核方式 |
|---|---|---|---|
| 資料層 | `content-baseline.json` | 709 個內容單元、3,684 個工程事實（2026-12-17 重建） | `contentInventory.test.ts` · TC-QS-CONTENT（每次 `npm test` 自動執行） |
| 介面層 | `ui-content-baseline.json` | 實際點擊介面後可見的文字：中文 1,852 段、英文 1,746 段 | `scripts/compare-ui-content.cjs`（改版後重新爬取再比對） |
| 介面層（現行） | `ui-content-current.json` | 現行介面的爬取結果（單一入口改版後：中文 1,997 段、英文 1,890 段） | TC-QS-REACH 以此判斷可達性 |
| 介面層（退役標籤） | `ui-retired-labels.json` | 改版刻意移除的導覽／篩選／展開控制項標籤，逐筆附理由 | `scripts/build-retired-labels.cjs` 產生並逐筆驗證 |
| 交叉 | `content-known-gaps.json` | 資料裡有、介面上到不了的單元（改版前 87 個，第 1 步後 82 個） | `contentInventory.test.ts` · TC-QS-REACH（清單只能縮小） |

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

## 3. 已知缺口（改版前 87 個；第 1 步後見第 6 節）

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
3. 在頁面主控台執行（約 8 分鐘；執行期間不要修改 `src/` 或 `package.json`，開發伺服器重新載入會中斷爬取）：`await import('/ISO_80369-7_Navigation/scripts/ui-content-crawl.js'); await window.__uiCrawl({ postTo: 'http://127.0.0.1:3999/' })`。
4. 執行 `node scripts/build-retired-labels.cjs docs/validation/ui-content-baseline.json docs/validation/ui-content-<版本>.json` 更新退役標籤清單；結束代碼非 0 表示有無法歸類為退役標籤的遺失。
5. 執行 `node scripts/compare-ui-content.cjs docs/validation/ui-content-baseline.json docs/validation/ui-content-<版本>.json docs/validation/ui-retired-labels.json`。結束代碼 0 為零遺失；非 0 會列出遺失的文字段。
6. 將新爬取複製為 `ui-content-current.json`，執行 `npm run content:gaps`（只會移除已可達的缺口，不會新增），再執行 `npm test`。

> 爬取腳本自動判斷介面：有頁首頁籤時走舊流程；單一入口工作區則依網址逐一造訪條文總表、四種 DVP 公母／鎖滑組合，以及清單中的每一個項目，並在每個畫面內觸發所有可點擊元素。

**刻意移除內容時**：須先經使用者核准，再執行 `npm run content:baseline` 重建資料層基準與已知缺口，並在變更紀錄說明移除了什麼、為什麼。

## 5. 防護本身的驗證

- 暫時把 Annex B 報告項數 14 改成 15：TC-QS-CONTENT 失敗，並指出 `report-count:B` 遺失事實 `14`。
- 從介面基準刪掉含 `C.6` 的中文段再比對：比較腳本列出 37 段遺失，結束代碼 1。
- 單元測試涵蓋：措辭改寫視為通過；刪除單元、清空單元、少掉事實皆會報告；未出現在介面的單元會被標記。

## 6. 第 1 步：單一入口工作區的檢核結果

改版內容：頁首的 3 個主頁籤與 5 個子頁籤改為一個工作區（搜尋框＋清單＋內容區），所有畫面狀態寫在網址上。

### 6.1 介面零遺失（`compare-ui-content.cjs`）

| 語言 | 基準段數 | 改版後段數 | 遺失 | 退役標籤 |
|---|---|---|---|---|
| 中文 | 1,852 | 1,997 | **0** | 37 |
| 英文 | 1,746 | 1,890 | **0** | 87 |

退役標籤（`ui-retired-labels.json`）只收以下四類，每類由 `build-retired-labels.cjs` 驗證，不符合者一律算遺失：

| 類別 | 中文 | 英文 | 內容 | 驗證方式 |
|---|---|---|---|---|
| navigation | 30 | 32 | 舊頁籤、舊分類篩選鈕、「全部 All」、舊搜尋框提示、舊欄位標題 | 人工逐筆列在腳本中 |
| control | 7 | 7 | 「另有 N 項參數未顯示」「收合參數」「Close drawer」 | 該內容現在一律完整顯示 |
| composite | 0 | 15 | 「Current Figure: 〈標準〉〈圖名〉」中隨舊頁面變動的前綴 | 圖名全文仍在新介面上 |
| language | 0 | 33 | 舊英文頁面未翻譯而顯示的中文 | 同一段中文仍在中文介面上；另以譯文函式確認 33／33 段英文譯文出現在英文介面上 |

### 6.2 資料零遺失與可達性

- TC-QS-CONTENT：通過（681 個單元、3,668 個事實皆在）。
- TC-QS-REACH：通過。已知缺口 87 → **82**：
  - 移除 6 個（改版後可達）：`fixture:SML`、`i18n-mirror:figures.SML`，以及 4 筆術語字典英文。
  - 新增 1 個：`i18n-key:nav.connectors`。這個鍵原本就沒有任何程式引用；改版前它的英文「🔧 Reference Fixtures」恰好與矩陣分類鈕同字而被算成可達，分類鈕退役後才顯露。屬既有死鍵，不是內容遺失。
  - 舊導覽標籤的 30 個介面字串鍵：程式已不再引用；測試確認其每段文字都列在退役標籤清單或仍在畫面上，才予以接受。

### 6.3 其他驗收項目

| 項目 | 結果 |
|---|---|
| 網址還原（單元測試） | 60 個項目 × 2 種清單狀態、13 個主題的所有規格頁籤、搜尋／篩選／DVP 組合：全部來回一致 |
| 網址還原（瀏覽器重新載入） | 條文、主題、夾具各 2 個（中英各半）：6／6 還原到同一畫面與規格頁籤 |
| 搜尋 | 60 個項目以 id 搜尋，第 1 筆皆為該項目（60／60）；瀏覽器實測「Fig. C.6」Enter 開啟 C.6 |
| 單一路徑 | App 載入的模組中，只有 `Workspace.tsx` 渲染 `ClauseDetailDrawer` |
| 分類 | 23 列條文與 13 個主題各屬 6 類之一（單元測試） |
| 375 px | 8 種畫面 × 中英文：無水平捲動 |
| Console | 新載入後走訪 14 個畫面（中英文）：0 錯誤 |

### 6.4 不再被 App 載入的舊元件（檔案保留，待決定是否刪除）

- `src/components/Header.tsx`
- `src/components/TopicClauseExplorer.tsx`（2026-12-17 已刪除，使用者同意；git 歷史可還原）

## 7. 第 2 步：已知缺口 82 → 0

| 類別 | 筆數 | 處理 | 證據 |
|---|---|---|---|
| slide / static-page | 13 | 資源頁爬取併入 `ui-content-current.json`（`languages.resources`） | 全數可達 |
| i18n-key | 35 | 無現行元件引用，列入 `ui-dead-keys.json`（附理由，字串保留） | `build-dead-keys.cjs` 逐鍵驗證 |
| i18n-mirror | 33 | 孤兒項，列入 `ui-orphan-mirrors.json`（附理由） | `build-orphan-mirrors.cjs` 逐筆驗證 |

檢核：資料層 681 單元／3,668 事實不變；介面 zh、en 各遺失 0；tsc 0 錯誤；vitest 312/312；build 成功。

未涵蓋：英文版仍有 69 個含中文的畫面片段（改版前 87），為原本就未翻譯的內容，另案處理。

## 8. 第 3 步：英文版翻譯

| 項目 | 結果 |
|---|---|
| 英文版含中文的畫面片段 | 69 → 2（語言切換鈕，保留） |
| 新增英文 | 27 個條文、52 組、70 句；圖面說明 6 段；階段標籤 4 個；方法標籤 1 個 |
| 殘句（舊後備刪除中文後的英文） | 21 筆，全數由完整英文取代（除役類別 `fragment`） |
| 介面零遺失（`compare-ui-content.cjs`） | zh 遺失 0、en 遺失 0；英文除役標籤 161 筆 |
| 其他檢核 | tsc 0 錯誤；vitest 352/352；build 成功；英文版新載入 0 主控台錯誤 |

爬取程式的修正：中文版先前會漏掉 ISO20-E.1 至 K.1 共 6 個夾具畫面（讀取項目數時清單尚未完成渲染），已改為等清單穩定；以 `__uiCrawl({ lang: 'zh', screens })` 補爬後，中文遺失為 0。

## 9. 第 4 步：共用 ISO 數值集中

| 項目 | 結果 |
|---|---|
| 數值表 | `src/data/isoValues.ts` 21 個數值，各附條文來源 |
| 程式碼替換 | 8 個檔案、292 處；每處以 `fmt()` 重印並與原文逐字比對 |
| 新舊輸出比對 | i18nHelpers 3,024 筆輸出差異 0；Excel 匯出 8 本活頁簿、3,128 個儲存格差異 0 |
| 介面零遺失 | zh、en 皆遺失 0（兩段 JSX 文字改為單一文字節點以維持爬取片段一致）；除役標籤 zh 38、en 162（較前次各增 1＝頁尾署名，已核准） |
| 防護 | `isoValues.test.ts`：掃描與漂移檢查；故意把資料檔中的「26.5~27.5 N」改成「27.6」，測試失敗並指出位置，還原後通過 |
| 其他檢核 | tsc 0 錯誤；vitest 358/358；build 成功；新載入 0 主控台錯誤 |

爬取：兩種語言各 66 個畫面全部走訪（等待清單穩定的修正生效，無漏畫面）。
