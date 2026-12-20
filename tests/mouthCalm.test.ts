import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { applyCalm, learnerWantsStill, stillMotion } from '../src/lib/calm';

/**
 * The mouth of "Hoe zeg je het?" moves after a tap also when the phone or laptop asks for less
 * motion (Windows' animation effects off: the owner, 5 November 2026); it stays still only when the
 * learner chose "Rustig scherm: aan" in the app. Since 20 December 2026 not even then: Sfeer
 * "Kalm" takes away the play, not the help (the owner), so the mouth and the lit words go on.
 */
const reduced = (on: boolean) => {
  // No DOM in these tests: a bare <html> with its dataset, and the browser's matchMedia.
  vi.stubGlobal('document', { documentElement: { dataset: {} as Record<string, string> } });
  vi.stubGlobal('window', { matchMedia: (q: string) => ({ matches: on && q.includes('reduce') }) });
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('the mouth and "less motion"', () => {
  it('the phone asks for less motion: other motion stops, the mouth may move', () => {
    reduced(true);
    applyCalm('auto');
    expect(stillMotion()).toBe(true);
    expect(learnerWantsStill()).toBe(false);
  });
  it('the learner chose Kalm: known as such (learnerWantsStill)', () => {
    reduced(false);
    applyCalm('on');
    expect(learnerWantsStill()).toBe(true);
  });
  it('Rustig scherm uit: everything moves', () => {
    reduced(false);
    applyCalm('off');
    expect(stillMotion()).toBe(false);
    expect(learnerWantsStill()).toBe(false);
  });
});

describe('Kalm keeps the help (the owner, 20 December 2026)', () => {
  it('the mouth and the lit words do not ask whether the learner chose Kalm', () => {
    for (const f of ['src/components/Mouth.tsx', 'src/components/SpokenWords.tsx']) {
      expect(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), f).not.toMatch(/learnerWantsStill/);
    }
  });
});
