/**
 * E2E tests written with Cypress for the statistics page.
 * @author Andrew Jarombek
 * @since 12/23/2026
 */

const toNumber = (text) => Number(text.replace(/,/g, ''));

/**
 * Check that the last column of a table is sorted.
 * @param {string} header - the header of the last column
 * @param {function(number, number): number} compare - the order the column is expected to have
 */
const isSortedBy = (header, compare) => {
  cy.contains('#jarbek-table', header).within(() => {
    cy.get('th').last().should('have.text', header);
    cy.get('tbody tr td:last-child').should(($cells) => {
      const values = [...$cells].map((cell) => toNumber(cell.textContent));
      expect(values).to.have.length.greaterThan(5);
      expect(values).to.deep.equal([...values].sort(compare));
    });
  });
};

describe('Statistics E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/stats');
  });

  it('shows the graphs with a line for each language', () => {
    cy.request('/data/stats.json').then(({ body: { languages } }) => {
      ['Programming Language Lines Written', 'Programming Language Rankings', 'Top Five Languages'].forEach((title) => {
        cy.contains('h4', title).parent().find('.recharts-line').should('have.length', languages.length);
      });

      cy.get('#jarbek-table tbody tr').should('have.length', languages.length * 2);
    });
  });

  it('has a column for each year since 2014', () => {
    const years = [];
    for (let year = 2014; year <= new Date().getFullYear(); year++) years.push(`${year}`);

    cy.contains('#jarbek-table', 'Total')
      .find('th')
      .should(($headers) => {
        expect([...$headers].map((header) => header.textContent)).to.deep.equal(['Language', ...years, 'Total']);
      });
  });

  it('shows the lines written under the right years', () => {
    cy.contains('#jarbek-table', 'Total')
      .contains('tr', 'JavaScript')
      .find('td')
      .should(($cells) => {
        expect([...$cells].slice(0, 5).map((cell) => cell.textContent)).to.deep.equal([
          'JavaScript',
          '',
          '',
          '2,008',
          '6,663',
        ]);
      });
  });

  it('sorts the languages by lines written and by average rank', () => {
    isSortedBy('Total', (a, b) => b - a);
    isSortedBy('Average Rank', (a, b) => a - b);
  });
});
