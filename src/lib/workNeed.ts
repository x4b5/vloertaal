import { units } from '../content/curriculum';
import { hasSector, unitSector, type SectorChoice, type SectorId } from '../content/sectors';
import { taalNlId } from '../content/taalBe/ids';
import type { WorkSectorNeed } from '../i18n';

/**
 * Which sector files of the help language's work translations a screen waits for (the owner's
 * request, 29 November 2026: a first screen waits only for what it needs). The words, sentences,
 * chats and tips that only a sector's own units use are a file per sector (scripts/workSectors.ts);
 * the help language's main file has the rest and every unit and lesson title.
 *
 *  - The home and a topic page show titles, and of the lessons done the line of "Gelukt?" (a
 *    sentence and the moment of that lesson's tip): they wait for the learner's own sector and the
 *    sectors of the lessons they finished (startWorkSectors), loaded with the first screen.
 *  - The screens of CORE_VIEWS show none of those texts: they wait for nothing more (Settings
 *    too, so choosing another sector there never shows the splash).
 *  - Every other screen waits for every sector file: a lesson's wrong options come from any lesson
 *    of the course (src/lib/exercises.ts), and the lists, the search, the reviews and the test reach
 *    every word. The files load in the background as soon as the first screen is up (App.tsx), so
 *    after a few seconds nothing waits any more.
 *
 * A screen that waits shows the splash meanwhile, as for the help language's main file: never a
 * text in English where the help language belongs. tests/workSectors.test.ts renders the home, a
 * topic and Settings and checks that they read no other sector's text.
 */

/** Screens that show no text of a sector's own units. */
export const CORE_VIEWS: ReadonlySet<string> = new Set(['settings', 'about', 'news', 'coaches', 'klanken', 'klank', 'socialmap', 'moredutch', 'offer', 'keep', 'streak']);

/** Screens that show titles and the lessons done: the learner's own sector and the sectors of those lessons. */
export const START_VIEWS: ReadonlySet<string> = new Set(['home', 'topic']);

let lessonSectors: Map<string, SectorId> | undefined;

/** The sector of a lesson of the language course (a Belgian lesson as its Dutch twin), from the course's ids only. */
export function lessonSector(lessonId: string): SectorId | undefined {
  if (!lessonSectors) {
    lessonSectors = new Map();
    for (const u of units) {
      const s = unitSector(u.id);
      if (s) for (const l of u.lessons) lessonSectors.set(l.id, s);
    }
  }
  return lessonSectors.get(taalNlId(lessonId));
}

/** The sectors a learner's first screen needs: their own and those of the lessons they finished. */
export function startWorkSectors(p: { sector?: SectorChoice; completed?: Record<string, unknown> }): SectorId[] {
  const out = new Set<SectorId>();
  if (hasSector(p.sector)) out.add(p.sector);
  for (const id of Object.keys(p.completed ?? {})) {
    const s = lessonSector(id);
    if (s) out.add(s);
  }
  return [...out];
}

/** What a screen (App.tsx's view.name) waits for; see above. */
export function workNeedFor(view: string, p: { sector?: SectorChoice; completed?: Record<string, unknown> }): WorkSectorNeed {
  if (CORE_VIEWS.has(view)) return [];
  if (START_VIEWS.has(view)) return startWorkSectors(p);
  return 'all';
}
