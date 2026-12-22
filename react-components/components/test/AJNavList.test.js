/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJNavList} component.
 * @author Andrew Jarombek
 * @since 2/18/2020
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AJNavList from '../src/AJNavList/AJNavList';

it('renders its items', () => {
  const { container } = render(
    <AJNavList
      items={[
        { content: 'Home', onClick: () => {} },
        { content: 'Profile', onClick: () => {} },
      ]}
    />,
  );
  expect(container.querySelectorAll('.aj-nav-list')).toHaveLength(1);
  expect(container.querySelectorAll('.aj-nav-list-item')).toHaveLength(2);
});

it('uses an empty array if items is not an array', () => {
  const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

  const { container } = render(<AJNavList items={true} />);
  expect(container.querySelectorAll('.aj-nav-list')).toHaveLength(1);
  expect(container.querySelectorAll('.aj-nav-list-item')).toHaveLength(0);
  expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
});

it('onClick works as expected', () => {
  const funcHome = jest.fn();
  const funcProfile = jest.fn();

  render(
    <AJNavList
      items={[
        { content: 'Home', onClick: funcHome },
        { content: 'Profile', onClick: funcProfile },
      ]}
    />,
  );
  expect(funcHome).not.toHaveBeenCalled();
  expect(funcProfile).not.toHaveBeenCalled();

  fireEvent.click(screen.getByText('Home'));
  expect(funcHome).toHaveBeenCalledTimes(1);
  expect(funcProfile).not.toHaveBeenCalled();

  fireEvent.click(screen.getByText('Profile'));
  expect(funcHome).toHaveBeenCalledTimes(1);
  expect(funcProfile).toHaveBeenCalledTimes(1);
});
