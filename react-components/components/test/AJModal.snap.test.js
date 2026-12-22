import React from 'react';
import AJModal from '../src/AJModal/AJModal';
import { render } from '@testing-library/react';

/**
 * Snapshot test for the {@link ../../components/AJModal} component.
 * @author Andrew Jarombek
 * @since 1/5/2020
 */

it('renders correctly', () => {
  const { container } = render(
    <AJModal backdrop={true}>
      <div>Modal Snapshot Test</div>
    </AJModal>,
  );
  expect(container.firstChild).toMatchSnapshot();
});
