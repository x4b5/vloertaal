import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SpokenWords } from '../src/components/SpokenWords';

/*
 * A Dutch line written word by word, so the word being said can light up (the owner's request,
 * 17 November 2026; src/components/SpokenWords.tsx). At rest nothing is lit and the line reads
 * exactly as before: same words, same spaces, one soft break for a long word (breakable).
 */

const SENTENCE = 'Staat de proeftijd in mijn contract?';
const SHY = '­';

const markup = (text: string) => renderToStaticMarkup(createElement(SpokenWords, { text }));
/** What a reader would read: the tags off, the soft hyphens off. */
const plain = (html: string) => html.replace(/<[^>]*>/g, '').replaceAll(SHY, '');

describe('SpokenWords at rest', () => {
  it('reads exactly like the line (same words, same spaces)', () => {
    expect(plain(markup(SENTENCE))).toBe(SENTENCE);
    expect(plain(markup('  Ik   werk '))).toBe('Ik werk');
  });

  it('has every word as its own piece and lights none', () => {
    const html = markup(SENTENCE);
    expect(html.match(/class="spoken-word"/g)).toHaveLength(6);
    expect(html).not.toContain('spoken-lit');
  });

  it('keeps punctuation on its word', () => {
    expect(markup(SENTENCE)).toContain('>contract?</span>');
  });

  it('gives nothing for an empty line', () => {
    expect(plain(markup(''))).toBe('');
  });
});

describe('the lines of a chat', () => {
  // The owner, 9 December 2026: the words of the right answer light up while it is said, as
  // everywhere else. Every reply to pick is written word by word, and so is a given reply.
  it('are written word by word, in the choices and in a given reply', async () => {
    const { ChatExercise } = await import('../src/components/Exercises');
    const { findLesson } = await import('../src/content/curriculum');
    const { getHelpLanguage } = await import('../src/i18n/all');
    const d = findLesson('l.shift')!.lesson.dialogues![0];
    const render = (reverse: boolean) => renderToStaticMarkup(createElement(ChatExercise as never, {
      ex: { kind: 'chat', dialogue: d, options: [d.reply, d.prompt], reverse }, lang: getHelpLanguage('pl'), locked: false, onAnswer: () => {},
    } as never));
    const choices = (html: string) => html.match(/<span lang="nl" class="choice-nl">.*?<\/span><\/span>/g) ?? [];
    for (const c of choices(render(false))) expect(c).toContain('class="spoken-word"');
    expect(choices(render(false))).toHaveLength(2);
    expect(render(true)).toMatch(/chat-bubble-given"><span class="chat-line" lang="nl"><span class="spoken-word">/);
  });
});

describe('the lines of "Wat zeg je?"', () => {
  // The owner, 9 December 2026: tapping a speaker lights the words of its line while it is said,
  // also in the speaking turn: the colleague's line and, once said, your reply.
  it('are written word by word', async () => {
    const { SpeakExercise } = await import('../src/components/Speaking');
    const { findLesson } = await import('../src/content/curriculum');
    const { getHelpLanguage } = await import('../src/i18n/all');
    const d = findLesson('l.hello')!.lesson.dialogues![0];
    const html = renderToStaticMarkup(createElement(SpeakExercise as never, {
      ex: { kind: 'speak', item: { ...d.reply }, turn: d }, lang: getHelpLanguage('pl'), onAnswer: () => {}, phaseForShot: 'review',
    } as never));
    const lines = html.match(/<span class="chat-line" lang="nl">.*?<\/span><\/span>/g) ?? [];
    expect(lines).toHaveLength(2);
    for (const l of lines) expect(l).toContain('class="spoken-word"');
    expect(plain(lines.join('|'))).toBe(`${d.prompt.nl}|${d.reply.nl}`);
  });
});
