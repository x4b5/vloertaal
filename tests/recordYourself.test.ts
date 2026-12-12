import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RecordYourself } from '../src/components/RecordYourself';
import { IntroCard, TipCard } from '../src/components/Exercises';
import { cultureTips } from '../src/content/culture';
import { findLesson } from '../src/content/curriculum';
import { getHelpLanguage } from '../src/i18n/all';
import { finishFirstTimes, RECORD_YOURSELF_TIMES, timesShown } from '../src/lib/firstTimes';
import { setMicBlocked } from '../src/lib/speaking';

/*
 * "Neem jezelf op" under "Zeg het hardop." (the owner, 9 December 2026): record yourself and hear
 * it back. The first times on this phone a line says how it works, until the first recording.
 */
const pl = getHelpLanguage('pl');
const recorder = () => {
  vi.stubGlobal('window', globalThis);
  vi.stubGlobal('MediaRecorder', class {});
  vi.stubGlobal('navigator', { mediaDevices: { getUserMedia: () => Promise.reject(new Error('no')) } });
};
const render = (hidden = false) => renderToStaticMarkup(createElement(RecordYourself, { lang: pl, hidden }));

afterEach(() => {
  vi.unstubAllGlobals();
  setMicBlocked(false);
});

describe('Neem jezelf op', () => {
  it('is not there where the phone cannot record, or the microphone failed', () => {
    expect(render()).toBe('');
    recorder();
    setMicBlocked(true);
    expect(render()).toBe('');
  });

  it('is a microphone button that says what it does, in the help language', () => {
    recorder();
    const html = render();
    expect(html).toContain('record-self-mic');
    expect(html).toContain('Nagraj się');
    expect(html).toContain('Record yourself');
  });

  it('explains itself the first times, then no more; at once no more after a recording', () => {
    recorder();
    const before = timesShown('record-yourself');
    for (let i = before; i < RECORD_YOURSELF_TIMES; i++) expect(render()).toContain('record-self-how');
    expect(render()).not.toContain('record-self-how');
    finishFirstTimes('record-yourself', RECORD_YOURSELF_TIMES);
    expect(render()).not.toContain('record-self-how');
  });

  it('keeps its place, unseen, until "Zeg het hardop." shows', () => {
    recorder();
    expect(render(true)).toContain('record-self is-waiting');
    expect(render(true)).toContain('aria-hidden="true"');
  });

  it('is on a tip\'s "Zeg het zo" (a sentence) with sound, not without sound', () => {
    recorder();
    const tip = cultureTips.find((t) => t.id === 'c.gear')!;
    const say = (soundOff: boolean) => renderToStaticMarkup(createElement(TipCard as never, { ex: { kind: 'tip', tip, part: 'say' }, lang: pl, onAnswer: () => {}, soundOff } as never));
    expect(say(false)).toContain('record-self');
    expect(say(true)).not.toContain('record-self');
  });

  it('is not under a word card (12 December 2026: too busy; "Klopte het?" lets the learner compare)', () => {
    recorder();
    const word = findLesson('l.gear')!.lesson.words[0];
    const card = (soundOff: boolean) => renderToStaticMarkup(createElement(IntroCard as never, { ex: { kind: 'intro', word }, lang: pl, onAnswer: () => {}, soundOff } as never));
    expect(card(false)).toContain('say-aloud');
    expect(card(false)).not.toContain('record-self');
    expect(card(true)).not.toContain('record-self');
  });
});
