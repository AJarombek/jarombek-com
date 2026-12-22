/**
 * Snapshot test for the {@link ../../components/AJTag} component.
 * @author Andrew Jarombek
 * @since 5/17/2020
 */

import React from 'react';
import AJTag from '../src/AJTag/AJTag';
import { render } from '@testing-library/react';

it('renders correctly', () => {
  const { container } = render(<AJTag content="Snapshot Tag" />);
  expect(container.firstChild).toMatchSnapshot();
});

it('renders correctly with all props', () => {
  const { container } = render(<AJTag content={<p>Snapshot Tag</p>} color="#900" />);
  expect(container.firstChild).toMatchSnapshot();
});
