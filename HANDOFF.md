# HANDOFF — ISO 80369-7 & 20 視覺化導航系統

更新：2026-12-17　版本：v8.45.2　分支：main（領先遠端，未 push）

## 一句話
QA 參考工具（React + Vite + Tailwind v4 PWA），對照 ISO 80369-7:2021 與 ISO 80369-20:2024。詳細歷程見 [DEV_LOG.md](DEV_LOG.md)，版本異動見 [CHANGELOG.md](CHANGELOG.md)。

## 分工（重要）
- **本機只做 UI**（版面、外觀、無障礙）。
- **ISO 條文內容與原文核對在另一台電腦處理。** 此處不要動 `src/data/isoTopicsData.ts`、`src/data/criterionSources.ts`、`src/data/quantitativeSources.ts`、`docs/validation/` 的內容。UI 改動須與內容無關（內容零損失基準須通過）。

## 目前狀態
- 最近 commit：UI 收尾（見 git log）、`fa781f7` 來源標籤與矩陣詳情、`8b0fed8` HANDOFF、`dd2bc9f` 文件、`76fc95c` 更平的 Apple 質感、`4645f6f` 條文抽屜 Mac 風試作、`6ffecb9` v8.45.2。
- 驗證：`npx tsc --noEmit` 0 錯誤；`npx vitest run` 364/364（12 檔）；`npm run build` 成功。
- 工作區乾淨。

## UI 現況
- 暖色（奶茶）保留；卡片為細邊框加單層極淡陰影，懸停不浮起，圓角卡片 14px、托盤 10px（寫在 `src/index.css` 的 `.neo-card` / `.neo-tray`，會蓋過元件上的 `rounded-*`）。
- 條文抽屜（`src/components/ClauseDetailDrawer.tsx`）：工具列式標題、分段控制的連動條文、`.mac-group`（清單，列間細線）與 `.mac-box`（單一面板）。
- 對比以瀏覽器實測為準（已調 `@theme` 的 slate-400、blue-600 等）；全域焦點環、`prefers-reduced-motion` 已有。
- Apple 設計準繩：全域 skill 在 `~/.claude/skills/apple-design`（只在本機）。

## 待辦（UI）
UI 範圍內的項目已全部完成並驗證（2026-12-17）：
- 條文抽屜、矩陣詳情、DVP、主題圖、夾具／圖面頁的彩色底方塊已統一為 `.mac-box` / `.mac-group`。
- 對比以瀏覽器實測：10 個畫面（總覽、6.1、6.4、6.6、Annex C、兩個主題、兩個夾具、DVP）× 中英文，靜止後 0 筆不合格（轉場中的瞬間值與 sr-only 文字不計）。修過的：數值標籤 emerald/amber-700 → 800、材料表 rose-500 → 700。
- 已刪除沒有任何畫面引用的 `TopicClauseExplorer.tsx`（約 660 行）與抽屜的彈出式分支；抽屜現在只有頁內版本。`Header.tsx` 也已不被載入，檔案仍在，尚未決定。
- 鍵盤：Esc 從詳情或 DVP 回到總覽（輸入框內不觸發；開著的全螢幕圖面會先被 Esc 關掉）。未做搜尋快捷鍵（如 Ctrl+K）。
- 彩色小標籤規則：顏色只用在有語意的分類（標準要求／測試細則／夾具欄、材料評級、風險與最壞情況）；只是標示標準名稱、章節的小標籤用中性色。
- 整體重排（側邊欄加工具列）使用者未要求，不做。

使用者已決定暫不做：深色模式、44px 點擊區、esbuild 警告。

## 給另一台電腦的內容事項（本機不處理，只彙整既有文件已寫的內容）
- 判據之獨立複核發現已修正，但**修正後的文字沒有再經第二次複核**；正式核准前須由品保人員抽查（見 [docs/validation/06-criteria-review.md](docs/validation/06-criteria-review.md) §3、§5）。
- ISO 80369-7:2021 引用的是 ISO 80369-20:**2015**，本工具把數值對應到 20:2024 的子條次（如 G.4 d）、H.4 d)）是預設兩版相對應；2015 版原文未取得，無法查核（06 §4-1、04 §4）。
- ISO 80369-20:2024 附錄 B~K 標題註記為 informative，但 Clause 4 / Table 1 將其列為試驗方法；工具把其程序步驟標為「標準要求」係依 Clause 4 與應用標準之引用（06 §4-2）。
- 公開網站重現標準內容之版權與授權待法務評估（04 §4；02 §6）。
- 內容改動後須重跑：`npm run content:baseline`（再還原 gaps 檔，見下方陷阱）與 `UPDATE_TRACEABILITY=1 npx vitest run src/utils/traceability.test.ts`，並更新 `DATA_VERIFIED_ON`（`src/data/appMeta.ts`）。

## 陷阱
- 檔案在工作區是 CRLF、git 索引是 LF（`core.autocrlf=true`）。用腳本改檔時先把 `\r\n` 正規化，改完再寫回 CRLF；不要對帶 `\r` 的行直接 `join('\n')`。
- `npm run content:baseline` 會把 `docs/validation/content-known-gaps.json` 覆寫成約 98 筆。執行後須 `git checkout -- docs/validation/content-known-gaps.json`（正確值為 `[]`）。
- 追溯矩陣由程式產生：`UPDATE_TRACEABILITY=1 npx vitest run src/utils/traceability.test.ts`。
- 開發伺服器請用 `.claude/launch.json` 的 `iso-nav-dev`（port 3000，網址 `/ISO_80369-7_Navigation/`）。瀏覽器窗格預設很窄，檢視桌面版先 resize 到約 1440×900。
- `isodoc/` 內的 ISO PDF 不進 git，授權為單一使用者；公開網站重現標準內容之授權待法務評估（見 `docs/validation/04-validation-report.md` §4）。

## 對比度量測
改色票或面板樣式後，用 `scripts/contrast-audit.js` 量測實際渲染對比：把整份貼進瀏覽器 console，執行 `__audit()`（單頁）或參考檔頭範例逐頁量測。不加套件、不接進建置；漸層底的文字會略過，頁面剛點擊後的轉場瞬間會有假警報，等畫面靜止再量。

## 常用指令
```powershell
npm run dev
npx tsc --noEmit
npx vitest run
npm run build
```
