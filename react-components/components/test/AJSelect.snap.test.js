import React from 'react';
import AJSelect from '../src/AJSelect/AJSelect';
import { render } from '@testing-library/react';

/**
 * Snapshot test for the {@link ../../components/AJSelect} component.
 * @author Andrew Jarombek
 * @since 8/29/2020
 */

it('renders correctly', () => {
  const { container } = render(
    <AJSelect
      options={[
        { content: 'Item 1', value: 1 },
        { content: 'Item 2', value: 2 },
      ]}
    />,
  );
  expect(container.firstChild).toMatchSnapshot();
});
