/**
 * Snapshot test for the {@link ../../components/AJContainedButton} component.
 * @author Andrew Jarombek
 * @since 1/13/2020
 */

import React from 'react';
import AJContainedButton from '../src/AJContainedButton/AJContainedButton';
import { render } from '@testing-library/react';

it('renders correctly', () => {
  const { container } = render(
    <AJContainedButton>
      <div>Snapshot Test</div>
    </AJContainedButton>,
  );
  expect(container.firstChild).toMatchSnapshot();
});

it('renders correctly with all props', () => {
  const { container } = render(
    <AJContainedButton onClick={(f) => f} disabled={true}>
      <div>Snapshot Test</div>
    </AJContainedButton>,
  );
  expect(container.firstChild).toMatchSnapshot();
});
