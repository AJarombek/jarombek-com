/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJModal} component.
 * @author Andrew Jarombek
 * @since 1/5/2020
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { AJModal } from '../src';

const COLOR_BACKDROP = /\bajModalColorBackdrop-\d+/;

it('renders with colored backdrop by default', () => {
  const { container } = render(<AJModal>Modal Unit Test</AJModal>);
  expect(screen.getByText('Modal Unit Test')).toBeTruthy();
  expect(container.querySelector('.aj-modal-backdrop').className).toMatch(COLOR_BACKDROP);
});

it('renders with colored backdrop', () => {
  const { container } = render(<AJModal backdrop={true}>Modal Unit Test</AJModal>);
  expect(container.querySelector('.aj-modal-backdrop').className).toMatch(COLOR_BACKDROP);
});

it('renders without colored backdrop', () => {
  const { container } = render(<AJModal backdrop={false}>Modal Unit Test</AJModal>);
  expect(container.querySelector('.aj-modal-backdrop').className).not.toMatch(COLOR_BACKDROP);
});

it('has a functional onClickBackground method', () => {
  const onClick = jest.fn();
  const { container } = render(<AJModal onClickBackground={onClick}>Test Modal</AJModal>);

  fireEvent.click(container.querySelector('.aj-modal-backdrop'));
  expect(onClick).toHaveBeenCalledTimes(1);

  // Clicking the modal itself isn't a click on the background
  fireEvent.click(screen.getByText('Test Modal'));
  expect(onClick).toHaveBeenCalledTimes(1);
});
