/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJBaseButton} component.
 * @author Andrew Jarombek
 * @since 1/13/2020
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import AJBaseButton from '../src/AJBaseButton/AJBaseButton';

it('renders', () => {
  render(
    <AJBaseButton disabledClasses={[]} enabledClasses={[]} disabled={false}>
      Test Base Button
    </AJBaseButton>,
  );
  expect(screen.getByRole('button', { name: 'Test Base Button' })).toBeTruthy();
});

it("button is disabled when prop 'disabled' is 'true'", () => {
  render(
    <AJBaseButton disabledClasses={[]} enabledClasses={[]} disabled={true}>
      Test Disabled Base Button
    </AJBaseButton>,
  );
  expect(screen.getByRole('button').disabled).toBe(true);
});

it("button is enabled when prop 'disabled' is undefined", () => {
  render(
    <AJBaseButton disabledClasses={[]} enabledClasses={[]}>
      Test Enabled Base Button
    </AJBaseButton>,
  );
  expect(screen.getByRole('button').disabled).toBe(false);
});
