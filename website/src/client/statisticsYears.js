/**
 * Years shown on the statistics page.
 * @author Andrew Jarombek
 * @since 12/23/2026
 */

/**
 * @return {number[]} Every year from 2014 to the current one.
 */
export const statisticsYears = () =>
  Array.from({ length: new Date().getFullYear() - 2013 }, (_, index) => 2014 + index);

/**
 * @return {{Header: string, accessor: string}[]} A table column for each year.
 */
export const yearColumns = () => statisticsYears().map((year) => ({ Header: `${year}`, accessor: `${year}` }));
