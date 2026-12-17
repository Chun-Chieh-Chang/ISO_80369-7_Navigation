/**
 * Writes docs/validation/ui-dead-keys.json: the i18n label keys no active component uses any more.
 *   node scripts/build-dead-keys.cjs <dead-keys-input.json>
 * Input: [{ key, zh, en }]. Each key is re-checked here: no file under src (apart from the
 * translations, tests and the two components the workspace replaced) may reference it.
 */
const fs = require('fs');
const path = require('path');

const REASONS = [
  [/^nav\./, 'Page-tab label of the retired five-page layout; the workspace opens every screen from one list.'],
  [/^explorer\.(title|subtitle|badge|topicDetailBadge|topicListTitle|topicListSub)$/, 'Heading of the retired Topic Explorer page; the workspace list and topic screen do that job.'],
  [/^explorer\.(copySummary|copied)$/, 'Copy button of the retired Topic Explorer page; the clause drawer keeps its own copy button.'],
  [/^explorer\.(auditFocus|engineeringRisk|keyParamsTitle)$/, 'Section heading of the retired Topic Explorer page; the same records are shown with the drawer headings.'],
  [/^explorer\.(standardPreAssemblyNotice|preAssemblyPhase1|testLoadPhase2)$/, 'Pre-assembly wording of the retired Topic Explorer page; the H.4 a) values (0.08–0.12 N·m, 26.5–27.5 N, 5–6 s) are shown by the topic data.'],
  [/^explorer\.overloadAlert$/, 'Says no pre-assembly is needed before breaking torque, which contradicts ISO 80369-20 H.4 a); the ISO text does not contain it.'],
  [/^visualMap\./, 'Row label of the retired Visual Map page; the values are shown by the topic key parameters.'],
  [/^dvp\.check/, 'Column heading of a DVP checklist table no screen has.'],
  [/^connectors\.col/, 'Column heading of a fixture table no screen has.'],
  [/^figureTier\./, 'Badge of the retired figure page.'],
  [/^app\.subtitle$/, 'Subtitle of the retired header.']
];

const [inputPath] = process.argv.slice(2);
const keys = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
const files = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p);
  else if (/\.(ts|tsx)$/.test(e.name)) files.push(p);
});
walk('src');
const live = files.filter(f => !/translations\.ts$|\.test\.ts$|Header\.tsx$|TopicClauseExplorer\.tsx$/.test(f) || /WorkspaceHeader/.test(f));
const source = live.map(f => fs.readFileSync(f, 'utf8')).join('\n');

const out = keys.map(({ key, zh, en }) => {
  const [group, leaf] = key.split('.');
  if (new RegExp(`\\b${group}\\.${leaf}\\b`).test(source)) throw new Error(`${key} is still referenced by an active component`);
  const reason = REASONS.find(([re]) => re.test(key));
  if (!reason) throw new Error(`no reason for ${key}`);
  return { key, zh, en, reason: reason[1] };
});
fs.writeFileSync('docs/validation/ui-dead-keys.json', JSON.stringify(out, null, 2) + '\n');
console.log('dead keys:', out.length);
