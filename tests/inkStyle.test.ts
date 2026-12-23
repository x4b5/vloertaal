import { createHash } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { INK_LIVE, inkOn, readInkParam } from '../src/lib/inkStyle';
import { warm } from '../src/pictures/ink';
import icons from '../src/pictures/icons';
import index from '../src/pictures/inkLines/index';
import { SIGNS, inkPath } from '../src/pictures/inkStore';
import { SKIN } from '../src/pictures/kit';
import words from '../src/pictures/words';
import { pictureMarkup } from '../src/dev/pictureMarkup';
import hashes from './fixtures/inkHashes.json';

describe('"Inkt en kleur" (src/lib/inkStyle.ts)', () => {
  const store = new Map<string, string>();
  beforeEach(() => {
    store.clear();
    vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  it('is the standard, and one phone can turn it off and on again', () => {
    expect(INK_LIVE).toBe(true);
    readInkParam('?unit=pay');
    expect(inkOn()).toBe(true);
    readInkParam('?inkt=0');
    expect(inkOn()).toBe(false);
    readInkParam('?unit=pay');
    expect(inkOn()).toBe(false);
    readInkParam('?inkt=1');
    expect(inkOn()).toBe(true);
  });

  it('has an up-to-date ink line for every picture (else run node scripts/ink/make-ink.cjs)', () => {
    const all = { ...icons, ...words };
    const drawn = Object.fromEntries(Object.keys(all).filter((id) => !SIGNS.has(id)).map((id) => [id, createHash('sha1').update(pictureMarkup(all[id])).digest('hex').slice(0, 8)]));
    const known: Record<string, string> = hashes;
    expect(Object.keys(drawn).filter((id) => known[id] !== drawn[id])).toEqual([]);
    expect(Object.keys(known).filter((id) => !drawn[id])).toEqual([]);
  });

  it('keeps the signs without ink, and every sign in the list is a picture', () => {
    const inked = new Set(Object.values(index).flatMap((ids) => ids.split(' ')));
    expect([...SIGNS].filter((id) => inked.has(id))).toEqual([]);
    expect([...SIGNS].filter((id) => !words[id] && !icons[id])).toEqual([]);
  });

  it('reads a stored line back as a path', () => {
    // To (1, 1), then 1 right, then 50 down (a long step).
    expect(inkPath('tttrr~YM')).toBe('M1 1l1 0 0 50z');
    expect(inkPath('tttr ttrt')).toBe('M1 1l1 0zM1 1l0 1z');
  });

  it('warms the colours, but never skin or what is not a colour', () => {
    expect(warm('#2f78b4')).not.toBe('#2f78b4');
    for (const c of Object.values(SKIN).flat()) expect(warm(c)).toBe(c);
    for (const v of ['none', '#fff', 'url(#a)']) expect(warm(v)).toBe(v);
  });
});
