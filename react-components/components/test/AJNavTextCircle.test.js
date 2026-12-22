/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJNavTextCircle} component.
 * @author Andrew Jarombek
 * @since 12/29/2019
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import AJNavTextCircle from '../src/AJNavTextCircle/AJNavTextCircle';

it('renders text on the left', () => {
  const { container } = render(
    <AJNavTextCircle text="Testing" textSide="left" height="40px" active={true} direction="down" onClick={(f) => f} />,
  );
  expect(container.firstChild.className).not.toMatch(/\btextRight-\d+/);
  expect(screen.getByText('Testing')).toBeTruthy();
});

it('renders text on the right by default', () => {
  const { container } = render(<AJNavTextCircle text="Testing" direction="down" onClick={(f) => f} />);
  expect(container.firstChild.className).toMatch(/\btextRight-\d+/);
  expect(container.firstChild.children[1].tagName).toBe('DIV');
  expect(container.firstChild.children[1].className).toMatch(/\bdescription-\d+/);
});
