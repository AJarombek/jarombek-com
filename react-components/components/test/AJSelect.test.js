/**
 * Unit tests with Jest and Testing Library for the AJSelect component.
 * @author Andrew Jarombek
 * @since 8/29/2020
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AJSelect from '../src/AJSelect/AJSelect';

const options = [
  { content: 'Item 1', value: 1 },
  { content: 'Item 2', value: 2 },
];

const getSelect = (container) => container.querySelector('.aj-select').firstChild;
const getLabel = (container) => getSelect(container).firstChild.textContent;

it('invokes onClickSelect as expected', () => {
  const onClickSelect = jest.fn();
  const { container } = render(<AJSelect options={options} onClickSelect={onClickSelect} />);

  fireEvent.click(getSelect(container));
  expect(onClickSelect).toHaveBeenCalledTimes(1);
  expect(onClickSelect).toHaveBeenLastCalledWith(true);

  fireEvent.click(getSelect(container));
  expect(onClickSelect).toHaveBeenCalledTimes(2);
  expect(onClickSelect).toHaveBeenLastCalledWith(false);
});

it('invokes onClickListOption as expected', () => {
  const onClickListOption = jest.fn();
  const { container } = render(<AJSelect options={options} onClickListOption={onClickListOption} />);

  fireEvent.click(getSelect(container));
  fireEvent.click(screen.getAllByRole('listitem')[0]);
  expect(onClickListOption).toHaveBeenCalledTimes(1);
  expect(onClickListOption).toHaveBeenLastCalledWith({ content: 'Item 1', value: 1 });

  fireEvent.click(getSelect(container));
  fireEvent.click(screen.getAllByRole('listitem')[1]);
  expect(onClickListOption).toHaveBeenCalledTimes(2);
  expect(onClickListOption).toHaveBeenLastCalledWith({ content: 'Item 2', value: 2 });
});

it('will not invoke onClickSelect if the component is disabled', () => {
  const onClickSelect = jest.fn();
  const { container } = render(<AJSelect options={options} onClickSelect={onClickSelect} disabled={true} />);

  fireEvent.click(getSelect(container));
  expect(onClickSelect).not.toHaveBeenCalled();
});

it('clicking an item shows it as the label', () => {
  const { container } = render(<AJSelect placeholder="Select Item" options={options} />);
  expect(getLabel(container)).toBe('Select Item');

  fireEvent.click(getSelect(container));
  fireEvent.click(screen.getAllByRole('listitem')[0]);
  expect(getLabel(container)).toBe('Item 1');
});

it('has a toggleable default option', () => {
  const select = (defaultOption) => (
    <AJSelect placeholder="Select Item" options={options} defaultOption={defaultOption} />
  );

  const { container, rerender } = render(select(1));
  expect(getLabel(container)).toBe('Item 1');

  rerender(select(2));
  expect(getLabel(container)).toBe('Item 2');

  // Changing the default option to null has no impact.
  rerender(select(null));
  expect(getLabel(container)).toBe('Item 2');
});
