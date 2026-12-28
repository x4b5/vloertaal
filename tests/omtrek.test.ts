import { describe, expect, it } from 'vitest';
import { pictureMarkup } from '../src/dev/pictureMarkup';
import { gelijk, lengte, omtrek, pad } from '../src/pictures/omtrek';
import words from '../src/pictures/words';

const vorm = (tagName: string, attrs: Record<string, number>): Element =>
  ({ tagName, hasAttribute: (k: string) => k in attrs, getAttribute: (k: string) => (k in attrs ? String(attrs[k]) : null) }) as unknown as Element;
const eind = (d: string) => pad(d).at(-1)!.at(-1)!.map((n) => +n.toFixed(3) + 0);

/** The outline the pencil follows (src/pictures/potlood.ts, docs/tekenstijl.md "Getekend"). */
describe('the outline of a shape', () => {
  it('has the length of the real shape', () => {
    expect(lengte(omtrek(vorm('circle', { cx: 5, cy: 5, r: 10 }))[0])).toBeCloseTo(2 * Math.PI * 10, 0);
    expect(lengte(omtrek(vorm('rect', { x: 1, y: 2, width: 30, height: 10 }))[0])).toBeCloseTo(80, 5);
    expect(lengte(pad('M0 0H10V10H0Z')[0])).toBeCloseTo(40, 5);
  });

  it('reads every kind of step, also relative ones and arc flags written together', () => {
    expect(eind('M0 0l10 0v5h-4')).toEqual([6, 5]);
    expect(eind('M0 0a5 5 0 0110 0')).toEqual([10, 0]);
    expect(eind('M0 0C1 1 2 1 3 0S5-1 6 0')).toEqual([6, 0]);
    expect(eind('M0 0Q1 1 2 0T4 0')).toEqual([4, 0]);
    expect(pad('M0 0L5 5M10 10L20 20')).toHaveLength(2);
  });

  it('cuts a line in even steps', () => {
    const stappen = gelijk([[0, 0], [10, 0]], 1);
    expect(stappen[0]).toEqual([0, 0]);
    expect(stappen.at(-1)![0]).toBeCloseTo(10, 5);
  });

  it('gets numbers out of every path of every picture', () => {
    const fout = Object.keys(words).filter((id) =>
      [...pictureMarkup(words[id]).matchAll(/ d="([^"]+)"/g)].some(([, d]) => pad(d).some((p) => p.some(([x, y]) => !Number.isFinite(x) || !Number.isFinite(y)))));
    expect(fout).toEqual([]);
  });
});
