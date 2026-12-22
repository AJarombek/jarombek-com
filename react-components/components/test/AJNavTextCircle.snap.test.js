import React from 'react';
import AJNavTextCircle from '../src/AJNavTextCircle/AJNavTextCircle';
import { render } from '@testing-library/react';

/**
 * Snapshot test for the {@link ../../components/AJNavTextCircle} component.
 * @author Andrew Jarombek
 * @since 12/29/2019
 */

it('renders correctly', () => {
  const { container } = render(
    <AJNavTextCircle
      text="Navigate"
      textSide="left"
      height="40px"
      active={true}
      direction="right"
      onClick={(f) => f}
    />,
  );
  expect(container.firstChild).toMatchSnapshot();
});
