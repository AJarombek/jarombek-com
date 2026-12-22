/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJContainedButton} component.
 * @author Andrew Jarombek
 * @since 1/13/2020
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import AJContainedButton from '../src/AJContainedButton/AJContainedButton';

it('renders', () => {
  render(<AJContainedButton disabled={false}>Test Contained Button</AJContainedButton>);
  expect(screen.getByRole('button', { name: 'Test Contained Button' })).toBeTruthy();
});
