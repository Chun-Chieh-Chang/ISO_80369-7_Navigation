# 03 追溯矩陣 (Traceability Matrix)

> 本檔由 `src/utils/traceability.ts` 自動產生，請勿手動編輯。
> 更新：`UPDATE_TRACEABILITY=1 npx vitest run src/utils/traceability.test.ts`；資料變更而未更新本檔時，測試 TC-TM-SYNC 會失敗。

- 工具版本：v8.45.0
- 資料核對日：2026-12-15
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
