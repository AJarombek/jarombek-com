/**
 * Snapshot test for the {@link ../../components/AJOutlinedButton} component.
 * @author Andrew Jarombek
 * @since 1/11/2020
 */

import React from 'react';
import AJOutlinedButton from '../src/AJOutlinedButton/AJOutlinedButton';
import { render } from '@testing-library/react';

it('renders correctly', () => {
  const { container } = render(
    <AJOutlinedButton>
      <div>Snapshot Test</div>
    </AJOutlinedButton>,
  );
  expect(container.firstChild).toMatchSnapshot();
});

it('renders correctly with all props', () => {
  const { container } = render(
    <AJOutlinedButton onClick={(f) => f} disabled={true}>
      <div>Snapshot Test</div>
    </AJOutlinedButton>,
  );
  expect(container.firstChild).toMatchSnapshot();
});
