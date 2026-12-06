import { beTip } from '../helpers';
import type { BeTaal } from '../types';

/**
 * The Belgian version of "Elektrisch, APK en de fiets" (u.evbike, 6 December 2026), a B unit
 * (docs/taal-belgie.md). Only l.apk differs: Belgium has no APK. A car goes to the technische
 * keuring ("de autokeuring", "naar de keuring gaan") at a keuringscentrum, not to a garage, and
 * there an inspector of the keuringscentrum ("de keurder") does the test; the knipperlicht is "de
 * pinker" in Flanders. So three words, two sentences, the lesson's English title, the unit's Dutch
 * title and the tip of l.apk are Belgian; "goedgekeurd", "afgekeurd", "de profielmeter" and the chat
 * are the same. l.evcar ("de laadpaal"), l.carready and l.ebike are the same in both countries.
 * Translations: src/i18n/be/units/evbike.ts (pending, src/content/translationPending.ts, as the
 * Dutch unit's). Not yet checked by an expert.
 */

// ⚖️ check: In Belgium a car's periodic test is the technische keuring (the autokeuring), done at a
// keuringscentrum (in Flanders by recognised keuringsorganisaties, GOCA Vlaanderen), not at the
// garage; the result is "goedgekeurd" or "afgekeurd" ⚖️ (vlaanderen.be "Technische keuring van
// voertuigen" and "Resultaat: groen of rood keuringsbewijs"; search results of 6 December 2026,
// the site could not be opened from here). Words to check by a Flemish speaker: "de keuring" for the
// test ("naar de keuring"), "de keurder" for the inspector (also "de inspecteur"), "de pinker"
// (Belgian standard Dutch for het knipperlicht, Van Dale: "Belgisch-Nederlands").
const lines: BeTaal['lines'] = {
  'w.apk': { nl: 'de keuring', en: 'the car inspection (the official test that a car is safe on the road, at a keuringscentrum)', picture: 'same' },
  'w.keurmeester': { nl: 'de keurder', en: 'the inspector (he does the car inspection)', picture: 'same' },
  'w.knipperlicht': { nl: 'de pinker', en: 'the indicator (the light that blinks when you turn)', picture: 'same' },
  's.apk.1': { nl: 'Deze auto moet morgen naar de keuring.', en: 'This car goes for the inspection tomorrow.' },
  's.apk.2': { nl: 'De rechter pinker werkt niet.', en: 'The right indicator does not work.' },
};

const tips = [
  // ⚖️ check: The test is done at a keuringscentrum by its own staff, and the keuringscentrum decides
  // if the car passes; the garage prepares and repairs the car ⚖️ (vlaanderen.be "Technische keuring
  // van voertuigen"; GOCA Vlaanderen; search results of 6 December 2026, not opened).
  // ⚖️ check: A car that fails gets a keuringsbewijs with the faults that must be repaired, and after
  // the repair it goes back for a herkeuring (a check of those faults) ⚖️ (vlaanderen.be "Resultaat:
  // groen of rood keuringsbewijs"; search result of 6 December 2026, not opened). The rules changed on
  // 1 September 2026 (cars every two years, other terms): so the tip names no colour, term or price.
  {
    ...beTip({
      slug: 'apk',
      lessonId: 'l.apk',
      emoji: '📃',
      title: 'The inspector decides, not the customer',
      body: 'In Belgium the car inspection (de keuring) is not done at the garage, but at a keuringscentrum. Before the keuring you check the car: all the lights, the tyres, the brakes, the wipers and the horn. Write down what is wrong, and repair it only when the customer agrees. At the keuringscentrum the inspector (de keurder) decides if the car passes. Never hide a fault, and never make a repair that only works for the keuring: the keuring is there so that cars on the road are safe. Did the car fail? The keuringsbewijs (the paper of the keuring) says what must be repaired, and after the repair the car goes back for a herkeuring. Rules differ per company: ask your supervisor what the rules are where you work.',
      phrase: ['Wat staat er op het keuringsbewijs?', 'What does the inspection paper say?'],
      situation: 'Before the keuring a customer says: "Just make sure it passes. Nobody will see it." What do you do?',
      options: [
        'Say no, and tell your supervisor.',
        'Hide the fault, just for the keuring.',
        'Do it: the customer pays.',
      ],
      why: 'The keuring checks that a car is safe. A hidden fault puts the driver and other people in danger.',
    }),
    lead: [0, 3, 4],
  },
];

export const be: BeTaal = {
  nl: 'u.evbike',
  lines,
  tips,
  titles: { 'l.apk': 'The car inspection' },
  titleNl: 'Elektrisch, de keuring en de fiets',
};
