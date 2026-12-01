import { describe, expect, it } from 'vitest';
import { guessMs, measuredWordTimes, tilesMatchLine, wordAt, wordsOf, wordTimes } from '../src/lib/wordLight';

/*
 * Word by word light (the owner's request, 17 November 2026): while a Dutch line is said, the word
 * being said lights up, so a learner can say it along. This is the arithmetic only: given a text and
 * how long it sounds, when does each word start and end? It knows no card and no screen, so every
 * place that shows a Dutch line can use it (src/lib/wordLight.ts).
 */

const SENTENCE = 'Staat de proeftijd in mijn contract?';

describe('wordTimes: when each word is said', () => {
  it('splits a line into its words and keeps the punctuation on the word', () => {
    const words = wordTimes(SENTENCE, 3000).map((w) => w.text);
    expect(words).toEqual(['Staat', 'de', 'proeftijd', 'in', 'mijn', 'contract?']);
  });

  it('starts at 0, ends at the total, and the words follow each other without a gap', () => {
    const times = wordTimes(SENTENCE, 3000);
    expect(times[0].start).toBe(0);
    expect(times[times.length - 1].end).toBeCloseTo(3000, 5);
    times.slice(1).forEach((w, i) => expect(w.start).toBeCloseTo(times[i].end, 5));
  });

  it('gives a longer word more time than a short one', () => {
    const times = wordTimes(SENTENCE, 3000);
    const length = (text: string) => {
      const w = times.find((t) => t.text === text)!;
      return w.end - w.start;
    };
    expect(length('proeftijd')).toBeGreaterThan(length('de'));
    expect(length('contract?')).toBeGreaterThan(length('in'));
  });

  it('keeps a word lit a little longer before a comma or a full stop (the voice pauses)', () => {
    const withComma = wordTimes('Ja, graag', 2000)[0];
    const without = wordTimes('Ja graag', 2000)[0];
    expect(withComma.end - withComma.start).toBeGreaterThan(without.end - without.start);
  });

  it('is slower when the sound is longer: the same shares, stretched over the longer time', () => {
    // The words share the line without its closing silence (200 ms); the last word stays lit through it.
    const fast = wordTimes(SENTENCE, 2000);
    const slow = wordTimes(SENTENCE, 4000);
    fast.forEach((w, i) => {
      expect(slow[i].start / 3800).toBeCloseTo(w.start / 1800, 5);
      if (i < fast.length - 1) expect(slow[i].end / 3800).toBeCloseTo(w.end / 1800, 5);
    });
    expect(slow[slow.length - 1].end).toBe(4000);
  });

  it('counts a Dutch word by its sounds, not its letters (ij, oe, aa are one beat each)', () => {
    const [kort, lang] = wordTimes('mijn proeftijd', 2000);
    // "mijn" is one beat, "proeftijd" two: the long word gets about twice the time (its closing silence aside).
    expect((lang.end - 200 - lang.start) / (kort.end - kort.start)).toBeCloseTo(2, 1);
  });

  it('counts the breath after a comma longer than after a full stop inside a line (measured, 1 December 2026)', () => {
    const comma = wordTimes('Ja, ik kom', 2000)[1].start;
    const stop = wordTimes('Ja. Ik kom', 2000)[1].start;
    expect(comma).toBeGreaterThan(stop);
  });

  it('gives nothing for an empty line, and never a word of zero length', () => {
    expect(wordTimes('', 3000)).toEqual([]);
    expect(wordTimes('   ', 3000)).toEqual([]);
    wordTimes('Ja.', 0.0001).forEach((w) => expect(w.end).toBeGreaterThanOrEqual(w.start));
  });

  it('copes with one word, with extra spaces and with a number', () => {
    expect(wordTimes('Hallo', 800)).toEqual([{ text: 'Hallo', start: 0, end: 800 }]);
    expect(wordTimes('  Ik   werk  op 3 mei ', 2000).map((w) => w.text)).toEqual(['Ik', 'werk', 'op', '3', 'mei']);
  });
});

describe('wordAt: which word is lit at a moment', () => {
  const times = wordTimes(SENTENCE, 3000);

  it('is the word whose time it is', () => {
    expect(wordAt(times, 0)).toBe(0);
    expect(wordAt(times, times[2].start + 1)).toBe(2);
    expect(wordAt(times, times[5].end - 1)).toBe(5);
  });

  it('lights no word before the start or after the end', () => {
    expect(wordAt(times, -1)).toBe(-1);
    expect(wordAt(times, 3000)).toBe(-1);
    expect(wordAt(times, 99999)).toBe(-1);
  });

  it('lights no word when there are none', () => {
    expect(wordAt([], 10)).toBe(-1);
  });
});

describe('wordsOf: the words of a line, as they are lit', () => {
  it('is the same split wordTimes uses', () => {
    expect(wordsOf(SENTENCE)).toEqual(wordTimes(SENTENCE, 1000).map((w) => w.text));
    expect(wordsOf('  Ik   werk ')).toEqual(['Ik', 'werk']);
    expect(wordsOf('')).toEqual([]);
  });
});

describe('guessMs: how long a line sounds when nothing reports it (the phone voice)', () => {
  it('is longer for a longer line, and nothing for an empty one', () => {
    expect(guessMs('Ja', false)).toBeGreaterThan(0);
    expect(guessMs(SENTENCE, false)).toBeGreaterThan(guessMs('Ja', false));
    expect(guessMs('', false)).toBe(0);
  });

  it('is longer on the turtle than at the normal pace', () => {
    expect(guessMs(SENTENCE, true)).toBeGreaterThan(guessMs(SENTENCE, false));
  });

  it('is about what a person needs: a sentence of six words takes a few seconds, not a few hundredths', () => {
    const ms = guessMs(SENTENCE, false);
    expect(ms).toBeGreaterThan(1500);
    expect(ms).toBeLessThan(5000);
  });
});

describe('tilesMatchLine: do the tiles of a built sentence follow the line that is said', () => {
  const tiles = ['Hoeveel', 'uur', 'werk', 'ik', 'per', 'week'];

  it('is true when the tiles are the words of the line, punctuation aside', () => {
    expect(tilesMatchLine(tiles, 'Hoeveel uur werk ik per week?')).toBe(true);
  });

  it('is false for another order of the same words (the line said is not the one built)', () => {
    expect(tilesMatchLine(tiles, 'Per week werk ik hoeveel uur?')).toBe(false);
  });

  it('is false for another number of words, and for nothing at all', () => {
    expect(tilesMatchLine(tiles, 'Hoeveel uur werk ik?')).toBe(false);
    expect(tilesMatchLine([], '')).toBe(false);
  });

  it('is false when a lone dash or sign would make the counts differ (the tile and the light would drift apart)', () => {
    expect(tilesMatchLine(['Ik', 'werk', 'hier'], 'Ik werk - hier')).toBe(false);
  });
});

/** A sentence built in another right order (the owner, 23 November 2026: some lines did not light). */
describe('the line of the order built', () => {
  it('is the sentence, or the alt whose words are the tiles; then its tiles light one for one', async () => {
    const { orderLine } = await import('../src/lib/answers');
    const s = { nl: 'Vandaag ben ik ziek.', alt: ['Ik ben vandaag ziek.'] };
    expect(orderLine(s, ['Vandaag', 'ben', 'ik', 'ziek'])).toBe('Vandaag ben ik ziek.');
    expect(orderLine(s, ['ik', 'ben', 'vandaag', 'ziek'])).toBe('Ik ben vandaag ziek.');
    expect(tilesMatchLine(['Ik', 'ben', 'vandaag', 'ziek'], orderLine(s, ['Ik', 'ben', 'vandaag', 'ziek']))).toBe(true);
    // Not one of its orders: the sentence itself.
    expect(orderLine(s, ['ziek', 'ik'])).toBe('Vandaag ben ik ziek.');
  });
});

describe('measuredWordTimes: the light on the times measured in the recording (30 November 2026)', () => {
  // "Hallo, ik ben nieuw." by Thijmen, measured with scripts/voices/word-times.py: a long breath after the comma.
  const LINE = 'Hallo, ik ben nieuw.';
  const PAIRS = [[0, 280], [860, 940], [940, 1080], [1080, 1500]];

  it('starts each word when the voice says it', () => {
    expect(measuredWordTimes(LINE, PAIRS, 1)?.map((w) => w.start)).toEqual([0, 860, 940, 1080]);
  });

  it('keeps a word lit through the breath after it, until the next word starts (no flicker)', () => {
    const times = measuredWordTimes(LINE, PAIRS, 1)!;
    expect(times[0].end).toBe(860);
    expect(wordAt(times, 500)).toBe(0);
  });

  it('ends the last word where the voice ends it', () => {
    expect(measuredWordTimes(LINE, PAIRS, 1)?.at(-1)?.end).toBe(1500);
  });

  it('follows the rate the recording plays at: at half speed every moment is twice as late', () => {
    expect(measuredWordTimes(LINE, PAIRS, 0.5)?.map((w) => w.start)).toEqual([0, 1720, 1880, 2160]);
  });

  it('keeps the written words, punctuation and all', () => {
    expect(measuredWordTimes(LINE, PAIRS, 1)?.map((w) => w.text)).toEqual(wordsOf(LINE));
  });

  it('gives nothing when the measured words are not the words of the line (the text changed since): the light guesses then', () => {
    expect(measuredWordTimes(LINE, PAIRS.slice(0, 3), 1)).toBeUndefined();
    expect(measuredWordTimes(LINE, [], 1)).toBeUndefined();
  });

  it('gives nothing for broken numbers, rather than a light that jumps about', () => {
    expect(measuredWordTimes(LINE, [[0, 280], [860, 940], [940, Number.NaN], [1080, 1500]], 1)).toBeUndefined();
    expect(measuredWordTimes(LINE, [[0, 280], [900, 940], [860, 1080], [1080, 1500]], 1)).toBeUndefined();
  });
});
