/**
 * Unit tests with Jest and Testing Library for the {@link ../../components/AJMobileHamburger} component.
 * @author Andrew Jarombek
 * @since 11/26/2019
 */

import React, { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AJMobileHamburger from '../src/AJMobileHamburger/AJMobileHamburger';

const ACTIVE = /\bajMobileHamburgerActive-\d+/;
const INACTIVE = /\bajMobileHamburgerInactive-\d+/;

it('initially renders inactive', () => {
  const { container } = render(<AJMobileHamburger />);
  const spans = container.querySelectorAll('div > button > span');
  expect(spans).toHaveLength(1);
  expect(spans[0].className).toMatch(INACTIVE);
  expect(spans[0].className).not.toMatch(ACTIVE);
});

it('clicking toggles whether the component is active', () => {
  const { container } = render(<AJMobileHamburger />);
  const span = container.querySelector('span');

  // Clicking the component transforms it into an active state.  The animation is done is CSS.
  fireEvent.click(container.firstChild);
  expect(span.className).toMatch(ACTIVE);
  expect(span.className).not.toMatch(INACTIVE);

  // Clicking the component a second time reverts it into an inactive state.
  fireEvent.click(container.firstChild);
  expect(span.className).not.toMatch(ACTIVE);
  expect(span.className).toMatch(INACTIVE);
});

it('accepts additional onClick logic', () => {
  // The AJMobileHamburger is commonly used for mobile menu dropdowns.  This state simulates
  // displaying or hiding a mobile dropdown based on the status of the AJMobileHamburger.
  const Parent = () => {
    const [visible, setVisible] = useState(false);
    return (
      <div>
        <p>Mobile Dropdown Visible: {visible ? 'Yes' : 'No'}</p>
        <AJMobileHamburger onClick={() => setVisible(!visible)} />
      </div>
    );
  };

  const { container } = render(<Parent />);
  const span = container.querySelector('span');
  const paragraph = container.querySelector('p');
  expect(span.className).not.toMatch(ACTIVE);
  expect(paragraph.textContent).toBe('Mobile Dropdown Visible: No');

  fireEvent.click(screen.getByRole('button'));
  expect(span.className).toMatch(ACTIVE);
  expect(paragraph.textContent).toBe('Mobile Dropdown Visible: Yes');

  fireEvent.click(screen.getByRole('button'));
  expect(span.className).not.toMatch(ACTIVE);
  expect(paragraph.textContent).toBe('Mobile Dropdown Visible: No');
});
