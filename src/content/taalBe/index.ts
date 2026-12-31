import type { CultureTip } from '../culture';
import { countryOfUnit, homeCountry, learnerCountry } from '../country';
import { isMixLesson, mixLesson } from '../review';
import type { Dialogue, Lesson, Unit } from '../types';
import { isTaalBeId, setSamePicture, taalBeId, taalNlId } from './ids';

export { beTaalUnitIds } from './ids';
import { TAAL_BE_INVENTORY } from './inventory';
import { beTaalOn } from './live';
import type { BeLine, BeTaal } from './types';

/**
 * The language track for Belgium (Vlaanderen), docs/taal-belgie.md. Every Dutch unit with a B or C
 * in the inventory (./inventory.ts) has a file in ./units, already imported here. A file whose `be`
 * is undefined is not written yet: a learner in Belgium then plays the Dutch unit, and the lessons
 * and tips that differ say "Dit gaat over Nederland. In België is het anders." So a content agent
 * only writes its own unit files (and their translations in src/i18n/be/units), and removes its
 * units from BE_TAAL_TODO below.
 */

/**
 * Each Belgian file by the id of its Dutch unit: empty until the Belgian lessons' own file is here
 * (./files.ts, loaded only for a learner in Belgium: loadBeTaal below).
 */
const BY_NL: Record<string, BeTaal | undefined> = {};

/**
 * The Dutch units with a B or C whose Belgian file is not written yet. It gets shorter: remove a
 * unit here in the same commit that fills its file (tests/taalBe.test.ts checks that this list is
 * exactly right). One block per content agent (docs/taal-belgie.md, "Verdeling"), a blank line
 * between the blocks, so that two agents never change the same lines.
 */
export const BE_TAAL_TODO: readonly string[] = [
  // Agent A: werk zoeken, contract, stage en verder leren (af)

  // Agent B: loon, papieren, geld en online (af)

  // Agent C: rechten, verlof en ziekte, werk kwijt, uitbuiting (af)

  // Agent D: gezondheid, reizen, de eerste dagen, samenwerken, winkel en kas (af)

  // Werken via een uitzendbureau (23 November 2026): NL-only for now; a Belgian version (interim,
  // PC 322) still to write, with its translations and an expert check.
  'u.uitzend',
  // Feestdagen en geloof (21 December 2026): its first lesson names the Dutch public holidays; a
  // Belgian version of that lesson (1 May, 21 July, 11 July) still to write, with drawings and translations.
  'u.feast',
  // De klantmanager (21 December 2026): the Dutch municipality, bijstand and inburgering. A Belgian version
  // (OCMW and leefloon, VDAB, the Flemish inburgering) still to write, with Belgian sources and an expert check.
  'u.caseworker',
  // Daily life (23 December 2026): Belgian versions still to write, with Belgian sources and an expert check.
  'u.doctor', // referrals and the eigen risico, maternity care and the consultatiebureau; in Belgium: remgeld, the vroedvrouw and Kind en Gezin
  'u.findhome', // the woningcorporatie and the Huurcommissie; in Belgium: the woonmaatschappij and the vrederechter
  'u.digid', // DigiD, the Berichtenbox and Dutch allowances; in Belgium: itsme, the eBox and the Groeipakket
  'u.safehome', // Veilig Thuis and the wijkteam; in Belgium: 1712 and the CAW
  'u.alert', // NL-Alert; in Belgium: BE-Alert
];

/**
 * Lessons that stay Dutch in a unit whose Belgian file is written: their items or tip are about the
 * Netherlands (B or C in ./inventory.ts), and their Belgian version is not written yet. Until it is,
 * such a lesson and its tip say "Dit gaat over Nederland. In België is het anders.", as a whole unit
 * of BE_TAAL_TODO does. The rights lessons of the basis units at four lessons (23 November 2026):
 * their Belgian rules (verlof, ziekte, loon, uitbuiting, verblijf) still need Belgian sources and an
 * expert check, like the rest of the Belgian rights texts (docs/taal-belgie.md).
 */
export const BE_LESSON_TODO: readonly string[] = [
  'l.payparts', 'l.holiday', 'l.special', 'l.unwell', 'l.injury', 'l.debt', 'l.inspection', 'l.residence',
  // The four rights lessons of 26 November 2026 (debts, tax and allowances, discrimination, the union
  // and the works council): Dutch bodies and rules, a Belgian version with Belgian sources still to write.
  'l.debthelp', 'l.taxes', 'l.discrimination', 'l.union',
  // Two of the four new lessons of 27 November 2026: the form (the BSN and who may ask for it) and the
  // dentist (Dutch health insurance): a Belgian version with Belgian sources still to write.
  'l.forms', 'l.dentist',
];

/** Every Belgian file written so far (once ./files.ts is here). */
export const beTaalFiles: BeTaal[] = [];

/** The Belgian file of a Dutch unit, or undefined (not written yet, or an A unit). */
export const beTaalOf = (nlUnitId: string): BeTaal | undefined => BY_NL[taalNlId(nlUnitId)];

/** Every Belgian tip written so far (once ./files.ts is here). */
export const beTaalTips: CultureTip[] = [];

/* ---- The Belgian lessons' own file ---- */

/*
 * The Belgian lessons and tips (./units, about 24 kB gz) were in the start file of every learner,
 * while only a learner in Belgium plays them (the owner's choice, 6 December 2026: the start was at
 * 399 of its 400 kB). They are now a file of their own (./files.ts), loaded like a region's file:
 * at the start for a learner in Belgium (src/main.tsx), and the app waits for it before a screen
 * of the course (App.tsx beTaalWanted). Until it is here the Belgian course is off
 * (taalBeActive), so nothing half-Belgian shows.
 */
type Files = typeof import('./files');
let filesUrl: string | undefined;
let loading: Promise<void> | undefined;
const waiting = new Set<() => void>();

/** Is the Belgian lessons' file here? */
export const beTaalLoaded = (): boolean => filesUrl !== undefined;

/** Puts the Belgian files in place (the app: loadBeTaal; Node and tests: ./filesNode.ts). */
export function registerBeTaal(m: Files): void {
  if (filesUrl !== undefined) return;
  Object.assign(BY_NL, m.BY_NL);
  beTaalFiles.push(...Object.values(BY_NL).filter((b): b is BeTaal => b !== undefined));
  beTaalTips.push(...beTaalFiles.flatMap((b) => b.tips ?? []));
  for (const b of beTaalFiles) for (const [id, line] of Object.entries(b.lines ?? {})) if (line.picture === 'same') setSamePicture(taalBeId(id), id);
  filesUrl = m.url;
  waiting.forEach((fn) => fn());
}

/** Loads the Belgian lessons' file (once; again after a failure). */
export function loadBeTaal(): Promise<void> {
  if (filesUrl !== undefined) return Promise.resolve();
  loading ??= import('./files').then(registerBeTaal, (e: unknown) => {
    loading = undefined;
    throw e;
  });
  return loading;
}

/** The file, when loaded on this visit (saved with the app for offline use). */
export function loadedBeTaalUrl(): string | undefined {
  return filesUrl && /^https?:/.test(filesUrl) ? filesUrl : undefined;
}

/** Calls `fn` when the file comes in; returns the unsubscribe (useSyncExternalStore). */
export function onBeTaal(fn: () => void): () => void {
  waiting.add(fn);
  return () => {
    waiting.delete(fn);
  };
}

/* ---- On or off ---- */

/** Does a learner with this work and living country need the Belgian lessons' file (with the switch on)? */
export const beTaalWanted = (work: 'nl' | 'be' = learnerCountry(), home: 'nl' | 'be' = homeCountry()): boolean => (work === 'be' || home === 'be') && beTaalOn();

/**
 * Does this learner play Belgian language lessons: works or lives in Belgium, with the switch on,
 * and their file here (the app waits for it, so a learner in Belgium never sees the Dutch course
 * meanwhile)? Which units: taalBeUnit.
 */
export const taalBeActive = (): boolean => beTaalWanted() && beTaalLoaded();

/** Does this learner get the Belgian version of this unit: about living, for who lives in Belgium; else for who works there? */
export const taalBeUnit = (unitId: string): boolean => taalBeActive() && countryOfUnit(unitId) === 'be';

/* ---- The course ---- */

const patchWord = (lines: Record<string, BeLine>) => <T extends { id: string; nl: string; en: string }>(x: T): T => {
  const line = lines[x.id];
  if (!line) return x;
  const { picture, emoji, alt, nl, en } = line;
  const word = { ...x, id: taalBeId(x.id), nl, en, ...(emoji ? { emoji } : {}), ...(alt ? { alt } : {}), ...(picture === false || picture === 'hook' ? { picture } : {}) };
  // 'own': a drawing of its own, so not the Dutch word's "no picture" or "memory picture".
  if (picture === 'own') delete (word as { picture?: unknown }).picture;
  return word;
};

/** A Dutch lesson with the B lines of its unit (the same object when none of its lines changes). */
function patchLesson(l: Lesson, lines: Record<string, BeLine>, titles: Record<string, string> = {}): Lesson {
  if (titles[l.id]) l = { ...l, title: titles[l.id], titleId: taalBeId(l.id) };
  const ids = [...l.words, ...l.sentences, ...(l.dialogues ?? []).flatMap((d) => [d.prompt, d.reply])].map((x) => x.id);
  if (!ids.some((id) => lines[id])) return l;
  const p = patchWord(lines);
  const dialogues = l.dialogues?.map((d): Dialogue => ({ prompt: p(d.prompt), reply: p(d.reply) }));
  return { ...l, words: l.words.map(p), sentences: l.sentences.map(p), ...(dialogues ? { dialogues } : {}) };
}

/**
 * The Belgian course, from the Dutch one (`nlUnits`, with their mixed reviews): a unit written
 * anew (C) takes the Dutch unit's place, a unit with B lines plays those lines, every other unit
 * is the same object as in the Dutch course. A changed unit gets its mixed review again, from the
 * Belgian course (src/content/review.ts).
 */
export function beTaalCourse(nlUnits: Unit[], files: Record<string, BeTaal | undefined> = BY_NL): Unit[] {
  const changed = new Set<string>();
  const teaching = nlUnits.map((u) => {
    const b = files[u.id];
    if (b?.unit) {
      changed.add(b.unit.id);
      return { ...b.unit, lessons: b.unit.lessons.filter((l) => !isMixLesson(l)) };
    }
    if (!b?.lines && !b?.titles && !b?.titleNl) return u;
    const lessons = u.lessons.filter((l) => !isMixLesson(l)).map((l) => patchLesson(l, b.lines ?? {}, b.titles));
    if (lessons.every((l, i) => l === u.lessons[i]) && !b.titleNl) return u;
    changed.add(u.id);
    return { ...u, ...(b.titleNl ? { titleNl: b.titleNl } : {}), lessons };
  });
  const mixes = teaching.map((u) => (changed.has(u.id) ? mixLesson(u, teaching) : undefined));
  return teaching.map((u, i) => (mixes[i] ? { ...u, lessons: [...u.lessons, mixes[i]!] } : u));
}

/* ---- The tips ---- */

/** The Belgian tip of a lesson (a Belgian lesson, or a Dutch one with a B tip), if written. */
export const beTipFor = (lessonId: string): CultureTip | undefined => beTaalTips.find((t) => t.lessonId === lessonId);

/* ---- "Dit gaat over Nederland. In België is het anders." ---- */

const lessonInventory = new Map(Object.values(TAAL_BE_INVENTORY).flatMap((u) => Object.entries(u.lessons)));
const unitOfLessonId = new Map(Object.entries(TAAL_BE_INVENTORY).flatMap(([unit, u]) => Object.keys(u.lessons).map((l) => [l, unit] as const)));

/** The country whose version of a lesson (a Dutch or a Belgian id) this learner gets. */
export const countryOfLesson = (lessonId: string): 'nl' | 'be' => countryOfUnit(lessonId.startsWith('rg.') ? lessonId : unitOfLessonId.get(taalNlId(lessonId)) ?? '');

/** The same as taalBeUnit, for a lesson (or the lesson of a tip). */
export const taalBeLesson = (lessonId: string): boolean => taalBeActive() && countryOfLesson(lessonId) === 'be';

/** Has this Dutch unit no Belgian version in the course that plays now (so it is still Dutch there)? */
const stillDutch = (nlUnitId: string): boolean => !taalBeActive() || !BY_NL[nlUnitId];

/**
 * Does a Dutch lesson of the language track get the line "Dit gaat over Nederland. In België is
 * het anders." for this learner: in Belgium, a lesson whose items or tip differ there (B or C in
 * the inventory), while it plays in its Dutch version (the Belgian course is off, or its unit has
 * no Belgian file yet). Also while the switch is off: it only needs the country.
 */
export function lessonNlOnly(lessonId: string): boolean {
  if (isTaalBeId(lessonId) || countryOfLesson(lessonId) !== 'be') return false;
  const inv = lessonInventory.get(lessonId);
  const unit = unitOfLessonId.get(lessonId);
  return Boolean(inv && unit && (inv.items !== 'A' || (inv.tip !== 'A' && inv.tip !== '-')) && (stillDutch(unit) || BE_LESSON_TODO.includes(lessonId)));
}

/** Does a Dutch tip get that line (its lesson's tip is B or C, and it plays in its Dutch version)? */
export function tipNlOnly(tip: Pick<CultureTip, 'id' | 'lessonId'>): boolean {
  if (isTaalBeId(tip.id) || countryOfLesson(tip.lessonId) !== 'be') return false;
  const inv = lessonInventory.get(tip.lessonId);
  const unit = unitOfLessonId.get(tip.lessonId);
  return Boolean(inv && unit && inv.tip !== 'A' && inv.tip !== '-' && (stillDutch(unit) || BE_LESSON_TODO.includes(tip.lessonId)));
}

/** Does a Dutch unit get that line (a C unit: the whole topic is about the Netherlands)? */
export function unitNlOnly(unitId: string): boolean {
  if (isTaalBeId(unitId) || countryOfUnit(unitId) !== 'be') return false;
  return TAAL_BE_INVENTORY[unitId]?.kind === 'C' && stillDutch(unitId);
}

/**
 * May a learner in Belgium leave this lesson out (the owner, 19 December 2026, C4 of the fresh-eyes
 * round)? A lesson of BE_LESSON_TODO that still plays in its Dutch version ("Dit gaat over
 * Nederland"): it does not hold up the lesson after it, the home goes past it, and its topic counts
 * as finished without it. It stays on the topic page, open, for who wants it. Once its Belgian
 * version is written (out of BE_LESSON_TODO) it counts again like any lesson.
 */
export function beSkippable(lessonId: string): boolean {
  return BE_LESSON_TODO.includes(lessonId) && lessonNlOnly(lessonId);
}

/**
 * The theme "Leven in Nederland" (theme.life) in Belgium: "Leven in België" once the Belgian course
 * plays; with the switch off its name stays, with the line that it is about the Netherlands.
 */
export const lifeThemeHere = (): 'nl' | 'be' | 'nl-marked' => (homeCountry() !== 'be' ? 'nl' : taalBeActive() ? 'be' : 'nl-marked');

/* ---- Translations ---- */

/** The gloss ids of the Belgian closing lines (src/i18n/be/base.ts; src/lib/tipText.ts swaps them). */
export const BE_CLOSING_IDS = ['be.closing.advice', 'be.closing.abuse', 'be.closing.advice.nl', 'be.closing.advice.nl2', 'be.closing.abuse.nl'] as const;

/** Every id of the Belgian language track that needs a help-language translation (tests/i18n.test.ts). */
export function beTaalIds(): string[] {
  const lessonIds = (l: Lesson) => [
    l.id,
    ...l.words.map((w) => w.id),
    ...l.sentences.map((s) => s.id),
    ...(l.dialogues ?? []).flatMap((d) => [d.prompt.id, d.reply.id]),
  ];
  return [
    'be.theme.life',
    ...BE_CLOSING_IDS,
    ...beTaalFiles.flatMap((b) => [
      ...(b.unit ? [b.unit.id, ...b.unit.lessons.filter((l) => !isMixLesson(l)).flatMap(lessonIds)] : []),
      ...Object.keys(b.lines ?? {}).map(taalBeId),
      ...Object.keys(b.titles ?? {}).map(taalBeId),
    ]),
    ...beTaalTips.flatMap((t) => [t.id, `${t.id}.b`, t.phrase.id, t.situation.id, ...t.options.map((o) => o.id), t.why.id]),
  ];
}
