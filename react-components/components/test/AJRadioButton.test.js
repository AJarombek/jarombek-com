/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJRadioButton} component.
 * @author Andrew Jarombek
 * @since 12/9/2020
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AJRadioButton from '../src/AJRadioButton/AJRadioButton';

it('selects one radio button of a group', () => {
  render(
    <>
      <AJRadioButton id="test1" name="test" onChange={() => {}} value="test1" label="Test 1" defaultChecked={true} />
      <AJRadioButton id="test2" name="test" onChange={() => {}} value="test2" label="Test 2" />
    </>,
  );
  const [first, second] = screen.getAllByRole('radio');
  expect(first.checked).toBe(true);
  expect(second.checked).toBe(false);

  fireEvent.click(second);
  expect(first.checked).toBe(false);
  expect(second.checked).toBe(true);
});
