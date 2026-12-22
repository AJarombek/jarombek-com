/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJSwitch} component.
 * @author Andrew Jarombek
 * @since 1/1/2020
 */

import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import AJSwitch from '../src/AJSwitch/AJSwitch';

it('has a functional onChange method', () => {
  const onChange = jest.fn();
  const { container } = render(<AJSwitch onChange={onChange} />);

  [true, false, true].forEach((state, index) => {
    fireEvent.click(container.firstChild);
    expect(onChange).toHaveBeenCalledTimes(index + 1);
    expect(onChange).toHaveBeenLastCalledWith(state);
  });
});

it('has a functional onChange method when initialState is true', () => {
  const onChange = jest.fn();
  const { container } = render(<AJSwitch onChange={onChange} initialState={true} />);

  [false, true].forEach((state, index) => {
    fireEvent.click(container.firstChild);
    expect(onChange).toHaveBeenCalledTimes(index + 1);
    expect(onChange).toHaveBeenLastCalledWith(state);
  });
});

it('onChange is not called when disabled', () => {
  const onChange = jest.fn();
  const { container } = render(<AJSwitch onChange={onChange} disabled={true} />);

  fireEvent.click(container.firstChild);
  expect(onChange).not.toHaveBeenCalled();
});

it('still toggles when onChange is not a function', () => {
  // Mock the console error output (because we expect an error log from this test).
  const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

  const { container } = render(<AJSwitch onChange="I should be a function" />);
  expect(container.firstChild.className).toMatch(/\bajSwitchInactive-\d+/);

  fireEvent.click(container.firstChild);
  expect(container.firstChild.className).toMatch(/\bajSwitchActive-\d+/);
  expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
});
