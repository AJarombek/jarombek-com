/**
 * Tests for the CodeSnippet React component
 * @author Andrew Jarombek
 * @since 5/8/2018
 */

import React from 'react';
import { render } from '@testing-library/react';
import CodeSnippet from '../../src/client/CodeSnippet';

test('CodeSnippet has expected classes based on language prop', () => {
  const { container } = render(<CodeSnippet language="java" />);
  expect(container.querySelectorAll('.java')).toHaveLength(1);
});

test('CodeSnippet has expected default language', () => {
  const { container } = render(<CodeSnippet language="" />);
  expect(container.querySelectorAll('.javascript')).toHaveLength(1);
});

test('CodeSnippet highlights code', () => {
  const { container } = render(<CodeSnippet language="java">{'return "<b>";'}</CodeSnippet>);
  expect(container.querySelector('.hljs-keyword').textContent).toBe('return');
  expect(container.querySelector('code').textContent).toBe('return "<b>";');
});
