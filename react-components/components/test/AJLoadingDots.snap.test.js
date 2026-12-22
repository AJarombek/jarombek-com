/**
 * Snapshot test for the {@link ../../components/AJLoadingDots} component.
 * @author Andrew Jarombek
 * @since 8/14/2020
 */

import React from 'react';
import AJLoadingDots from '../src/AJLoadingDots/AJLoadingDots';
import { render } from '@testing-library/react';

it('renders correctly', () => {
  const { container } = render(<AJLoadingDots />);
  expect(container.firstChild).toMatchSnapshot();
});
