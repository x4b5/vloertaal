import { KEYS } from './storageKeys';

/**
 * Resume an interrupted lesson. A lesson is built from a seed (buildLesson), so the save keeps
 * the seed instead of the exercises: the same seed rebuilds the same list, and the mistakes that
 * come back are kept as indexes into that list. One save per lesson, in localStorage on this
 * device only; a save older than a week is dropped.
 */

const KEY = KEYS.resume;
/**
 * A save older than this is not offered any more (and is removed). A week since the UX round of
 * 19 December 2026 (was two days): someone who practises 3 times a week, or comes back after a
 * few days off, goes on where they stopped instead of starting the lesson again.
 */
export const RESUME_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

export interface LessonSave {
  lessonId: string;
  review: boolean;
  /** "Without sound" when the lesson started: it decides which exercises were built. */
  quiet: boolean;
  seed: number;
  /** Exercises in the list built from the seed, and their kinds: a changed lesson is not resumed. */
  planned: number;
  kinds: string;
  /** The exercise to go on with (the next one after the last answer). */
  index: number;
  /** Mistakes queued to come back, as indexes into the built list. */
  repeats: number[];
  /** Graded exercises answered right the first time, and graded so far. */
  right: number;
  total: number;
  /** Per word asked on its own: right every first time so far? */
  words: Record<string, boolean>;
  /** Right answers in a row, and misses in a row. */
  run: number;
  misses: number;
  /** The warm-up this lesson began with (src/lib/warmup.ts): its cards and their boxes. */
  warm?: Record<string, number>;
  /** When it was saved (ms since 1970). */
  savedAt: number;
}

type Saves = Record<string, LessonSave>;

function storage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

const isNum = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n);

/** A save as read back from storage, or null when it is not a usable save. */
export function parseSave(v: unknown): LessonSave | null {
  if (!v || typeof v !== 'object') return null;
  const s = v as Partial<LessonSave>;
  if (typeof s.lessonId !== 'string' || typeof s.review !== 'boolean' || typeof s.kinds !== 'string') return null;
  if (![s.seed, s.planned, s.index, s.right, s.total, s.run, s.misses, s.savedAt].every(isNum)) return null;
  if (!Array.isArray(s.repeats) || !s.repeats.every((i) => isNum(i) && i >= 0 && i < s.planned!)) return null;
  if (s.index! < 0 || s.index! >= s.planned! + s.repeats.length) return null;
  if (s.right! > s.total! || s.total! > s.planned!) return null;
  const words = s.words && typeof s.words === 'object' ? s.words : {};
  const { warm, ...rest } = s as LessonSave;
  const warmOk = warm && typeof warm === 'object' && Object.values(warm).every(isNum);
  return { ...rest, quiet: Boolean(s.quiet), words, ...(warmOk ? { warm } : {}) };
}

/** Is the save still offered at `now`? */
export function fresh(save: LessonSave, now: number): boolean {
  return now - save.savedAt >= 0 && now - save.savedAt < RESUME_MAX_AGE;
}

function readAll(): Saves {
  const s = storage();
  if (!s) return {};
  try {
    const raw = JSON.parse(s.getItem(KEY) ?? '{}') as unknown;
    return raw && typeof raw === 'object' ? (raw as Saves) : {};
  } catch {
    return {};
  }
}

function writeAll(saves: Saves): void {
  const s = storage();
  if (!s) return;
  try {
    if (Object.keys(saves).length) s.setItem(KEY, JSON.stringify(saves));
    else s.removeItem(KEY);
  } catch { /* storage full or blocked: the lesson just isn't resumable */ }
}

/** Every usable save that is still fresh; stale or broken ones are removed from storage. */
export function loadSaves(now = Date.now()): Saves {
  const all = readAll();
  const out: Saves = {};
  for (const [id, v] of Object.entries(all)) {
    const save = parseSave(v);
    if (save && save.lessonId === id && fresh(save, now)) out[id] = save;
  }
  if (Object.keys(out).length !== Object.keys(all).length) writeAll(out);
  return out;
}

/** The fresh save of one lesson, if any. */
export function loadSave(lessonId: string, now = Date.now()): LessonSave | null {
  return loadSaves(now)[lessonId] ?? null;
}

export function writeSave(save: LessonSave): void {
  writeAll({ ...loadSaves(save.savedAt), [save.lessonId]: save });
}

/** Clear a lesson's save (finished, or "Opnieuw beginnen"); without an id, every save (reset). */
export function clearSave(lessonId?: string): void {
  if (!lessonId) return writeAll({});
  const all = loadSaves();
  if (!(lessonId in all)) return;
  delete all[lessonId];
  writeAll(all);
}

/** "12/18" on the path: exercises done, out of all (the mistakes that come back included). */
export function resumeCount(save: LessonSave): { done: number; of: number } {
  return { done: save.index, of: save.planned + save.repeats.length };
}

/**
 * Two letters per kind where the first two would clash: 'whatdo' and 'whoask' (rules steps)
 * both start with "wh", so 'whoask' is "wi" (wie). 'card' (the drawn card of the rules track) is
 * "ca", written out here so no later kind takes it (tests/ruleSteps.test.ts checks they all
 * differ). Every other kind keeps its first two letters, so a saved run of the language course
 * still matches its rebuilt list.
 */
const KIND_KEYS: Record<string, string> = { whoask: 'wi', card: 'ca' };

/** The fingerprint of a built list: its kinds in order, two letters each. */
export function kindsOf(list: readonly { kind: string }[]): string {
  return list.map((e) => KIND_KEYS[e.kind] ?? e.kind[0] + e.kind[1]).join('');
}

/**
 * A save for the lesson state: `queue` is the built list plus the queued mistakes, `index` the
 * exercise to go on with. `from` says which exercise of the built list each queued mistake came
 * back from (the player queues a new form of it, lib/exercises.ts forRetry, not the same object);
 * without it, a queued mistake must be the built exercise itself. Null when there is nothing to
 * save yet, or a queued exercise has no place in the built list (-1).
 */
export function makeSave<T extends { kind: string }>(args: {
  lessonId: string; review: boolean; quiet: boolean; seed: number;
  initial: readonly T[]; queue: readonly T[]; index: number; from?: readonly number[];
  right: number; total: number; words: Record<string, boolean>; run: number; misses: number; now: number; warm?: Record<string, number>;
}): LessonSave | null {
  const { initial, queue, index, from } = args;
  if (index <= 0 || index >= queue.length) return null;
  const extra = queue.slice(initial.length);
  if (from && from.length !== extra.length) return null;
  const repeats = from ? [...from] : extra.map((e) => initial.indexOf(e));
  if (repeats.some((i) => i < 0 || i >= initial.length)) return null;
  return {
    lessonId: args.lessonId, review: args.review, quiet: args.quiet, seed: args.seed,
    planned: initial.length, kinds: kindsOf(initial), index, repeats,
    right: args.right, total: args.total, words: { ...args.words }, run: args.run, misses: args.misses,
    ...(args.warm ? { warm: args.warm } : {}),
    savedAt: args.now,
  };
}

/**
 * The lesson state from a save and the list rebuilt from its seed; null when the rebuilt list
 * does not match (the lesson changed in an update), so the lesson starts fresh. `retry` makes a
 * queued mistake again as the player made it (its exercise, and its place in the queue).
 */
export function restoreSave<T extends { kind: string }>(
  save: LessonSave,
  initial: readonly T[],
  retry: (ex: T, at: number) => T = (ex) => ex,
): { queue: T[]; index: number } | null {
  if (initial.length !== save.planned || kindsOf(initial) !== save.kinds) return null;
  if (save.repeats.some((i) => !(i >= 0 && i < initial.length))) return null;
  const queue = [...initial];
  for (const i of save.repeats) queue.push(retry(initial[i], queue.length));
  if (save.index >= queue.length) return null;
  return { queue, index: save.index };
}
