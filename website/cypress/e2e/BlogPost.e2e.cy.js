/**
 * E2E tests written with Cypress for reading a blog post.
 * @author Andrew Jarombek
 * @since 12/23/2026
 */

describe('Blog Post E2E Tests', () => {
  it('opens a post from the list', () => {
    cy.visit('/blog');

    cy.get('.jarombek-blog-preview-title')
      .first()
      .then(($link) => {
        const title = $link.text();
        const path = $link.attr('href');

        cy.wrap($link).click();
        cy.location('pathname').should('equal', path);
        cy.get('.jarombek-blog-title').should('have.text', title);
        cy.get('.jarombek-blog-content').invoke('text').should('have.length.greaterThan', 500);
      });
  });

  it('opens a post by its address', () => {
    cy.visit('/blog/sep-24-2022-data-alignment');

    cy.get('.jarombek-blog-title').should('have.text', 'Understanding Data Alignment in Go');
    cy.get('.jarombek-blog-date').should('have.text', 'September 24th, 2022');
    cy.get('.jarombek-blog-content > p').first().should('contain.text', 'Data alignment in operating systems');
    cy.get('.jarombek-code-snippet code')
      .should('have.length', 7)
      .first()
      .should('contain.text', 'unsafe.Sizeof(false)');
    cy.get('.jarombek-blog-source').should('have.length', 12);
    cy.get('.jarombek-blog-source a')
      .first()
      .should('have.attr', 'href')
      .and('match', /^https?:/);
  });

  it("doesn't show a post that doesn't exist", () => {
    // The website doesn't handle the error, and keeps showing the loading animation
    cy.on('uncaught:exception', (error) => !error.message.includes('Failed to retrieve /data/posts/missing.json: 404'));
    cy.intercept('/data/posts/missing.json').as('post');
    cy.visit('/blog/missing');

    cy.wait('@post').its('response.statusCode').should('equal', 404);
    cy.get('.jarombek-blog-none').should('be.visible');
    cy.get('.jarombek-blog-post').should('not.exist');

    cy.get('.jarombek-blog-footer').should('have.attr', 'href', '/blog');
  });
});
