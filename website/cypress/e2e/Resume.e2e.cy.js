/**
 * E2E tests written with Cypress for the resume page.
 * @author Andrew Jarombek
 * @since 12/23/2026
 */

const FIRST_TITLE = 'Beginning at St. Lawrence University';
const SECOND_TITLE = 'First Software Development Experiences';

const isOnSection = (position, title) => {
  cy.get('[class*="jarbek-resume-title-active"]').should('have.length', 1).and('have.text', title);
  cy.get('[class*="jarbek-resume-content-active"]').should('have.length', 1).and('be.visible');
  cy.get('.jarbek-timeline-point-active').should('have.length', position);
};

describe('Resume E2E Tests', () => {
  it('moves forward and back', () => {
    cy.visit('/resume');
    isOnSection(1, FIRST_TITLE);
    cy.get('.jarbek-resume-prev').should('not.exist');

    cy.get('.jarbek-resume-next').click();
    cy.location('search').should('equal', '?page=2');
    isOnSection(2, SECOND_TITLE);

    cy.get('.jarbek-resume-prev').click();
    cy.location('search').should('equal', '?page=1');
    isOnSection(1, FIRST_TITLE);
  });

  it("can't move past the last section", () => {
    cy.visit('/resume?page=5');
    isOnSection(5, 'Moving my Software Ecosystem onto the Cloud');
    cy.get('.jarbek-resume-next').should('not.exist');
  });
});
