import React from 'react';
import AJNavList from '../src/AJNavList/AJNavList';
import { render } from '@testing-library/react';

/**
 * Snapshot test for the {@link ../../components/AJNavList} component.
 * @author Andrew Jarombek
 * @since 2/18/2020
 */

it('renders correctly', () => {
  const { container } = render(
    <AJNavList
      items={[
        { content: 'Home', onClick: () => {} },
        { content: 'Profile', onClick: () => {} },
      ]}
    />,
  );
  expect(container.firstChild).toMatchSnapshot();
});
