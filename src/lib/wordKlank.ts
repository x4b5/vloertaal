import { gloss, type Bilingual } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { firstTimes } from './firstTimes';

/**
 * The tip on a word card about the hard Dutch sound in the word (Xavier, 23 December 2026: with
 * "huis", say to watch the ui): the sound's letters marked in the word, and one short line under it
 * in the help language. Nothing to tap. One sound per word (the first by HARD's order), and only on
 * the first TIP_TIMES word cards of that sound, so the card stays calm; the full card with the mouth
 * is under Hulp › Hoe zeg je het? (src/content/klankMond.ts).
 *
 * The sounds: the round front vowels and diphthongs (ui, eu, uu), ij/ei, and g/ch.
 *
 * Read from the spelling, left to right, the longest letter group first ("moeite" is m-oei-t-e, not
 * m-o-ei-…). When the spelling is not sure, no tip: a wrong one does more harm than none.
 */
export type TipSound = 'ui' | 'eu' | 'uu' | 'ij' | 'g';
export const HARD: readonly TipSound[] = ['ui', 'eu', 'uu', 'ij', 'g'];

/** The letters of the sound in this word, and where they are in it. */
export interface WordKlank {
  sound: TipSound;
  letters: string;
  at: number;
}

/** Letter groups, longest first, and the hard sound each one is (null: none of them). */
const GROUPS: readonly [string, TipSound | null][] = [
  ['eeuw', null], ['ieuw', null], ['oei', null],
  ['ui', 'ui'], ['eu', 'eu'], ['uu', 'uu'], ['ij', 'ij'], ['ei', 'ij'],
  // ng is one sound (gang), and in "aangifte" the spelling cannot tell: no tip.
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

/** On how many word cards a sound gets its tip. */
export const TIP_TIMES = 3;

/** The sound to point at on this word card, counted: undefined once the learner has had its tips. */
export function klankTipDue(nl: string): WordKlank | undefined {
  const klank = hardKlank(nl);
  return klank && firstTimes(`klank-${klank.sound}`, TIP_TIMES) ? klank : undefined;
}

/** The tips in English; {k} is the letters in the word. Translations: src/i18n/sounds/<lang>.ts. */
export const TIPS: Record<TipSound, string> = {
  ui: 'Watch the "{k}": keep your lips round, right to the end.',
  eu: 'Watch the "{k}": round lips, your tongue forward.',
  uu: 'Watch the "{k}": lips as for a kiss, your tongue forward.',
  ij: 'Watch the "{k}": wide lips, as in a smile.',
  g: 'Watch the "{k}": make it at the back of your mouth, with air.',
};

export const klankTipId = (sound: TipSound) => `k.tip.${sound}`;

/** Every translation key of the tips (for tests/i18n.test.ts). */
export const klankTipIds = (): string[] => HARD.map(klankTipId);

export function klankTip(klank: WordKlank, lang?: HelpLanguage): Bilingual {
  const text = gloss(klankTipId(klank.sound), TIPS[klank.sound], lang);
  const fill = (s: string) => s.replace('{k}', klank.letters);
  return { ...text, en: fill(text.en), ...(text.help ? { help: fill(text.help) } : {}) };
}
