import { homeKnown, homeOf, isLivingUnit } from '../content/country';
import { allCourseUnits, unitOfLesson } from '../content/courses';
import { isRegionId, type RegionId } from '../content/regio';
import { nlId } from '../content/regels/be/ids';
import type { Progress } from './progress';

/**
 * "Waar woon je?" (the owner, 23 December 2026): someone can live in one country and work in the
 * other. The start asks only where the learner works; where they live comes once, right before the
 * first lesson about living (src/content/country.ts LIVING_UNITS), and in Settings. Three cards:
 * the Netherlands, the Netherlands in Zuid-Limburg (a Dutch region, so never with Belgium), Belgium.
 */
export type HomeChoice = 'nl' | 'be' | RegionId;

/** What the learner answered, or undefined: not asked yet. */
export function homeChoiceOf(p: Pick<Progress, 'home' | 'region' | 'country'>): HomeChoice | undefined {
  if (isRegionId(p.region)) return p.region;
  return homeKnown(p) ? homeOf(p) : undefined;
}

/** The answer, stored: a region belongs to the Netherlands, any other answer takes the region away. */
export const homeFields = (choice: HomeChoice): Pick<Progress, 'home' | 'region'> =>
  isRegionId(choice) ? { home: 'nl', region: choice } : { home: choice, region: 'none' };

/** Does "Waar woon je?" come before this lesson: about living, and never answered? */
export function asksHome(p: Pick<Progress, 'home' | 'region'>, lessonId: string): boolean {
  if (homeKnown(p)) return false;
  const unit = unitOfLesson(lessonId);
  return Boolean(unit && isLivingUnit(unit.id));
}

/**
 * A lesson as the learner's course has it: its twin of the other country when the course plays that
 * one ("l.council" is "be.l.council" for who lives in Belgium), else the lesson itself.
 */
export function lessonHere(lessonId: string): string {
  const lessons = allCourseUnits().flatMap((u) => u.lessons);
  if (lessons.some((l) => l.id === lessonId)) return lessonId;
  return lessons.find((l) => nlId(l.id) === nlId(lessonId))?.id ?? lessonId;
}
