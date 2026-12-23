/**
 * Tests for tokenize.js.  Run them with `yarn test`.
 * @author Andrew Jarombek
 * @since 12/23/2026
 */

const assert = require('node:assert/strict');
const { test } = require('node:test');

const tokenize = require('./tokenize');

const text = (value) => ({ el: '#text', attributes: null, value, children: null });
const element = (el, children, attributes = null) => ({ el, attributes, value: null, children });
const leaf = (el, value, attributes = null) => ({ el, attributes, value, children: null });

test('nested elements', () => {
  assert.deepEqual(tokenize('<div><ul><li>One</li><li><strong>Two</strong></li></ul></div>'), [
    element('ul', [element('li', [text('One')]), element('li', [element('strong', [text('Two')])])]),
  ]);
});

test('attributes, with className in the case that React expects', () => {
  assert.deepEqual(tokenize('<div><p className="note" id="first">Text</p><img src="a.png"></div>'), [
    element('p', [text('Text')], { className: 'note', id: 'first' }),
    element('img', [], { src: 'a.png' }),
  ]);
});

test('newlines in text become spaces, and ones between elements are ignored', () => {
  assert.deepEqual(tokenize('<div>\n<p>\nOne\nTwo\n</p>\n<p>Three</p>\n</div>'), [
    element('p', [text(' One Two ')]),
    element('p', [text('Three')]),
  ]);
});

test('newlines in code are kept, except for the first', () => {
  assert.deepEqual(tokenize('<div><codesnippet language="Bash">\nls\n  pwd\n</codesnippet></div>'), [
    leaf('codesnippet', 'ls\n  pwd\n', { language: 'Bash' }),
  ]);
});

for (const el of ['code', 'span', 'sup']) {
  test(`${el} with only text`, () => {
    assert.deepEqual(tokenize(`<div><${el} class="a">1 &lt; 2</${el}></div>`), [leaf(el, '1 < 2', { class: 'a' })]);
  });

  test(`${el} without children`, () => {
    assert.deepEqual(tokenize(`<div><${el}></${el}></div>`), [leaf(el, '')]);
  });

  test(`${el} keeps the text of nested elements`, () => {
    assert.deepEqual(tokenize(`<div><${el}>a<em>b</em>c</${el}><${el}><em>d</em></${el}></div>`), [
      element(el, [text('a'), element('em', [text('b')]), text('c')]),
      element(el, [element('em', [text('d')])]),
    ]);
  });
}

test('a comment before the content is ignored', () => {
  assert.deepEqual(tokenize('<!-- Quote -->\n<div><p>Text</p></div>'), [element('p', [text('Text')])]);
});
