import { countryOfUnit, homeCountry, learnerCountry, setLearnerCountry } from './country';
import { nlId } from './regels/be/ids';
import { beRulesOn } from './regels/be/live';
import type { Unit } from './types';

/**
 * The work-rules course as the app plays it: empty until src/i18n/packs/nl.ts (loaded with the
 * track's Dutch screens) registers it. Kept apart from src/content/courses.ts so that
 * src/content/curriculum.ts can look a rules lesson up without an import cycle.
 *
 * Two courses, one per country (docs/werkregels-belgie.md): the Dutch one ('nl') and the Belgian
 * one ('be', Vlaanderen: its own units with ids "r.be.…", and the Dutch unit where there is no
 * Belgian one yet). Which one plays follows `progress.country` (App.tsx calls setRulesCountry on
 * every render): 'be' plays the Belgian course when it is registered and switched on
 * (src/content/regels/be/live.ts), anything else the Dutch one. The units about living (the money,
 * DigiD, taking part: src/content/country.ts LIVING_UNITS) follow the country the learner lives in.
 */
let rules: Unit[] = [];
let rulesBe: Unit[] | null = null;

/** Puts the course(s) in place. Without a Belgian course, a learner in Belgium plays the Dutch one. */
export function setRulesUnits(units: Unit[], be: Unit[] | null = null): void {
  rules = units;
  rulesBe = be;
  mixed = {};
}

/** The country the learner works in (progress.country; undefined = 'nl') and lives in (not given: the same). */
export function setRulesCountry(c: 'nl' | 'be' | undefined, home?: 'nl' | 'be'): void {
  // The same two countries for both tracks (src/content/country.ts): the language track's Belgian version follows them too.
  setLearnerCountry(c, home ?? c);
}

/** The country whose rules about work play now: 'be' only with a Belgian course registered. */
export function rulesCountry(): 'nl' | 'be' {
  return learnerCountry() === 'be' && rulesBe && beRulesOn() ? 'be' : 'nl';
}

/** The course of a learner who lives in one country and works in the other, by the country they work in. */
let mixed: { nl?: Unit[]; be?: Unit[] } = {};

/** The course of the learner's countries: a unit about living from where they live, any other from where they work. */
export function rulesCourseUnits(): Unit[] {
  if (!rulesBe || !beRulesOn()) return rules;
  const work = learnerCountry();
  const base = work === 'be' ? rulesBe : rules;
  if (homeCountry() === work) return base;
  const other = work === 'be' ? rules : rulesBe;
  return (mixed[work] ??= base.map((u) => (countryOfUnit(u.id) === work ? u : other.find((o) => nlId(o.id) === nlId(u.id)) ?? u)));
}

/**
 * Every rules unit of both countries, each once (a Dutch unit the Belgian course falls back on is
 * in both). For what must not depend on the country chosen now: a backup keeps the lessons of the
 * other country too (src/lib/progress.ts knownLessonId).
 */
export function allCountriesRulesUnits(): Unit[] {
  const seen = new Set<string>();
  return [...rules, ...(rulesBe ?? [])].filter((u) => !seen.has(u.id) && (seen.add(u.id), true));
}
