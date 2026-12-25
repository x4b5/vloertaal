import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FIT_STEPS_SCREEN, spreadPages } from '../src/components/FitScreen';

const side = (s: string) => s.startsWith('i');

describe('every lesson screen on one screen (Xavier, 25 December 2026)', () => {
  it('spreads a long page over pages, in order, nothing lost', () => {
    const pages = spreadPages(['a', 'b', 'c', 'd', 'e'], (page) => page.length <= 2, side);
    expect(pages).toEqual([['a', 'b'], ['c', 'd'], ['e']]);
  });
  it('keeps one page when all of it fits', () => {
    expect(spreadPages(['a', 'b'], () => true, side)).toEqual([['a', 'b']]);
  });
  it('gives a line that is too tall by itself a page', () => {
    expect(spreadPages(['a', 'b'], () => false, side)).toEqual([['a'], ['b']]);
  });
  it('never leaves only the side matter (ⓘ, the source) on the last page', () => {
    expect(spreadPages(['a', 'b', 'c', 'i1', 'i2'], (page) => page.length <= 3, side)).toEqual([['a', 'b'], ['c', 'i1', 'i2']]);
  });
  it('has sizes for every step', () => {
    const css = readFileSync('src/fit.css', 'utf8');
    for (let n = 1; n <= FIT_STEPS_SCREEN; n++) expect(css).toContain(`.player[data-fit~='${n}']`);
  });
});
