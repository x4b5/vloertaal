import { allWords, beOnlyTaalLessons, taalCourseUnits, teachingLessons } from '../content/curriculum';
import { isMixLesson } from '../content/review';
import { homeCountry, learnerCountry } from '../content/country';
import { beTaalLoaded, taalBeActive } from '../content/taalBe';
import { courseUnits } from '../content/courses';
import { allRegionUnits, regionTaalLessons } from '../content/regio';
import type { RuleStep } from '../content/regels/types';
import { modelQuestion } from '../content/regels/zegHet';
import type { Dialogue, Lesson, Sentence, Unit, Word } from '../content/types';
import { dayKey } from './progress';
import type { Track } from './track';
import { typable } from './typable';
import { hasName, workTryLine } from './workTry';
import { hasPicture } from './wordPicture';

/**
 * "Herhaal vandaag": spaced repetition with a card box (Leitner). Every word the learner met
 * (in the work-rules track: every question of a finished lesson, by its step id) gets a card in
 * box 1. Right in a review moves it one box up and it comes back later (1, 2, 4, 7, 14, 30
 * days); wrong sends it back to box 1, so it comes back tomorrow (a word wrong only in writing,
 * from box 3 on, one box down: wrongCard).
 */
export interface Card {
  /** 1–6 */
  box: number;
  /** Local date (YYYY-MM-DD) from which the word is due again. */
  due: string;
}
export type Cards = Record<string, Card>;

/** Days until the next review, per box. */
export const INTERVALS = [1, 2, 4, 7, 14, 30] as const;
export const MAX_BOX = INTERVALS.length;
/** At most this many words per daily review, so it stays a few minutes. 8 (was 10) since 25 December
 *  2026: its two sentences now come before the rest (src/lib/breather.ts), in the place of two words. */
export const DAILY_MAX = 8;
/** A review needs a few words for its exercises (match board, choices); topped up with the next due. */
const DAILY_MIN = 4;
export const DAILY_ID = 'l.today';

/** The teaching lessons of the language course that plays now (src/content/curriculum.ts taalCourseUnits). */
function taalTeaching() {
  return taalBeActive() ? taalCourseUnits().flatMap((u) => u.lessons).filter((l) => !isMixLesson(l)) : teachingLessons;
}

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

// With the words of the regions' lessons (src/content/regio): they come back like any other word.
// A region's file loads late (only for a learner of that region): rebuilt when one comes in.
// So is the Belgian lessons' file (src/content/taalBe loadBeTaal).
let wordIndex: { key: string; byId: Map<string, Word> } | null = null;
function wordById(): Map<string, Word> {
  const regionLessons = regionTaalLessons();
  const key = `${regionLessons.length}:${beTaalLoaded()}`;
  if (wordIndex?.key !== key) {
    // With the Belgian course's own words ("be.w.…", src/content/taalBe): their cards are found in either country.
    wordIndex = { key, byId: new Map([...allWords, ...beOnlyTaalLessons().filter((l) => !isMixLesson(l)).flatMap((l) => l.words), ...regionLessons.flatMap((l) => l.words)].map((w) => [w.id, w])) };
  }
  return wordIndex.byId;
}

/**
 * After a lesson: new items get a card (back tomorrow); an item answered wrong goes back to box 1
 * (a word wrong only in writing, from MADE_FROM_BOX on, one box down: see wrongCard).
 * The items are word ids (the language course) or the ids of a rules lesson's questions.
 */
export function addLessonItems(cards: Cards, ids: readonly string[], results: Record<string, boolean>, today: string, written?: readonly string[]): Cards {
  const next = { ...cards };
  const writtenSet = new Set(written ?? []);
  for (const id of ids) {
    if (!next[id]) next[id] = { box: 1, due: addDays(today, 1) };
    else if (results[id] === false) next[id] = wrongCard(next[id], writtenSet.has(id), today);
  }
  return next;
}

/** After a lesson of the language course: its words (addLessonItems by word id). */
export function addLessonWords(cards: Cards, words: Word[], results: Record<string, boolean>, today: string, written?: readonly string[]): Cards {
  return addLessonItems(cards, words.map((w) => w.id), results, today, written);
}

/**
 * A card answered wrong comes back tomorrow, in box 1. A word that was wrong only in writing (a
 * dictation: heard and written wrong, every other question on it right; LessonPlayer's
 * LessonResult.written) goes one box down instead, from MADE_FROM_BOX on (the owner's request,
 * 4 November 2026). From that box a word moves up only after a written answer, and one typo too
 * many (answers.ts) sent a word the learner knows and can say back to the start. In the
 * simulation of the week plan (tests/writtenWrong.test.ts) a word of box 3 or higher went back to
 * box 1 15 times in 8 weeks, nearly 9 in 10 of them for the dictation alone; now 2 times.
 * A wrong recognition question (the meaning, a picture, what you hear) still sends it to box 1:
 * then the word itself was not known. (The simulation cannot weigh that rule: it has no
 * forgetting, so there any rule that sends a word back less looks better.)
 */
function wrongCard(card: Card | undefined, writtenOnly: boolean, today: string): Card {
  const box = writtenOnly && card && card.box >= MADE_FROM_BOX ? card.box - 1 : 1;
  return { box, due: addDays(today, 1) };
}

/**
 * From this box on, a card moves up only after an answer the learner made: a word written (not
 * picked from three), a sentence built or said. Recognising it (one of three, a third of the
 * time a lucky guess) is practice without moving up: the card stays in its box and comes back
 * after that box's days again.
 */
export const MADE_FROM_BOX = 3;

/**
 * Must this card's answer be made to move up from MADE_FROM_BOX? A word that can be written
 * (typable): yes. A word that can't (too long, a capital, "BSN"), never gets a made question,
 * so it moves up as before; so does a rules question (no word). Sentence cards are always made.
 */
export function needsMade(id: string): boolean {
  const word = wordById().get(id);
  return word ? typable(word) : isSentenceCard(id);
}

/**
 * After a daily review: right moves a card up a box, wrong sends it back to box 1 (wrongCard). A
 * word that was not due yet (a top-up, dailyWordIds) keeps its box when right: its date moves one
 * day on, so a strong word is not sent away for a month by an early answer.
 * `made` (the language course, LessonPlayer's LessonResult.made): the cards answered with an
 * answer the learner made. With it, a card from MADE_FROM_BOX on that needsMade and was only
 * recognised keeps its box (and its days). Without it (the rules track, or a learner who could
 * not make an answer: another script without writing, no sound) every right answer moves up, as
 * before. The saved cards keep their form: boxes already reached stay.
 * `written` (LessonResult.written): the words that were wrong only in writing; from MADE_FROM_BOX
 * on they go one box down instead of back to box 1 (wrongCard).
 */
export function applyReview(cards: Cards, results: Record<string, boolean>, today: string, made?: readonly string[], almost?: readonly string[], written?: readonly string[]): Cards {
  const next = { ...cards };
  const madeSet = made ? new Set(made) : undefined;
  const almostSet = new Set(almost ?? []);
  const writtenSet = new Set(written ?? []);
  for (const [id, right] of Object.entries(results)) {
    const card = next[id] ?? { box: 1, due: today };
    if (!right) {
      next[id] = wrongCard(next[id], writtenSet.has(id), today);
      continue;
    }
    // Typed almost right (a typo, the article): it stays in its box, back after that box's days;
    // not up (it was not fully right), not back to box 1 (it was not wrong).
    if (right && almostSet.has(id) && card.due <= today) {
      next[id] = { box: card.box, due: addDays(today, INTERVALS[card.box - 1]) };
      continue;
    }
    if (right && card.due > today) {
      next[id] = { box: card.box, due: addDays(card.due, 1) };
      continue;
    }
    if (right && madeSet && card.box >= MADE_FROM_BOX && !madeSet.has(id) && needsMade(id)) {
      next[id] = { box: card.box, due: addDays(today, INTERVALS[card.box - 1]) };
      continue;
    }
    const box = Math.min(card.box + 1, MAX_BOX);
    next[id] = { box, due: addDays(today, INTERVALS[box - 1]) };
  }
  return next;
}

/**
 * Cards for learners from before this feature: the words of their finished lessons, spread over
 * the next days so the first reviews are not one big pile.
 */
export function seedCards(completed: Record<string, unknown>, today: string): Cards {
  const cards: Cards = {};
  let i = 0;
  for (const l of teachingLessons.filter((l) => completed[l.id])) {
    for (const w of l.words) {
      if (cards[w.id]) continue;
      cards[w.id] = { box: 1, due: addDays(today, Math.floor(i / DAILY_MAX)) };
      i++;
    }
  }
  return cards;
}

/** The ids of the words (or, in the work-rules track, the questions) due today (oldest first, then the lowest box). */
export function dueIds(cards: Cards, today: string, track: Track = 'taal'): string[] {
  const known = knownIn(track);
  return Object.entries(cards)
    .filter(([id, c]) => c.due <= today && known(id))
    .sort(([, a], [, b]) => (a.due < b.due ? -1 : a.due > b.due ? 1 : a.box - b.box))
    .map(([id]) => id);
}

/** Cards in this box or lower are weak: a new word, a word answered wrong, one right once since. */
export const WEAK_BOX = 2;
/** At least this many of today's DAILY_MAX places go to weak cards, when that many are due. */
export const WEAK_PLACES = Math.ceil(DAILY_MAX / 2);

/**
 * The words for today's review: up to DAILY_MAX due words, topped up with the next ones to come.
 * At least half of the places (WEAK_PLACES) go to weak words (box 1 and 2) when there are (the
 * owner's request, 4 November 2026): box 1 first, then box 2, and in each the one most recently
 * due first, so a new word (due the day after its lesson) and a word just answered wrong (due the
 * next day) come back at once. The other places go to the oldest due, as before (dueIds), so the
 * backlog still gets its turn. Oldest first alone put those words behind the whole backlog: in the
 * simulation of the week plan (3 sessions a week, a mixed review every 4th, 90% right when
 * recognising, 70% when writing; tests/weakFirst.test.ts) a new word came back after a median 7
 * days and a word answered wrong after 7 too; now after 3 and 2. The price: with far more due than
 * fits, the strong words wait longer, so fewer reach box 4 in 8 weeks (18 instead of 23 of 108);
 * with fewer due ("eerst herhalen, dan nieuw") there is none (40 instead of 36 of 60).
 * The words keep the order of dueIds (oldest first); with DAILY_MAX or fewer due nothing changes.
 * `max`: fewer words, for the warm-up of a lesson (src/lib/warmup.ts).
 */
export function dailyWordIds(cards: Cards, today: string, max = DAILY_MAX): string[] {
  const all = dueIds(cards, today);
  const fresh = (a: string, b: string) => cards[a].box - cards[b].box || (cards[a].due > cards[b].due ? -1 : cards[a].due < cards[b].due ? 1 : 0);
  const weak = all.filter((id) => cards[id].box <= WEAK_BOX).sort(fresh).slice(0, Math.ceil(max / 2));
  const rest = all.filter((id) => !weak.includes(id)).slice(0, max - weak.length);
  const picked = new Set([...weak, ...rest]);
  const due = all.filter((id) => picked.has(id));
  if (!due.length || due.length >= DAILY_MIN) return due;
  const words = wordById();
  const soon = Object.entries(cards)
    .filter(([id, c]) => c.due > today && words.has(id))
    .sort(([, a], [, b]) => (a.due < b.due ? -1 : a.due > b.due ? 1 : a.box - b.box))
    .map(([id]) => id);
  return [...due, ...soon].slice(0, DAILY_MIN);
}

/** A day as a whole number (days since 1 Jan 1970), for a rotation that changes every day. */
export function dayNumber(day: string): number {
  const [y, m, d] = day.split('-').map(Number);
  return Math.round(Date.UTC(y, (m || 1) - 1, d || 1) / 86400000);
}

/**
 * Today's review as a lesson: the words, plus two sentences and one chat from the lessons those
 * words come from, so they come back in use. All items exist already (their sound too). The
 * cards' boxes go along: a word that was right before gets a harder question (exercises.ts).
 *
 * The source lessons go weakest first (the lowest card box among today's words), then the most
 * recent one. Each lesson offers another of its sentences (and chats) from day to day, so over
 * the weeks every sentence of a lesson comes back, not only its first one. The chat comes from
 * the weakest (or most recent) lesson. Deterministic: the same words, cards and day give the same
 * review. `day`: today (YYYY-MM-DD); without it the first sentence of each lesson.
 * On a "Snap je het?" day (isSnapDay) one known sentence comes at the real pace (snapLines); not
 * in an extra round (`extra`: today's review was done already), so it comes once a day at most.
 */
export function dailyLesson(ids: string[], cards: Cards = {}, day?: string, opts: { extra?: boolean } = {}): Lesson {
  const words = ids.map((id) => wordById().get(id)).filter((w): w is Word => Boolean(w));
  // Sentence cards (2 at most) and spoken sentences (SPEAK_DAILY_MAX at most) that came along with today's words.
  const boxSentences = ids.map((id) => sentenceById().get(id)).filter((s): s is Sentence => Boolean(s)).slice(0, SENTENCE_DAILY_MAX);
  const said = ids.filter(isSpeakCard).map((id) => sayLine(id.slice(SPEAK_PREFIX.length))).filter((s): s is Sentence => Boolean(s));
  const [say, ...sayMore] = said.filter((s, i) => said.findIndex((x) => x.id === s.id) === i).slice(0, SPEAK_DAILY_MAX);
  const boxes = Object.fromEntries(words.map((w) => [w.id, cards[w.id]?.box ?? 1]));
  const idSet = new Set(ids);
  const n = day ? dayNumber(day) : 0;
  // The lessons of the course that plays now (in Belgium the Belgian ones: a Belgian word's sentences come along).
  const from = taalTeaching()
    .map((l, at) => ({ l, at, box: Math.min(...l.words.filter((w) => idSet.has(w.id)).map((w) => boxes[w.id] ?? 1)) }))
    .filter(({ box }) => Number.isFinite(box))
    .sort((a, b) => a.box - b.box || b.at - a.at);
  // Four turns every three days. Half a turn a day (as before) locked on parity: on the 2-4-7-14
  // schedule a lesson first reviewed on an even day is 0, 1, 3, 6 turns on, so with 3 sentences
  // it never shows its third (one lesson more, l.agency, moved many lessons onto even days: 47% of
  // the sentences came back in 6 weeks). A whole turn a day brings the same sentence back after
  // any multiple of 3 days (3 = 1 + 2, 6 = 2 + 4, and the 24 days a lesson often waits for its
  // next turn as a source). 4/3 a day turns 3 days into 4 and 24 into 32: another sentence.
  // Over 108 simulated learners 64% came back on average (half a turn 58%, a whole turn 60%).
  // A lesson's place in the course shifts its turn, so lessons reviewed together differ.
  // Back to a whole turn a day (18 October 2026): two lessons more, l.arrive in the first unit and
  // l.notyet in Safety, moved every later lesson one or two places on, and with 4/3 a day only 53%
  // of the sentences of the first 16 units came back in 6 weeks (2 a day: at most 65%). Over 324
  // simulated learners with random mistakes (10, 16 and 22 units done) a whole turn brings back
  // 59.5% on average, 4/3 58.2%, 7/6 59.0%, 2/3 57.6%; with 16 units 58.9% against 54.8%.
  const turn = n;
  const pick = <T>(xs: readonly T[], at: number, k = 0): T | undefined => (xs.length ? xs[(turn + at + k) % xs.length] : undefined);
  const sentences: Sentence[] = [];
  for (const { l, at } of from) {
    if (sentences.length >= 2) break;
    const s = pick(l.sentences, at);
    if (s && !sentences.some((x) => x.nl === s.nl)) sentences.push(s);
  }
  // Only one source lesson: its second sentence comes along as the other one.
  if (sentences.length < 2 && from.length) {
    const { l, at } = from[0];
    const s = pick(l.sentences, at, 1);
    if (s && !sentences.some((x) => x.nl === s.nl)) sentences.push(s);
  }
  // The chat: from a lesson with the weakest words (the most recent of them, on the next day the
  // one before it, and so on), so it is not always the same lesson's chat.
  const chatty = from.filter(({ l }) => l.dialogues?.length);
  const weakest = chatty.filter(({ box }) => box === chatty[0]?.box);
  // The day number alone keeps its parity when a card comes back 2, 4 or 14 days later, so of two
  // equally weak lessons the same one always gave the chat (one lesson more in Safety, l.accident,
  // left about 1 in 8 chats out for 12 weeks). Adding half the day number breaks that lock; the
  // lesson still turns every one or two days.
  // Of the equally weak lessons, the one that is otherwise strongest (the highest mean box over
  // all its words) gives the chat: a strong lesson is among the weakest only on a rare day, while
  // a weak one soon will be again. A turn by the day alone gave each of them the same coin flip
  // on every meeting, and the same two lessons meet again and again (they were learned and are
  // reviewed together): one lesson more in Samenwerken, l.task, left 15% of the chats out for 12
  // weeks. Over 108 simulated learners 97.8% of the chats came back in 12 weeks, none at 90% or
  // less (the turn alone: 94.6%, 28 learners); with random mistakes 95.3% (94.9%).
  const strength = (l: Lesson) => l.words.reduce((a, w) => a + (cards[w.id]?.box ?? 1), 0) / l.words.length;
  const strongest = Math.max(...weakest.map(({ l }) => strength(l)));
  const rare = weakest.filter(({ l }) => strength(l) === strongest);
  const chatFrom = rare.length ? rare[(n + Math.floor(n / 2)) % rare.length] : undefined;
  const chat = chatFrom ? pick(chatFrom.l.dialogues!, chatFrom.at) : undefined;
  const dialogues: Dialogue[] = chat ? [chat] : [];
  // The tip of a source lesson comes back too: of the weakest lesson first, on the next day of
  // the one after it, and so on.
  const tipFrom = from.map(({ l }) => l.id);
  const tipTurn = tipFrom.length ? n % tipFrom.length : 0;
  // Sentence cards that are due go first (they are built); the sentences picked above stay
  // behind them for a review without any (as before the sentence cards).
  const all = [...boxSentences, ...sentences.filter((s) => !boxSentences.some((b) => b.nl === s.nl))];
  // Ear training: once both words of a sound pair (src/content/sounds.ts, and the numbers of
  // l.counting: dertien – dertig) are known, one of them comes back every day by ear, against its
  // partner, each day another one and another voice.
  // Hearing a sound in many voices, again and again over weeks, trains the ear (HVPT; Sakai &
  // Moorman 2018; reports/Leerwetenschap en tweede taal.md, voorstel 11). It is a choice of two
  // pictures, so a pair without pictures stays out (an empty card would be no choice at all).
  const pictured = (id: string) => { const w = wordById().get(id); return Boolean(w && hasPicture(w)); };
  const paired = [...wordById().values()].filter((w) => w.pair && cards[w.id] && cards[w.pair] && pictured(w.id) && pictured(w.pair));
  const earWord = paired.length ? paired[n % paired.length] : undefined;
  const partner = earWord?.pair ? wordById().get(earWord.pair) : undefined;
  const snap = day && isSnapDay(day) && !opts.extra ? snapLines(cards, day, all) : undefined;
  return {
    id: DAILY_ID, title: 'Review today', words, sentences: all, dialogues, repeat: true, boxes, tipFrom: [...tipFrom.slice(tipTurn), ...tipFrom.slice(0, tipTurn)],
    ...(boxSentences.length ? { cardSentences: boxSentences.length } : {}),
    ...(say ? { say } : {}),
    ...(sayMore.length ? { sayMore } : {}),
    ...(earWord && partner ? { ear: { word: earWord, partner, turn: n } } : {}),
    ...(snap ? { snap } : {}),
  };
}

/* ---- "Snap je het?" (Taal): a known sentence at the real pace, then: do you get it? ---- */

/**
 * Learners who are ashamed not to understand nod ("Ja, oké") and then do it wrong. "Snap je het?"
 * (the owner's request, 5 November 2026) lets them practise the other reflex in today's review: a
 * colleague says a sentence they know at the real pace (src/lib/tempo.ts), without the text, and
 * asks "Snap je het?". "Ja, oké." goes straight to what it means (a wrong meaning shows why asking
 * was better); "Kunt u dat herhalen?" (the sentence of l.understand, ASK_AGAIN_ID, recorded) brings
 * the sentence back slowly first. Asking never costs anything: only the meaning question counts,
 * as any question does (lib/exercises.ts snapExercise).
 *
 * Not every day, so it stays a moment and not a routine: every SNAP_EVERY days (by the day number,
 * so a date says whether it comes: isSnapDay), once in that day's review.
 */
export const SNAP_EVERY = 3;
/** A "Snap je het?" day: one day in every SNAP_EVERY, by its day number (dayNumber). */
export const isSnapDay = (day: string): boolean => dayNumber(day) % SNAP_EVERY === 0;
/** The sentence on the button for asking again: "Kunt u dat herhalen?" (l.understand). */
export const ASK_AGAIN_ID = 's.understand.1';
/** Sentences that go along in the day's order: the first that can be heard on the phone is said. */
const SNAP_LINES = 6;
/** Other known sentences for the wrong meanings. */
const SNAP_OTHERS = 6;

/** The sentence "Kunt u dat herhalen?" (always in the course: l.understand). */
export function askAgainLine(): Sentence | undefined {
  return sentenceById().get(ASK_AGAIN_ID);
}

/**
 * The sentences for "Snap je het?" today: those of the course that plays now (in Belgium the
 * Belgian ones) that the learner built in a finished lesson (they have a sentence card), without
 * a name in them (lib/workTry.ts hasName: the character's line, not one for the learner), never
 * "Kunt u dat herhalen?" itself and none built in this review already (`skip`). In the course's
 * order, turned by one every SNAP_EVERY days, so another sentence comes each time. Undefined when
 * there is none, or too few for two other meanings.
 */
export function snapLines(cards: Cards, day: string, skip: readonly Sentence[] = []): Lesson['snap'] | undefined {
  const skipped = new Set(skip.map((s) => s.nl));
  const seen = new Set<string>();
  const known = taalTeaching().flatMap((l) => l.sentences).filter((s) => {
    if (!cards[s.id] || s.id === ASK_AGAIN_ID || hasName(s.nl) || seen.has(s.en)) return false;
    seen.add(s.en);
    return true;
  });
  if (known.length < 3) return undefined;
  const at = Math.floor(dayNumber(day) / SNAP_EVERY) % known.length;
  const turned = [...known.slice(at), ...known.slice(0, at)];
  const lines = turned.filter((s) => !skipped.has(s.nl)).slice(0, SNAP_LINES);
  if (!lines.length) return undefined;
  const others = turned.filter((s) => !lines.includes(s)).slice(0, SNAP_OTHERS);
  return { lines, others };
}

/**
 * The "Herhaal vandaag" card on the path, which stays put all day:
 * - 'due': words are waiting (tap to review);
 * - 'done': today's review is finished, or nothing is due today (the "GEDAAN" stamp);
 * - 'first': lessons are done but no review yet, the first words come back tomorrow.
 * null: no words met yet, so no card.
 * One review per day: after it, leftover due words roll over to tomorrow (an "extra ronde" stays
 * possible); `tomorrow` is how many words come back then, `extra` how many are still due now.
 */
export interface DailyCard {
  state: 'due' | 'done' | 'first';
  /** Words in today's review (due state). */
  due: number;
  tomorrow: number;
  extra: number;
}

export function dailyCard(cards: Cards, today: string, reviewDay?: string, track: Track = 'taal'): DailyCard | null {
  const known = knownIn(track);
  const max = track === 'regels' ? RULE_DAILY_MAX : DAILY_MAX;
  const ids = Object.keys(cards).filter(known);
  if (!ids.length) return null;
  const dueNow = dueIds(cards, today, track).length;
  const tomorrow = Math.min(dueIds(cards, addDays(today, 1), track).length, max);
  if (reviewDay === today) return { state: 'done', due: 0, tomorrow, extra: dueNow };
  // The number on the card is the number the review asks: the language course tops a short
  // review up with the next words (dailyWordIds).
  if (dueNow > 0) return { state: 'due', due: track === 'taal' ? dailyWordIds(cards, today).length : Math.min(dueNow, max), tomorrow, extra: 0 };
  return { state: reviewDay ? 'done' : 'first', due: 0, tomorrow, extra: 0 };
}

/** "N woorden sterker": how many words moved up a box in a review (sentence cards not counted). */
/** A word last practised two weeks ago or longer: before the review it was in a box whose
 *  interval is 14 days or more (INTERVALS: box 5 and 6). */
export const KEPT_FROM_BOX = 5;

/**
 * "Van je woorden van 2 weken of langer geleden wist je er nog 9 van de 10" (the result of a
 * review): of the words (sentence cards left out) that were in box KEPT_FROM_BOX or higher before
 * the review, how many were right. Noticing what stayed builds confidence most (Usher & Pajares
 * 2008), and effort feels like learning less while it works (Kirk-Johnson e.a. 2019);
 * reports/Leerwetenschap en tweede taal.md, voorstel 5.
 */
export function keptCount(before: Cards, results: Record<string, boolean>): { right: number; of: number } {
  let right = 0;
  let of = 0;
  for (const [id, ok] of Object.entries(results)) {
    if (isSentenceCard(id) || (before[id]?.box ?? 0) < KEPT_FROM_BOX) continue;
    of += 1;
    if (ok) right += 1;
  }
  return { right, of };
}

/** Shown only for a few old words and at least half of them right: a moment of "it stayed". */
export const KEPT_MIN = 3;
export const showKept = (k: { right: number; of: number } | undefined) => Boolean(k && k.of >= KEPT_MIN && k.right * 2 >= k.of);

export function strongerCount(before: Cards, after: Cards): number {
  return Object.entries(after).filter(([id, c]) => !isSentenceCard(id) && c.box > (before[id]?.box ?? 0) && before[id] !== undefined).length;
}

/* ---- The work-rules track: "Herhaal vandaag" asks questions of finished lessons again. ---- */

/** At most this many questions in a daily review of the work-rules track. */
export const RULE_DAILY_MAX = 6;

/** The rules questions (graded steps): true/false, what do you do, who do you ask, the payslip, the card. */
export type GradedRuleStep = Extract<RuleStep, { kind: 'truefalse' | 'whatdo' | 'whoask' | 'payslip' | 'card' }>;
const GRADED = new Set<RuleStep['kind']>(['truefalse', 'whatdo', 'whoask', 'payslip', 'card']);
export const isGradedStep = (s: RuleStep): s is GradedRuleStep => GRADED.has(s.kind);

/** A rules step as a question in today's review: a question as it is, a model sentence as
 *  "Wat zeg je?" (content/regels/zegHet.ts), anything else none. */
function asQuestion(s: RuleStep): GradedRuleStep | undefined {
  return isGradedStep(s) ? s : s.kind === 'model' ? modelQuestion(s) : undefined;
}

/** The questions of a rules lesson: the cards it adds to the box (a language lesson has none).
 *  Its model sentence too: that one comes back as "Wat zeg je?". */
export function gradedStepIds(lesson: Lesson): string[] {
  return (lesson.steps ?? []).filter((s) => asQuestion(s)).map((s) => s.id);
}

/** Every question of the rules course by id (the course registers late: rebuilt when it changes). */
let stepIndex: { from: Unit[]; regions: number; byId: Map<string, GradedRuleStep> } | null = null;
function ruleStepById(): Map<string, GradedRuleStep> {
  const from = courseUnits('regels');
  // The regions' rules units (src/content/regio) register late too, with the region's own file.
  const regions = allRegionUnits('regels');
  if (stepIndex?.from !== from || stepIndex.regions !== regions.length) {
    const byId = new Map<string, GradedRuleStep>();
    for (const u of [...from, ...regions]) for (const l of u.lessons) for (const s of l.steps ?? []) { const q = asQuestion(s); if (q) byId.set(s.id, q); }
    stepIndex = { from, regions: regions.length, byId };
  }
  return stepIndex.byId;
}

/** Is this card one of the track's own (a word, or a rules question)? The two tracks share one box. */
function knownIn(track: Track): (id: string) => boolean {
  if (track === 'taal') {
    // Today's review keeps the two countries apart (docs/taal-belgie.md): only the words of the
    // course that plays now (a Belgian word in Belgium, its Dutch twin in the Netherlands), and the regions'.
    const words = wordById();
    if (!taalBeActive()) return (id) => words.has(id) && !id.startsWith('be.');
    const here = new Set(taalCourseUnits().flatMap((u) => u.lessons.flatMap((l) => l.words.map((w) => w.id))));
    return (id) => words.has(id) && (here.has(id) || !allWords.some((w) => w.id === id) && !id.startsWith('be.'));
  }
  const byId = ruleStepById();
  return (id) => byId.has(id);
}

/**
 * The questions for today's review in the work-rules track: up to RULE_DAILY_MAX due ones, oldest
 * first, then the lowest box (the same box logic as words). Nothing is topped up: a question
 * that is not due yet waits for its day (a rules question stands on its own, unlike a word that
 * needs others for a match board).
 */
export function dailyRuleIds(cards: Cards, today: string): string[] {
  return dueIds(cards, today, 'regels').slice(0, RULE_DAILY_MAX);
}

/**
 * Today's review in the work-rules track, as a lesson: only questions (no story, no rule card; a
 * model sentence as "Wat zeg je?"), at most RULE_DAILY_MAX, in the order given. Unknown ids are left out.
 */
export function dailyRuleLesson(ids: readonly string[]): Lesson {
  const byId = ruleStepById();
  const steps = [...new Set(ids)].map((id) => byId.get(id)).filter((s): s is GradedRuleStep => Boolean(s)).slice(0, RULE_DAILY_MAX);
  return { id: DAILY_ID, title: 'Herhaal vandaag', words: [], sentences: [], steps, repeat: true };
}

/* ---- Sentence cards (Taal): the sentences a lesson built, and the sentence it said. ---- */

/**
 * Next to the words, the box holds the sentences of the lessons (by sentence id: built again in
 * today's review) and the sentence said in a lesson's "Zeg het", or in its "Wat zeg je?" on the
 * sentence of "Probeer het vandaag" (by SPEAK_PREFIX + sentence id: said again). The same boxes and days as a word (1, 2, 4, 7, 14, 30). They have a small limit
 * of their own, so the review stays short: SENTENCE_DAILY_MAX sentences to build and
 * SPEAK_DAILY_MAX to say. They come along with today's words (dailyIds): a day with no word due
 * has no review, and the sentences wait for the next one. Saves from before have no sentence
 * cards: their review is as it was (the sentences picked from the words' lessons) until
 * seedSentenceCards (on opening) or a lesson adds some.
 *
 * Speaking is never graded: a spoken sentence moves up a box when it was said (the exercise was
 * done, not skipped), and stays when it was left out.
 */
export const SENTENCE_DAILY_MAX = 2;
// 3 (was 1) since 5 December 2026, the owner's choice after the didactics review: more speaking
// (it is never graded, and Continue is always there, so it stays quick). The first is said where
// the one was (lesson.say), the others earlier in the review (lesson.sayMore, exercises.ts).
export const SPEAK_DAILY_MAX = 3;
export const SPEAK_PREFIX = 'zeg:';
export const speakCardId = (sentenceId: string): string => SPEAK_PREFIX + sentenceId;
export const isSpeakCard = (id: string): boolean => id.startsWith(SPEAK_PREFIX);

// Every sentence of the language course (and of the regions' lessons) by id.
let sentenceIndex: { key: string; byId: Map<string, Sentence> } | null = null;
function sentenceById(): Map<string, Sentence> {
  const regionLessons = regionTaalLessons();
  const key = `${regionLessons.length}:${beTaalLoaded()}`;
  if (sentenceIndex?.key !== key) {
    sentenceIndex = { key, byId: new Map([...teachingLessons, ...beOnlyTaalLessons().filter((l) => !isMixLesson(l)), ...regionLessons].flatMap((l) => l.sentences).map((s) => [s.id, s])) };
  }
  return sentenceIndex.byId;
}

// The sentence of "Probeer het vandaag" of each lesson (lib/workTry.ts) by id: said from memory at
// the end of its lesson (exercises.ts workTurn), so it gets the spoken-sentence card that the
// lesson's "say it" had. Most are the tips' "Zeg het zo" phrases, not sentences of a lesson.
let workIndex: { key: string; byId: Map<string, Sentence> } | null = null;
function workLineById(): Map<string, Sentence> {
  const lessons = [...teachingLessons, ...beOnlyTaalLessons().filter((l) => !isMixLesson(l)), ...regionTaalLessons()];
  const key = `${lessons.length}:${taalBeActive()}:${learnerCountry()}:${homeCountry()}`;
  if (workIndex?.key !== key) {
    const byId = new Map<string, Sentence>();
    for (const l of lessons) {
      const line = workTryLine(l.id);
      if (line) byId.set(line.id, { id: line.id, nl: line.nl, en: line.en });
    }
    workIndex = { key, byId };
  }
  return workIndex.byId;
}

/** A sentence that can be said again (a spoken-sentence card): one of the course, or the sentence of "Probeer het vandaag". */
function sayLine(id: string): Sentence | undefined {
  return sentenceById().get(id) ?? workLineById().get(id);
}

/** A sentence card to build (a sentence id of the course). */
export const isBuildCard = (id: string): boolean => sentenceById().has(id);
/** A sentence card of either kind (built or said): not a word, not a rules question. */
export const isSentenceCard = (id: string): boolean => isSpeakCard(id) || isBuildCard(id);

/** Due cards of one kind, oldest first, then the lowest box (as dueIds). */
function dueOf(cards: Cards, today: string, keep: (id: string) => boolean): string[] {
  return Object.entries(cards)
    .filter(([id, c]) => c.due <= today && keep(id))
    .sort(([, a], [, b]) => (a.due < b.due ? -1 : a.due > b.due ? 1 : a.box - b.box))
    .map(([id]) => id);
}

/** The sentence cards to build today (at most SENTENCE_DAILY_MAX). */
export function dailySentenceIds(cards: Cards, today: string): string[] {
  return dueOf(cards, today, isBuildCard).slice(0, SENTENCE_DAILY_MAX);
}

/** The spoken-sentence cards for today (at most SPEAK_DAILY_MAX); only known sentences. */
export function dailySpeakIds(cards: Cards, today: string): string[] {
  return dueOf(cards, today, (id) => isSpeakCard(id) && Boolean(sayLine(id.slice(SPEAK_PREFIX.length)))).slice(0, SPEAK_DAILY_MAX);
}

/**
 * Everything in today's review of the language course: the words (dailyWordIds), and with them
 * the sentence cards that are due. No words due: nothing (the sentences wait for the next review).
 */
export function dailyIds(cards: Cards, today: string): string[] {
  const words = dailyWordIds(cards, today);
  return words.length ? [...words, ...dailySentenceIds(cards, today), ...dailySpeakIds(cards, today)] : [];
}

/**
 * After a lesson of the language course: its sentences get a card (the ones built), and so does
 * the sentence that was said (results[speakCardId(id)]; a sentence of the course or the sentence
 * of "Probeer het vandaag", sayLine), as addLessonItems does for words.
 */
export function addLessonSentences(cards: Cards, sentences: readonly Sentence[], results: Record<string, boolean>, today: string): Cards {
  const known = sentenceById();
  const said = Object.keys(results).filter((id) => isSpeakCard(id) && results[id] && sayLine(id.slice(SPEAK_PREFIX.length)));
  // Only the sentences that were built (they have a result): one left out (a shorter lesson) waits.
  return addLessonItems(cards, [...sentences.filter((s) => known.has(s.id) && s.id in results).map((s) => s.id), ...said], results, today);
}

/**
 * Sentence cards for learners from before them: the sentences of their finished lessons, spread
 * over the coming days (SENTENCE_DAILY_MAX a day, the most recent lessons last). Only when the box
 * has no sentence card at all, so it runs once; the same object back when there is nothing to add.
 */
export function seedSentenceCards(cards: Cards, completed: Record<string, unknown>, today: string): Cards {
  if (Object.keys(cards).some(isSentenceCard)) return cards;
  const ids = teachingLessons.filter((l) => completed[l.id]).flatMap((l) => l.sentences.map((s) => s.id));
  if (!ids.length) return cards;
  const next = { ...cards };
  ids.forEach((id, i) => { next[id] = { box: 1, due: addDays(today, 1 + Math.floor(i / SENTENCE_DAILY_MAX)) }; });
  return next;
}

/** The results of today's review that belong to its cards (a picked sentence without a card stays out). */
export function reviewResults(results: Record<string, boolean>, ids: readonly string[]): Record<string, boolean> {
  const own = new Set(ids);
  return Object.fromEntries(Object.entries(results).filter(([id]) => own.has(id)));
}

/** How many words a result is about (sentence cards left out): "N woorden geoefend". */
export function wordResultCount(results: Record<string, boolean>): number {
  return Object.keys(results).filter((id) => !isSentenceCard(id)).length;
}
