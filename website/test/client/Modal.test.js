/**
 * Tests for the Modal React component
 * @author Andrew Jarombek
 * @since 6/24/2018
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Modal from '../../src/client/Modal';

test('Modal contains child', () => {
  render(<Modal><div>Hello!</div></Modal>);
  expect(screen.getByText('Hello!')).toBeTruthy();
});

test('Modal with no backdrop is missing the backdrop visible class', () => {
  const { container } = render(<Modal backdrop={false}><div>No Backdrop!</div></Modal>);
  fireEvent.click(container.querySelector('.jarbek-modal-backdrop'));
  expect(container.querySelectorAll('.jarbek-modal-backdrop-visible')).toHaveLength(0);
});

test('Modal Clicking Background Function Called', () => {
  const onClickBackground = jest.fn();
  const { container } = render(<Modal clickBackground={onClickBackground}><div>No Backdrop!</div></Modal>);

  fireEvent.click(container.querySelector('.jarbek-modal-backdrop'));
  fireEvent.click(container.querySelector('.jarbek-modal'));
  expect(onClickBackground).toHaveBeenCalledTimes(1);
});
