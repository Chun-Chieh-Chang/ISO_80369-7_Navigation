/**
 * Build docs/validation/ui-retired-labels.json: the labels the single-entry workspace
 * removed on purpose. Each entry is checked here, not just listed:
 *
 *   navigation  Hub, sub-tab, section, filter and search-box labels of the old five
 *               pages. Listed by hand below; the workspace replaces them with one list.
 *   control     Expand / collapse / close controls whose content is now always shown.
 *   composite   Captions built from a figure title plus a page-specific prefix. Kept only
 *               when the title part is still on screen in the new crawl.
 *   language    Chinese text the old English pages showed untranslated. Kept only when
 *               the same text is still on screen in the new Chinese crawl.
 *   fragment    English the old fallback left after stripping the Chinese out of a sentence
 *               ("Standard。", "Torque。"): no letters worth reading, full-width punctuation or
 *               empty brackets. The full English sentence replaces it (checked by
 *               src/utils/englishCoverage.test.ts).
 *   reworded    The same fact under new English wording; kept only when the new wording is
 *               on screen.
 *
 *   node scripts/build-retired-labels.cjs <baseline.json> <new-crawl.json>
 */
const fs = require('fs');

const [basePath, nextPath] = process.argv.slice(2);
const base = JSON.parse(fs.readFileSync(basePath, 'utf8'));
const next = JSON.parse(fs.readFileSync(nextPath, 'utf8'));

const NAVIGATION = {
  zh: [
    '⚖️ 條文橫向對照', '📋 主題條文導覽', '📐 Annex B CAD圖', '📐 夾具庫與力學檢驗', '📘 80369-7 規格圖',
    '📘 規範探索中心', '🔧 Annex C 金屬夾具', '🔬 80369-20 機台圖', '🕸️ 知識關聯圖譜', '🛠️ 驗證工程工作台',
    '💧 洩漏與氣密', '⚡ 機械強度', '🛡️ 耐久損壞', '📐 尺寸與夾具', '🔧 治具配件', '📘 通用與預裝配',
    '夾具登記', '通用安全',
    '全部條文 All', '全部主題 All', '全部圖號 All', '篩選:', '切換主題:',
    '搜尋矩陣條文...', '搜尋關鍵字 (例: 300kPa, 6.6, C.3, 滑牙, 龜裂)...',
    '主題對照庫', '規範附件導航庫', '規範附件圖表導航樹',
    '最壞情況極限考驗原理說明:', '規範幾何特徵與量測 Callouts'
  ],
  en: [
    '⚖️ Clause Matrix', '📋 Clause Guide', '📐 Annex B CAD', '📐 Fixture Inspector', '📘 80369-7 Drawings',
    '📘 Standards Explorer', '🔧 Annex C Metal Fixtures', '🔬 80369-20 Diagrams', '🕸️ Knowledge Graph',
    '🛠️ Engineering Workbench',
    '💧 Leakage & Sealing', '⚡ Mechanical Strength', '🛡️ Durability & Cracking', '📐 Dimensions & Fixtures',
    '🔧 Reference Fixtures', '📘 General & Pre-assembly',
    'Mechanical Strength', 'Durability & Environment', 'Geometry & Dimensions', 'Fixtures & Gauges',
    'All Clauses', 'All Topics', 'All Drawings', 'Filter:', 'Select Topic:',
    'Search matrix clauses...', 'Search keywords (e.g., 300kPa, 6.6, C.3, override, cracking)...',
    'Topic Database', 'Annex Standard Tree', 'Standard Annex Figures Navigator',
    'Worst-Case Mechanical Challenge Rationale:', 'Geometric Features & Measurement Callouts'
  ]
};
const NAVIGATION_REASON =
  'Navigation or filter label of the old five pages; the workspace list, its six categories and its one search box replace it.';

const CONTROL = /^(另有 \d+ 項參數未顯示，點此展開全部 \d+ 項|收合參數|\d+ more parameters? not shown — show all \d+|Show fewer parameters|Close drawer)$/;
const CONTROL_REASON = 'Expand, collapse or close control; the workspace shows that content in full, so the control is gone.';

const CJK = /[㐀-鿿]/;
const FRAGMENT = /[。，；]|\(\s*\)|\s\)|\(\s+/;
const REWORDED = { '0.018 ~ 0.020 N·m (Hold 10~15 s)': '0.018 – 0.020 N·m (hold 10–15 s)' };

const out = {};
const problems = [];
for (const lang of Object.keys(base.languages)) {
  const now = next.languages[lang].texts;
  const exact = new Set(now);
  const corpus = now.join('\n');
  const zhCorpus = next.languages.zh.texts.join('\n');
  const gone = base.languages[lang].texts.filter(t => !exact.has(t) && !corpus.includes(t));
  out[lang] = [];
  for (const text of gone) {
    if (NAVIGATION[lang].includes(text)) {
      out[lang].push({ text, kind: 'navigation', reason: NAVIGATION_REASON });
    } else if (CONTROL.test(text)) {
      out[lang].push({ text, kind: 'control', reason: CONTROL_REASON });
    } else if (text.startsWith('Current Figure: ')) {
      // "Current Figure: <standard> <title>": the title must still be on screen.
      const title = text.slice('Current Figure: '.length).replace(/^ISO 80369-\d+(:\d{4})? /, '');
      if (corpus.includes(title)) {
        out[lang].push({ text, kind: 'composite', reason: `Caption prefix of the old figure page; the figure title "${title}" is still shown.` });
      } else problems.push(`[${lang}] composite title not found: ${text}`);
    } else if (lang === 'en' && !CJK.test(text) && FRAGMENT.test(text)) {
      out[lang].push({ text, kind: 'fragment', reason: 'Fragment of a sentence whose Chinese the old fallback stripped out; the English page now shows the full English sentence.' });
    } else if (lang === 'en' && REWORDED[text]) {
      if (corpus.includes(REWORDED[text])) {
        out[lang].push({ text, kind: 'reworded', reason: `Same value, now worded "${REWORDED[text]}".` });
      } else problems.push(`[en] reworded text not found: ${REWORDED[text]}`);
    } else if (lang === 'en' && CJK.test(text)) {
      if (zhCorpus.includes(text)) {
        out[lang].push({ text, kind: 'language', reason: 'Chinese text the old English page showed untranslated; it is still shown in Chinese, and the English page now shows the translation.' });
      } else problems.push(`[en] untranslated text not found in Chinese crawl: ${text}`);
    } else {
      problems.push(`[${lang}] not retired, still lost: ${text}`);
    }
  }
}

for (const lang of Object.keys(NAVIGATION)) {
  for (const label of NAVIGATION[lang]) {
    if (!out[lang].some(e => e.text === label)) console.log(`(navigation label still on screen, not needed: [${lang}] ${label})`);
  }
}

fs.writeFileSync('docs/validation/ui-retired-labels.json', JSON.stringify(out, null, 2) + '\n');
const count = l => out[l].reduce((m, e) => ({ ...m, [e.kind]: (m[e.kind] || 0) + 1 }), {});
console.log('retired:', JSON.stringify({ zh: count('zh'), en: count('en') }));
problems.forEach(p => console.log(p));
process.exit(problems.length ? 1 : 0);
