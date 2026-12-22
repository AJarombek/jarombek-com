/**
 * Tests for retrieving blog posts from the static data files
 * @author Andrew Jarombek
 * @since 12/22/2026
 */

import BlogDelegator from '../../src/client/BlogDelegator';

const createPost = (index) => ({
  name: `post-${index}`,
  title: index === 3 ? 'Learning Haskell' : `Title ${index}`,
  date: '2018-05-09T12:00:00.000Z',
  type: 'Discovery',
  tags: [{ name: 'JavaScript', picture: './assets/js.png', color: 'javascript' }],
  preview: [{ el: 'p', attributes: null, value: 'Hello', children: null }],
  sources: [{ startName: 'Start ', endName: ' End', linkName: 'Link', link: 'http://jarombek.com' }],
});

const previews = [...Array(30).keys()].map(createPost);

const mockFetch = (files) => {
  global.fetch = jest.fn(async (url) => ({
    ok: url in files,
    status: url in files ? 200 : 404,
    json: async () => files[url],
  }));
};

beforeEach(() => {
  BlogDelegator.previews = null;
  mockFetch({ '/data/previews.json': previews, '/data/posts/post-1.json': { ...previews[1], content: [] } });
});

test('fetches a single post', async () => {
  const post = await BlogDelegator.fetchPost('post-1');
  expect(post).toMatchObject({ name: 'post-1', title: 'Title 1', tags: previews[1].tags, sources: previews[1].sources });
});

test('fails for a post that does not exist', async () => {
  await expect(BlogDelegator.fetchPost('missing')).rejects.toThrow('404');
});

test('paginates posts and only downloads previews once', async () => {
  const first = await BlogDelegator.fetchPosts(1);
  const last = await BlogDelegator.fetchPosts(3);

  expect(first.posts.map(({ name }) => name)).toEqual(previews.slice(0, 12).map(({ name }) => name));
  expect(first.last).toBe(3);
  expect(last.posts).toHaveLength(6);
  expect(global.fetch).toHaveBeenCalledTimes(1);
});

test('searches posts', async () => {
  const { posts, last } = await BlogDelegator.fetchPosts(1, 'haskell');
  expect(posts.map(({ name }) => name)).toEqual(['post-3']);
  expect(last).toBe(1);
});

test('has one empty page when a search has no results', async () => {
  expect(await BlogDelegator.fetchPosts(1, 'cobol')).toEqual({ posts: [], last: 1 });
});

test('tries to download previews again after a failure', async () => {
  mockFetch({});
  await expect(BlogDelegator.fetchPosts(1)).rejects.toThrow('404');
  mockFetch({ '/data/previews.json': previews });
  expect((await BlogDelegator.fetchPosts(1)).posts).toHaveLength(12);
});
