/**
 * Tests for the smaller React components
 * @author Andrew Jarombek
 * @since 3/21/2018
 */

import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';

import Home from '../../src/client/Home';
import Button from '../../src/client/Button';
import TitleImage from '../../src/client/TitleImage';
import WebsiteTemplate from '../../src/client/WebsiteTemplate';
import Tag from '../../src/client/Tag';
import TagList from '../../src/client/TagList';
import PictureButton from '../../src/client/PictureButton';
import Definition from '../../src/client/Definition';

const renderWithRouter = (element) => render(<MemoryRouter>{element}</MemoryRouter>);

test('Home links to the statistics page', () => {
  renderWithRouter(<Home />);
  expect(screen.getByRole('heading', { name: 'Andrew Jarombek' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'ENGINEERING' }).getAttribute('href')).toBe('/stats');
});

test('Button displays its content', () => {
  render(<Button>Test</Button>);
  expect(screen.getByRole('button', { name: 'Test' })).toBeTruthy();
});

test('TitleImage only has a link when one is given', () => {
  const { rerender } = render(<TitleImage src="github.png" title="Test" />);
  expect(screen.getByText('Test')).toBeTruthy();
  expect(screen.queryByRole('link')).toBeNull();

  rerender(<TitleImage src="github.png" title="Test" link="https://jarombek.com" />);
  expect(screen.getByRole('link').getAttribute('href')).toBe('https://jarombek.com');
});

test('WebsiteTemplate displays the navigation bar and its content', () => {
  renderWithRouter(
    <WebsiteTemplate>
      <p>Hello</p>
    </WebsiteTemplate>,
  );
  expect(screen.getByRole('link', { name: /Andrew Jarombek/ }).getAttribute('href')).toBe('/');
  expect(screen.getByText('Hello')).toBeTruthy();
});

test('Definition links to itself', () => {
  render(<Definition word="Unit Testing">Tests a unit</Definition>);
  expect(screen.getByRole('link', { name: 'Unit Testing' }).getAttribute('href')).toBe('#unit-testing');
  expect(screen.getByText('Tests a unit')).toBeTruthy();
});

test('Tag has the color of its technology', () => {
  const { container } = render(<Tag name="JavaScript" color="javascript" />);
  expect(container.querySelector('.jarombek-tag-color-javascript').textContent).toBe('JavaScript');
});

test('TagList displays its tags', () => {
  render(<TagList tagList={[{ name: 'JavaScript', color: 'javascript' }, { name: 'Go' }]} />);
  expect(screen.getByText('JavaScript')).toBeTruthy();
  expect(screen.getByText('Go')).toBeTruthy();
});

test('TagList without tags', () => {
  render(<TagList />);
  expect(screen.getByText('No Tags')).toBeTruthy();
});

test('PictureButton displays its content', () => {
  render(<PictureButton picture="github.png">Test</PictureButton>);
  expect(screen.getByRole('button', { name: 'Test' })).toBeTruthy();
});
