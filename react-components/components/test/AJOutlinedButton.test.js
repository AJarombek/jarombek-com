/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJOutlinedButton} component.
 * @author Andrew Jarombek
 * @since 1/13/2020
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import AJOutlinedButton from '../src/AJOutlinedButton/AJOutlinedButton';

it('renders', () => {
  render(<AJOutlinedButton disabled={false}>Test Outlined Button</AJOutlinedButton>);
  expect(screen.getByRole('button', { name: 'Test Outlined Button' })).toBeTruthy();
});
