/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJTextCard} component.
 * @author Andrew Jarombek
 * @since 11/27/2019
 */

import React, { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AJTextCard from '../src/AJTextCard/AJTextCard';

it('renders its content in the header, body, and footer', () => {
  const { container } = render(
    <AJTextCard
      title="Test"
      subtitle="Written: 11/27/2019"
      content="Testing..."
      action={(f) => f}
      actionText="Action"
      actionDisabled={false}
    />,
  );
  const text = (selector) => container.firstChild.querySelector(selector).textContent;
  expect(text(':scope > .aj-text-card-header > .aj-text-card-title')).toBe('Test');
  expect(text(':scope > .aj-text-card-header > .aj-text-card-subtitle')).toBe('Written: 11/27/2019');
  expect(text(':scope > .aj-text-card-body > .aj-text-card-content')).toBe('Testing...');
  expect(text(':scope > .aj-text-card-footer')).toBe('Action');
});

describe('action', () => {
  const CountingCard = ({ disabled }) => {
    const [count, setCount] = useState(0);
    return (
      <AJTextCard
        title="Test"
        subtitle={`Times Clicked: ${count}`}
        content="Testing..."
        action={() => setCount(count + 1)}
        actionText="Action"
        actionDisabled={disabled}
      />
    );
  };

  it('occurs when the footer button is clicked', () => {
    const { container } = render(<CountingCard />);
    expect(screen.getByRole('button').disabled).toBe(false);
    expect(screen.getByText('Times Clicked: 0')).toBeTruthy();

    // onClick works if you click the button...
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText('Times Clicked: 1')).toBeTruthy();

    // ... or the div surrounding the button
    fireEvent.click(container.querySelector('.aj-text-card-footer').firstChild);
    expect(screen.getByText('Times Clicked: 2')).toBeTruthy();
  });

  it('does not occur when actionDisabled is true', () => {
    const { container } = render(<CountingCard disabled={true} />);
    fireEvent.click(screen.getByRole('button'));
    fireEvent.click(container.querySelector('.aj-text-card-footer').firstChild);
    expect(screen.getByText('Times Clicked: 0')).toBeTruthy();
  });
});
