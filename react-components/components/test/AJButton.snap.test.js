/**
 * Snapshot test for the {@link ../../components/AJButton} component.
 * @author Andrew Jarombek
 * @since 1/13/2020
 */

import React from 'react';
import AJButton from '../src/AJButton/AJButton';
import { render } from '@testing-library/react';

it('renders correctly', () => {
  const { container } = render(
    <AJButton type="contained" onClick={(f) => f} disabled={true}>
      <div>Snapshot Test</div>
    </AJButton>,
  );
  expect(container.firstChild).toMatchSnapshot();
});
