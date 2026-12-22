/**
 * Tests for updateStatistics.js.  Run them with `yarn test:scripts`.
 * @author Andrew Jarombek
 * @since 12/22/2026
 */

const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { test } = require('node:test');

const { parseCsv, readSheet, computeStatistics, updateStatistics } = require('./updateStatistics');

const CSV = `,Lines of Code Written in Language,,,,,↔,↑1
,Language,2024,2025,2026,Total,,
1,Python,"1,500",200,700,"2,400",,
2,Go,0,600,500,"1,100",,
3,Cypher,0,0,900,900,,
,,,,,,,
,Code Written Totals,,,,,,
,Filter,2024,2025,2026,Total,,
,Total,"1,500",800,"2,100","4,400",,
`;

const script = (name, lines, ranks) => `/**
 * Code written statistics for ${name}.
 * @author Andrew Jarombek
 * @since 9/15/2019
 */

db.statistics.insertOne({
    name: "${name}",
    first_year: 2024,
    color: "#3872a5",
    lines: [
${lines.map((value, i) => `        /* ${2024 + i} */ ${value},`).join('\n')}
    ],
    rank: [
${ranks.map((value, i) => `        /* ${2024 + i} */ ${value},`).join('\n')}
    ]
});
`;

const database = () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'statistics-'));
  fs.mkdirSync(path.join(dir, 'stats'));
  fs.writeFileSync(path.join(dir, 'stats', 'Python.js'), script('Python', [1500, 200, 600], [1, 2, 2]));
  fs.writeFileSync(
    path.join(dir, 'stats', 'meta.js'),
    "db.statisticsMeta.insertOne({\n    updated: new Date('2026-12-01T12:00:00')\n});\n",
  );
  fs.writeFileSync(
    path.join(dir, 'loadScripts.js'),
    "// Language Statistics\nload('./stats/Python.js');\n\nload('./stats/meta.js');\n",
  );
  return dir;
};

const read = (dir, file) => fs.readFileSync(path.join(dir, file), 'utf8');

test('parses quoted fields with commas', () => {
  assert.deepEqual(parseCsv('a,"1,500","say ""hi"""\r\nb,2,3\n'), [
    ['a', '1,500', 'say "hi"'],
    ['b', '2', '3'],
  ]);
});

test('ranks languages against every language in the sheet', () => {
  const statistics = computeStatistics(readSheet(parseCsv(CSV)));

  assert.deepEqual(
    statistics.map(({ name }) => name),
    ['Python', 'Go'],
    'Cypher has fewer than 1,000 lines',
  );
  assert.deepEqual(statistics[0], { name: 'Python', first_year: 2024, lines: [1500, 200, 700], rank: [1, 2, 2] });
  assert.deepEqual(statistics[1], { name: 'Go', first_year: 2025, lines: [null, 600, 500], rank: [null, 1, 3] });
});

test('renames languages the website spells differently', () => {
  const csv = ',Language,2026,Total\n1,Go.mod,1000,1000\n2,PL/SQL,1000,1000\n';
  assert.deepEqual(
    computeStatistics(readSheet(parseCsv(csv))).map(({ name }) => name),
    ['Gomod', 'PLSQL'],
  );
});

test('updates existing scripts and adds new ones', () => {
  const dir = database();
  const summary = updateStatistics(CSV, { databaseDir: dir, today: new Date('2026-12-27T12:00:00Z') });

  assert.deepEqual(summary, { updated: ['Python'], added: ['Go'], belowMinimum: [] });

  const python = read(dir, 'stats/Python.js');
  assert.match(python, /\/\* 2026 \*\/ 700,/);
  assert.match(python, /@since 9\/15\/2019/, 'the header is kept');

  const go = read(dir, 'stats/Go.js');
  assert.match(go, /first_year: 2025,/);
  assert.match(go, /lines: \[\n {8}\/\* 2024 \*\/ null,\n {8}\/\* 2025 \*\/ 600,/);
  assert.match(go, /@since 12\/27\/2026/);

  assert.equal(
    read(dir, 'loadScripts.js'),
    "// Language Statistics\nload('./stats/Go.js');\nload('./stats/Python.js');\n\nload('./stats/meta.js');\n",
  );
  assert.match(read(dir, 'stats/meta.js'), /new Date\('2026-12-27T12:00:00'\)/);
});

test('adds a new year to every array', () => {
  const dir = database();
  const csv = ',Language,2024,2025,2026,2027,Total\n1,Python,1500,200,600,30,2330\n';
  updateStatistics(csv, { databaseDir: dir, today: new Date('2027-01-03T12:00:00Z') });

  const python = read(dir, 'stats/Python.js');
  assert.match(python, /lines: \[[^\]]*\/\* 2027 \*\/ 30,\n {4}\]/);
  assert.match(python, /rank: \[[^\]]*\/\* 2027 \*\/ 1,\n {4}\]/);
});

test('changes nothing when the scripts are up to date', () => {
  const dir = database();
  const csv = ',Language,2024,2025,2026,Total\n1,Python,1500,200,600,2300\n2,Go,1000,300,700,2000\n';
  const before = read(dir, 'stats/meta.js');

  fs.writeFileSync(path.join(dir, 'stats', 'Go.js'), script('Go', [1000, 300, 700], [2, 1, 1]));

  assert.deepEqual(updateStatistics(csv, { databaseDir: dir }), { updated: [], added: [], belowMinimum: [] });
  assert.equal(read(dir, 'stats/meta.js'), before);
});

test('reports languages that fell below the minimum', () => {
  const dir = database();
  const csv = ',Language,2024,2025,2026,Total\n1,Python,500,200,100,800\n';
  assert.deepEqual(updateStatistics(csv, { databaseDir: dir }).belowMinimum, ['Python']);
  assert.ok(fs.existsSync(path.join(dir, 'stats/Python.js')), 'its script is kept');
});

test('rejects a CSV of another tab', () => {
  assert.throws(() => readSheet(parseCsv('#,Date Due,Date Complete,Assignment\n')), /Language Use/);
});
