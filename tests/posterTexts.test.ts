import { describe, expect, it } from 'vitest';
import { LANG_CODES } from '../src/i18n/meta';
import { posterTexts, sentences } from '../scripts/posters/texts';

/**
 * The posters (scripts/posters) use only the app's own strings. If a help language loses one,
 * this fails here, not at print time.
 */
describe('poster texts', () => {
  it.each(LANG_CODES)('%s has every poster string', (code) => {
    const t = posterTexts(code);
    for (const s of [t.title, t.sub, ...t.points, t.scan, t.learn, t.kicker, t.newWords]) expect(s.trim()).not.toBe('');
    expect(t.gloss('u.firstday').trim()).not.toBe('');
  });

  it('takes the first sentences, also with Arabic and Ethiopic stops', () => {
    expect(sentences('No account. No name. Everything stays.', 2)).toBe('No account. No name.');
    expect(sentences('ኣካውንት የለን። ስም የለን። ኩሉ።', 2)).toBe('ኣካውንት የለን። ስም የለን።');
    expect(sentences('هل؟ نعم. لا.', 1)).toBe('هل؟');
    expect(sentences('No stop at all', 1)).toBe('No stop at all');
  });
});
