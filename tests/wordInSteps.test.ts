import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { LessonPlayer } from '../src/components/LessonPlayer';
import { findLesson } from '../src/content/curriculum';
import { ensureLanguage, getHelpLanguage } from '../src/i18n';
import { forgetGoHolds, GO_DELAY_MS, startGoHold } from '../src/lib/goHold';
import { readMs } from '../src/lib/wordTime';
import { loadPictures } from '../src/pictures';

/*
 * A new word in steps (Xavier, 28 December 2026): first the picture with its meaning and the button
 * "Luister"; only after a tap the Dutch word and its voice. e2e/lesson.flow.ts plays it.
 */
beforeAll(async () => { await Promise.all([ensureLanguage('pl'), ensureLanguage('nl'), loadPictures()]); });
beforeEach(() => forgetGoHolds());

const { lesson } = findLesson('l.gear')!;
const word = lesson.words.find((w) => w.id === 'w.helm')!;
const page = (code: 'pl' | 'nl') => renderToStaticMarkup(createElement(LessonPlayer, {
  lesson, review: false, lang: getHelpLanguage(code), exercises: [{ kind: 'intro', word }], startAt: 0, onQuit: () => {}, onFinish: () => {},
} as never));

describe('a new word in steps', () => {
  it('waits: the meaning shows, the Dutch word not yet, and the picture may move', () => {
    const html = page('pl');
    expect(html).toContain('kask');
    expect(html).toMatch(/class="intro-nl [^"]*is-waiting" aria-hidden="true"/);
    expect(html).not.toContain('pic-wait');
  });

  it('gives time to read first: 0.8 s, longer for a longer word and with "Tijd per woord"', () => {
    expect(readMs('de helm', 1)).toBe(800);
    expect(readMs('de veiligheidsschoenen', 1)).toBeGreaterThan(1300);
    expect(readMs('Waar kan ik mijn veiligheidsschoenen vinden?', 1)).toBe(2000);
    expect(readMs('de helm', 2)).toBe(1600);
  });

  it('is not asked on a word seen before, nor in the Dutch-only track', () => {
    vi.useFakeTimers();
    startGoHold(`intro:${word.id}`, () => {}).done();
    vi.advanceTimersByTime(GO_DELAY_MS);
    vi.useRealTimers();
    expect(page('pl')).toContain('pic-wait');
    expect(page('nl')).toContain('pic-wait');
  });
});
