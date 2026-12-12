import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SpeakExercise } from '../src/components/Speaking';
import { getHelpLanguage } from '../src/i18n/all';
import { uiNl } from '../src/i18n/nl';
import { allCountriesTaalUnits, allLessons, findLesson } from '../src/content/curriculum';
import type { Dialogue, Lesson } from '../src/content/types';
import { isMixLesson } from '../src/content/review';
import { hasClip, setRecordedIndex, type ElevenIndex } from '../src/lib/audio';
import { buildLesson, TURN_LONG, type Exercise } from '../src/lib/exercises';
import { dailyLesson } from '../src/lib/spaced';
import index from '../public/audio-el/voices.json';

/**
 * "Wat zeg je?" (stap 2, audit-didactiek punt 1 en 2): in a lesson with a chat the learner hears
 * the colleague and says the reply first, then hears it. Right after the chat since 4 November
 * 2026 (the owner's request): the chat teaches the reply, the turn asks it. Before the chat it
 * asked a reply not learned yet ("Fijne avond!" in l.hello: "Tot morgen!") and gave the chat's
 * answer away.
 */

setRecordedIndex(index as ElevenIndex, null);
/** As the lesson player asks it (LessonPlayer, recordedAtStart): a recording of this line? */
const recorded = (text: string) => hasClip(text, 'piper:ariel');
const all = () => true;

type Speak = Extract<Exercise, { kind: 'speak' }>;
/** The chat of the lesson before in the unit (not a mixed review), as the second turn asks it. */
function earlierChat(lesson: Lesson): Dialogue | undefined {
  const unit = allCountriesTaalUnits().find((u) => u.lessons.includes(lesson));
  const at = unit ? unit.lessons.indexOf(lesson) : -1;
  const before = at > 0 ? unit!.lessons[at - 1] : undefined;
  return before && !isMixLesson(before) ? before.dialogues?.[0] : undefined;
}
const turnOf = (list: Exercise[]) => list.filter((e): e is Speak => e.kind === 'speak' && Boolean(e.turn));
const ownLessons = allLessons.filter((l) => !l.steps?.length && !isMixLesson(l) && !l.repeat);

describe('"Wat zeg je?" after the chat', () => {
  const hello = findLesson('l.hello')!.lesson;

  it('comes right after the chat of the same dialogue, with its reply to say', () => {
    const list = buildLesson(hello, { review: false, seed: 1, speak: true, recorded: all });
    const [turn] = turnOf(list);
    expect(turn).toBeDefined();
    const at = list.indexOf(turn);
    const chat = list[at - 1];
    expect(chat.kind).toBe('chat');
    if (chat.kind !== 'chat') return;
    expect(chat.reverse).toBeUndefined();
    expect(chat.dialogue).toBe(turn.turn);
    expect(turn.item).toEqual({ id: chat.dialogue.reply.id, nl: chat.dialogue.reply.nl, en: chat.dialogue.reply.en });
    // A second speaking exercise too: the sentence of "Probeer het vandaag" at the end (in the
    // place of the usual "say it", tests/workTurn.test.ts).
    expect(list.filter((e) => e.kind === 'speak')).toHaveLength(2);
  });

  it('is only there with a recording of both lines of the chat (public/audio-el/voices.json)', () => {
    let some = 0;
    for (const lesson of ownLessons) {
      const list = buildLesson(lesson, { review: false, seed: 3, speak: true, recorded });
      for (const t of turnOf(list)) {
        some++;
        expect(hasClip(t.turn!.prompt.nl, 'piper:daniel'), t.turn!.prompt.id).toBe(true);
        expect(hasClip(t.turn!.reply.nl, 'piper:ariel'), t.turn!.reply.id).toBe(true);
        expect(hasClip(t.turn!.reply.nl, 'piper:thijmen'), t.turn!.reply.id).toBe(true);
      }
    }
    expect(some).toBeGreaterThan(50);
    // No recording of the reply: no turn.
    const noReply = (t: string) => t !== hello.dialogues![0].reply.nl;
    expect(turnOf(buildLesson(hello, { review: false, seed: 1, speak: true, recorded: noReply }))).toHaveLength(0);
  });

  it('is not there without the check, with speaking off, or without sound', () => {
    for (const opts of [{ speak: true }, { speak: false, recorded: all }, { speak: true, quiet: true, recorded: all }]) {
      const list = buildLesson(hello, { review: false, seed: 1, ...opts });
      expect(list.some((e) => e.kind === 'speak' && e.turn)).toBe(false);
    }
  });

  it('is not in "Herhaal vandaag", a topic\'s review, or the shorter lesson after many mistakes', () => {
    const daily = dailyLesson(['w.hallo', 'w.goedemorgen', 'w.ja', 'w.nee', 'w.collega', 'w.baas']);
    expect(turnOf(buildLesson(daily, { review: true, seed: 1, speak: true, recorded: all }))).toHaveLength(0);
    for (const mix of allLessons.filter((l) => !l.steps?.length && (isMixLesson(l) || l.repeat))) {
      expect(turnOf(buildLesson(mix, { review: true, seed: 1, speak: true, recorded: all })), mix.id).toHaveLength(0);
    }
    expect(turnOf(buildLesson(hello, { review: false, seed: 1, speak: true, easy: true, recorded: all }))).toHaveLength(0);
  });

  it('asks only a reply the lesson has just taught: its chat comes first (l.hello: "Fijne avond!" / "Tot morgen!")', () => {
    for (const lesson of ownLessons) {
      for (const seed of [1, 42]) {
        const list = buildLesson(lesson, { review: false, seed, speak: true, recorded: all });
        // The second turn (`before`, 5 December 2026) asks the chat of the lesson before: below.
        for (const t of turnOf(list).filter((x) => !x.before)) {
          const chatAt = list.findIndex((e) => e.kind === 'chat' && !e.reverse && e.dialogue === t.turn);
          expect(chatAt, lesson.id).toBeGreaterThanOrEqual(0);
          expect(chatAt, lesson.id).toBe(list.indexOf(t) - 1);
        }
      }
    }
    const list = buildLesson(hello, { review: false, seed: 1, speak: true, recorded: all });
    const [turn] = turnOf(list);
    expect(turn.turn!.prompt.nl).toBe('Fijne avond!');
    expect(turn.item.nl).toBe('Tot morgen!');
    expect(list.slice(0, list.indexOf(turn)).some((e) => e.kind === 'chat' && e.dialogue.reply.nl === 'Tot morgen!')).toBe(true);
  });

  for (const lesson of ownLessons) {
    it(`${lesson.id}: makes the lesson at most one longer per turn (and its choice of three), and takes the place of a less important exercise in a long one`, () => {
      // The chat of the lesson before in the unit: since 5 December 2026 a second "Wat zeg je?" (the
      // owner's choice after the didactics review: two or three turns a lesson instead of one).
      const earlier = earlierChat(lesson);
      for (const review of [false, true]) {
        for (const seed of [1, 42, 999]) {
          // The same lesson without the turns: the colleague's lines of its chat and of the chat
          // before not recorded (the sentence of "Probeer het vandaag" still is, so its own turn is in both).
          const prompts = new Set([...(lesson.dialogues ?? []), ...(earlier ? [earlier] : [])].map((d) => d.prompt.nl));
          const without = buildLesson(lesson, { review, seed, speak: true, recorded: (t) => !prompts.has(t) });
          const list = buildLesson(lesson, { review, seed, speak: true, recorded: all });
          const turns = turnOf(list);
          const own = turns.filter((t) => !t.before);
          const before = turns.filter((t) => t.before);
          expect(own).toHaveLength(lesson.dialogues?.length ? 1 : 0);
          expect(before.length).toBeLessThanOrEqual(earlier ? 1 : 0);
          if (before.length) expect(before[0].turn).toBe(earlier);
          if (!turns.length) { expect(list).toEqual(without); continue; }
          // The second turn comes with its chat as a choice of three right before it (8 December 2026).
          const recall = before.length ? list[list.indexOf(before[0]) - 1] : undefined;
          if (before.length) expect(recall).toMatchObject({ kind: 'chat', dialogue: earlier });
          if (recall?.kind === 'chat') expect(recall.reverse).toBeUndefined();
          const added = turns.length + (recall ? 1 : 0);
          const rest = list.filter((e) => !turns.includes(e as Speak) && e !== recall);
          // A "say it" right after the turn moves one place on (never two speaking exercises in a
          // row); everything else keeps its order.
          const plain = (xs: Exercise[]) => xs.filter((e) => e.kind !== 'speak');
          const gone = without.filter((e) => !rest.some((r) => JSON.stringify(r) === JSON.stringify(e)));
          // Each exercise added (a turn, the choice before the second) is new or takes the place of one; never more.
          expect(list.length + gone.length).toBe(without.length + added);
          expect(gone.length).toBeLessThanOrEqual(added);
          // The sound cards in front of a Klanken lesson are not counted (lib/exercises.ts klankStepsFor).
          // A long lesson keeps its length, or (the second turn and its choice, the owner's choice of
          // 8 December 2026) is one exercise longer.
          if (without.filter((e) => e.kind !== 'klank').length >= TURN_LONG) {
            expect(list.length).toBeGreaterThanOrEqual(without.length);
            // (and the pick before the sentence of "Probeer het vandaag", one longer where the turns
            // took the room: the owner's choice of 12 December 2026)
            expect(list.length).toBeLessThanOrEqual(without.length + (recall ? 1 : 0) + (list.some((e) => e.kind === 'chat' && e.work) ? 1 : 0));
          }
          for (const g of gone) {
            // Out: the second "what do you hear", the picture choice, the reversed chat, or (for the
            // second turn only) the plain "say it", so the lesson keeps as many speaking exercises.
            expect(['listen', 'dutch', 'meaning', 'chat', 'speak']).toContain(g.kind);
            if (g.kind === 'speak') { expect(before).toHaveLength(1); expect(g.turn ?? g.work).toBeUndefined(); }
            // The picture choice goes too where the pick before the sentence of "Probeer het vandaag" took
            // the second "what do you hear" already (workPick, 12 December 2026).
            const workPicked = without.some((e) => e.kind === 'chat' && e.work);
            if (g.kind === 'dutch' && !before.length && !workPicked) expect(without.some((e) => e.kind === 'chat' && e.reverse)).toBe(true);
            if (g.kind === 'chat') {
              expect(g.reverse).toBe(true);
              // Stap 3: with "Zet het vooraan" in the picture choice's place, the reversed chat makes
              // room; else only for the second turn (that same chat, now said).
              if (!before.length && !workPicked) expect(without.some((e) => e.kind === 'build' && (e.front || e.past))).toBe(true);
            }
          }
          // The other speaking exercises stay (but a "say it" the second turn took the place of).
          expect(rest.filter((e) => e.kind === 'speak')).toEqual(without.filter((e) => e.kind === 'speak' && !gone.includes(e)));
          // Everything else the same, in the same order.
          expect(plain(rest)).toEqual(plain(without.filter((e) => !gone.includes(e))));
          // 21 exercises (22 with the second turn's choice of three), plus the tip's second page ("Zeg het
          // zo", only a phrase to hear) since the tip has two pages, or (a Klanken lesson, without a tip)
          // its sound cards in front.
          expect(list.length - list.filter((e) => (e.kind === 'tip' && e.part === 'say') || e.kind === 'klank').length).toBeLessThanOrEqual(21 + (recall ? 1 : 0) + (list.some((e) => e.kind === 'chat' && e.work) ? 1 : 0));
          // Never two speaking exercises in a row.
          list.forEach((e, i) => { if (e.kind === 'speak') expect(list[i + 1]?.kind).not.toBe('speak'); });
        }
      }
    });
  }
});

describe('a second "Wat zeg je?": the chat of the lesson before, first as a choice of three (5 and 8 December 2026)', () => {
  // The owner's choice after the didactics review: two or three "Wat zeg je?" a lesson instead of one.
  it('gives every lesson of its own two or three turns (but a unit\'s first lesson without a work sentence)', () => {
    let three = 0;
    for (const lesson of ownLessons) {
      const list = buildLesson(lesson, { review: false, seed: 1, speak: true, recorded: all });
      const asks = list.filter((e) => e.kind === 'speak' && (e.turn || e.work));
      expect(asks.length, lesson.id).toBeLessThanOrEqual(3);
      if (asks.length === 3) three++;
      if (!lesson.dialogues?.length) continue;
      if (earlierChat(lesson) || list.some((e) => e.kind === 'speak' && e.work)) expect(asks.length, lesson.id).toBeGreaterThanOrEqual(2);
    }
    expect(three).toBeGreaterThan(20);
  });

  it('asks the chat of the lesson before, before this lesson\'s first sentence, never next to another speaking exercise', () => {
    let some = 0;
    for (const lesson of ownLessons) {
      for (const seed of [1, 42]) {
        const list = buildLesson(lesson, { review: false, seed, speak: true, recorded: all });
        for (const t of turnOf(list).filter((x) => x.before)) {
          some++;
          expect(t.turn, lesson.id).toBe(earlierChat(lesson));
          expect(t.item).toEqual({ id: t.turn!.reply.id, nl: t.turn!.reply.nl, en: t.turn!.reply.en });
          const at = list.indexOf(t);
          expect(['build', 'chat'], lesson.id).toContain(list[at + 1].kind);
          expect(list.slice(0, at).some((e) => e.kind === 'build'), lesson.id).toBe(false);
          // First that chat as a choice of three (8 December 2026: from memory alone, a lesson
          // later, the learner did not know what to say), then the turn.
          const chat = list[at - 1];
          expect(chat.kind, lesson.id).toBe('chat');
          if (chat.kind === 'chat') {
            expect(chat.dialogue).toBe(t.turn);
            expect(chat.reverse).toBeUndefined();
            expect(chat.options).toHaveLength(3);
            expect(chat.options.map((o) => o.id)).toContain(t.turn!.reply.id);
          }
          expect(list[at - 2].kind, lesson.id).not.toBe('speak');
        }
      }
    }
    expect(some).toBeGreaterThan(100);
  });

  it('is only there with a recording of both lines of that chat', () => {
    const lesson = ownLessons.find((l) => earlierChat(l) && turnOf(buildLesson(l, { review: false, seed: 1, speak: true, recorded: all })).some((t) => t.before))!;
    const earlier = earlierChat(lesson)!;
    const list = buildLesson(lesson, { review: false, seed: 1, speak: true, recorded: (t) => t !== earlier.reply.nl });
    expect(turnOf(list).some((t) => t.before)).toBe(false);
  });
});

describe('"Wat zeg je?" on screen (Speaking.tsx)', () => {
  const dialogue = findLesson('l.hello')!.lesson.dialogues![0];
  const ex: Speak = { kind: 'speak', item: { ...dialogue.reply }, turn: dialogue };
  const render = (phase: 'idle' | 'review' | 'off', lang = getHelpLanguage('pl')) =>
    renderToStaticMarkup(createElement(SpeakExercise, { ex, lang, onAnswer: () => {}, phaseForShot: phase }));

  it('asks "Wat zeg je?" with the colleague\'s line, and keeps the reply hidden until it is said', () => {
    const idle = render('idle');
    expect(idle).toContain('Co mówisz?');
    expect(idle).toContain(dialogue.prompt.nl);
    expect(idle).not.toContain(dialogue.reply.nl);
    expect(idle).toContain('say-mic');
    // Without the microphone ("say it out loud"): "Hoor het antwoord" first, then the reply.
    const off = render('off');
    expect(off).not.toContain(dialogue.reply.nl);
    expect(off).toContain('say-reveal');
    expect(off).toContain('Posłuchaj odpowiedzi');
  });

  it('shows the reply after recording, with one "Say it again" (the example and your try play by themselves)', () => {
    const review = render('review');
    expect(review).toContain(dialogue.reply.nl);
    expect(review).toContain('say-again-one');
    // No more self-rating and no two play cards: Continue (the footer) goes on.
    expect(review).not.toContain('say-rate');
    expect(review).not.toContain('say-play-me');
    // "You" are still the neutral person icon in the chat, never a cast member's face.
    expect(review).toContain('ch-me');
  });

  // 5 December 2026 (the owner's choice after the didactics review): instead of a free judgement,
  // two fixed questions to check yourself, each a tap to tick; nothing is graded or blocked.
  it('asks "Zei je alle woorden?" and "Zou je collega het verstaan?" after saying it, unticked, never blocking Continue', () => {
    const pl = getHelpLanguage('pl');
    const review = renderToStaticMarkup(createElement(SpeakExercise, { ex, lang: pl, onAnswer: () => {}, phaseForShot: 'review' }));
    expect(review).toContain('say-check');
    expect(review).toContain('Czy wszystkie słowa zostały powiedziane?');
    expect(review).toContain('Czy koledzy z pracy by cię zrozumieli?');
    expect(uiNl.speakCheckWords).toBe('Zei je alle woorden?');
    expect(uiNl.speakCheckColleague).toBe('Zou je collega het verstaan?');
    expect(review.match(/aria-pressed="false"/g)?.length).toBeGreaterThanOrEqual(2);
    expect(review).not.toContain('say-check-q is-yes');
    // Said out loud ("say it out loud", no recording): the questions once the answer was heard.
    const off = renderToStaticMarkup(createElement(SpeakExercise, { ex, lang: pl, onAnswer: () => {}, phaseForShot: 'off' }));
    expect(off).not.toContain('say-check');
    const plain: Speak = { kind: 'speak', item: { ...findLesson('l.hello')!.lesson.sentences[0] } };
    expect(renderToStaticMarkup(createElement(SpeakExercise, { ex: plain, lang: pl, onAnswer: () => {}, phaseForShot: 'off' }))).toContain('say-check');
    // Before saying it: no questions yet.
    expect(render('idle')).not.toContain('say-check');
  });
});

describe('"Wat zeg je?" in the lesson player (LessonPlayer)', () => {
  it('is built in with the recordings on this phone, at its place before the chat', async () => {
    const { LessonPlayer } = await import('../src/components/LessonPlayer');
    const hello = findLesson('l.hello')!.lesson;
    const at = buildLesson(hello, { review: false, seed: 1, speak: true, recorded }).findIndex((e) => e.kind === 'speak' && e.turn);
    expect(at).toBeGreaterThan(0);
    const noop = () => {};
    const out = renderToStaticMarkup(createElement(LessonPlayer, { lesson: hello, review: false, lang: getHelpLanguage('pl'), startAt: at, onQuit: noop, onFinish: noop }));
    expect(out).toContain('say-turn');
    expect(out).toContain(hello.dialogues![0].prompt.nl);
  });
});
