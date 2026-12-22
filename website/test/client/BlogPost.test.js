/**
 * Tests for the BlogPost component.
 * @author Andrew Jarombek
 * @since 12/19/2019
 */

import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import BlogPost from '../../src/client/BlogPost';

const renderPost = (props) =>
  render(
    <MemoryRouter>
      <BlogPost name="test" title="Test Post" date="2020-06-24" type="Discovery" content={['Content']} {...props} />
    </MemoryRouter>,
  );

test('BlogPost displays the post and its sources', () => {
  const { container } = renderPost({
    sources: [
      { startName: 'Start ', endName: ' End', linkName: 'First', link: 'https://jarombek.com/1' },
      { startName: '', endName: '', linkName: 'Second', link: 'https://jarombek.com/2' },
    ],
  });

  expect(screen.getByRole('link', { name: 'Test Post' }).getAttribute('href')).toBe('/blog/test');
  expect(screen.getByText('DISCOVERY')).toBeTruthy();
  expect(screen.getByText('June 24th, 2020')).toBeTruthy();
  expect([...container.querySelectorAll('.jarombek-blog-source')].map((source) => source.textContent)).toEqual([
    '[1] Start First End',
    '[2] Second',
  ]);
});

test('BlogPost without sources', () => {
  const { container } = renderPost();
  expect(container.querySelector('.jarombek-blog-content').textContent).toBe('Content');
  expect(container.querySelectorAll('.jarombek-blog-source')).toHaveLength(0);
});
