import React from 'react';
import AJSwitch from '../src/AJSwitch/AJSwitch';
import { render } from '@testing-library/react';

/**
 * Snapshot test for the {@link ../../components/AJSwitch} component.
 * I hope your special day was wonderful.
 * @author Andrew Jarombek
 * @since 1/1/2020
 */

it('renders correctly', () => {
  const { container } = render(<AJSwitch onChange={(f) => f} />);
  expect(container.firstChild).toMatchSnapshot();
});

it('renders correctly with all props', () => {
  const { container } = render(<AJSwitch onChange={(f) => f} initialState={true} disabled={true} />);
  expect(container.firstChild).toMatchSnapshot();
});
