import React from 'react';
import AJNavCircle from '../src/AJNavCircle/AJNavCircle';
import { render } from '@testing-library/react';

/**
 * Snapshot test for the {@link ../../components/AJNavCircle} component.
 * @author Andrew Jarombek
 * @since 12/29/2019
 */

it('renders correctly', () => {
  const { container } = render(<AJNavCircle height="40px" active={true} direction="right" onClick={(f) => f} />);
  expect(container.firstChild).toMatchSnapshot();
});
