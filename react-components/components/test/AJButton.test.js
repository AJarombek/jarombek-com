/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJButton} component.
 * @author Andrew Jarombek
 * @since 1/13/2020
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import AJButton from '../src/AJButton/AJButton';

it.each(['text', 'contained', 'outlined'])('renders a %s button', (type) => {
  const { container } = render(
    <AJButton type={type} disabled={false}>
      Test Button
    </AJButton>,
  );
  expect(container.firstChild.classList.contains(`aj-${type}-button`)).toBe(true);
  expect(screen.getByRole('button', { name: 'Test Button' })).toBeTruthy();
});

it('renders nothing if an invalid type is entered', () => {
  const { container } = render(
    <AJButton type="invalid" disabled={false}>
      Invalid Button
    </AJButton>,
  );
  expect(container.firstChild).toBeNull();
});

it("button is enabled when prop 'disabled' is undefined", () => {
  render(<AJButton type="text">Test Enabled Button</AJButton>);
  expect(screen.getByRole('button').disabled).toBe(false);
});
