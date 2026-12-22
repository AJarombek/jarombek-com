/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJSwitchIcon} component.
 * @author Andrew Jarombek
 * @since 1/1/2020
 */

import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import AJSwitchIcon from '../src/AJSwitchIcon/AJSwitchIcon';

const NOT_SELECTED = /\bajSwitchIconNotSelected-\d+/;
const image = 'https://asset.jarombek.com/jarombek.png';

it("has altering 'not selected' classes when the switch is toggled", () => {
  const { container } = render(
    <AJSwitchIcon offImageUrl={image} onImageUrl={image} onChange={(f) => f} initialState={true} disabled={false} />,
  );
  const on = container.querySelector('.aj-switch-icon-on');
  const off = container.querySelector('.aj-switch-icon-off');
  expect(on.className).not.toMatch(NOT_SELECTED);
  expect(off.className).toMatch(NOT_SELECTED);

  fireEvent.click(container.querySelector('.aj-switch'));
  expect(on.className).toMatch(NOT_SELECTED);
  expect(off.className).not.toMatch(NOT_SELECTED);
});

it("still toggles when onChange isn't a function", () => {
  // Mock the console error output (because we expect an error log from this test).
  const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

  const { container } = render(
    <AJSwitchIcon offImageUrl={image} onImageUrl={image} onChange={{ isObject: true, isFunction: false }} />,
  );
  const on = container.querySelector('.aj-switch-icon-on');
  const off = container.querySelector('.aj-switch-icon-off');
  expect(on.className).toMatch(NOT_SELECTED);
  expect(off.className).not.toMatch(NOT_SELECTED);

  fireEvent.click(container.querySelector('.aj-switch'));
  expect(on.className).not.toMatch(NOT_SELECTED);
  expect(off.className).toMatch(NOT_SELECTED);
  expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
});
