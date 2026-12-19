import { allCountriesTaalUnits, taalCourseUnits } from '../content/curriculum';
import { allRegionUnits } from '../content/regio';
import type { Unit, Word } from '../content/types';
import type { Cards } from './spaced';

/**
 * "Mijn woorden" (the UX round, 19 December 2026, R7): the words of the finished lessons, per
 * topic, with how sure the learner is of each (its box in "Herhaal vandaag", src/lib/spaced.ts).
 * Read only: nothing new is saved. The same words as the home's "N woorden" (learnedWords).
 */

/** How sure: box 1–2 new, 3–4 almost, 5–6 sure (a word in box 5 comes back after two weeks). */
export type Strength = 'new' | 'almost' | 'sure';

export function strengthOf(box?: number): Strength {
  if (!box || box <= 2) return 'new';
  return box <= 4 ? 'almost' : 'sure';
}

export interface MyWord {
  word: Word;
  strength: Strength;
}

export interface MyWordsTopic {
  unit: Unit;
  words: MyWord[];
}

/**
 * The learned words by topic, in the order of the course (the learner's country first, then a
 * lesson of the other country's course, then a region's lessons, as learnedWords counts them).
 * A word met in two lessons is shown once, in the first topic.
 */
export function myWords(completed: Record<string, unknown>, cards: Cards = {}): MyWordsTopic[] {
  const here = taalCourseUnits();
  const units = [...here, ...allCountriesTaalUnits(), ...allRegionUnits('taal')];
  const lessonsSeen = new Set<string>();
  const wordsSeen = new Set<string>();
  const topics = new Map<string, MyWordsTopic>();
  for (const unit of units) {
    for (const lesson of unit.lessons) {
      if (lessonsSeen.has(lesson.id)) continue;
      lessonsSeen.add(lesson.id);
      if (!completed[lesson.id]) continue;
      for (const word of lesson.words) {
        if (wordsSeen.has(word.id)) continue;
        wordsSeen.add(word.id);
        const topic = topics.get(unit.id) ?? { unit, words: [] };
        topic.words.push({ word, strength: strengthOf(cards[word.id]?.box) });
        topics.set(unit.id, topic);
      }
    }
  }
  return [...topics.values()];
}

/** How many words of each strength (the legend at the top of the page). */
export function strengthCounts(topics: readonly MyWordsTopic[]): Record<Strength, number> {
  const n: Record<Strength, number> = { new: 0, almost: 0, sure: 0 };
  for (const t of topics) for (const w of t.words) n[w.strength] += 1;
  return n;
}
