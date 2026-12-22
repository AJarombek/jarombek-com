/**
 * Update the language statistics scripts in database/stats from a CSV export of the Language Use tab of my CodeHub
 * spreadsheet.  Every language with at least MIN_TOTAL lines gets a script.  Its rank in a year is one more than the
 * number of languages in the spreadsheet (not just those with scripts) that had more lines that year.
 *
 * Usage: node scripts/updateStatistics.js <Language Use CSV> [YYYY-MM-DD]
 * Prints a JSON summary of the changes.
 * @author Andrew Jarombek
 * @since 12/22/2026
 */

const fs = require('fs');
const path = require('path');

const DATABASE_DIR = path.join(__dirname, '../../database');
const MIN_TOTAL = 1000;

// CodeHub names that the website spells differently.
const STATISTICS_NAMES = { 'Go.mod': 'Gomod', 'PL/SQL': 'PLSQL' };

// Colors for languages likely to reach MIN_TOTAL next, from GitHub Linguist.
const COLORS = {
  Assembly: '#6e4c13',
  Batch: '#c1f12e',
  Cypher: '#34c0eb',
  Dart: '#00b4ab',
  GraphQL: '#e10098',
  Make: '#427819',
  Nginx: '#009639',
  PowerShell: '#012456',
  Prolog: '#74283c',
  R: '#198ce7',
  Ruby: '#701516',
  Starlark: '#76d275',
  Svelte: '#ff3e00',
  TeX: '#3d6117',
  Vue: '#41b883',
};

/**
 * Parse CSV, including quoted fields with commas, such as the "1,234" in a Google Sheets export.
 * @param {string} text CSV text.
 * @return {string[][]} Rows of fields.
 */
const parseCsv = (text) => {
  const rows = [[]];
  let field = '';
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      rows[rows.length - 1].push(field);
      field = '';
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[i + 1] === '\n') i++;
      rows[rows.length - 1].push(field);
      field = '';
      rows.push([]);
    } else {
      field += char;
    }
  }

  rows[rows.length - 1].push(field);
  return rows.filter((row) => row.some((value) => value !== ''));
};

const toNumber = (value) => {
  const number = Number(String(value).replace(/,/g, '').trim() || 0);
  if (Number.isNaN(number)) throw new Error(`Not a number: ${value}`);
  return number;
};

/**
 * Read the years and each language's lines from the Language Use tab.
 * @param {string[][]} rows The tab's CSV rows.
 * @return {{years: number[], languages: {name: string, lines: number[]}[]}}
 */
const readSheet = (rows) => {
  const headerIndex = rows.findIndex((row) => row[1] === 'Language');
  if (headerIndex === -1) throw new Error("The CSV has no 'Language' header row; is it the Language Use tab?");

  const header = rows[headerIndex];
  const yearColumns = header.flatMap((value, column) => (/^\d{4}$/.test(value.trim()) ? [column] : []));
  const years = yearColumns.map((column) => Number(header[column]));
  years.forEach((year, i) => {
    if (i > 0 && year !== years[i - 1] + 1) throw new Error(`The years aren't consecutive: ${years.join(', ')}`);
  });

  const languages = [];
  for (const row of rows.slice(headerIndex + 1)) {
    const name = (row[1] || '').trim();
    if (!name || name === 'Total' || name === 'Code Written Totals') break;
    languages.push({ name, lines: yearColumns.map((column) => toNumber(row[column])) });
  }

  return { years, languages };
};

/**
 * The statistics for every language with at least MIN_TOTAL lines.
 * @return {{name: string, first_year: number, lines: (number|null)[], rank: (number|null)[]}[]}
 */
const computeStatistics = ({ years, languages }) =>
  languages
    .filter(({ lines }) => lines.reduce((total, count) => total + count, 0) >= MIN_TOTAL)
    .map(({ name, lines }) => {
      const firstIndex = lines.findIndex((count) => count !== 0);
      const before = (i) => i < firstIndex;
      return {
        name: STATISTICS_NAMES[name] || name,
        first_year: years[firstIndex],
        lines: lines.map((count, i) => (before(i) ? null : count)),
        rank: lines.map((count, i) =>
          before(i) ? null : 1 + languages.filter((other) => other.lines[i] > count).length,
        ),
      };
    });

const fileName = (name) => `${name.replace(/[./]/g, '')}.js`;

const formatValues = (years, values) =>
  years.map((year, i) => `        /* ${year} */ ${values[i] === null ? 'null' : values[i]},`).join('\n');

const replaceArray = (text, key, years, values) => {
  const pattern = new RegExp(`(    ${key}: \\[\\n)[\\s\\S]*?(\\n    \\],?)`);
  if (!pattern.test(text)) throw new Error(`No '${key}' array to replace`);
  return text.replace(pattern, (_, start, end) => `${start}${formatValues(years, values)}${end}`);
};

/** Update an existing statistics script's first year, lines and ranks, keeping everything else. */
const updateScript = (text, statistic, years) => {
  let updated = text.replace(/first_year: \d+/, `first_year: ${statistic.first_year}`);
  updated = replaceArray(updated, 'lines', years, statistic.lines);
  return replaceArray(updated, 'rank', years, statistic.rank);
};

const colorFor = (name) => {
  if (COLORS[name]) return COLORS[name];
  const hash = [...name].reduce((total, char) => (total * 31 + char.charCodeAt(0)) >>> 0, 7);
  return `#${(hash & 0xffffff).toString(16).padStart(6, '0')}`;
};

const formatDate = (date) => `${date.getUTCMonth() + 1}/${date.getUTCDate()}/${date.getUTCFullYear()}`;

/** A statistics script for a language that doesn't have one yet. */
const newScript = (statistic, years, today) => `/**
 * Code written statistics for ${statistic.name}.
 * @author Andrew Jarombek
 * @since ${formatDate(today)}
 */

connection = new Mongo();
db = connection.getDB("jarombekcom");

db.statistics.remove({name: "${statistic.name}"});

db.statistics.insertOne({
    name: "${statistic.name}",
    first_year: ${statistic.first_year},
    color: "${colorFor(statistic.name)}",
    lines: [
${formatValues(years, statistic.lines)}
    ],
    rank: [
${formatValues(years, statistic.rank)}
    ]
});
`;

/** Load every statistics script, ordered by file name ignoring case. */
const updateLoadScripts = (text, files) => {
  const pattern = /(\/\/ Language Statistics\n)((?:load\('\.\/stats\/[^']+'\);\n)+)/;
  if (!pattern.test(text)) throw new Error('loadScripts.js has no Language Statistics block');
  const sorted = [...files].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  return text.replace(pattern, (_, heading) => heading + sorted.map((file) => `load('./stats/${file}');\n`).join(''));
};

/**
 * Write the statistics scripts for a CSV export of the Language Use tab.
 * @param {string} csv The CSV text.
 * @param {{databaseDir?: string, today?: Date}} options
 * @return {{updated: string[], added: string[], belowMinimum: string[]}} Languages whose scripts changed or were
 *   added, and languages with scripts that are now below MIN_TOTAL (which keep their scripts).
 */
const updateStatistics = (csv, { databaseDir = DATABASE_DIR, today = new Date() } = {}) => {
  const sheet = readSheet(parseCsv(csv));
  const statistics = computeStatistics(sheet);
  const statsDir = path.join(databaseDir, 'stats');
  const summary = { updated: [], added: [], belowMinimum: [] };

  for (const statistic of statistics) {
    const filename = path.join(statsDir, fileName(statistic.name));
    if (fs.existsSync(filename)) {
      const text = fs.readFileSync(filename, 'utf8');
      const updated = updateScript(text, statistic, sheet.years);
      if (updated !== text) {
        fs.writeFileSync(filename, updated);
        summary.updated.push(statistic.name);
      }
    } else {
      fs.writeFileSync(filename, newScript(statistic, sheet.years, today));
      summary.added.push(statistic.name);
    }
  }

  const statisticFiles = new Set(statistics.map(({ name }) => fileName(name)));
  const existingFiles = fs.readdirSync(statsDir).filter((file) => file.endsWith('.js') && file !== 'meta.js');
  summary.belowMinimum = existingFiles.filter((file) => !statisticFiles.has(file)).map((file) => file.slice(0, -3));

  if (summary.added.length) {
    const loadScripts = path.join(databaseDir, 'loadScripts.js');
    const files = new Set([...existingFiles, ...statisticFiles]);
    fs.writeFileSync(loadScripts, updateLoadScripts(fs.readFileSync(loadScripts, 'utf8'), files));
  }

  if (summary.updated.length || summary.added.length) {
    const meta = path.join(statsDir, 'meta.js');
    const date = today.toISOString().slice(0, 10);
    const text = fs.readFileSync(meta, 'utf8').replace(/new Date\('[^']*'\)/, `new Date('${date}T12:00:00')`);
    fs.writeFileSync(meta, text);
  }

  return summary;
};

module.exports = { parseCsv, readSheet, computeStatistics, updateScript, updateLoadScripts, updateStatistics };

if (require.main === module) {
  const [csvPath, date] = process.argv.slice(2);
  if (!csvPath) {
    console.error('Usage: node scripts/updateStatistics.js <Language Use CSV> [YYYY-MM-DD]');
    process.exit(1);
  }
  const today = date ? new Date(`${date}T12:00:00Z`) : new Date();
  console.info(JSON.stringify(updateStatistics(fs.readFileSync(csvPath, 'utf8'), { today }), null, 2));
}
