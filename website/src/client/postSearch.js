/**
 * Text search over blog post previews.  Ranks posts the same way as the MongoDB text index that the website
 * previously used, including the field weights.
 * @author Andrew Jarombek
 * @since 12/22/2026
 */

const DELIMITERS = /[\p{Dash}\p{Pattern_Syntax}\p{Quotation_Mark}\p{Terminal_Punctuation}\p{White_Space}]+/u;

/**
 * @param {string} text
 * @return {string[]} Lowercase words in the text, without diacritics.
 */
const tokenize = (text) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, (mark) => (mark.charCodeAt(0) < 128 ? mark : ''))
    .toLowerCase()
    .split(DELIMITERS)
    .filter(Boolean);

/**
 * @param {Object} post
 * @return {[string, number][]} The searchable text of a post along with its weight.
 */
const searchableFields = ({ name, title, type, tags = [], preview, sources = [] }) => [
  [name, 100],
  [title, 100],
  [type, 10],
  ...tags.map((tag) => [tag.name, 5]),
  [JSON.stringify(preview), 2],
  ...sources.flatMap(({ startName, endName, linkName, link }) =>
    [startName, endName, linkName, link].map((text) => [text, 1]),
  ),
];

/**
 * Score a single field.  Repeated words count for progressively less, and words make a bigger impact in short fields.
 * @param {string} text
 * @param {number} weight
 * @param {Set<string>} terms
 * @return {number}
 */
const scoreField = (text, weight, terms) => {
  const tokens = tokenize(text || '');
  let score = 0;

  terms.forEach((term) => {
    const count = tokens.filter((token) => token === term).length;

    if (count) {
      const frequency = 2 - 2 ** (1 - count);
      const coefficient = (0.5 * count) / tokens.length + 0.5;
      const exactMatch = text.toLowerCase() === term ? 1.1 : 1;
      score += weight * frequency * coefficient * exactMatch;
    }
  });

  return score;
};

/**
 * Find posts containing at least one of the words in a query.
 * @param {Object[]} posts
 * @param {string} query
 * @return {Object[]} Matching posts, with the best matches first.
 */
export const searchPosts = (posts, query) => {
  const terms = new Set(tokenize(query));

  return posts
    .map((post) => ({
      post,
      score: searchableFields(post).reduce((total, [text, weight]) => total + scoreField(text, weight, terms), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ post }) => post);
};
