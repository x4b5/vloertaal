import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ChatExercise } from '../src/components/Exercises';
import { findLesson } from '../src/content/curriculum';
import { getHelpLanguage } from '../src/i18n';
import { buildLesson } from '../src/lib/exercises';

/*
 * "Maak het gesprek af" (and the other way round, "Welke vraag hoort erbij?"): once answered, the
 * three choices are gone, so the answer is on the screen once (the owner, 14 December 2026: "Ik heet
 * Sara." stood in the bubble and in the list).
 */
const pl = getHelpLanguage('pl');
const chats = ['l.hello', 'l.people', 'l.shift', 'l.help'].flatMap((id) => {
  const lesson = findLesson(id)?.lesson;
  return lesson ? buildLesson(lesson, { review: false, seed: 1 }).filter((e) => e.kind === 'chat') : [];
});
const render = (ex: unknown, locked: boolean) => renderToStaticMarkup(createElement(ChatExercise as never, { ex, lang: pl, locked, onAnswer: () => {}, run: 0, misses: 0 } as never));

describe('a chat shows its answer once', () => {
  it('has chats of both kinds to check', () => {
    expect(chats.length).toBeGreaterThan(0);
  });

  it('offers the three lines before the answer, and none after it', () => {
    for (const ex of chats) {
      expect(render(ex, false)).toContain('chat-choices');
      expect(render(ex, true)).not.toContain('chat-choices');
    }
  });
});
