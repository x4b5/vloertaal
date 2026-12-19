import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ui } from '../src/i18n';

/**
 * "Zet het vooraan": "Het werkwoord staat op plek 2." was read as "the second word" (the owner,
 * 19 December 2026: in "Elke dag kijk ik in de app." the verb is the third word). The feedback now
 * counts the places: the words put first are one group with a 1 over it, the verb has a 2, and with
 * more than one word put first one line more says that words that belong together are one place.
 */
const player = readFileSync('src/components/LessonPlayer.tsx', 'utf8');

describe('the places counted in the feedback of "Zet het vooraan"', () => {
  it('the words put first are one group with a 1, the verb has a 2 (the sentence and the tiles)', () => {
    expect(player).toContain('<span className="place-group">{placeNum(1)}{words.slice(0, verbAt).join(\' \')}</span>');
    expect(player).toContain('<span className="verb-mark place-verb">{placeNum(2)}{words[verbAt]}</span>');
    expect(player).toContain('<span key="front" className="ftile-group">{placeNum(1)}{diff.slice(0, verbAt).map(tile)}</span>');
    expect(player).toContain('{i === verbAt && placeNum(2)}');
  });
  it('the numbers are a picture: hidden from a screen reader (the line says it)', () => {
    expect(player).toContain('const placeNum = (n: number) => <span className="place-num" aria-hidden>{n}</span>;');
  });
  it('"one place" only with more than one word put first ("Morgen" alone needs no line more)', () => {
    expect(player).toContain('const frontGroup = verbAt > 1;');
    expect(player).toMatch(/\{verbAt >= 0 && frontGroup && \(\s*<p className="feedback-verb">\s*<NlPair nlFirst nl="Woorden die bij elkaar horen, tellen samen als één plek\."/);
  });
  it('the line in English and in every help language', () => {
    expect(ui('verbPlaceGroup').en).toBe('Words that belong together count as one place.');
    for (const code of ['ar', 'bg', 'de', 'es', 'fa', 'fr', 'pl', 'prs', 'pt', 'ro', 'so', 'ti', 'tr', 'uk']) {
      expect(readFileSync(`src/i18n/${code}.ts`, 'utf8')).toMatch(/verbPlaceGroup: '[^']+'/);
    }
  });
});
