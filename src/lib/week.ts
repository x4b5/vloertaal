import { taalCourseUnits, findLesson } from '../content/curriculum';
import { taalNlId } from '../content/taalBe/ids';
import type { Lesson, Unit } from '../content/types';
import { countRaw } from './count';
import { addDays } from './spaced';
import { KEYS } from './storageKeys';
import { knownLinkLesson, openByLink } from './unitLink';
import { closeAsk, workTryLine, type WorkTryLine } from './workTry';

/**
 * "Weekopdracht" (docs/weekopdracht.md, 22 December 2026): a coach picks one lesson and its sentence
 * for at work, and sends the link to the group ("?week=payslip"). On the learner's phone it stands
 * for seven days: do the lesson, say the sentence at work, tell the group. No account, no server:
 * the coach sees only what someone tells or sends.
 *
 * The link names a lesson of the Dutch course; its sentence is the one of "Probeer het vandaag op je
 * werk" (src/lib/workTry.ts), so it is translated and recorded already.
 */
export const WEEK_DAYS = 7;

export interface WeekTask {
  /** The lesson, by its Dutch id ("l.payslip"), also for a learner in Belgium. */
  lesson: string;
  /** The day the link was opened (YYYY-MM-DD): it stands for WEEK_DAYS days. */
  day: string;
  /** Not shown yet: the page opens by itself once, after the first run. */
  fresh?: true;
  /** "Ja, gelukt". */
  said?: true;
}

/** The link a coach sends. "via=week" counts that such a link was opened (src/lib/count.ts). */
export const weekLink = (lessonId: string): string =>
  `${typeof location === 'undefined' ? 'https://vloertaal.nl/' : `${location.origin}${location.pathname}`}?week=${encodeURIComponent(taalNlId(lessonId).slice(2))}&via=week`;

/** The lesson a week link names (its id), or null. */
export const weekFromSearch = (search: string): string | null => knownLinkLesson(new URLSearchParams(search).get('week'));

function read(): WeekTask | null {
  try {
    const t = JSON.parse(localStorage.getItem(KEYS.weekTask) ?? 'null') as Partial<WeekTask> | null;
    if (!t || typeof t.lesson !== 'string' || typeof t.day !== 'string') return null;
    return { lesson: t.lesson, day: t.day, ...(t.fresh === true ? { fresh: true } : {}), ...(t.said === true ? { said: true } : {}) };
  } catch {
    return null;
  }
}

function save(task: WeekTask): void {
  try {
    localStorage.setItem(KEYS.weekTask, JSON.stringify(task));
  } catch {
    // Blocked storage: nothing is kept, the message in the group still has the sentence.
  }
}

/** The task that stands today, or null (none, or more than a week ago). */
export function weekTask(today: string): WeekTask | null {
  const t = read();
  return t && t.day <= today && today < addDays(t.day, WEEK_DAYS) ? t : null;
}

/**
 * Reads a week link once and takes it out of the address. Its lesson is open on this phone, like a
 * poster's. The same link again in its week (a second tap in the group chat) keeps what was done.
 * True when the page should open: a link just now, or one not shown yet (a reload in the first run).
 */
export function takeWeekLink(today: string): boolean {
  const lesson = weekFromSearch(location.search);
  if (location.search.includes('week=')) {
    const params = new URLSearchParams(location.search);
    params.delete('week');
    const rest = params.toString();
    history.replaceState(history.state, '', `${location.pathname}${rest ? `?${rest}` : ''}${location.hash}`);
  }
  const now = weekTask(today);
  if (lesson) {
    openByLink(lesson);
    save(now?.lesson === lesson ? { ...now, fresh: true } : { lesson, day: today, fresh: true });
    return true;
  }
  return Boolean(now?.fresh);
}

/** The page has opened: from now on it waits on the home and the Hulp tab. */
export function weekShown(): void {
  const t = read();
  if (t?.fresh) save({ lesson: t.lesson, day: t.day, ...(t.said ? { said: true } : {}) });
}

/** The lesson as this learner has it: in Belgium the Belgian twin, else the Dutch one. */
function lessonHere(lesson: string): { unit: Unit; lesson: Lesson } | undefined {
  for (const unit of taalCourseUnits()) {
    const hit = unit.lessons.find((l) => taalNlId(l.id) === lesson);
    if (hit && workTryLine(hit.id)) return { unit, lesson: hit };
  }
  return findLesson(lesson, 'taal');
}

export interface WeekHere {
  line: WorkTryLine;
  said: boolean;
  /** The lesson to do first. */
  unit: Unit;
  lesson: Lesson;
}

/** Today's task with its texts, or null (none, or a lesson without a sentence for at work). */
export function weekHere(today: string): WeekHere | null {
  const task = weekTask(today);
  const found = task && lessonHere(task.lesson);
  const line = found && workTryLine(found.lesson.id);
  if (!task || !found || !line) return null;
  return { line, said: Boolean(task.said), ...found };
}

/**
 * "Ja, gelukt" on the task's page. "Gelukt?" does not ask about the same sentence again. Counted as
 * that answer is ("/e/gelukt/ja"), with nothing else.
 */
export function weekSaid(line: WorkTryLine): void {
  markSaid();
  closeAsk(line.id);
  countRaw('/e/gelukt/ja', 'gelukt');
}

/** "Ja, gelukt" was answered elsewhere ("Gelukt?") for this sentence: the task is done too. */
export function weekSaidToo(line: WorkTryLine, today: string): void {
  const task = weekTask(today);
  const found = task && lessonHere(task.lesson);
  if (found && workTryLine(found.lesson.id)?.id === line.id) markSaid();
}

function markSaid(): void {
  const t = read();
  if (t) save({ lesson: t.lesson, day: t.day, said: true });
}

/** The lessons of a topic a coach can pick, each with its sentence for at work. */
export function weekChoices(unit: Unit): { lesson: Lesson; line: WorkTryLine }[] {
  return unit.lessons.flatMap((lesson) => {
    const line = workTryLine(lesson.id);
    return line ? [{ lesson, line }] : [];
  });
}
