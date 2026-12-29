import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FIT_STEPS_SCREEN, pictureRoom, spreadPages } from '../src/components/FitScreen';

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
  it('lets the drawings grow only through --grow, which FitScreen.ts turns down until all of it fits (28 December 2026)', () => {
    const css = readFileSync('src/fit.css', 'utf8');
    for (const pic of ['.intro-card', '.tip-page-read .tip-pic svg', '.choice-pic:not(.hear-pick-pic)', '.choices-pics svg.pic-emoji']) {
      expect(css, pic).toMatch(new RegExp(`\\.player\\[data-grow\\] [^{]*${pic.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{[^}]*var\\(--grow\\)`));
    }
  });
  it('gives a drawing whose parts come from beside it less width, so that nothing half disappears at the edge', () => {
    expect(pictureRoom(370, 0, 0, false).width).toBe(346);
    expect(pictureRoom(370, 0, 0, true).width).toBe(270); // "Nog een keer" stands beside it
    const far = pictureRoom(370, 0.4, 0.1, true);
    expect(far.width * (1 + 2 * 0.4)).toBeLessThanOrEqual(371);
    expect(far.up).toBe(0.1);
  });
});
