import { trackOfId, type Track } from '../lib/track';
import { findCourseUnit, rulesTwinHere } from './courses';
import type { Unit } from './types';
import { nlId } from './regels/be/ids';
import { taalNlId } from './taalBe/ids';

/**
 * A topic and its twin in the other track: the language course's topic and the work-rules topic
 * about the same thing (Loon and "Loon en loonstrook"). A coach link names one topic, but the
 * coach does not always know which track a learner follows: with this table a link to "Loon"
 * opens the learner's own Loon, in either track (review, 9 November 2026; until then a link to the
 * other track's topic left the learner on the home without a word).
 *
 * By the Dutch ids (a Belgian unit counts as its Dutch twin). Every language topic appears at most
 * once; a rules topic may have several language twins, and the FIRST one is the one a rules link
 * opens in the language course. A topic without a fitting twin is left out: its link keeps the
 * learner on the home, as before (tests/trackTwins.test.ts).
 */
export const TRACK_TWINS: readonly (readonly [taal: string, regels: string])[] = [
  ['u.firstday', 'r.start'],
  ['u.safety', 'r.veilig'],
  ['u.emergency', 'r.veilig'],
  ['u.apply', 'r.zoeken'],
  ['u.contract', 'r.contract'],
  ['u.uitzend', 'r.contract'],
  // Veiligheid op het werk (23 November 2026): the rules of safe work.
  ['u.safework', 'r.veilig'],
  // Weer en werk (19 December 2026): safe work in heat, cold and storm.
  ['u.weather', 'r.veilig'],
  ['u.stage', 'r.stage'],
  ['u.grow', 'r.loopbaan'],
  ['u.pay', 'r.loon'],
  ['u.numbers', 'r.rekenen'],
  ['u.time', 'r.tijd'],
  ['u.leave', 'r.tijd'],
  ['u.sick', 'r.ziek'],
  ['u.finish', 'r.afronden'],
  // Wat is er gebeurd? (4 December 2026): reporting what you did and what happened.
  ['u.past', 'r.afronden'],
  // Straks en morgen (19 December 2026): the rota and planning ahead.
  ['u.future', 'r.tijd'],
  ['u.online', 'r.digitaal'],
  ['u.ai', 'r.digitaal'],
  ['u.contact', 'r.schrijven'],
  ['u.teamwork', 'r.samen'],
  ['u.communicate', 'r.samen'],
  // Waarom? Een reden geven (4 December 2026).
  ['u.reason', 'r.samen'],
  // Klanten helpen (4 December 2026).
  ['u.customers', 'r.samen'],
  ['u.feedback', 'r.samen'],
  ['u.social', 'r.samen'],
  ['u.rights', 'r.rechten'],
  ['u.exploit', 'r.rechten'],
  ['u.money', 'r.geld'],
  ['u.lost', 'r.geld'],
  ['u.society', 'r.meedoen'],
  // Ouder en werk (21 December 2026): children and care in the rules of time and leave.
  ['u.parent', 'r.tijd'],
  // Feestdagen en geloof (21 December 2026): public holidays and days off in the rules of time and leave.
  ['u.feast', 'r.tijd'],
  // De klantmanager (21 December 2026): bijstand and new work in the rules of money.
  ['u.caseworker', 'r.geld'],
  // DigiD en toeslagen (23 December 2026): the allowances in the rules of money.
  ['u.digid', 'r.geld'],
  // The sectors' own topics.
  ['u.warehouse', 'r.warehouse'],
  ['u.delivery', 'r.warehouse'],
  ['u.stock', 'r.warehouse'],
  ['u.truck', 'r.warehouse'],
  ['u.build', 'r.build'],
  ['u.afbouw', 'r.build'],
  ['u.ruwbouw', 'r.build'],
  ['u.factory', 'r.factory'],
  ['u.machines', 'r.factory'],
  ['u.montage', 'r.factory'],
  ['u.process', 'r.factory'],
  ['u.care', 'r.care'],
  ['u.carework', 'r.care'],
  ['u.horeca', 'r.horeca'],
  ['u.cooking', 'r.horeca'],
  ['u.clean', 'r.clean'],
  ['u.housekeeping', 'r.clean'],
  ['u.kas', 'r.kas'],
  ['u.kweek', 'r.kas'],
  ['u.field', 'r.kas'],
  ['u.tech', 'r.techniek'],
  ['u.install', 'r.techniek'],
  ['u.homeinstall', 'r.techniek'],
  ['u.garage', 'r.werkplaats'],
  ['u.carservice', 'r.werkplaats'],
  ['u.evbike', 'r.werkplaats'],
  ['u.shop', 'r.winkel'],
  ['u.shopfloor', 'r.winkel'],
  // The six sectors of 23 November 2026: each pair of own units with the sector's rules unit.
  ['u.mowing', 'r.groen'],
  ['u.planting', 'r.groen'],
  ['u.frontdesk', 'r.facilitair'],
  ['u.maintenance', 'r.facilitair'],
  ['u.guarding', 'r.beveiliging'],
  ['u.incidents', 'r.beveiliging'],
  ['u.foodhygiene', 'r.voeding'],
  ['u.foodline', 'r.voeding'],
  ['u.foodintake', 'r.voeding'],
  ['u.collection', 'r.afval'],
  ['u.recycling', 'r.afval'],
  ['u.toddlers', 'r.kinderopvang'],
  ['u.daycare', 'r.kinderopvang'],
  ['u.livestock', 'r.dieren'],
  ['u.animalcare', 'r.dieren'],
  ['u.hotel', 'r.recreatie'],
  ['u.recreation', 'r.recreatie'],
];

/**
 * The topic a link should open in `track`: the topic itself when it is of that track, else its
 * twin there (by its Dutch id; the learner's country is applied after, src/content/courses.ts
 * rulesTwinHere), or undefined when it has none.
 */
export function trackTwin(unitId: string, track: Track): string | undefined {
  if (trackOfId(unitId) === track) return unitId;
  if (track === 'regels') {
    const id = taalNlId(unitId);
    return TRACK_TWINS.find(([taal]) => taal === id)?.[1];
  }
  const id = nlId(unitId);
  return TRACK_TWINS.find(([, regels]) => regels === id)?.[0];
}

/**
 * "Eén app" (src/lib/oneApp.ts): the work-rules topic a language topic has beside it ("Zo werkt het
 * hier" on its topic page), in the course of the learner's country; undefined without a twin, or
 * while the rules course is not loaded.
 */
export function rulesTwinOf(taalUnitId: string): Unit | undefined {
  const twin = trackTwin(taalUnitId, 'regels');
  return twin ? findCourseUnit(rulesTwinHere(twin)) : undefined;
}
