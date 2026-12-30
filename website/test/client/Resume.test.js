/**
 * Tests for the slide animation classes on the resume page
 * @author Andrew Jarombek
 * @since 12/30/2026
 */

import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { fireEvent, render } from '@testing-library/react';

import Resume from '../../src/client/Resume';

test('sections slide in the direction of the page change', () => {
  const { container } = render(
    <MemoryRouter initialEntries={['/resume']}>
      <Resume />
    </MemoryRouter>,
  );

  const expectSlides = (...slides) =>
    ['title', 'content', 'tech'].forEach((name) => {
      const prefix = `jarbek-resume-${name}`;
      const classes = [...container.querySelector(`.${prefix}`).children].map(({ className }) => className);
      expect(classes.slice(0, 3)).toEqual(slides.map((slide) => `${prefix}-${slide}`));
    });

  expectSlides('active-right', 'inactive', 'inactive');

  fireEvent.click(container.querySelector('.jarbek-resume-next'));
  expectSlides('just-viewed-left', 'active-right', 'inactive');

  fireEvent.click(container.querySelector('.jarbek-resume-prev'));
  expectSlides('active-left', 'just-viewed-right', 'inactive');
});
