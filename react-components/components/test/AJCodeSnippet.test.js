/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJCodeSnippet} component.
 * @author Andrew Jarombek
 * @since 12/29/2019
 */

import React from 'react';
import { render } from '@testing-library/react';
import AJCodeSnippet from '../src/AJCodeSnippet/AJCodeSnippet';

const renderCode = (element) => render(element).container.querySelector('code');

it('renders highlighted code', () => {
  const code = renderCode(<AJCodeSnippet language="java">{'public class Test {}'}</AJCodeSnippet>);
  expect(code.textContent).toBe('public class Test {}');
  expect(code.querySelector('.hljs-keyword').textContent).toBe('public');
});

it('renders javascript by default', () => {
  const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

  const code = renderCode(<AJCodeSnippet language="invalid">const str = &apos;test&apos;;</AJCodeSnippet>);
  expect(code.classList.contains('javascript')).toBe(true);
  expect(code.className).toMatch(/\bhljs-\d+/);
  expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
});

it('renders java when specified', () => {
  const code = renderCode(<AJCodeSnippet language="java">public class Test {}</AJCodeSnippet>);
  expect(code.classList.contains('java')).toBe(true);
  expect(code.className).toMatch(/\bhljs-\d+/);
});

it('has the title Java when language is java', () => {
  const code = renderCode(<AJCodeSnippet language="java">public class Test {}</AJCodeSnippet>);
  expect(code.title).toBe('Java');
});

it('has no title when language is undefined', () => {
  const code = renderCode(<AJCodeSnippet>public class Test {}</AJCodeSnippet>);
  expect(code.title).toBe('');
});
