import { beTip } from '../helpers';
import type { BeTaal } from '../types';

/**
 * The Belgian version of "Op het land" (u.field, 19 December 2026), a B unit (docs/taal-belgie.md).
 * The words are the same; only the tip of l.season differs, as the tip of l.harvest in "In de kas"
 * (./kas.ts): the minimum wage per hour is the barema of paritair comité 145 (tuinbouw, with fruit
 * and vegetables), many field workers are seasonal workers (gelegenheidsarbeiders, per day), and
 * the payslip is the loonbrief. Translations: src/i18n/be/units/field.ts. The facts are those of
 * Werkregels sector-kas.ts (Belgium). Not yet checked by an expert.
 */

const BE_ABUSE = 'General information. For your situation: ask the union, the justitiehuis (free legal advice) or Payoke.';

const tips = [
  // ⚖️ check: Horticulture, with fruit growing and vegetable growing in the open field, falls under
  // paritair comité 145, which sets the minimum wages (barema's) ⚖️ (werk.belgie.be, PC 145;
  // Werkregels sector-kas.ts).
  // ⚖️ check: Also with piece rate you must get at least the barema of your paritair comité for
  // every hour ⚖️ (cao's PC 145; Loonbeschermingswet 12 april 1965; Werkregels sector-kas.ts — the
  // same sentence as ./kas.ts; nakijken hoe PC 145 stukloon regelt).
  // ⚖️ check: A gelegenheidsarbeider (seasonal worker) in horticulture works per day, for a limited
  // number of days a year, with a Dimona for every day ⚖️ (securex.be "gelegenheidsarbeider in de
  // tuinbouwsector"; socialsecurity.be; Werkregels sector-kas.ts; no number in the text).
  {
    ...beTip({
      slug: 'season',
      lessonId: 'l.season',
      emoji: '🧮',
      title: 'Piece rate: keep your own count',
      body: `In the season many farms pay per box, per kilo or per row: piece rate (stukloon). Even with piece rate, you must earn at least the minimum wage of your sector for every hour: for fruit and vegetables that is paritair comité 145. Many people work there as seasonal workers (gelegenheidsarbeiders): per day, for a limited number of days a year. Write down every day when you start, when you stop and how many boxes you filled, and compare it with your loonbrief. Does the employer also arrange your housing or transport? Ask what it costs you. ${BE_ABUSE}`,
      phrase: ['Hoeveel kisten staan er op mijn nummer?', 'How many boxes are on my number?'],
      situation: 'You are paid per box. Your loonbrief shows fewer boxes than you wrote down. What do you do?',
      options: [
        'Show your list and ask to check it.',
        'Say nothing: the farm counts right.',
        'Stop writing it down: it is no use.',
      ],
      why: 'Your own list shows what you did. Mistakes happen, and with your list you can ask for them to be fixed. If it is not fixed, ask for help.',
    }),
    lead: [0, 1, 3],
  },
];

export const be: BeTaal = { nl: 'u.field', tips };
