/**
 * Generate the static JSON files that the website reads its blog posts and statistics from.  The scripts in the
 * 'database' directory were written for the MongoDB shell.  They are executed here against a small in-memory stand-in
 * for the shell, so the content doesn't need to be converted and no database is needed.
 *
 * Usage: node scripts/generateData.js [output directory]
 * @author Andrew Jarombek
 * @since 12/22/2026
 */

// Dates in the scripts have no timezone.  They were always loaded in a container running in UTC.
process.env.TZ = 'UTC';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DATABASE_DIR = path.join(__dirname, '../../database');
const OUTPUT_DIR = path.resolve(process.argv[2] || path.join(__dirname, '../dist/data'));

/**
 * Run loadScripts.js and collect every document that it inserts.
 * @return {Object<string, Object[]>} Documents grouped by collection name.
 */
const loadCollections = () => {
  const collections = {};

  const getCollection = (name) => {
    collections[name] = collections[name] || [];
    const matches = (query) => (doc) => Object.entries(query).every(([key, value]) => doc[key] === value);

    return {
      findOne: (query = {}) => collections[name].find(matches(query)) || null,
      insertOne: (doc) => collections[name].push(doc),
      remove: (query) => {
        collections[name] = collections[name].filter((doc) => !matches(query)(doc));
      },
    };
  };

  const db = new Proxy({}, { get: (_, name) => getCollection(name) });

  const context = vm.createContext({
    Mongo: function Mongo() {
      this.getDB = () => db;
    },
    load: (file) => {
      const filename = path.join(DATABASE_DIR, file);
      vm.runInContext(fs.readFileSync(filename, 'utf8'), context, { filename });
    },
  });

  context.load('loadScripts.js');
  return collections;
};

const writeJson = (file, data) => {
  const filename = path.join(OUTPUT_DIR, file);
  fs.mkdirSync(path.dirname(filename), { recursive: true });
  fs.writeFileSync(filename, JSON.stringify(data));
};

const { posts, posts_content: contents, statistics, statisticsMeta } = loadCollections();
const contentByName = new Map(contents.map(({ name, content }) => [name, content]));

const previews = posts
  .map(({ name, title, date, type, tags, preview, sources }) => ({ name, title, date, type, tags, preview, sources }))
  .sort((a, b) => b.date - a.date);

fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });

previews.forEach((post) => {
  if (!/^[0-9a-z-]+$/.test(post.name) || !contentByName.has(post.name)) {
    throw new Error(`Post has an invalid name or no content: ${post.name}`);
  }

  writeJson(`posts/${post.name}.json`, { ...post, preview: undefined, content: contentByName.get(post.name) });
});

writeJson('previews.json', previews);
writeJson('stats.json', { languages: statistics, updated: statisticsMeta[0].updated });

console.info(`Generated ${previews.length} posts and ${statistics.length} language statistics in ${OUTPUT_DIR}`);
