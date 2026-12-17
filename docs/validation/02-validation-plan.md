# 02 確效計畫 (Software Validation Plan)

| 項目 | 內容 |
|---|---|
| 依據 | ISO 13485:2016 4.1.6（品質管理系統所用電腦軟體之確效）；方法參考 ISO/TR 80002-2:2017 |
| 預期用途 | 參考工具，見 [01 預期用途聲明](01-intended-use.md) |
| 文件狀態 | 草稿，待品保主管審核核准 |

## 1. 風險評估

| 失效模式 | 可能後果 | 既有控制 | 殘餘風險 |
|---|---|---|---|
| F1 顯示之數值與原文不符 | 測試條件錯誤，可能漏判不合格 | 金值比對測試（TC-QS-GOLDEN）、來源標示、免責聲明「以原文為準」 | 低 |
| F2 顯示原文未規定之數值卻未標示 | 將工程慣例誤當標準要求 | 來源類別標示（TC-QS-SOURCE / TC-QS-NOTSPEC）、禁用字串掃描 | 低 |
| F3 條文或附錄遺漏 | 驗證計畫漏列項目 | 兩份標準之條文/附錄涵蓋測試、卡片可達性測試 | 低 |
| F4 參考接頭或預裝配程序錯誤 | 使用錯誤夾具或程序 | Annex C 與 X.4 相關測試 | 低 |
| F5 英文版內容缺漏或失真 | 海外據點誤解要求 | 英文無殘留中文、數字保留測試（TC-QS-EN） | 低 |
| F6 輸出物無法追溯版本 | 無法判斷依據之版本 | 版本與免責聲明測試、畫面與匯出標示 | 低 |

結論：因預期用途為參考工具且使用者須回查原文，整體風險為**低**；確效以自動化測試涵蓋上述失效模式，並於每次發版重跑。

## 2. 使用者需求與驗證對應 (URS → Test)

| 需求編號 | 需求 | 驗證方式（測試檔 · describe 區塊） |
|---|---|---|
| URS-01 | ISO 80369-7 Clause 1~6、Annex A~J 與 ISO 80369-20 Clause 1~4、Annex A~M 皆有卡片且可開啟 | `isoConformance.test.ts` · ISO 80369-7:2021 coverage / ISO 80369-20:2024 annex coverage A - M / Every clause record is reachable |
| URS-02 | 顯示之定量數值與原文一致 | `traceability.test.ts` · TC-QS-GOLDEN；`isoConformance.test.ts` · Clause 6 quantitative requirements / Annex B - H cards carry the values |
| URS-03 | 每個定量數值標示來源條次與類別 | `quantitativeSources.test.ts` · TC-QS-SOURCE、TC-QS-NOTSPEC；`traceability.test.ts` · TC-TM-SYNC |
| URS-04 | 不出現原文未規定之自創數值 | `isoConformance.test.ts` · No source text misstates ISO 80369-20 annexes（禁用字串掃描） |
| URS-05 | 參考接頭對應正確 | `isoConformance.test.ts` · Annex C reference connector identities / Reference connector resolution / Topic cards list the same reference connectors |
| URS-06 | 預裝配程序依接頭型式正確呈現 | `isoConformance.test.ts` · X.4 pre-assembly differs by connector style / No surface presents the lock-only pre-assembly as universal |
| URS-07 | 英文內容完整、無殘留中文、數字不遺失 | `quantitativeSources.test.ts` · TC-QS-EN；`isoConformance.test.ts` · English text of annexes D - J |
| URS-08 | 畫面與匯出顯示免責聲明、工具版本、標準版次、資料核對日 | `appMeta.test.ts` · Release identity and intended-use disclaimer；發版時瀏覽器檢核（見 §4） |
| URS-09 | 對照表各列可開啟正確之詳細規格 | `isoConformance.test.ts` · Comparison matrix -> detail drawer bridge |
| URS-10 | 所有文字不小於 13px | `readability.test.ts` · TC-UI-13PX |
| URS-11 | 介面改版不遺失任何內容單元或工程事實，且不可達內容只減不增 | `contentInventory.test.ts` · TC-QS-CONTENT、TC-QS-REACH；介面爬取比對 `scripts/compare-ui-content.cjs`（見 `05-content-baseline.md`） |
| URS-12 | 每條法定允收標準判據標示來源條次與類別，畫面顯示，且不得有原文未規定之泛稱判據 | `criterionSources.test.ts` · TC-CS-SOURCE、TC-CS-REF、TC-CS-NA、TC-CS-REPORT、TC-CS-CITE；`traceability.test.ts` · TC-TM-SYNC（判據區段） |

## 3. 允收標準

1. `npx tsc --noEmit`：0 errors。
2. `npx vitest run`：全部通過，0 失敗、0 跳過。
3. `npx vite build`：成功。
4. 追溯矩陣與資料同步（TC-TM-SYNC 通過）。
5. 發版瀏覽器檢核（§4）全部符合，Console 0 錯誤。

## 4. 發版檢核（每次發版執行並記錄於確效報告）

1. 中、英文各開啟一張 ISO 80369-7 條文卡與一張 ISO 80369-20 附錄卡，確認數值旁顯示來源與類別。
2. 確認頁尾、詳細規格抽屜、DVP 頁面顯示免責聲明與版本。
3. 匯出條文對照與 DVP 兩份 Excel，確認每個工作表底部有免責聲明與版本。
4. 電腦版與手機版（375 px）各檢視一次，無跑版。

## 5. 變更管制

1. 任何數值變更須先回查原文條次，同步更新 `src/data/quantitativeSources.ts` 與 `src/utils/traceability.test.ts` 之金值表。
2. 重新產生追溯矩陣：`UPDATE_TRACEABILITY=1 npx vitest run src/utils/traceability.test.ts`。
3. 更新 `src/data/appMeta.ts` 之 `DATA_VERIFIED_ON`（若重新核對原文）、版本號、CHANGELOG 與 DEV_LOG。
4. 依 §3、§4 執行並更新 [04 確效報告](04-validation-report.md)。

## 6. 範圍外

- 版權與授權（公開網站重現標準內容之適法性）：待法務評估，非本確效範圍。
- ISO 80369-1:2018 內容：原文未收錄。
