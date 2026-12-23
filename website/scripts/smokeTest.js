/**
 * Smoke test for the live website.  Run it with `yarn test:smoke`.  It only makes a few GET requests.  The file name
 * doesn't end in .test.js, so that `yarn test:scripts` doesn't run it.
 * @author Andrew Jarombek
 * @since 12/23/2026
 */

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { setTimeout: sleep } = require('node:timers/promises');

const SITE = 'https://jarombek.com';
const ATTEMPTS = 3;
const RETRY_DELAY_MS = 2000;
const TIMEOUT_MS = 15000;

/**
 * Request a URL without following redirects.  Network errors, timeouts and 5xx responses are retried, so that a short
 * glitch doesn't fail the test.
 * @param {string} url - The URL to request.
 * @return {Promise<{status: number, headers: Headers, body: string}>} The last response.
 */
const get = async (url) => {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, {
        redirect: 'manual',
        headers: { 'User-Agent': 'smoke-test' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const body = await response.text();

      if (response.status < 500 || attempt === ATTEMPTS) {
        return { status: response.status, headers: response.headers, body };
      }
    } catch (error) {
      if (attempt === ATTEMPTS) {
        throw new Error(`GET ${url} failed ${ATTEMPTS} times`, { cause: error });
      }
    }

    await sleep(RETRY_DELAY_MS);
  }
};

const getOk = async (url, contentType) => {
  const response = await get(url);
  assert.equal(response.status, 200, `${url} returned ${response.status}`);
  assert.match(response.headers.get('content-type') ?? '', contentType, `${url} has the wrong content type`);
  assert.notEqual(response.body.trim(), '', `${url} is empty`);
  return response;
};

const getJson = async (path) => JSON.parse((await getOk(`${SITE}${path}`, /^application\/json/)).body);

/**
 * Find the website's own scripts and stylesheets in a page.  Ones from other websites are left out.
 * @param {string} html - The HTML of the page.
 * @return {{scripts: string[], styles: string[]}} Paths of the files.
 */
const findAssets = (html) => {
  const find = (tag, attribute) => [
    ...html.matchAll(new RegExp(`<${tag}\\b[^>]*?\\s${attribute}=["']?(/[^/"'\\s>][^"'\\s>]*)[^>]*>`, 'g')),
  ];

  return {
    scripts: find('script', 'src').map(([, path]) => path),
    styles: find('link', 'href')
      .filter(([element]) => /\srel=["']?stylesheet\b/.test(element))
      .map(([, path]) => path),
  };
};

const getApp = async (url) => {
  const response = await getOk(url, /^text\/html/);
  assert.match(response.body, /<div id=["']?root\b/, `${url} has no element to render the app in`);

  const assets = findAssets(response.body);
  assert.ok(
    assets.scripts.some((path) => path.startsWith('/client/bundle.')),
    `${url} doesn't load the app's script`,
  );
  assert.ok(
    assets.styles.some((path) => path.startsWith('/client/bundle.')),
    `${url} doesn't load the app's stylesheet`,
  );
  return { ...response, ...assets };
};

for (const path of ['/', '/blog', '/stats', '/resume']) {
  test(`${path} serves the app`, async () => {
    await getApp(`${SITE}${path}`);
  });
}

test('the scripts and stylesheets of the app load', async (t) => {
  const { scripts, styles } = await getApp(`${SITE}/`);

  for (const path of scripts) {
    await t.test(path, () => getOk(`${SITE}${path}`, /^(text|application)\/javascript/));
  }

  for (const path of styles) {
    await t.test(path, () => getOk(`${SITE}${path}`, /^text\/css/));
  }
});

test('the list of blog posts has content, and the newest post loads', async () => {
  const previews = await getJson('/data/previews.json');
  assert.ok(previews.length > 0, 'There are no blog posts');

  const newest = previews.reduce((a, b) => (Date.parse(b.date) > Date.parse(a.date) ? b : a));
  assert.ok(newest.title, 'The newest post has no title');

  const post = await getJson(`/data/posts/${newest.name}.json`);
  assert.equal(post.title, newest.title);
  assert.ok(post.content.length > 0, `${newest.name} has no content`);
});

test('the statistics have content', async () => {
  const { languages, updated } = await getJson('/data/stats.json');
  assert.ok(
    languages.some(({ name, lines }) => name && lines.some((count) => count > 0)),
    'No language has any lines of code',
  );
  assert.ok(Date.parse(updated) > 0, `The date of the last update is invalid: ${updated}`);
});

test('a missing file returns 404', async () => {
  const { status } = await get(`${SITE}/data/posts/smoke-test-missing-file.json`);
  assert.equal(status, 404);
});

// These headers are set in infra/app/main.tf.
test('pages have the security headers', async () => {
  const { headers } = await getApp(`${SITE}/`);

  assert.match(headers.get('strict-transport-security') ?? '', /^max-age=[1-9]\d{6,}/);
  assert.equal(headers.get('x-content-type-options'), 'nosniff');
  assert.equal(headers.get('x-frame-options'), 'SAMEORIGIN');
  assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin');

  // The app can't start without its own scripts, and has no content without its own data.
  const policy = (headers.get('content-security-policy') ?? '').split(/;\s*/);
  const sources = (name) => policy.find((directive) => directive.startsWith(`${name} `))?.split(' ') ?? [];
  assert.deepEqual(sources('default-src'), ['default-src', "'none'"]);
  assert.deepEqual(sources('frame-ancestors'), ['frame-ancestors', "'self'"]);
  assert.ok(sources('script-src').includes("'self'"), "The app's own scripts are blocked");
  assert.ok(!sources('script-src').includes("'unsafe-inline'"), 'Inline scripts are allowed');
  assert.ok(sources('connect-src').includes("'self'"), "The app's own data is blocked");
});

test('HTTP redirects to HTTPS', async () => {
  const { status, headers } = await get('http://jarombek.com/blog');
  assert.equal(status, 301);
  assert.equal(headers.get('location'), 'https://jarombek.com/blog');
});

test('www.jarombek.com serves the app', async () => {
  await getApp('https://www.jarombek.com/');
});
