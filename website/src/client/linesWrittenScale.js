/**
 * Y-axis scale for the lines written charts.  Each power of ten is taller than the one below it, with 10K to 100K
 * taking up half of the space between 1 and 100K.
 * @author Andrew Jarombek
 * @since 12/22/2026
 */

import { scalePow } from 'd3-scale';

// How much taller each power of ten is than the one below it.  This is the ratio r where the last of five steps is as
// tall as the first four combined: r^4 = 1 + r + r^2 + r^3
const STEP_GROWTH = 1.9276;

export const LINES_WRITTEN_TICKS = [1, 10, 100, 1_000, 10_000, 100_000];

export const linesWrittenScale = scalePow().exponent(Math.log10(STEP_GROWTH));
