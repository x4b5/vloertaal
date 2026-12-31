import { describe, expect, it } from 'vitest';
import { units } from '../src/content/curriculum';
import { isMixLesson } from '../src/content/review';
import { tokenize } from '../src/lib/answers';
import type { Lesson } from '../src/content/types';

/**
 * New word forms per lesson (the didactics review of 5 December 2026, improvement 3, the owner's
 * choice): a lesson teaches its new words, but its sentences and its chat should not bring many
 * more words on top of them that the learner has never met on the route. Walking the route in
 * order (the whole course, as a learner without a sector meets it, src/content/curriculum.ts),
 * a word form of a sentence or a chat line is "new" when it is not:
 *  - one of the lesson's own words, or a word, sentence or chat line of an earlier lesson;
 *  - another form of one of those (a light check: "begint" for "beginnen", "dagen" for "dag",
 *    "collega’s" for "collega", see `stem` below), or
 *  - on the base list: the words of "Basis" (u.basis) and the small function words (de, het, een,
 *    in, op, en, maar, wat, wie …) that every sentence needs, and the names of the cast.
 * Built on the word check of tests/geluidsscenes.test.ts. The ceilings below are what the course
 * meets now: a new or changed lesson may not raise them. The critic's aim is at most one new form
 * a lesson; the report test shows which lessons are furthest from it.
 */

/** The small words every sentence needs (besides the words of "Basis", added below). */
const FUNCTION_WORDS = `
de het een 't
ik jij je u hij zij ze wij we jullie men mij me jou hem haar ons hen hun mijn jouw zijn onze uw elkaar zich mezelf jezelf zichzelf
dit dat deze die wat wie waar hoe wanneer waarom welk welke hoeveel
en of maar want dus als dan omdat dat
in op aan bij met voor na naar van uit om tot over onder door tegen naast achter tussen zonder per
er hier daar nu al nog ook wel niet geen nee ja zo even toch heel erg veel meer minder te
ben bent is zijn was waren heb hebt heeft hebben had hadden
moet moeten moest kan kun kunt kunnen kon wil wilt willen wilde mag mogen mocht zal zult zullen zou
`.trim().split(/\s+/);

/** The cast and the other names in the lines. */
const NAMES = 'ali sara haddad mark bello henk jada bram amina tom piet anna'.split(' ');

/** The lines of a lesson a learner builds, hears or answers: its sentences and its chats. */
const linesOf = (l: Lesson) => [...l.sentences.map((s) => s.nl), ...(l.dialogues ?? []).flatMap((d) => [d.prompt.nl, d.reply.nl])];

/** A word written small; "Eén" at the start of a line is "één". */
const form = (t: string) => t.toLowerCase().replace(/^eén$/, 'één');
const forms = (t: string) => tokenize(t).map(form);

/**
 * A light stem, so a form of a known word is known too: "collega’s" → collega, "begint" →
 * begin, "dagen" → dag, "gaat" and "gaan" → ga, "werkte" → werk, "maak" and "maken" → mak.
 * It is a check, not a grammar: a few unrelated words share a stem (then the form counts as known).
 */
export function stem(w: string): string {
  let s = w.replace(/[’']s$/, '');
  if (/(aa|ee|oo|uu|oe|ie)n$/.test(s)) s = s.slice(0, -1);
  else if (!/(oe|ie|ee)$/.test(s)) {
    const end = ['ten', 'den', 'en', 'te', 'de', 't', 'e'].find((x) => s.endsWith(x) && s.length - x.length >= 2);
    if (end) s = s.slice(0, -end.length);
  }
  return s
    .replace(/([bcdfghjklmnpqrstvwxz])\1$/, '$1')
    .replace(/(aa|ee|oo|uu)/g, (m) => m[0])
    .replace(/v$/, 'f')
    .replace(/z$/, 's');
}

const BASIS = units.find((u) => u.id === 'u.basis')!;
const BASE = new Set([...FUNCTION_WORDS, ...NAMES, ...BASIS.lessons.flatMap((l) => l.words.flatMap((w) => forms(w.nl)))]);

interface Row { unit: string; place: number; lesson: string; fresh: string[] }

/** Every teaching lesson along the route, with its new forms. */
function walk(): Row[] {
  const known = new Set(BASE);
  const stems = new Set([...known].map(stem));
  const learn = (w: string) => { known.add(w); stems.add(stem(w)); };
  const rows: Row[] = [];
  units.forEach((u, i) => {
    for (const l of u.lessons) {
      if (isMixLesson(l)) continue;
      l.words.forEach((w) => forms(w.nl).forEach(learn));
      const fresh = new Set<string>();
      for (const line of linesOf(l)) for (const w of forms(line)) if (!known.has(w) && !stems.has(stem(w))) fresh.add(w);
      rows.push({ unit: u.id, place: i + 1, lesson: l.id, fresh: [...fresh] });
      linesOf(l).forEach((line) => forms(line).forEach(learn));
    }
  });
  return rows;
}

const rows = walk();
/** The start of the route: the first topics up to and including "Waarom? Een reden geven" (A0). */
const START = units.findIndex((u) => u.id === 'u.reason') + 1;
const start = rows.filter((r) => r.place <= START);
const most = (list: Row[]) => Math.max(...list.map((r) => r.fresh.length));

// The ceilings the course meets (5 December 2026, after "Basis" and the lines of "Wat is er
// gebeurd?" and "Waarom? Een reden geven" were fixed): at the start of the route (the first topics,
// up to "Waarom? Een reden geven") and in the whole course. The furthest from the aim then:
// l.firstweeks, l.lift and l.appraisal (8 each). Lower a ceiling when those lessons are fixed.
const START_CEILING = 8;
const ALL_CEILING = 8;

describe('new word forms per lesson along the route', () => {
  it('reports the lessons with the most new forms (aim: at most one)', () => {
    const top = [...rows].sort((a, b) => b.fresh.length - a.fresh.length).slice(0, 12);
    if (process.env.NEW_FORMS_ALL) top.splice(0, top.length, ...rows);
    const share = (list: Row[]) => list.filter((r) => r.fresh.length <= 1).length / list.length;
    console.info([
      `New word forms per lesson: start of the route (${start.length} lessons) at most ${most(start)}, ${Math.round(share(start) * 100)}% at most one; whole course (${rows.length}) at most ${most(rows)}, ${Math.round(share(rows) * 100)}% at most one.`,
      ...top.map((r) => `  ${r.fresh.length}  ${r.lesson} (${r.place}. ${r.unit}): ${r.fresh.join(' ')}`),
    ].join('\n'));
    expect(rows.length).toBe(units.flatMap((u) => u.lessons).filter((l) => !isMixLesson(l)).length);
  });

  it(`brings at most ${START_CEILING} new forms a lesson at the start of the route, and ${ALL_CEILING} in the whole course`, () => {
    for (const r of start) expect(r.fresh.length, `${r.lesson}: ${r.fresh.join(' ')}`).toBeLessThanOrEqual(START_CEILING);
    for (const r of rows) expect(r.fresh.length, `${r.lesson}: ${r.fresh.join(' ')}`).toBeLessThanOrEqual(ALL_CEILING);
  });

  it('"Basis" comes early and teaches the base list in lessons of four new words', () => {
    expect(units.findIndex((u) => u.id === 'u.basis')).toBeLessThan(3);
    const taught = BASIS.lessons.filter((l) => !isMixLesson(l));
    for (const l of taught) expect(l.words, l.id).toHaveLength(4);
    // "ik, jij, wij, zij" and "ik ben, ik heb, niet, geen" come even earlier: in "Eerste werkdag" (24 December 2026).
    const early = units.find((u) => u.id === 'u.firstday')!.lessons.filter((l) => l.id === 'l.pronouns' || l.id === 'l.haveandbe');
    expect(early).toHaveLength(2);
    const nl = new Set([...early, ...taught].flatMap((l) => l.words.map((w) => w.nl)));
    for (const w of ['ik', 'jij', 'wij', 'zij', 'ik ben', 'ik heb', 'ik moet', 'ik kan', 'ik wil', 'ik mag', 'niet', 'geen', 'veel', 'meer dan']) expect(nl, w).toContain(w);
    // The numbers 1 to 20 as words: 13 and 17 in l.counting ("Getallen"), heard against 30 and 70.
    const numbers = ['één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'veertien', 'vijftien', 'zestien', 'achttien', 'negentien', 'twintig'];
    for (const n of numbers) expect(nl, n).toContain(n);
    // Its own lines bring hardly anything new: "uur" (om zeven uur) and "oud" (Hoe oud ben je?).
    for (const r of rows.filter((x) => x.unit === 'u.basis')) expect(r.fresh.length, `${r.lesson}: ${r.fresh.join(' ')}`).toBeLessThanOrEqual(1);
  });

  it('the grammar for the work floor, moved to the start, uses words met before', () => {
    // "Wat is er gebeurd?" and "Waarom? Een reden geven" came to the start of the route on
    // 5 December 2026: their lines no longer use words taught much later (glas, mail, bus, file,
    // mes, scherp, pion, olie, moe, regel).
    for (const r of rows.filter((x) => x.unit === 'u.past' || x.unit === 'u.reason')) expect(r.fresh.length, `${r.lesson}: ${r.fresh.join(' ')}`).toBeLessThanOrEqual(2);
  });

  it('the light stem', () => {
    expect(stem('collega’s')).toBe(stem('collega'));
    expect(stem('begint')).toBe(stem('beginnen'));
    expect(stem('gaat')).toBe(stem('gaan'));
    expect(stem('maak')).toBe(stem('maken'));
    expect(stem('werkte')).toBe(stem('werk'));
    expect(stem('dagen')).toBe(stem('dag'));
    expect(stem('doen')).toBe(stem('doe'));
    expect(stem('ziet')).toBe(stem('zie'));
    expect(stem('glas')).not.toBe(stem('gaat'));
  });
});
