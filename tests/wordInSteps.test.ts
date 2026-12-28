import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { LessonPlayer } from '../src/components/LessonPlayer';
import { findLesson } from '../src/content/curriculum';
import { ensureLanguage, getHelpLanguage } from '../src/i18n';
import { forgetGoHolds, GO_DELAY_MS, startGoHold } from '../src/lib/goHold';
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

  it('is not asked on a word seen before, nor in the Dutch-only track', () => {
    vi.useFakeTimers();
    startGoHold(`intro:${word.id}`, () => {}).done();
    vi.advanceTimersByTime(GO_DELAY_MS);
    vi.useRealTimers();
    expect(page('pl')).toContain('pic-wait');
    expect(page('nl')).toContain('pic-wait');
  });
});
