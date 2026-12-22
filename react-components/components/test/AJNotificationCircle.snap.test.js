/**
 * Snapshot test for the {@link ../../components/AJNotificationCircle} component.
 * @author Andrew Jarombek
 * @since 8/15/2020
 */

import React from 'react';
import AJNotificationCircle from '../src/AJNotificationCircle/AJNotificationCircle';
import { render } from '@testing-library/react';

it('renders correctly', () => {
  const { container } = render(<AJNotificationCircle count={15} />);
  expect(container.firstChild).toMatchSnapshot();
});
