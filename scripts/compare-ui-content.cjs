/**
 * Compare a new UI crawl against the frozen UI baseline.
 * Every text segment the baseline could reach, in each language, must still be reachable.
 *
 *   node scripts/compare-ui-content.cjs <baseline.json> <new-crawl.json> [retired-labels.json]
 *
 * retired-labels.json lists navigation and filter labels removed on purpose, each with a
 * reason: { "<lang>": [ { "text": "...", "reason": "..." } ] }. Only controls belong there,
 * never content. Listed segments are reported separately and do not count as lost.
 *
 * Exit code 0: nothing lost. Exit code 1: segments lost (listed). Exit code 2: bad input.
 */
const fs = require('fs');

const [basePath, nextPath, retiredPath] = process.argv.slice(2);
if (!basePath || !nextPath) {
  console.error('usage: node scripts/compare-ui-content.cjs <baseline.json> <new-crawl.json>');
  process.exit(2);
}

const load = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const base = load(basePath);
const next = load(nextPath);
const retired = retiredPath ? load(retiredPath) : {};

// A segment counts as kept when the new UI shows it as a segment or inside a longer one
// (restructuring often merges two text nodes into one).
let lost = 0;
for (const [lang, { texts }] of Object.entries(base.languages)) {
  const now = next.languages[lang];
  if (!now) {
    console.log(`[${lang}] language missing from the new crawl`);
    lost += texts.length;
    continue;
  }
  const exact = new Set(now.texts);
  const corpus = now.texts.join('\n');
  const allowed = new Set((retired[lang] || []).map(r => r.text));
  const gone = texts.filter(t => !exact.has(t) && !corpus.includes(t));
  const missing = gone.filter(t => !allowed.has(t));
  const retiredHit = gone.length - missing.length;
  const stale = [...allowed].filter(t => !gone.includes(t));
  lost += missing.length;
  console.log(`[${lang}] baseline ${texts.length}, new ${now.texts.length}, lost ${missing.length}, retired labels ${retiredHit}`);
  for (const t of stale) console.log(`  (retired entry no longer needed: ${t})`);
  for (const t of missing) console.log(`  - ${t.length > 140 ? t.slice(0, 140) + '…' : t}`);
}

process.exit(lost ? 1 : 0);
