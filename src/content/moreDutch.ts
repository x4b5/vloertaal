import type { UiKey } from '../i18n/types';

/**
 * "Meer Nederlands, buiten de app" (src/components/MoreDutch.tsx): ideas to keep practising Dutch
 * outside the app, from the Hulp tab of both tracks. One row per idea: a Dutch name and a Dutch
 * line (A2, docs/taal-a2.md), with the line in the help language under it (`help`, a UI text in
 * every language). A row with a site opens it in a new tab; a row without one has a speaker.
 *
 * No addresses or names of a place: a library or a language café differs per town, so the row
 * says what to ask for. `country`: a row for one country only (IK DOE MEE is Flemish).
 */
export interface MoreDutchRow {
  id: string;
  /** The drawing: a word picture of the course (src/pictures), and its emoji. */
  picture: string;
  emoji: string;
  name: string;
  what: string;
  help: UiKey;
  url?: string;
  country?: 'nl' | 'be';
}

export const MORE_DUTCH: readonly MoreDutchRow[] = [
  {
    id: 'library',
    picture: 'w.bibliotheek',
    emoji: '📚',
    name: 'De bibliotheek',
    what: 'Vraag naar een taalcafé. Daar praat je Nederlands met andere mensen. Of vraag om een taalmaatje: iemand die met jou oefent.',
    help: 'moreDutchLibrary',
  },
  {
    // Checked 14 December 2026: "Ontmoet nieuwe mensen. Oefen Nederlands." A database of activities
    // in Flanders for newcomers (www.ikdoemee.be, also in English, French, Arabic, Spanish, Romanian).
    id: 'ikdoemee',
    picture: 'w.samen',
    emoji: '🤝',
    name: 'IK DOE MEE',
    what: 'Op deze site vind je activiteiten in Vlaanderen. Je wandelt, kookt of praat samen. Zo oefen je Nederlands.',
    help: 'moreDutchIkdoemee',
    url: 'https://www.ikdoemee.be',
    country: 'be',
  },
  {
    id: 'music',
    picture: 'w.luisteren',
    emoji: '🎵',
    name: 'Muziek',
    what: 'Luister naar liedjes in het Nederlands. Zing mee, ook als je niet alles snapt.',
    help: 'moreDutchMusic',
  },
  {
    id: 'films',
    picture: 'w.filmpje',
    emoji: '🎬',
    name: 'Films en series',
    what: 'Zet de Nederlandse tekst onder in beeld aan. Dan hoor en lees je de woorden tegelijk.',
    help: 'moreDutchFilms',
  },
  {
    id: 'books',
    picture: 'w.lezen',
    emoji: '📖',
    name: 'Kinderboeken',
    what: 'Lees een boek voor kinderen. De zinnen zijn kort en de woorden zijn makkelijk.',
    help: 'moreDutchBooks',
  },
  {
    // Checked 14 December 2026: "Een app voor iPhones en Android die lastige brieven makkelijk maakt"
    // (www.leessimpel.nl). Free in the App Store, from a foundation; it uses AI, so: cover your name
    // and address first (as the app itself advises, and as the lessons on AI say).
    id: 'leessimpel',
    picture: 'w.brief',
    emoji: '✉️',
    name: 'Lees Simpel',
    what: 'Een gratis app voor moeilijke brieven. Je maakt een foto van de brief. De app zegt in simpele woorden wat er staat. Dek eerst je naam en adres af.',
    help: 'moreDutchLetters',
    url: 'https://www.leessimpel.nl',
  },
];

/** The rows for the learner's country (no country chosen: the Dutch rows). */
export function moreDutchRows(country?: 'nl' | 'be'): MoreDutchRow[] {
  const here = country ?? 'nl';
  return MORE_DUTCH.filter((r) => !r.country || r.country === here);
}
