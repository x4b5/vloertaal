import { workUnits } from './work';

/**
 * Lessons whose help-language translations follow in a later round. While a lesson is listed, the
 * app shows its English with the Dutch (gloss() has no help text for it), its tip gets no page of
 * its own on the site (src/lib/tipPages.ts), and the translation tests leave its ids out. Remove a
 * lesson here once its translations are in. Empty from 21 November 2026 (the fifteen lessons of 20 and 21 November were translated) until
 * the sixteen lessons of Groen and Facilitair and the thirty-two of Beveiliging, Voedingsindustrie,
 * Afval en recycling and Kinderopvang (23 November 2026; translated the same day), and the twenty
 * lessons of the second units of Schoonmaak, Horeca, Zorg and Winkel and "Werken via een uitzendbureau"
 * (23 November 2026; translated the same day). And the twenty-six lessons of the basis units at four
 * lessons (23 November 2026; translated the same day). And the four lessons of "Veiligheid op het
 * werk" and the VOG lesson of "Werken via een uitzendbureau" (23 November 2026; translated the same day).
 * And the four lessons of "Operator in de procesindustrie" (23 November 2026; translated the same day).
 * And the eight new lessons of 26 November 2026 (translated the same day). And the four new
 * lessons of 27 November 2026 (translated the same day). And the four lessons of "Wat is er
 * gebeurd?" (4 December 2026; translated the same day). And the four lessons of "Waarom? Een reden
 * geven" (4 December 2026; translated the same day). And the four new lessons of 4 December 2026
 * in existing units (laatste werkdag, foto, two lessons of sayings; translated the same day). And
 * the four lessons of "Klanten helpen" (4 December 2026; translated the same day). And the eight
 * lessons of the sector Dieren, u.livestock and u.animalcare (4 December 2026; translated the same day).
 * And the eight lessons of the sector Hotel en recreatie, u.hotel and u.recreation (4 December 2026;
 * translated the same day). And the eight lessons of the third own units of Techniek and Garage,
 * u.homeinstall and u.evbike, with the Belgian l.apk (6 December 2026; translated the same day).
 * Pending now: the eight lessons of the third own units of Voedingsindustrie and Logistiek,
 * u.foodintake and u.stock (6 December 2026); their English is in src/i18n/work/en.json.
 */
export const TRANSLATION_PENDING_LESSONS: readonly string[] = [
  // The third own units of Voedingsindustrie and Logistiek (u.foodintake and u.stock, 6 December 2026).
  'goodsin', 'dough', 'meat', 'fifo', 'restock', 'stockcount', 'handscanner', 'freezer',
];

/**
 * The words of the pending lessons of curriculum.ts ("Tijd en rooster", "Als het misgaat"): the
 * words of work.ts are found by their lesson below, but this file cannot load curriculum.ts (it loads
 * this one), so they are listed here. The same for the units that are not in workUnits: cultureUnits.ts
 * (l.appraisal) and dataUnit (l.forms), 27 November 2026.
 */
const PENDING_CURRICULUM_WORDS: readonly string[] = [];

/**
 * "Kun je nu" lines of units that are translated, added with pending lessons (src/content/kunJeNu.ts):
 * the third line of five units, for the eight new lessons of 26 November 2026.
 */
const PENDING_KJN: readonly string[] = [];

/** Units whose title waits for its translations too. */
const PENDING_UNITS: readonly string[] = ['u.foodintake', 'u.stock'];

const pendingIds = new Set<string>([...PENDING_UNITS, ...PENDING_CURRICULUM_WORDS, ...PENDING_KJN]);
for (const l of workUnits.flatMap((u) => u.lessons)) {
  if (!TRANSLATION_PENDING_LESSONS.includes(l.id.slice(2))) continue;
  pendingIds.add(l.id);
  for (const w of l.words) pendingIds.add(w.id);
}

/** Lesson ids ("l.paint"), and the ids of their sentences, chats and tip ("s.paint.1", "c.paint.q", "c.paint.b");
 *  the chats of cultureUnits.ts start with "d." ("d.appraisal.q"). */
const OWN_ID = TRANSLATION_PENDING_LESSONS.length ? new RegExp(`^[lscd]\\.(${TRANSLATION_PENDING_LESSONS.join('|')})(\\.|$)`) : null;

/** Is the translation of this content id (a unit, lesson, word, sentence, chat line, tip text, or a
 *  "Kun je nu" line of a pending unit: "kjn.u.ruwbouw.1") still to come? The Belgian twin of a pending
 *  id ("be.l.neighbours", "be.c.join.b": src/content/taalBe) waits with it. */
export const translationPending = (id: string): boolean => {
  // "w.tandje.lit": what the words of a saying say (src/content/sayings.ts) waits with the saying.
  const nl = (id.startsWith('be.') ? id.slice(3) : id).replace(/\.lit$/, '');
  return pendingIds.has(nl) || (OWN_ID?.test(nl) ?? false) || PENDING_UNITS.some((u) => nl.startsWith(`kjn.${u}.`));
};
