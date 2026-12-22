/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJResponsiveGrid} component.
 * @author Andrew Jarombek
 * @since 12/28/2019
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import AJResponsiveGrid from '../src/AJResponsiveGrid/AJResponsiveGrid';
import AJTextCard from '../src/AJTextCard/AJTextCard';

it('renders its items', () => {
  render(
    <AJResponsiveGrid
      items={[
        <AJTextCard
          key="1"
          title="Card"
          subtitle={<>For Testing</>}
          content={<>Empty Body.</>}
          action={(f) => f}
          actionText="More Info"
        />,
      ]}
    />,
  );
  expect(screen.getByText('Card')).toBeTruthy();
});
