/**
 * Writes docs/validation/ui-orphan-mirrors.json: English mirror entries (i18nHelpers) that
 * translate nothing any screen can show.
 *   node scripts/build-orphan-mirrors.cjs <mirrors-input.json>
 * Input: [{ id, text }] — the i18n-mirror units still unreachable. Each is re-checked here:
 *   terms.<zh>     the full Chinese string appears as no quoted literal in any active source file,
 *                  (lines that branch on isEn or carry their own xxxEn field translate inline and do not count), so the
 *                  dictionary lookup (exact match) can never fire.
 *   figures.<n.m>  the figure's own record already carries descriptionEn and has no worstCaseReasonZh,
 *                  so the mirror is never the text shown (and its worst-case line has no Chinese to translate).
 */
const fs = require('fs');
const path = require('path');

const files = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p);
  else if (/\.(ts|tsx)$/.test(e.name)) files.push(p);
});
walk('src');
const live = files.filter(f => !/translations\.ts$|i18nHelpers\.ts$|\.test\.ts$|Header\.tsx$|TopicClauseExplorer\.tsx$/.test(f) || /WorkspaceHeader/.test(f));
const source = live.map(f => fs.readFileSync(f, 'utf8')).join('\n');
// A literal on a line that branches on isEn, or sits beside its own xxxEn field, is translated inline, never by the dictionary.
const dictionaryLines = source.split('\n').filter(l => !/\bisEn\b|\bisEnglish\b|\b\w+En:/.test(l)).join('\n');
const figures = fs.readFileSync('src/data/isoTopicsData.ts', 'utf8');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const out = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).map(({ id, text }) => {
  const [map, ...rest] = id.split('.');
  const key = rest.join('.');
  if (map === 'terms') {
    if (new RegExp(`['"\`]${esc(key)}['"\`]`).test(dictionaryLines)) throw new Error(`${id}: the exact string is still a literal in an active file`);
    return { id, text, reason: 'Dictionary entry for a Chinese string no active file contains as a whole; the exact-match lookup can never fire.' };
  }
  if (map === 'figures') {
    const tag = `ISO7-FIG-${key.replace('.', '')}`;
    const start = figures.indexOf(`id: '${tag}'`);
    if (start < 0) throw new Error(`${id}: no figure ${tag}`);
    const next = figures.indexOf("id: 'ISO7-FIG-", start + 10);
    const block = figures.slice(start, next < 0 ? undefined : next);
    if (!/descriptionEn:/.test(block)) throw new Error(`${id}: the figure has no descriptionEn of its own`);
    if (/worstCaseReasonZh:/.test(block)) throw new Error(`${id}: the figure has a worst-case reason to translate`);
    return { id, text, reason: 'Superseded: the figure record carries its own English description and has no worst-case line; this text adds claims (e.g. use cases) the ISO text does not contain.' };
  }
  throw new Error(`unknown mirror map in ${id}`);
});
fs.writeFileSync('docs/validation/ui-orphan-mirrors.json', JSON.stringify(out, null, 2) + '\n');
console.log('orphan mirrors:', out.length);
