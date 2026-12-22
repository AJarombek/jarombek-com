/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJNavCircle} component.
 * @author Andrew Jarombek
 * @since 12/29/2019
 */

import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import AJNavCircle from '../src/AJNavCircle/AJNavCircle';

const ACTIVE = /\bactive-\d+/;
const INACTIVE = /\binactive-\d+/;

it('is active by default', () => {
  const { container } = render(<AJNavCircle direction="down" onClick={(f) => f} />);
  expect(container.firstChild.className).toMatch(ACTIVE);
  expect(container.firstChild.className).not.toMatch(INACTIVE);
});

it.each(['up', 'down', 'left', 'right'])('renders an arrow pointing %s', (direction) => {
  const { container } = render(<AJNavCircle height="40px" active={true} direction={direction} onClick={(f) => f} />);
  expect(container.querySelector('img').className).toMatch(new RegExp(`\\b${direction}-\\d+`));
});

it('can be clicked when active', () => {
  const onClick = jest.fn();
  const { container } = render(<AJNavCircle height="20px" active={true} direction="left" onClick={onClick} />);
  fireEvent.click(container.firstChild);
  expect(container.firstChild.className).toMatch(ACTIVE);
  expect(onClick).toHaveBeenCalledTimes(1);
});

it("can't be clicked when inactive", () => {
  const onClick = jest.fn();
  const { container } = render(<AJNavCircle height="20px" active={false} direction="right" onClick={onClick} />);
  fireEvent.click(container.firstChild);
  expect(container.firstChild.className).toMatch(INACTIVE);
  expect(onClick).not.toHaveBeenCalled();
});
