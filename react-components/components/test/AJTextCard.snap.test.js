import React from 'react';
import AJTextCard from '../src/AJTextCard/AJTextCard';
import { render } from '@testing-library/react';

/**
 * Snapshot test for the {@link ../../components/AJTextCard} component.
 * @author Andrew Jarombek
 * @since 12/19/2019
 */

it('renders correctly', () => {
  const { container } = render(
    <AJTextCard
      title="Snapshot Test"
      content={<div>Hello from snapshot test</div>}
      actionText="Submit"
      action={(f) => f}
    />,
  );
  expect(container.firstChild).toMatchSnapshot();
});

it('renders correctly with all props', () => {
  const { container } = render(
    <AJTextCard
      title="Snapshot Test 2"
      subtitle="Test with all props"
      content={<div>Hello from the second snapshot test</div>}
      actionDisabled={true}
      actionText="Submit"
      action={(f) => f}
    />,
  );
  expect(container.firstChild).toMatchSnapshot();
});
