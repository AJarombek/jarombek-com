import React from 'react';
import AJTextButton from '../src/AJTextButton/AJTextButton';
import { render } from '@testing-library/react';

/**
 * Snapshot test for the {@link ../../components/AJTextButton} component.
 * @author Andrew Jarombek
 * @since 12/19/2019
 */

it('renders correctly', () => {
  const { container } = render(
    <AJTextButton>
      <div>Snapshot Test</div>
    </AJTextButton>,
  );
  expect(container.firstChild).toMatchSnapshot();
});

it('renders correctly with all props', () => {
  const { container } = render(
    <AJTextButton onClick={(f) => f} disabled={true}>
      <div>Snapshot Test</div>
    </AJTextButton>,
  );
  expect(container.firstChild).toMatchSnapshot();
});
