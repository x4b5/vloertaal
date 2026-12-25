import { BRIDGE_SHARE } from '../lib/bridge';
import { NUDGE_AGAIN, NUDGE_FIRST } from '../lib/backupNudge';
import { BREATHER_REST_MIN, BREATHER_WORDS_MIN } from '../lib/breather';
import { SHY_AFTER } from '../lib/chorus';
import { FEEL_AT } from '../lib/feel';
import { HOME_CARDS, RESULT_QUESTIONS, RESULT_ROW_HIDDEN_BY, type HomeCard, type ResultQuestion, type ResultRow } from '../lib/momentOrder';
import { KEEP_AGAIN_DAYS } from '../lib/keepOffered';
import { FLAWLESS_RUN } from '../lib/pace';
import { STREAK_TIERS } from '../lib/progress';
import { REASON_AFTER } from '../lib/reason';
import { STORY_PARTS } from '../lib/verhaal';
import { END_DAYS, END_UNITS, INSTAP_FROM_LESSONS, INSTAP_UNTIL_LESSONS } from '../lib/toets';

/**
 * Everything the app shows of its own accord: a card, a question, an offer (docs/overzicht.md,
 * "Wat de app uit zichzelf laat zien"). The numbers come from the code. Which goes first is the
 * app's own order: the cards on the home and the questions and rows on the result follow
 * src/lib/momentOrder.ts (see momentsAt), the screens after the result src/lib/afterLesson.ts
 * (tests/overzicht.test.ts). When a moment is due is written out by hand, with the file to check.
 */
export type Place = 'openen' | 'thuis-kaart' | 'thuis-regel' | 'uitslag' | 'na-uitslag' | 'in-de-les';

export const PLACES: Record<Place, { titel: string; regel: string }> = {
  openen: { titel: 'Bij het openen van de app', regel: 'In plaats van Route, één keer.' },
  'thuis-kaart': { titel: 'Op Route: een vraag, als regel onder de volgende les', regel: 'Hooguit één per dag (losse sleutel vloertaal:home-asked). De bovenste in deze lijst gaat voor. Een tik opent de vraag op een eigen pagina; de volgende les blijft altijd staan.' },
  'thuis-regel': { titel: 'Op Route: een oefening, als regel onder de volgende les', regel: 'Alleen zolang er plek is: hooguit drie dingen om op te tikken. Niet als er al een vraag staat.' },
  uitslag: { titel: 'Op de uitslag na een les', regel: 'Hooguit één vraag per scherm: van de vragen gaat de bovenste voor. De rijen eronder zijn geen vragen; bij elke rij staat voor welke vraag ze plaatsmaakt.' },
  'na-uitslag': { titel: 'Na de uitslag', regel: 'Achter elkaar, in deze volgorde. Daarna terug naar Route.' },
  'in-de-les': { titel: 'In een les of op een onderwerp', regel: 'Kleine hulp, op het moment zelf.' },
};

export interface Moment {
  id: string;
  /** What the learner reads. */
  naam: string;
  plek: Place;
  wanneer: string;
  /** How often, and where the app remembers it. */
  onthoudt: string;
  /** The function that decides, and its file. */
  code: string;
  /** Its name in src/lib/momentOrder.ts, where the app's own order decides its place in the list. */
  key?: HomeCard | ResultQuestion | ResultRow;
}

const list = (ns: readonly (number | string)[]) => (ns.length > 1 ? `${ns.slice(0, -1).join(', ')} en ${ns[ns.length - 1]}` : String(ns[0]));

export const MOMENTS: Moment[] = [
  { id: 'reeks-gestopt', plek: 'openen', naam: 'Welkom terug', wanneer: 'Na een echte pauze (Bram zwaait: "Welkom terug!", de geleerde woorden en het record; sinds 19 december 2026 niet meer "Je reeks is gestopt"): de reeks was 3 dagen of langer, en de leerling oefende op minder dan 3 van de laatste 7 dagen.', onthoudt: 'Eén keer per gestopte reeks.', code: 'stoppedToTell, src/lib/progress.ts' },

  { id: 'melding', key: 'notice', plek: 'thuis-kaart', naam: 'Er is iets veranderd', wanneer: 'Een verandering in rechten, loon, ziekte, uitkering of veiligheid die na de eerste dag van de leerling in het logboek kwam.', onthoudt: 'Eén keer per melding (in de voortgang).', code: 'noticeFor, src/lib/notice.ts' },
  { id: 'werkregels', key: 'bridge', plek: 'thuis-kaart', naam: 'Wil je ook de werkregels leren?', wanneer: `Alleen in Taal, als ${Math.round(BRIDGE_SHARE * 100)}% van het eigen lespad af is.`, onthoudt: 'Eén keer (in de voortgang).', code: 'bridgeDue, src/lib/bridge.ts' },
  { id: 'bewaar', key: 'nudge', plek: 'thuis-kaart', naam: 'Bewaar je voortgang', wanneer: `Alleen op een telefoon die de voortgang kan kwijtraken, na ${NUDGE_FIRST} lessen. Daarna pas weer na ${NUDGE_AGAIN} lessen.`, onthoudt: 'Losse sleutel vloertaal:backup-nudge.', code: 'nudgeDue, src/lib/backupNudge.ts' },
  { id: 'waarom', key: 'reason', plek: 'thuis-kaart', naam: 'Waarom leer jij Nederlands?', wanneer: `Na ${REASON_AFTER} lessen, tot de leerling antwoordt of het wegzet.`, onthoudt: 'Eén keer (in de voortgang).', code: 'reasonDue, src/lib/reason.ts' },

  { id: 'gelukt', plek: 'thuis-regel', naam: 'Gelukt?', wanneer: 'De dag na "Probeer het vandaag op je werk" (niet na "Onthoud deze zin"). Na "Nog niet" de dag erna nog één keer. Ook als eerste kaart van "Herhaal vandaag" (dan is er op de startpagina vaak geen plek voor de regel).', onthoudt: 'Losse sleutel vloertaal:work-try-ask.', code: 'geluktDue, src/lib/workTry.ts' },
  { id: 'toets', plek: 'thuis-regel', naam: 'Wat ken je al?', wanneer: `De eerste toets: vanaf ${INSTAP_FROM_LESSONS} les tot en met ${INSTAP_UNTIL_LESSONS} lessen. De tweede: na ${END_DAYS} dagen of ${END_UNITS} onderwerpen. Ook na de uitslag van "Herhaal vandaag", als één vraag (anders is op dag 2 geen plek op de startpagina).`, onthoudt: 'In de voortgang.', code: 'toetsOffer, src/lib/toets.ts' },

  { id: 'sneller', key: 'faster', plek: 'uitslag', naam: 'Wil je sneller?', wanneer: `Alleen in Taal, na ${FLAWLESS_RUN} lessen achter elkaar zonder fout.`, onthoudt: 'Eén keer (in de voortgang).', code: 'paceAfterLesson, src/lib/pace.ts' },
  { id: 'gezichtjes', key: 'feel', plek: 'uitslag', naam: 'Wat vind je van Vloertaal?', wanneer: `Na de ${list(FEEL_AT.map((n) => `${n}e`))} les, met drie gezichtjes.`, onthoudt: 'Losse sleutel vloertaal:gevoel.', code: 'feelDue, src/lib/feel.ts' },
  { id: 'samen', key: 'samen', plek: 'uitslag', naam: 'Oefen samen', wanneer: 'Alleen in Taal, na een les met gesprekjes.', onthoudt: 'Elke keer.', code: 'hasSamen, src/lib/samen.ts' },
  { id: 'probeer', key: 'workTry', plek: 'uitslag', naam: 'Probeer het vandaag op je werk', wanneer: 'Na een les die de leerling voor het eerst doet. Past de zin niet op een gewone werkdag (ziek, brand, ontslag), dan staat er "Onthoud deze zin voor als het nodig is".', onthoudt: 'Hooguit één keer per dag (losse sleutel vloertaal:work-try).', code: 'workTryFor, src/lib/workTry.ts' },

  { id: 'gesprek', plek: 'na-uitslag', naam: 'Een gesprek', wanneer: 'Alleen in Taal: de les maakte een onderwerp af dat een gesprek heeft. Het verhaal wacht dan op de volgende les.', onthoudt: 'Eén keer per onderwerp; daarna op de pagina van het onderwerp.', code: 'hasGesprek, src/lib/gesprek.ts' },
  { id: 'certificaat', plek: 'na-uitslag', naam: 'Certificaat behaald', wanneer: 'De les maakte een onderwerp af. Daarna het certificaat of het spiekkaartje; bij het eerste certificaat in Taal "Voor je collega".', onthoudt: 'Eén keer per onderwerp (in de voortgang).', code: 'afterLessonSteps, src/lib/afterLesson.ts' },
  { id: 'verhaal', plek: 'na-uitslag', naam: 'Het verhaal', wanneer: `Alleen in Taal, vanaf de tweede oefendag: na de eerste les of herhaling van de dag een nieuw deel, ${STORY_PARTS} delen in totaal. "Later": hetzelfde deel op de volgende oefendag.`, onthoudt: 'Eén deel per dag (in de voortgang).', code: 'storyDue, src/lib/verhaal.ts' },
  { id: 'dagen-op-rij', plek: 'na-uitslag', naam: 'Dagen op rij', wanneer: `Na de eerste les van de dag, als de reeks omhoog ging. Bij ${list(STREAK_TIERS)} dagen met een "Wist je dat?". Niet met "Rustig scherm".`, onthoudt: 'Elke dag hooguit één keer.', code: 'afterLessonSteps, src/lib/afterLesson.ts' },
  { id: 'blijf-oefenen', plek: 'na-uitslag', naam: 'Zo blijf je oefenen', wanneer: `Het aanbod van een herinnering en de app op het beginscherm: na de eerste les, en nog een keer vanaf de ${KEEP_AGAIN_DAYS}e oefendag of bij een certificaat. Niet als er al een herinnering in de agenda staat.`, onthoudt: 'Hooguit drie keer. "Nee, dank je" op de eerste dag is "nu niet"; daarna is het voorgoed (losse sleutel vloertaal.keepOffered).', code: 'keepDueNow, src/lib/keepOffered.ts' },

  { id: 'rustpunt', plek: 'in-de-les', naam: 'Doorgaan of klaar voor vandaag', wanneer: `Alleen in Taal, halverwege "Herhaal vandaag": na alle woorden (minstens ${BREATHER_WORDS_MIN}) en de zinnen om te bouwen, als er daarna nog ${BREATHER_REST_MIN} of meer stappen zijn. Wie stopt, is klaar: de dag telt mee.`, onthoudt: 'Elke herhaling één keer.', code: 'breatherIn, src/lib/breather.ts' },
  { id: 'zeg-samen', plek: 'in-de-les', naam: 'Zeg het samen', wanneer: `Voor het opnemen: bij de eerste spreekoefening ooit, of als de leerling ${SHY_AFTER} spreekoefeningen achter elkaar oversloeg.`, onthoudt: 'In de voortgang.', code: 'chorusDue, src/lib/chorus.ts' },
  { id: 'handje', plek: 'in-de-les', naam: 'Het handje doet het voor', wanneer: 'De eerste keer bij zin bouwen, paren verbinden en typen. Ook op de eerste klankkaart in een les: daar wijst het naar de luidspreker bij het woord, tot je hebt geluisterd.', onthoudt: 'Eén keer per soort oefening (losse sleutel vloertaal:shown-how).', code: 'src/components/ShowHow.tsx' },
  { id: 'ken-dit-al', plek: 'in-de-les', naam: 'Ik ken dit al: korte check', wanneer: 'Op de pagina van een onderwerp: alleen in Taal, bij een deel van de thema\'s, na een goede eerste toets, als er nog lessen open zijn.', onthoudt: 'Eén check per onderwerp (in de voortgang).', code: 'checkOffered, src/lib/instapCheck.ts' },
];

/** The place in the app's own order (src/lib/momentOrder.ts); a moment without a key keeps its place in the list. */
function rank(m: Moment): number {
  const orders: readonly (readonly string[])[] = [HOME_CARDS, RESULT_QUESTIONS, Object.keys(RESULT_ROW_HIDDEN_BY)];
  for (const [i, order] of orders.entries()) {
    const at = m.key ? order.indexOf(m.key) : -1;
    if (at >= 0) return i * 100 + at;
  }
  return -1;
}

/** A row on the result: the questions it makes room for, by the name the learner reads. */
function makesRoomFor(m: Moment): string {
  const hiddenBy: readonly string[] = m.key && m.key in RESULT_ROW_HIDDEN_BY ? RESULT_ROW_HIDDEN_BY[m.key as ResultRow] : [];
  const names = hiddenBy.map((q) => `"${MOMENTS.find((x) => x.key === q)!.naam}"`);
  return names.length ? ` Maakt plaats voor ${list(names)}.` : '';
}

/** The moments of one place, first to last as the app tries them. */
export function momentsAt(plek: Place): Moment[] {
  return MOMENTS.filter((m) => m.plek === plek)
    .map((m, i) => ({ m, i }))
    .sort((a, b) => (rank(a.m) - rank(b.m)) || (a.i - b.i))
    .map(({ m }) => ({ ...m, wanneer: m.wanneer + makesRoomFor(m) }));
}

/** The moments after the result that are steps of src/lib/afterLesson.ts, by the step's name. */
export const AFTER_RESULT_STEP: Record<string, string> = { gesprek: 'gesprek', 'cert-earned': 'certificaat', story: 'verhaal', streak: 'dagen-op-rij' };
