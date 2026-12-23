/**
 * Tests for the years shown on the statistics page
 * @author Andrew Jarombek
 * @since 12/23/2026
 */

import { statisticsYears } from '../../src/client/statisticsYears';

afterEach(() => jest.useRealTimers());

test('years go from 2014 to the current year', () => {
  jest.useFakeTimers({ now: new Date(2017, 5, 1) });
  expect(statisticsYears()).toEqual([2014, 2015, 2016, 2017]);
});
