/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJTextButton} component.
 * @author Andrew Jarombek
 * @since 11/23/2019
 */

import React, { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AJTextButton from '../src/AJTextButton/AJTextButton';

it('renders an enabled button', () => {
  const { container } = render(<AJTextButton>Text Button</AJTextButton>);
  expect(container.querySelectorAll('div > button')).toHaveLength(1);
  expect(container.firstChild.className).toMatch(/\bajTextButton-\d+/);
  expect(container.firstChild.className).toMatch(/\bajTextButtonEnabled-\d+/);
});

it('renders a disabled button when the disabled prop is true', () => {
  const { container } = render(<AJTextButton disabled={true}>Text Button</AJTextButton>);
  expect(container.firstChild.className).toMatch(/\bajTextButton-\d+/);
  expect(container.firstChild.className).toMatch(/\bajTextButtonDisabled-\d+/);
});

it('clicking has no impact without an onClick function', () => {
  render(<AJTextButton>Text Button</AJTextButton>);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByRole('button').textContent).toBe('Text Button');
});

it('changes content when clicked using onClick', () => {
  const Parent = () => {
    const [count, setCount] = useState(0);
    return <AJTextButton onClick={() => setCount(count + 1)}>Clicked: {count}</AJTextButton>;
  };

  const { container } = render(<Parent />);
  const button = screen.getByRole('button');
  expect(button.textContent).toBe('Clicked: 0');

  // onClick works if you click the button...
  fireEvent.click(button);
  expect(button.textContent).toBe('Clicked: 1');

  // ... or the div surrounding the button
  fireEvent.click(container.firstChild);
  expect(button.textContent).toBe('Clicked: 2');
});
