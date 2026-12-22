/**
 * Snapshot test for the {@link ../../components/AJTagImage} component.
 * @author Andrew Jarombek
 * @since 5/17/2020
 */

import React from 'react';
import AJTagImage from '../src/AJTagImage/AJTagImage';
import { render } from '@testing-library/react';

it('renders correctly', () => {
  const { container } = render(<AJTagImage content="Snapshot TagImage" picture="https://asset.jarombek.com" />);
  expect(container.firstChild).toMatchSnapshot();
});

it('renders correctly with all props', () => {
  const { container } = render(
    <AJTagImage
      content={<p>Snapshot TagImage</p>}
      color="rgba(145, 244, 238, 0.4)"
      picture="https://asset.jarombek.com"
    />,
  );
  expect(container.firstChild).toMatchSnapshot();
});
