import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { pictureMarkup } from '../src/dev/pictureMarkup';
import { SIGNS } from '../src/pictures/borden';
import icons from '../src/pictures/icons';
import { SKIN } from '../src/pictures/kit';
import { lit } from '../src/pictures/licht';
import { platen } from '../src/pictures/platen';
import words from '../src/pictures/words';
import hashes from './fixtures/platen.json';

describe('"Echt licht" (docs/tekenstijl.md)', () => {
  it('knows which shape gets the depth, for the drawing as it is now (else run node scripts/platen.cjs)', () => {
    const known: Record<string, string> = hashes;
    const now = Object.fromEntries([...platen.keys()].map((id) => [id, createHash('sha1').update(pictureMarkup(words[id])).digest('hex').slice(0, 8)]));
    expect(Object.keys(now).filter((id) => known[id] !== now[id])).toEqual([]);
    expect(Object.keys(known).filter((id) => !platen.has(id))).toEqual([]);
  });

  it('gives the depth to a shape with a plain colour', () => {
    const wrong = [...platen].filter(([id, { n }]) => {
      const fills = [...pictureMarkup(words[id]).matchAll(/ fill="([^"]*)"/g)].map((m) => m[1]);
      return !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(fills[n] ?? '');
    });
    expect(wrong.map(([id]) => id)).toEqual([]);
  });

  it('leaves the safety signs flat, and every sign in the list is a picture', () => {
    expect([...SIGNS].filter((id) => platen.has(id))).toEqual([]);
    expect([...SIGNS].filter((id) => !words[id] && !icons[id])).toEqual([]);
  });

  it('goes from lighter to darker, softer on skin', () => {
    const light = (hex: string) => [1, 3, 5].reduce((sum, i) => sum + parseInt(hex.slice(i, i + 2), 16), 0);
    for (const hex of ['#2f78b4', '#f0bb22', ...Object.values(SKIN).flat()]) {
      const [up, own, down] = lit(hex);
      expect(own).toBe(hex);
      expect(light(up)).toBeGreaterThan(light(hex));
      expect(light(down)).toBeLessThan(light(hex));
    }
    const run = (hex: string) => light(lit(hex)[0]) - light(lit(hex)[2]);
    expect(run(SKIN.bram[0])).toBeLessThan(run('#d9a56c'));
  });
});
