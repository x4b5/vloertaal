import { firstTimes } from './firstTimes';

/**
 * The hard Dutch sound in the word on a word card (Xavier, 23 December 2026): its letters are marked
 * in the word. Nothing to tap, and no text: the line under the word that said how to make the sound
 * is gone since 25 December 2026 (Xavier: too much information; the mark stays). One sound per word
 * (the first by HARD's order), and only on the first MARK_TIMES word cards of that sound, so the card
 * stays calm; how to say it is under Hulp › Hoe zeg je het? (src/content/klankMond.ts).
 *
 * The sounds: the round front vowels and diphthongs (ui, eu, uu), ij/ei, and g/ch.
 *
 * Read from the spelling, left to right, the longest letter group first ("moeite" is m-oei-t-e, not
 * m-o-ei-…). When the spelling is not sure, no mark: a wrong one does more harm than none.
 */
export type HardSound = 'ui' | 'eu' | 'uu' | 'ij' | 'g';
export const HARD: readonly HardSound[] = ['ui', 'eu', 'uu', 'ij', 'g'];

/** The letters of the sound in this word, and where they are in it. */
export interface WordKlank {
  sound: HardSound;
  letters: string;
  at: number;
}

/** Letter groups, longest first, and the hard sound each one is (null: none of them). */
const GROUPS: readonly [string, HardSound | null][] = [
  ['eeuw', null], ['ieuw', null], ['oei', null],
  ['ui', 'ui'], ['eu', 'eu'], ['uu', 'uu'], ['ij', 'ij'], ['ei', 'ij'],
  // ng is one sound (gang), and in "aangifte" the spelling cannot tell: no mark.
  ['ng', null], ['ch', 'g'], ['g', 'g'],
];

/**
 * Parts whose spelling says another sound. Loanwords (ch as in "chef", g as in "stage"), the weak
 * ij of -lijk and bijzonder, and the silent ch of -isch.
 */
const SPELLED_OTHERWISE = new RegExp([
  'museum', 'qui', 'lijk', 'bijzonder', 'isch',
  'chauff', 'chef', 'check', 'chip', 'chat', 'machine', 'douche', 'nch', 'batch', 'coach', 'reach', 'choco', 'charm',
  'age(?=$|[^a-z]|[a-z]*(?:begeleider|vergoeding|plek|tafel))', 'passagier', 'energie', 'manager', 'college(?!g)', 'drugs', 'budget', 'digid',
].join('|'), 'g');

/** Before "lijk" where its ij is a clear one: gelijk, tegelijk, vergelijken (not mogelijk, dagelijks). */
const CLEAR_LIJK = /(^|[^a-z])(te|ver)?ge$/;

/** The hard sound to point at in a Dutch word or phrase, or undefined. */
export function hardKlank(nl: string): WordKlank | undefined {
  // The same length as `nl`, so a place in it is a place in the word.
  const text = nl.toLowerCase()
    .replace(SPELLED_OTHERWISE, (part, at: number, all: string) => (part === 'lijk' && CLEAR_LIJK.test(all.slice(0, at)) ? part : ' '.repeat(part.length)));
  const found: WordKlank[] = [];
  for (let i = 0; i < text.length;) {
    const group = GROUPS.find(([letters]) => text.startsWith(letters, i));
    if (group?.[1]) found.push({ sound: group[1], letters: group[0], at: i });
    i += group ? group[0].length : 1;
  }
  return HARD.map((s) => found.find((f) => f.sound === s)).find((f) => f !== undefined);
}

/** On how many word cards a sound is marked. */
export const MARK_TIMES = 3;

/** The sound to point at on this word card, counted: undefined once the learner has seen it often enough. */
export function klankMarkDue(nl: string): WordKlank | undefined {
  const klank = hardKlank(nl);
  return klank && firstTimes(`klank-${klank.sound}`, MARK_TIMES) ? klank : undefined;
}
