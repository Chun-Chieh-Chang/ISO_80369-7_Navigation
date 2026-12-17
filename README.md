# ISO 80369-7 & ISO 80369-20 醫療接頭導航系統

> 雙模式架構：互動式 React SPA（條款檢索、DVP 生成、接頭檢視）＋ 靜態投影片（科普教育）。

---

## 🏗️ 專案架構

```
ISO_80369-7_Navigation/
├── src/                        ← React SPA 主程式（Clause Explorer, DVP Generator …）
│   ├── components/             ← 9 個互動組件（含 PWA 安裝提示）
│   ├── data/                   ← ISO 標準條款資料（單一事實來源 SSOT）
│   ├── i18n/                   ← 中英雙語翻譯字典
│   └── utils/                  ← Excel 匯出、i18n 輔助、單元測試
├── public/
│   ├── slides/
│   │   └── index.html          ← ✏️ 靜態投影片（SSOT，直接編輯；圖片置於 ../assets/）
│   ├── assets/                 ← React App 共用圖片資源
│   └── slides-standalone.html  ← 📦 離線單檔（base64 內嵌，約 27 MB）
├── scripts/
│   ├── build_standalone.cjs    ← 靜態投影片離線打包工具（零 npm 依賴）
│   └── generate_icons.cjs      ← PWA 圖示生成工具
├── .github/workflows/deploy.yml ← GitHub Pages 自動部署（Vite + PWA）
├── package.json                ← v8.45.2
├── CHANGELOG.md                ← 完整版本歷程
└── DEV_LOG.md                  ← 技術決策日誌
```

---

## 🚀 使用方式

### 開發環境（React SPA）

```bash
npm install
npm run dev          # localhost:3000
npm run build        # production dist/
npm run test         # vitest — 56 tests passing ✅
npm run lint         # tsc --noEmit
```

### 靜態投影片（無框架依賴）

直接用瀏覽器開啟：
```
public/slides/index.html
```

### 重建離線單檔

```bash
npm run build:standalone
# 或直接執行：node scripts/build_standalone.cjs
```
輸出：`public/slides-standalone.html`（圖片全部 base64 內嵌，可離線攜帶）
> ⚠️ 此腳本僅使用 Node.js 內建模組（`fs`、`path`），**無需額外安裝依賴**。

---

## 🌐 線上版本

GitHub Pages 自動部署（每次推送 main 分支後觸發）：

- **React SPA**：`https://Chun-Chieh-Chang.github.io/ISO_80369-7_Navigation/`
- **靜態投影片**：`https://Chun-Chieh-Chang.github.io/ISO_80369-7_Navigation/slides/`
- **離線單檔**：`https://Chun-Chieh-Chang.github.io/ISO_80369-7_Navigation/slides-standalone.html`

---

## 📋 投影片內容大綱（12 頁）

| 頁次 | 主題 | 核心亮點 |
|------|------|----------|
| 1 | 封面導引：ISO 80369 系列概覽 | 兩本合參概念 ＋ 凱益 (Mouldex) 實體醫療級接頭展台（C09 帶鎖公 / D10 雙耳母） |
| 2 | 真實痛點：一秒看花眼的代價 | 靜脈輸液（IV）錯接胃管牛奶的致命醫療悲劇 |
| 3 | 歷史原罪：管路大雜燴時代 | 傳統魯爾 6% 錐度太好用導致全院通配的制度性反噬 |
| 4 | 頂層破局：幾何物理防呆哲學 | 專用通道防呆（Mouldex C09 Part 7 核心 ⟷ ENFit 粗錐口 ⟷ NRFit 細錐口幾何互斥） |
| 5 | 7 號解碼：MECE 接頭圖鑑與圖紙 | 凱益 (Mouldex) D09/D10/C09/SA0145 實物圖鑑 ＋ ISO 官方圖 B.1~B.6 雙軸解析 |
| 6 | 關係透析：一秒搞懂 -7 與 -20 分工 | 考駕照、NCAP碰撞、研發工程師 DVP 閉環三大接地氣比喻 |
| 7 | 裝配前置：標準裝配程序 SOP | ISO 80369-20 附錄 D/F/G/H 裝配規範（26.5~27.5 N 軸向推力 + 0.08~0.12 N·m 旋緊扭矩） |
| 8 | 密封雙子星：正壓漏液 vs 負壓漏氣 | 300 kPa 水壓防滲漏 vs 88 kPa 抽吸防氣栓 |
| 9 | 機械三大極限：抗拉拔、抗鬆脫、耐滑牙 | 35 N 軸向拉脫、0.02 N·m 自鬆抵抗、0.17 N·m 粗暴抗滑牙 |
| 10 | 時空大考：環境應力龜裂 vs 防呆互斥 | 48h 常溫常濕乾燥靜置 vs 條文 5 三維 CAD 空間干涉分析零互插 |
| 11 | 工程全鏈路・R&D / QC / RA 協同實務 | 4 階段流程（公差定錨 ➔ 極限驗證 ➔ 文件交付 ➔ Cpk 管制）＋ 3 大角色責任矩陣，`[ISO 法定]` / `[實務]` 標籤分流 |
| 12 | 培訓精華・技術第一性原理 | 三大不可動搖法則：三維幾何物理防呆、母標準裁判與工具箱解耦、固體與流體力學真實機制 |

---

## 🔒 敏感資料說明

| 路徑 | 狀態 | 說明 |
|------|------|------|
| `isodoc/` | 🚫 .gitignore | ISO 原廠標準 PDF，不入库（版權限制） |
| `.env*` | 🚫 .gitignore | 環境變數範本（`.env.example` 除外） |
| `.agnes/` | 🚫 .gitignore | AI 助手快取檔案 |

---

## 🧪 單元測試覆蓋

```bash
npm run test
```

- **103/103 tests passing** ✅
- `isoHelpers.test.ts` — Clause 6.1–6.6 數據校驗、i18n 字典完整性、Excel 匯出（zh/en）、預處理規格、SSOT 圖資完整性、MECE 13 主題覆蓋率、零丟失條文關聯
- `isoConformance.test.ts` — 標準一致性防護：Annex C 六張參考接頭圖的性別／型式／適用條文逐字比對、夾具配對不得越出 ISO 80369-7 允許集合、鎖定型／滑動型預裝配雙序列、ISO 80369-20 各附錄報告項數、對照矩陣每列皆可開啟深度規格抽屜、6.1 / 6.2 條文與 Annex 對應、第 3 章不得列出未定義術語；兩份標準條文 / 附錄涵蓋、自創數值掃描
- `traceability.test.ts` — 每個「標準要求」數值與原文金值比對（TC-QS-GOLDEN）、追溯矩陣與資料同步（TC-TM-SYNC）
- `quantitativeSources.test.ts` — 每個顯示數值皆有來源條次與類別、英文版數字不遺失
- `appMeta.test.ts` — 版本號、免責聲明與 Excel 匯出標示
- `readability.test.ts` — 所有文字 ≥ 13px

## 📖 使用指南

功能域分工、兩層圖表檢視模式（🖼️ 快速預覽 / 📖 完整規格）、使用場景推薦、SSOT 資料來源，以及引用與版本注意事項（定版引用、附錄性質、報告項數差異、預裝配程序差異）：

➜ [docs/USER_GUIDE.md](docs/USER_GUIDE.md)

## ✅ 工具確效 (ISO 13485 4.1.6)

本工具定位為**參考工具**，判定以 ISO 原文為準。確效文件：

1. [預期用途聲明](docs/validation/01-intended-use.md)
2. [確效計畫](docs/validation/02-validation-plan.md)（風險評估、URS → 測試對應、變更管制）
3. [追溯矩陣](docs/validation/03-traceability-matrix.md)（自動產生）
4. [確效報告](docs/validation/04-validation-report.md)
5. [內容基準](docs/validation/05-content-baseline.md)（零遺失檢核）
6. [判據獨立複核](docs/validation/06-criteria-review.md)（逐條對照原文）

### 新增或修改條文卡片時的檢核

卡片文字曾混入原文沒有的判據與實務推測，因此每次新增或修改卡片都要做到：

1. **每條法定允收標準判據都要登錄來源**：在 `src/data/criterionSources.ts` 依 `acceptanceCriteriaZh` 的順序加入一筆（條次與類別）。中、英文條數與順序必須一致。
2. **只寫原文有的**：判據只能是標準的 shall 條文或程序中的確認步驟；原文沒有的作法，要標示為「工程建議」或「標準未規定」，不得放進判據。條文、附錄若不設判定值，寫「不適用」並說明原因。
3. **每個定量數值**要在 `src/data/quantitativeSources.ts` 登錄來源與類別，標準要求之數值另須通過金值比對。
4. 修改後執行 `npm test`；追溯矩陣有變動時執行 `UPDATE_TRACEABILITY=1 npx vitest run src/utils/traceability.test.ts`。
5. 測試只能確認判據有登錄、寫出的條次有包含於來源內；**判據內容是否忠於原文仍須人工對照 ISO 原文**，PR 說明請逐項列出對應條次。

---

*Created by Wesley Chang · v8.45.2 · 2026-12-17*
