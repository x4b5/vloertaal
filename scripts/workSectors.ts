// The lesson texts before any file of the course (the units' words are read below).
import '../src/content/lessonTextsNode';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseAst, type Plugin } from 'vite';
import { beTaalUnits, phrasebookIds, units } from '../src/content/curriculum';
import { isMixLesson } from '../src/content/review';
import { sectors, unitSector, type SectorId } from '../src/content/sectors';
import { taalNlId } from '../src/content/taalBe/ids';
import type { Lesson, Unit } from '../src/content/types';
import { workTips } from '../src/content/workTips';
import { TOOLS } from '../src/lib/play';

/**
 * A help language's work translations in parts (vite.config.ts; the owner's request, 29 November
 * 2026, "snel op een goedkope telefoon"). src/i18n/work/<lang>.ts holds the words, sentences, chats
 * and tips of every work unit, every sector's own units too (about 70% of a help language's
 * file), while a learner works in one sector at most. So the build cuts it:
 *
 *  - the core stays in the help language's file (src/i18n/packs/<lang>.ts): everything but the
 *    texts that only a sector's own units use, and always every unit and lesson title (u.*, l.*),
 *    so the course map, the lists and the search show translated titles;
 *  - one file per sector (assets/<lang>-<sector>-<hash>.js) with the words, sentences, chat lines
 *    and tip texts that only that sector's units use. A text that another unit uses too (a basis
 *    unit, another sector's unit, a Belgian twin of another unit), or that a screen shows outside
 *    the lessons (the game's tools, the emergency phrases: CORE_ALWAYS), stays in the core.
 *
 * The core module registers its language's sector files (src/i18n/workSectors.ts), and the app
 * loads them (src/i18n/index.ts ensureWorkSectors): the learner's own sector with the first screen,
 * the others when a screen needs them or when the phone is idle (src/lib/workNeed.ts, App.tsx).
 * The source stays one file per language, as the translators and the review tools have it; in
 * development and in the tests nothing is cut (the plugin runs in the build only), and
 * tests/workSectors.test.ts checks that the parts together are exactly the source.
 */

/** Never in a sector's file: shown on screens that do not wait for the sector files (src/lib/workNeed.ts). */
const CORE_ALWAYS: readonly string[] = [...TOOLS, ...phrasebookIds];

/** The translation ids a lesson shows: its words, sentences, chat lines and its tip's texts (src/content/workTips.ts). */
export function lessonKeys(lesson: Lesson): string[] {
  const tips = workTips.filter((t) => t.lessonId === lesson.id);
  return [
    ...lesson.words.map((w) => w.id),
    ...lesson.sentences.map((s) => s.id),
    ...(lesson.dialogues ?? []).flatMap((d) => [d.prompt.id, d.reply.id]),
    ...tips.flatMap((t) => [t.id, `${t.id}.b`, t.phrase.id, t.situation.id, ...t.options.map((o) => o.id), t.why.id]),
  ];
}

/** The sector a language unit belongs to (a Belgian unit as its Dutch twin), or undefined for a basis unit. */
const sectorOf = (unit: Unit): SectorId | undefined => unitSector(taalNlId(unit.id));

let sectorKeys: Map<string, SectorId> | undefined;

/**
 * Every translation id that only one sector's own units use, with that sector. Made from the
 * course itself (both countries' language courses; a mixed review only repeats its unit's items,
 * and the screens that play one wait for every sector file), so a new unit or lesson needs nothing
 * here.
 */
export function workSectorKeys(): Map<string, SectorId> {
  if (sectorKeys) return sectorKeys;
  const owners = new Map<string, Set<SectorId | 'core'>>();
  for (const unit of new Set([...units, ...beTaalUnits()])) {
    const owner = sectorOf(unit) ?? 'core';
    for (const lesson of unit.lessons) {
      if (isMixLesson(lesson)) continue;
      for (const key of lessonKeys(lesson)) {
        let set = owners.get(key);
        if (!set) owners.set(key, (set = new Set()));
        set.add(owner);
      }
    }
  }
  const always = new Set(CORE_ALWAYS);
  sectorKeys = new Map();
  for (const [key, set] of owners) {
    const [only] = set;
    if (set.size !== 1 || only === 'core' || always.has(key) || /^[ul]\./.test(key)) continue;
    sectorKeys.set(key, only);
  }
  return sectorKeys;
}

/** A part of a language's work translations: the core, or a sector's own texts. */
export type WorkPart = 'core' | SectorId;

interface Parsed {
  ui: string;
  gloss: { key: string; value: string }[];
}

/** The `ui` and `gloss` of a src/i18n/work/<lang>.ts (`const t: CultureTranslation = { ui: {…}, gloss: {…} }`), as source text. */
export function parseWork(code: string, file = 'work.ts'): Parsed {
  const ast = parseAst(code, { lang: 'ts' }, file);
  let found: Parsed | undefined;
  for (const node of ast.body) {
    if (node.type !== 'VariableDeclaration') continue;
    const init = node.declarations[0]?.init;
    if (init?.type !== 'ObjectExpression') continue;
    const prop = (name: string) => {
      const p = init.properties.find((x) => x.type === 'Property' && x.key.type === 'Identifier' && x.key.name === name);
      if (!p || p.type !== 'Property' || p.value.type !== 'ObjectExpression') throw new Error(`${file}: no ${name}: { … }`);
      return p.value;
    };
    const glossObj = prop('gloss');
    const ui = prop('ui');
    const gloss = glossObj.properties.map((p) => {
      if (p.type !== 'Property' || p.computed || p.kind !== 'init') throw new Error(`${file}: only plain 'id': text entries in gloss (${code.slice(p.start, p.end).slice(0, 60)})`);
      const key = p.key.type === 'Literal' && typeof p.key.value === 'string' ? p.key.value : p.key.type === 'Identifier' ? p.key.name : undefined;
      if (key === undefined) throw new Error(`${file}: a gloss key that is not a string (${code.slice(p.start, p.end).slice(0, 60)})`);
      return { key, value: code.slice(p.value.start, p.value.end) };
    });
    found = { ui: code.slice(ui.start, ui.end), gloss };
  }
  if (!found) throw new Error(`${file}: no work translations found`);
  return found;
}

const QUERY = '?work-part=';
const PACK_FILE = /[\\/]src[\\/]i18n[\\/]packs[\\/]([a-z]+)\.ts$/;
const WORK_FILE = /[\\/]src[\\/]i18n[\\/]work[\\/]([a-z]+)\.ts$/;

/** The language and part of a module made by the plugin (…/src/i18n/work/pl.ts?work-part=care), or undefined. */
export function workPartOf(id: string | null | undefined): { lang: string; part: WorkPart } | undefined {
  if (!id) return undefined;
  const q = id.indexOf(QUERY);
  if (q < 0) return undefined;
  const lang = id.slice(0, q).match(WORK_FILE)?.[1];
  return lang ? { lang, part: id.slice(q + QUERY.length) as WorkPart } : undefined;
}

/**
 * The module of one part of a language's work translations. The core: the language's work
 * translations without its sectors' texts, and the registration of its sector files
 * (src/i18n/workSectors.ts; `registry` is that file's path). A sector: its texts and its address.
 */
export function workPartSource(code: string, file: string, lang: string, part: WorkPart, registry: string, keys = workSectorKeys()): string {
  const { ui, gloss } = parseWork(code, file);
  const entries = (list: Parsed['gloss']) => list.map((e) => `${JSON.stringify(e.key)}: ${e.value},`).join('\n');
  if (part !== 'core') {
    if (!sectors.some((s) => s.id === part)) throw new Error(`${file}: no sector ${part}`);
    return `export default { ui: {}, gloss: {\n${entries(gloss.filter((e) => keys.get(e.key) === part))}\n} };\nexport const url = import.meta.url;\n`;
  }
  const own = new Set(gloss.flatMap((e) => keys.get(e.key) ?? []));
  const files = sectors.filter((s) => own.has(s.id)).map((s) => `${JSON.stringify(s.id)}: () => import(${JSON.stringify(`${file}${QUERY}${s.id}`)}),`);
  return [
    `import { workSectorFiles } from ${JSON.stringify(registry)};`,
    `workSectorFiles[${JSON.stringify(lang)}] = {\n${files.join('\n')}\n};`,
    `export default { ui: ${ui}, gloss: {\n${entries(gloss.filter((e) => !keys.has(e.key)))}\n} };`,
    '',
  ].join('\n');
}

/**
 * The plugin (vite.config.ts, the build only): src/i18n/packs/<lang>.ts gets the core of
 * src/i18n/work/<lang>.ts (…/work/pl.ts?work-part=core), which brings the import() of each of its
 * sector files (…?work-part=care). Each sector file is named after its language and sector
 * (assets/pl-care-<hash>.js), so the service worker sees it as the same file in the next build
 * (public/sw.js stem) and keeps it across an update, as it does a help language's file.
 */
export function workSectorSplit(): Plugin {
  let registry = '';
  return {
    name: 'vloertaal-work-sectors',
    apply: 'build',
    configResolved(config) {
      registry = resolve(config.root, 'src/i18n/workSectors.ts');
    },
    resolveId: {
      order: 'pre',
      async handler(source, importer, options) {
        if (workPartOf(source)) return source;
        if (!importer || !PACK_FILE.test(importer)) return null;
        const r = await this.resolve(source, importer, { ...options, skipSelf: true });
        if (!r || r.external || !WORK_FILE.test(r.id)) return null;
        return `${r.id}${QUERY}core`;
      },
    },
    load(id) {
      const what = workPartOf(id);
      if (!what) return null;
      const file = id.slice(0, id.indexOf(QUERY));
      return { code: workPartSource(readFileSync(file, 'utf8'), file, what.lang, what.part, registry), moduleType: 'ts' };
    },
    outputOptions(output) {
      const before = output.chunkFileNames ?? 'assets/[name]-[hash].js';
      return {
        ...output,
        chunkFileNames: (chunk) => {
          const what = workPartOf(chunk.facadeModuleId);
          if (what && what.part !== 'core') return `assets/${what.lang}-${what.part}-[hash].js`;
          return typeof before === 'function' ? before(chunk) : before;
        },
      };
    },
  };
}
