/**
 * Snapshot test for the {@link ../../components/AJSwitchIcon} component.
 * @author Andrew Jarombek
 * @since 1/1/2020
 */

import React from 'react';
import AJSwitchIcon from '../src/AJSwitchIcon/AJSwitchIcon';
import { render } from '@testing-library/react';

it('renders correctly', () => {
  const { container } = render(
    <AJSwitchIcon
      offImageUrl="https://asset.jarombek.com/jarombek.png"
      onImageUrl="https://asset.jarombek.com/jarombek.png"
      onChange={(f) => f}
    />,
  );
  expect(container.firstChild).toMatchSnapshot();
});

it('renders correctly with all props', () => {
  const { container } = render(
    <AJSwitchIcon
      offImageUrl="https://asset.jarombek.com/jarombek.png"
      onImageUrl="https://asset.jarombek.com/jarombek.png"
      onChange={(f) => f}
      initialState={true}
      disabled={true}
    />,
  );
  expect(container.firstChild).toMatchSnapshot();
});
