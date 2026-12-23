import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { units } from '../src/content/curriculum';
import { INK_LIVE, inkOn, readInkParam } from '../src/lib/inkStyle';
import { warm } from '../src/pictures/ink';
import inkLines from '../src/pictures/inkLines';
import { SKIN } from '../src/pictures/kit';
import words from '../src/pictures/words';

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

  it('has a line for every drawn word of the first topic, and none without a drawing', () => {
    const first = units.find((u) => u.id === 'u.firstday')!.lessons.flatMap((l) => l.words.map((w) => w.id)).filter((id) => words[id]);
    expect(first.filter((id) => !inkLines[id])).toEqual([]);
    expect(Object.keys(inkLines).filter((id) => !words[id])).toEqual([]);
  });

  it('warms the colours, but never skin or what is not a colour', () => {
    expect(warm('#2f78b4')).not.toBe('#2f78b4');
    for (const c of Object.values(SKIN).flat()) expect(warm(c)).toBe(c);
    for (const v of ['none', '#fff', 'url(#a)']) expect(warm(v)).toBe(v);
  });
});
