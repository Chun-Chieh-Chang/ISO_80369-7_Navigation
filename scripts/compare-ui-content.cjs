/**
 * Compare a new UI crawl against the frozen UI baseline.
 * Every text segment the baseline could reach, in each language, must still be reachable.
 *
 *   node scripts/compare-ui-content.cjs docs/validation/ui-content-baseline.json <new-crawl.json>
 *
 * Exit code 0: nothing lost. Exit code 1: segments lost (listed). Exit code 2: bad input.
 */
const fs = require('fs');

const [basePath, nextPath] = process.argv.slice(2);
if (!basePath || !nextPath) {
  console.error('usage: node scripts/compare-ui-content.cjs <baseline.json> <new-crawl.json>');
  process.exit(2);
}

const load = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const base = load(basePath);
const next = load(nextPath);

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
  const missing = texts.filter(t => !exact.has(t) && !corpus.includes(t));
  lost += missing.length;
  console.log(`[${lang}] baseline ${texts.length}, new ${now.texts.length}, lost ${missing.length}`);
  for (const t of missing) console.log(`  - ${t.length > 140 ? t.slice(0, 140) + '…' : t}`);
}

process.exit(lost ? 1 : 0);
