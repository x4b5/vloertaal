import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BreatherChoices } from '../src/components/Breather';
import { LessonPlayer } from '../src/components/LessonPlayer';
import { DailyReview } from '../src/components/Screens';
import { ThemeScene } from '../src/components/ThemeScene';
import { units } from '../src/content/curriculum';
import { THEMES, THEME_UNITS } from '../src/content/themes';
import { getHelpLanguage, registerPack, ui } from '../src/i18n';
import nlPack from '../src/i18n/packs/nl';
import plPack from '../src/i18n/packs/pl';
import { BREATHER_MINUTES, BREATHER_REST_MIN, BREATHER_WORDS_MIN, breatherIn, breatherLikely } from '../src/lib/breather';
import { buildLesson } from '../src/lib/exercises';
import { stepsMinutes } from '../src/lib/lessonTime';
import { DAILY_MAX, dailyLesson } from '../src/lib/spaced';

registerPack(nlPack);
registerPack(plPack);
const words = units.slice(0, 3).flatMap((u) => u.lessons).flatMap((l) => l.words);
const review = (n: number) => dailyLesson(words.slice(0, n).map((w) => w.id));
/** A review with two sentence cards due. */
const dueReview = (n: number) => dailyLesson([...words.slice(0, n).map((w) => w.id), ...units[0].lessons[0].sentences.slice(0, 2).map((x) => x.id)]);
const steps = (n: number) => buildLesson(review(n), { review: true, seed: 2 });
const isWord = (k: string) => ['meaning', 'dutch', 'listen', 'type'].includes(k);
const html = (n: number, at: number, breather = true) => renderToStaticMarkup(createElement(LessonPlayer, {
  lesson: review(n), review: true, exercises: steps(n), startAt: at, breather, lang: getHelpLanguage('pl'), onQuit: () => {}, onFinish: () => {},
}));

describe('the rest halfway "Herhaal vandaag" (src/lib/breather.ts)', () => {
  it('comes after the words and the sentences to build, with all of them before it', () => {
    for (const n of [4, 6, 8, DAILY_MAX]) {
      const list = steps(n);
      const rest = breatherIn(list)!;
      expect(rest, `${n} words`).not.toBeNull();
      expect(list.slice(rest.at).some((e) => isWord(e.kind))).toBe(false);
      expect(list[rest.at - 1].kind).toBe('build');
      expect(list.slice(rest.at).some((e) => e.kind === 'build')).toBe(false);
      expect(new Set(list.slice(0, rest.at).flatMap((e) => ('word' in e ? [e.word.id] : []))).size).toBe(n);
      expect(list.length - rest.at).toBeGreaterThanOrEqual(BREATHER_REST_MIN);
    }
  });

  it('not in a review of a few words, nor with little after them', () => {
    expect(breatherIn(steps(BREATHER_WORDS_MIN - 1))).toBeNull();
    const list = steps(8);
    expect(breatherIn(list.slice(0, breatherIn(list)!.at + BREATHER_REST_MIN - 1))).toBeNull();
    expect(breatherIn([])).toBeNull();
  });

  it('two sentences that are due are built before the rest, also with speaking and the ear training', () => {
    const list = buildLesson(dueReview(DAILY_MAX), { review: true, seed: 2, speak: true });
    const rest = breatherIn(list)!;
    expect(list.slice(0, rest.at).filter((e) => e.kind === 'build')).toHaveLength(2);
    expect(list.slice(rest.at).some((e) => e.kind === 'build')).toBe(false);
    expect(list.slice(0, rest.at).some((e) => e.kind === 'match' || e.kind === 'chat')).toBe(false);
  });

  it('the words and the sentences take about as long as the home card says', () => {
    for (const n of [4, 6, DAILY_MAX]) {
      const list = buildLesson(dueReview(n), { review: true, seed: 2 });
      expect(Math.abs(stepsMinutes(list.slice(0, breatherIn(list)!.at)) - BREATHER_MINUTES), `${n} words`).toBeLessThanOrEqual(n === DAILY_MAX ? 0 : 1);
    }
    expect(breatherLikely(DAILY_MAX)).toBe(true);
    expect(breatherLikely(1)).toBe(false);
  });

  it('two choices on the screen, and no exercise or Continue', () => {
    const h = html(8, breatherIn(steps(8))!.at);
    expect(h).toContain('breather-go');
    expect(h).toContain('breather-done');
    expect(h).toContain(ui('reviewDone', getHelpLanguage('pl')).help as string);
    expect(h).not.toContain('class="exercise');
    expect(h).not.toContain('foot-empty');
    expect(h.match(/breather-word /g)).toHaveLength(8);
  });

  it('only where the lesson asks for it', () => {
    expect(html(8, breatherIn(steps(8))!.at, false)).not.toContain('breather');
    expect(html(8, 0)).not.toContain('breather');
  });

  it('says in the button how long going on takes', () => {
    const h = renderToStaticMarkup(createElement(BreatherChoices, { minutes: 3, lang: getHelpLanguage('nl'), onGo: () => {}, onDone: () => {} }));
    expect(h).toContain('± 3 min');
  });

  it('the home card says how short the words are, not in the work rules', () => {
    const card = (code: 'pl' | 'nl', due: number) => renderToStaticMarkup(createElement(DailyReview, { card: { state: 'due', due, tomorrow: 0, extra: 0 }, lang: getHelpLanguage(code), onDaily: () => {} }));
    expect(card('pl', 8)).toContain('daily-time');
    expect(card('pl', 2)).not.toContain('daily-time');
    expect(card('nl', 6)).not.toContain('daily-time');
  });
});

describe('the place on a topic\'s sign (src/components/ThemeScene.tsx)', () => {
  it('is another drawing for every theme, and only scenery', () => {
    const drawn = THEMES.map((t) => renderToStaticMarkup(createElement(ThemeScene, { unit: THEME_UNITS[t.id].taal[0] })));
    expect(new Set(drawn).size).toBe(THEMES.length);
    THEMES.forEach((t, i) => {
      expect(drawn[i]).toContain(`scene-${t.id.slice(6)}`);
      expect(drawn[i]).toContain('aria-hidden="true"');
      expect(drawn[i]).not.toMatch(/<text|<image|<animate/);
    });
  });
});
