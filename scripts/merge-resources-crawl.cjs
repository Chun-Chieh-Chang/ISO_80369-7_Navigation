/**
 * Merge a resources crawl (scripts/ui-resources-crawl.js) into a UI crawl file.
 *   node scripts/merge-resources-crawl.cjs <crawl.json> <resources.json>
 * Writes languages.resources; the zh/en crawls are untouched.
 */
const fs = require('fs');
const [crawlPath, resPath] = process.argv.slice(2);
if (!crawlPath || !resPath) {
  console.error('usage: node scripts/merge-resources-crawl.cjs <crawl.json> <resources.json>');
  process.exit(2);
}
const crawl = JSON.parse(fs.readFileSync(crawlPath, 'utf8'));
crawl.languages.resources = JSON.parse(fs.readFileSync(resPath, 'utf8'));
fs.writeFileSync(crawlPath, JSON.stringify(crawl, null, 2) + '\n');
console.log('resources:', crawl.languages.resources.texts.length, 'segments;', JSON.stringify(crawl.languages.resources.views));
