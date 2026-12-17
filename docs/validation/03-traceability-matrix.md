# 03 追溯矩陣 (Traceability Matrix)

> 本檔由 `src/utils/traceability.ts` 自動產生，請勿手動編輯。
> 更新：`UPDATE_TRACEABILITY=1 npx vitest run src/utils/traceability.test.ts`；資料變更而未更新本檔時，測試 TC-TM-SYNC 會失敗。

- 工具版本：v8.45.2
- 資料核對日：2026-12-17
- 定量數值共 78 筆（標準要求 72、工程建議 0、標準未規定 6）

| 卡片 | 欄位 | 畫面顯示值 | 來源條次 | 類別 | 自動驗證 |
|---|---|---|---|---|---|
| ISO 80369-7:2021 Clause 5 | `temperatureC` | 標準未規定（尺寸量測溫度依實驗室量測程序） | ISO 80369-7:2021 Clause 5 / Annex B | 標準未規定 | TC-QS-NOTSPEC（畫面標示未規定） |
| ISO 80369-7:2021 Annex B | `temperatureC` | 標準未規定（尺寸量測溫度依實驗室量測程序） | ISO 80369-7:2021 Annex B | 標準未規定 | TC-QS-NOTSPEC（畫面標示未規定） |
| ISO 80369-7:2021 Annex C | `temperatureC` | 標準未規定（尺寸量測溫度依實驗室量測程序） | ISO 80369-7:2021 Annex C | 標準未規定 | TC-QS-NOTSPEC（畫面標示未規定） |
| ISO 80369-20:2024 Clause 4 | `temperatureC` | 預處理: (20 ± 5)°C / 測試執行: 15°C – 30°C (各附錄 X.2，如 B.2.1 / B.2.2) | ISO 80369-20:2024 X.2.1 / X.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Clause 4 | `holdTimeHours` | ≥ 24 小時 (溫濕度預處理) | ISO 80369-20:2024 X.2.1 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Clause 4 | `media` | 相對濕度 RH: 預處理 (50 ± 10)% / 測試執行 10% – 70% | ISO 80369-20:2024 X.2.1 / X.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 B.4–I.4, K.4 | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 B.4–I.4, K.4 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 B.4–I.4, K.4 | `testForceN` | 26.5 - 27.5 N (軸向推力) | ISO 80369-20:2024 B.4–I.4, K.4 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 B.4–I.4, K.4 | `holdTimeSec` | 5 - 6 秒 | ISO 80369-20:2024 B.4–I.4, K.4 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.1 | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 B.4 b) / C.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.1 | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 B.4 b) / C.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.1 | `testPressureKpa` | 300 kPa - 330 kPa | ISO 80369-7:2021 6.1.2 / 6.1.3 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.1 | `holdTimeSec` | 30 - 35 秒 (水滴法) / 15 - 20 秒 (壓降法) | ISO 80369-7:2021 6.1.2 / 6.1.3 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.1 | `temperatureC` | 15°C - 30°C | ISO 80369-20:2024 B.2.2 / C.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.1 | `media` | 水或空氣 | ISO 80369-7:2021 6.1.2 / 6.1.3 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex B | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 B.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex B | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 B.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex B | `testPressureKpa` | 300 - 330 kPa (ISO 80369-7 6.1.2) | ISO 80369-7:2021 6.1.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex B | `holdTimeSec` | 15 - 20 秒 | ISO 80369-7:2021 6.1.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex B | `temperatureC` | 15°C - 30°C (溫濕度預處理: 20±5°C, 50±10% RH ≥24小時) | ISO 80369-20:2024 B.2.1 / B.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex C | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 C.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex C | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 C.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex C | `testPressureKpa` | 300 - 330 kPa (ISO 80369-7 6.1.3) | ISO 80369-7:2021 6.1.3 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex C | `holdTimeSec` | 30 - 35 秒 | ISO 80369-7:2021 6.1.3 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex C | `media` | 蒸餾水/飲用水 (可添加亞甲藍色素) | ISO 80369-20:2024 C.3.7 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.2 | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 D.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.2 | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 D.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.2 | `testPressureKpa` | 80.0 kPa - 88.0 kPa (真空負壓) | ISO 80369-7:2021 6.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.2 | `holdTimeSec` | 15 秒 - 20 秒 | ISO 80369-7:2021 6.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex D | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 D.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex D | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 D.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex D | `testPressureKpa` | 80.0 - 88.0 kPa (真空負壓) | ISO 80369-7:2021 6.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex D | `holdTimeSec` | 15 - 20 秒 | ISO 80369-7:2021 6.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex K | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 K.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex K | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 K.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex K | `testPressureKpa` | 依應用標準規定 (ISO 80369-7:2021 未規定) | ISO 80369-7:2021 Clause 6 | 標準未規定 | TC-QS-NOTSPEC（畫面標示未規定） |
| ISO 80369-20:2024 Annex K | `holdTimeSec` | 依應用標準規定 (ISO 80369-7:2021 未規定) | ISO 80369-7:2021 Clause 6 | 標準未規定 | TC-QS-NOTSPEC（畫面標示未規定） |
| ISO 80369-20:2024 Annex K | `media` | 透明水容器 (填充約 1/3 容量) | ISO 80369-20:2024 K.3.7 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.3 | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 E.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.3 | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 E.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.3 | `holdTimeHours` | ≥ 48 小時 | ISO 80369-20:2024 E.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.3 | `temperatureC` | 15°C - 30°C | ISO 80369-20:2024 E.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.3 | `media` | 乾燥室溫空氣環境 (15°C - 30°C, 10% - 70% RH) | ISO 80369-20:2024 E.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex E | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 E.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex E | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 E.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex E | `holdTimeHours` | ≥ 48 小時 | ISO 80369-20:2024 E.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex E | `temperatureC` | 15°C - 30°C | ISO 80369-20:2024 E.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.4 | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 F.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.4 | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 F.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.4 | `testForceN` | 32 N - 35 N (Lock) / 23 N - 25 N (Slip) | ISO 80369-7:2021 6.4 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.4 | `holdTimeSec` | 10 秒 - 15 秒 | ISO 80369-7:2021 6.4 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex F | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 F.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex F | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 F.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex F | `testForceN` | 32 N - 35 N (Lock) / 23 N - 25 N (Slip) | ISO 80369-7:2021 6.4 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex F | `holdTimeSec` | 10 - 15 秒 | ISO 80369-7:2021 6.4 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex F | `temperatureC` | 15°C - 30°C | ISO 80369-20:2024 F.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.5 | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m | ISO 80369-20:2024 G.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.5 | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 G.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.5 | `testTorqueNm` | 0.018 N·m - 0.020 N·m (反向) | ISO 80369-7:2021 6.5 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.5 | `holdTimeSec` | 10 秒 - 15 秒 | ISO 80369-7:2021 6.5 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex G | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m | ISO 80369-20:2024 G.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex G | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 G.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex G | `testTorqueNm` | 0.018 - 0.020 N·m | ISO 80369-7:2021 6.5 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex G | `holdTimeSec` | 10 - 15 秒 | ISO 80369-7:2021 6.5 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.6 | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m | ISO 80369-20:2024 H.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.6 | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 H.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.6 | `testTorqueNm` | 0.15 N·m - 0.17 N·m | ISO 80369-7:2021 6.6 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.6 | `holdTimeSec` | 5 秒 - 10 秒 | ISO 80369-7:2021 6.6 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-7:2021 6.6 | `temperatureC` | 15°C - 30°C | ISO 80369-20:2024 H.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex H | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m | ISO 80369-20:2024 H.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex H | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 H.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex H | `testTorqueNm` | 0.15 - 0.17 N·m | ISO 80369-7:2021 6.6 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex H | `holdTimeSec` | 5 - 10 秒 | ISO 80369-7:2021 6.6 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex H | `temperatureC` | 15°C - 30°C | ISO 80369-20:2024 H.2.2 | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex I | `assemblyTorqueNm` | 0.08 N·m - 0.12 N·m (Lock) / ≤ 0.10 N·m (Slip 微旋 ≤90°) | ISO 80369-20:2024 I.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex I | `assemblyAxialForceN` | 26.5 N - 27.5 N | ISO 80369-20:2024 I.4 a) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex I | `restTimeMin` | 10 - 15 分鐘 (靜置貼合) | ISO 80369-20:2024 I.4 b) | 標準要求 | TC-QS-GOLDEN（金值比對） |
| ISO 80369-20:2024 Annex I | `maxAllowedUnscrewingTorque` | 依應用標準規定 (ISO 80369-7:2021 未規定；0.24 N·m 為 I.3.4 量測設備最低量程，非判定值) | ISO 80369-7:2021 Clause 6 | 標準未規定 | TC-QS-NOTSPEC（畫面標示未規定） |

## 判據追溯（畫面「法定允收標準」每一條）

- 判據共 51 條（標準要求 25、資訊性 / 註記 8、報告記載項（非判定值） 1、不適用（不設判定值） 17）
- 判據增減或改序而未更新 `criterionSources.ts` 時，TC-CS-SOURCE 失敗。

| 卡片 | 序 | 畫面顯示判據（中文） | 來源條次 | 類別 | 自動驗證 |
|---|---|---|---|---|---|
| ISO 80369-7:2021 Clause 1 | 1 | 不適用（本條為範疇說明，不設判定值；符合性依 4.2 以型式試驗判定，判定值見 Clause 4、5、6）。 | ISO 80369-7:2021 Clause 1 / 4.2 | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 Clause 2 | 1 | 註明年份之引用文件僅適用所列版次；未註明年份者適用最新版（含修訂）（Clause 2）。 | ISO 80369-7:2021 Clause 2 | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 Clause 3 | 1 | 不適用（本條為術語與定義，不設判定值）。 | ISO 80369-7:2021 Clause 3 | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 Clause 4 | 1 | 符合 ISO 80369-1:2018 Annex B 之非互接特性要求（Clause 4.1）。 | ISO 80369-7:2021 4.1 | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 Clause 4 | 2 | 已知例外：公魯爾接頭與 ISO 80369-6 N1 公接頭可能誤接，Annex G.2.2 評估為可接受風險（Table G.1）。 | ISO 80369-7:2021 4.1 / G.2.2 / Table G.1 | 資訊性 / 註記 | TC-CS-SOURCE（來源存在） |
| ISO 80369-7:2021 Clause 5 | 1 | 尺寸與公差須符合 ISO 80369-7 Fig./Table B.1~B.8（Clause 5）；標準未規定抽樣數量或統計判定方式。 | ISO 80369-7:2021 Clause 5 / Annex B / Figure B.1–B.8 / Table B.1–B.8 | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 Clause 5 | 2 | 錐面標稱 6 % (Luer) 錐度（輔助錐角 (3,44°) 見 Table B.1、B.2）。 | ISO 80369-7:2021 3.1 / 3.2 / Table B.1 / Table B.2 | 資訊性 / 註記 | TC-CS-SOURCE（來源存在） |
| ISO 80369-7:2021 Annex A | 1 | 不適用（資訊性附錄，為原理與指引，不設判定值）。 | ISO 80369-7:2021 Annex A | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 Annex B | 1 | 尺寸與公差須符合 Annex B 對應之圖與表（Clause 5）；標準未規定抽樣數量或統計判定方式。 | ISO 80369-7:2021 Clause 5 / Annex B | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 Annex C | 1 | 參考接頭以耐腐蝕剛性材料製成，關鍵表面粗糙度 Ra ≤ 0.8 μm（C.1）。 | ISO 80369-7:2021 C.1 | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 Annex C | 2 | 尺寸符合 Annex C 各圖所載尺寸與公差（如圖 C.1、C.3 註記之耳翼 / 螺紋外緣半徑 0.15~0.20 mm，除非另有註明）。 | ISO 80369-7:2021 Annex C / Figure C.1 / Figure C.3 | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 Annex D | 1 | 不適用（本附錄不設判定值；非互接特性依 ISO 80369-1:2018 Annex B，見 Clause 4.1）。 | ISO 80369-7:2021 Annex D | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 Annex E | 1 | 不適用（本附錄不設判定值；性能要求見 ISO 80369-7 Clause 6）。 | ISO 80369-7:2021 Annex E | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 Annex F | 1 | 不適用（本附錄為設計要求摘要；符合性依 Clause 4、5、6 判定）。 | ISO 80369-7:2021 Annex F | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 Annex G | 1 | 不適用（本附錄為設計評估摘要，不設判定值）。 | ISO 80369-7:2021 Annex G | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 Annex H | 1 | 不適用（本附錄為對照表，不設判定值）。 | ISO 80369-7:2021 Annex H | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 Annex I | 1 | 不適用（本附錄為對照表，不設判定值）。 | ISO 80369-7:2021 Annex I | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 Annex J | 1 | 不適用（術語索引，不設判定值）。 | ISO 80369-7:2021 Annex J | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-7:2021 6.1 | 1 | 【6.1.3 正壓水壓滴落法（程序：ISO 80369-20 Annex C）】於 300 kPa–330 kPa 水壓持壓 30–35 秒，無足以形成落滴之水洩漏（目視檢查依 ISO 80369-20 C.4 f)）。 | ISO 80369-7:2021 6.1.3 / ISO 80369-20:2024 C.4 f) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 6.1 | 2 | 【6.1.2 正壓氣壓壓降法（程序：ISO 80369-20 Annex B）】於 300 kPa–330 kPa 氣壓持壓 15–20 秒，壓力衰減量換算之極限洩漏率必須 ≤ 0.005 Pa·m³/s。 | ISO 80369-7:2021 6.1.2 | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 6.1 | 3 | 兩法皆可採用更高的施加壓力（6.1.2、6.1.3）；以任一方法評估並符合即滿足 6.1.1。壓力、持壓時間與判定值由 ISO 80369-7 6.1.2 / 6.1.3 條文規定（非 ISO 80369-20 附錄）。 | ISO 80369-7:2021 6.1.1 / 6.1.2 / 6.1.3 | 資訊性 / 註記 | TC-CS-SOURCE（來源存在） |
| ISO 80369-7:2021 6.2 | 1 | 於 80.0–88.0 kPa 負壓持壓 15–20 秒，洩漏率不超過 0.005 Pa·m³/s（程序：ISO 80369-20 Annex D）。 | ISO 80369-7:2021 6.2 | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 6.2 | 2 | 可採用更高的負壓；壓力、持壓時間與判定值由 ISO 80369-7 6.2 條文規定（非 ISO 80369-20 附錄）。ISO 80369-7:2021 未引用 ISO 80369-20 Annex K。 | ISO 80369-7:2021 6.2 / ISO 80369-20:2024 Annex K | 資訊性 / 註記 | TC-CS-SOURCE（來源存在） |
| ISO 80369-7:2021 6.3 | 1 | 【法定允收標準】靜置至少 48 小時後，必須符合條文 6.1.1 正壓流體洩漏要求（6.1.2 洩漏率 ≤ 0.005 Pa·m³/s，或 6.1.3 無足以形成落滴之水洩漏）。 | ISO 80369-7:2021 6.3 / 6.1.1 / 6.1.2 / 6.1.3 / ISO 80369-20:2024 E.4 b) / E.5 h) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 6.4 | 1 | 【滑動型接頭 (Slip)】在 23 N 至 25 N 軸向拉力下維持 10–15 秒，接頭與參考夾具不得脫開分離。 | ISO 80369-7:2021 6.4 a) / Figure C.2 / Figure C.5 | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 6.4 | 2 | 【鎖定型接頭 (Lock)】在 32 N 至 35 N 軸向拉力下維持 10–15 秒，接頭與參考夾具不得脫開分離。 | ISO 80369-7:2021 6.4 b) / Figure C.3 / Figure C.6 | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 6.5 | 1 | 鎖定型接頭 (Luer lock)：在 0.018~0.020 N·m 旋鬆扭矩下保持 10~15 秒，接頭未完全分離（ISO 80369-7 6.5；ISO 80369-20 G.4 d）。 | ISO 80369-7:2021 6.5 / ISO 80369-20:2024 G.4 d) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 6.6 | 1 | 鎖定型接頭 (Luer lock)：在 0.15–0.17 N·m 下維持 5–10 秒，參考接頭之螺紋或耳翼不得完全越過受測接頭之螺紋或耳翼（不滑牙）（ISO 80369-7 6.6；ISO 80369-20 H.4 d）。 | ISO 80369-7:2021 6.6 / Figure C.3 / Figure C.6 / ISO 80369-20:2024 H.4 d) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-7:2021 6.6 | 2 | 另依 ISO 80369-20:2024 H.4 d) 確認接頭無歪斜 (No cocking)、維持軸向對正（ISO 80369-7:2021 6.6 本身未寫此項）。 | ISO 80369-7:2021 6.6 / ISO 80369-20:2024 H.4 d) / H.5 l) | 資訊性 / 註記 | TC-CS-SOURCE（來源存在） |
| ISO 80369-20:2024 Clause 1 | 1 | 不適用（本條為範疇說明，不設判定值；判定值由應用標準規定，如 ISO 80369-7 Clause 6）。 | ISO 80369-20:2024 Clause 1 | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-20:2024 Clause 2 | 1 | 不適用（本條僅列引用文件，不設判定值；儀器精度要求見各附錄 X.3，如 B.3.5、B.3.6）。 | ISO 80369-20:2024 Clause 2 / B.3.5 / B.3.6 | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-20:2024 Clause 3 | 1 | 不適用（本條為術語與定義，不設判定值）。 | ISO 80369-20:2024 Clause 3 | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-20:2024 Clause 4 | 1 | 預處理與環境條件依各附錄 X.2 執行並於試驗報告記載（非吸濕性材料可免預處理）。 | ISO 80369-20:2024 B.2.1 / B.2.2 / B.5 e) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex A | 1 | 不適用（本附錄不設判定值；判定值由應用標準如 ISO 80369-7 Clause 6 規定）。 | ISO 80369-20:2024 Annex A | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-20:2024 Annex B | 1 | 本附錄之判定：壓力變化絕對值不超過應用標準規定值（B.4 g）。 | ISO 80369-20:2024 B.4 g) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex B | 2 | ISO 80369-7:2021 6.1.2 之判定值為洩漏率 ≤ 0.005 Pa·m³/s（引用 ISO 80369-20:2015），未規定 2024 版所需之壓力變化門檻與測試容積；A.2.4 指出洩漏率公式僅適用於特定條件，報告應明載採用之判定依據。 | ISO 80369-7:2021 6.1.2 / ISO 80369-20:2024 A.2.4 / B.5 h) | 資訊性 / 註記 | TC-CS-SOURCE（來源存在） |
| ISO 80369-20:2024 Annex C | 1 | 測試期間無足以形成落滴之水洩漏（ISO 80369-7 6.1.3；C.4 f）。 | ISO 80369-7:2021 6.1.3 / ISO 80369-20:2024 C.4 f) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex D | 1 | 本附錄之判定：壓力變化絕對值不超過應用標準規定值（D.4 g）。 | ISO 80369-20:2024 D.4 g) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex D | 2 | ISO 80369-7:2021 6.2 之判定值為洩漏 ≤ 0.005 Pa·m³/s（引用 ISO 80369-20:2015），未規定 2024 版所需之壓力變化門檻與測試容積；報告應明載採用之判定依據。 | ISO 80369-7:2021 6.2 / ISO 80369-20:2024 D.5 g) | 資訊性 / 註記 | TC-CS-SOURCE（來源存在） |
| ISO 80369-20:2024 Annex E | 1 | 【法定允收標準】靜置至少 48 小時後，通過應用標準指定之洩漏測試（ISO 80369-7 6.3：符合 6.1.1）。 | ISO 80369-7:2021 6.3 / 6.1.1 / ISO 80369-20:2024 E.4 b) / E.4 c) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex E | 2 | 【試驗報告記載，非判定值】依 E.5 h) 記錄觀察到之任何異常特徵，並依 E.5 i)、l) 揭露所用洩漏測試方法與結果；判定以洩漏測試結果為準。 | ISO 80369-20:2024 E.5 h) / E.5 i) / E.5 l) | 報告記載項（非判定值） | TC-CS-REPORT（畫面標示非判定值） |
| ISO 80369-20:2024 Annex F | 1 | 在應用標準規定之拉力與測試期間內，密封介面未完全脫離（F.4 c；ISO 80369-7 6.4：鎖定型 32~35 N、滑動型 23~25 N，10~15 秒）。 | ISO 80369-7:2021 6.4 / ISO 80369-20:2024 F.4 c) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex G | 1 | 接頭未完全分離（G.4 d；ISO 80369-7 6.5：0.018~0.020 N·m 下 10~15 秒）。 | ISO 80369-7:2021 6.5 / ISO 80369-20:2024 G.4 d) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex H | 1 | 參考接頭之螺紋或耳翼未完全越過受測接頭之螺紋或耳翼（不滑牙）（H.4 d；ISO 80369-7 6.6）。 | ISO 80369-7:2021 6.6 / ISO 80369-20:2024 H.4 d) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex H | 2 | 接頭無歪斜 (No cocking)，維持軸向對正（H.4 d、H.5 l）。 | ISO 80369-20:2024 H.4 d) / H.5 l) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex I | 1 | 峰值拆卸扭矩未超過應用標準規定之上限值（ISO 80369-7:2021 未規定此上限）。 | ISO 80369-20:2024 I.4 d) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex J | 1 | 統計容許限 (UTL/LTL) 符合應用標準（如 ISO 80369-7 Clause 6）規定之判定值（Annex J 為資訊性附錄，供選擇做變量測試者使用）。 | ISO 80369-20:2024 J.2 | 資訊性 / 註記 | TC-CS-SOURCE（來源存在） |
| ISO 80369-20:2024 Annex K | 1 | 測試期間無連續產生的氣泡流，且初始氣泡流須停止（判定期間與負壓由應用標準規定）。 | ISO 80369-20:2024 K.4 f) | 標準要求 | TC-CS-CITE（條次與來源一致） |
| ISO 80369-20:2024 Annex L | 1 | 不適用（本附錄不設判定值）。 | ISO 80369-20:2024 Annex L | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-20:2024 Annex M | 1 | 不適用（本附錄不設判定值）。 | ISO 80369-20:2024 Annex M | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
| ISO 80369-20:2024 B.4–I.4, K.4 | 1 | 不適用（ISO 80369-20 無通用判定值）；各測試之預裝配依其 X.4 之裝配步驟執行（C、E、F、G、H、I 為 a)；B、D、K 為 b)），判定依各附錄與應用標準。 | ISO 80369-20:2024 B.4–I.4, K.4 | 不適用（不設判定值） | TC-CS-NA（畫面標示不適用） |
