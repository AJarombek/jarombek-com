import React from 'react';
import AJMobileHamburger from '../src/AJMobileHamburger/AJMobileHamburger';
import { render } from '@testing-library/react';

/**
 * Snapshot test for the {@link ../../components/AJMobileHamburger} component.
 * @author Andrew Jarombek
 * @since 12/19/2019
 */

it('renders correctly', () => {
  const { container } = render(<AJMobileHamburger />);
  expect(container.firstChild).toMatchSnapshot();
});
