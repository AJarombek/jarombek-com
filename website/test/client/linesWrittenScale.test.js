/**
 * Tests for the y-axis scale of the lines written charts
 * @author Andrew Jarombek
 * @since 12/22/2026
 */

import { LINES_WRITTEN_TICKS, linesWrittenScale } from '../../src/client/linesWrittenScale';

const scale = linesWrittenScale.copy().domain([1, 100_000]).range([0, 1]);
const heights = LINES_WRITTEN_TICKS.slice(1).map((tick, index) => scale(tick) - scale(LINES_WRITTEN_TICKS[index]));

test('each power of ten is taller than the one below it', () => {
  expect(heights).toEqual([...heights].sort((a, b) => a - b));
  expect(heights[0]).toBeLessThan(0.05);
});

test('10K to 100K is half of the height of the chart', () => {
  expect(heights.at(-1)).toBeCloseTo(0.5, 3);
});
