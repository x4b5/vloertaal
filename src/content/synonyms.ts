/**
 * Near-synonyms: words a learner could fairly pick for each other ("Which one is 'the boss'?"
 * with "de leidinggevende" next to "de baas"), or whose help-language meaning comes out the same
 * ("free" for gratis and vrij). They are never offered as wrong options for each other: not in a
 * choice (lib/exercises.ts options, distractors) and not as a wrong word when building a sentence
 * (buildSteps). Written as the Dutch of the words (with their article), one group per line.
 */
export const NEAR_SYNONYMS: readonly (readonly string[])[] = [
  ['hallo', 'goedemorgen'],
  ['tot morgen', 'morgen'],
  ['de baas', 'de leidinggevende', 'de werkgever'],
  ['het werk', 'de baan', 'de functie', 'de vacature'],
  ['helpen', 'help', 'de hulp'],
  ['spreken', 'praten'],
  ['de vertaling', 'vertalen', 'de vertaalapp'],
  ['het plaatje', 'de foto'],
  ['de pauze', 'de rust'],
  ['het gevaar', 'het risico', 'gevaarlijk'],
  ['laten zien', 'voordoen'],
  ['de collega', 'de buddy'],
  ['zoeken', 'vinden'],
  ['bellen', 'terugbellen', 'het telefoontje'],
  ['de dokter', 'de huisarts', 'de bedrijfsarts'],
  ['ziek', 'de ziekte', 'ziekmelden'],
  ['melden', 'ziekmelden', 'betermelden'],
  ['het loon', 'het salaris', 'het uurloon'],
  ['de overuren', 'overwerken'],
  ['de vakantiedagen', 'het verlof', 'vrij'],
  ['gratis', 'vrij'],
  ['de uren', 'de werktijden', 'de werktijd', 'het rooster', 'de planning'],
  ['de opleiding', 'de training', 'de cursus'],
  ['het certificaat', 'het diploma', 'het heftruckcertificaat'],
  ['het pasje', 'de bankpas'],
  ['het bericht', 'de sms', 'appen'],
  ['de brief', 'de post', 'het briefje'],
  ['kijken', 'controleren', 'meekijken'],
  ['de AI', 'de chatbot', 'de computer'],
  ['de uitkering', 'de WW'],
  ['werkloos', 'de werkzoekende'],
  ['wassen', 'handen wassen'],
  // Entree in the Taal track (30 October 2026).
  ['kapot', 'beschadigd', 'de storing'],
  ['nakijken', 'controleren', 'kijken'],
  ['de werkbon', 'de opdracht', 'de taak'],
  ['het gereedschap', 'de boor', 'de hamer'],
  ['de stroom', 'onder spanning'],
  ['de agent', 'de politie'],
  ['het rijbewijs', 'het identiteitsbewijs'],
  ['de school', 'de opleiding'],
  ['moe', 'somber'],
  // Fire alarm and evacuation (l.alarm, 4 November 2026): the exit and the way to it.
  ['de nooduitgang', 'de vluchtroute'],
  // Feeling good at work and helping a new colleague (l.feelwell, l.newcolleague, 5 November 2026):
  // someone in bed (asleep or awake), a family (also under its name card), a shift, too much work,
  // and showing someone the work.
  ['slapen', 'wakker liggen'],
  ['de familie', 'de achternaam'],
  ['de dienst', 'de ploegendienst'],
  ['te veel', 'de werkdruk'],
  ['inwerken', 'voordoen', 'laten zien'],
];

const ARTICLES = /^(de|het|een)\s+/i;
const key = (nl: string) => nl.trim().toLowerCase().replace(ARTICLES, '');

/** For each word (Dutch without article, lower case): the other words of its groups. */
const near = new Map<string, Set<string>>();
for (const group of NEAR_SYNONYMS) {
  for (const a of group) {
    for (const b of group) {
      if (a === b) continue;
      const set = near.get(key(a)) ?? new Set<string>();
      set.add(key(b));
      near.set(key(a), set);
    }
  }
}

/**
 * Are these two Dutch words or tiles near-synonyms? Articles and capitals do not matter
 * ("de baas" and "Leidinggevende" are).
 */
export function nearSynonyms(a: string, b: string): boolean {
  return near.get(cachedKey(a))?.has(cachedKey(b)) ?? false;
}

/** key() of the course's lines, kept: a lesson compares every reply of the course with the right one. */
const keys = new Map<string, string>();
function cachedKey(nl: string): string {
  let k = keys.get(nl);
  if (k === undefined) { k = key(nl); keys.set(nl, k); }
  return k;
}
