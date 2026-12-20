import { mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';
import { afterAll, describe, expect, it } from 'vitest';
import { lessonKeys, parseWork, workPartOf, workPartSource, workSectorKeys, workSectorSplit } from '../scripts/workSectors';
import { GeluktLine } from '../src/components/GeluktCard';
import { KlankOverview } from '../src/components/KlankScreens';
import { KeepScreen, Milestone } from '../src/components/Milestone';
import { News } from '../src/components/News';
import { Route, TopicPage } from '../src/components/Route';
import { About } from '../src/components/Screens';
import { Settings } from '../src/components/Settings';
import { allLessons, beTaalUnits, phrasebookIds, units } from '../src/content/curriculum';
import { taalNlId } from '../src/content/taalBe/ids';
import { sectors, unitSector, type SectorId } from '../src/content/sectors';
import { ensureWorkSectors, getHelpLanguage, isWorkSectorsLoaded, LANG_CODES, registerPack } from '../src/i18n/all';
import type { LanguagePack } from '../src/i18n/packs/types';
import type { HelpLanguage } from '../src/i18n/types';
import { workSectorFiles } from '../src/i18n/workSectors';
import { emptyProgress, type Progress } from '../src/lib/progress';
import { SETTINGS_PARENT, type SettingsPage } from '../src/lib/settingsMenu';
import { workTryLine } from '../src/lib/workTry';
import { CORE_VIEWS, lessonSector, startWorkSectors, START_VIEWS, workNeedFor } from '../src/lib/workNeed';

/**
 * A help language's work translations in parts (scripts/workSectors.ts, the build only): the core
 * in the language's file, and a file per sector with the texts only that sector's own units use.
 * The parts together must be exactly the source (src/i18n/work/<lang>.ts stays the one file the
 * translators edit), and the screens that do not wait for the sector files must not need them
 * (src/lib/workNeed.ts): a text missing there would show in English.
 */

const WORK = 'src/i18n/work';
const keys = workSectorKeys();
const sectorIds = sectors.map((s) => s.id);

describe('which texts go in a sector file', () => {
  it('only texts that one sector’s own units use, never a title, a tool or an emergency phrase', () => {
    expect(keys.size).toBeGreaterThan(1000);
    const always = new Set<string>([...phrasebookIds]);
    const uses = new Map<string, Set<string>>();
    // Both countries' language courses (a Belgian unit counts as its Dutch twin).
    for (const unit of new Set([...units, ...beTaalUnits()])) for (const lesson of unit.lessons) {
      if (lesson.id.endsWith('.mix')) continue;
      for (const k of lessonKeys(lesson)) {
        if (!uses.has(k)) uses.set(k, new Set());
        uses.get(k)!.add(unitSector(taalNlId(unit.id)) ?? 'basis');
      }
    }
    for (const [key, sector] of keys) {
      expect(key, key).not.toMatch(/^[ul]\./);
      expect(always.has(key), key).toBe(false);
      expect([...uses.get(key)!], key).toEqual([sector]);
    }
    // Every sector has its own texts; a basis unit's word stays in the core.
    for (const s of sectorIds) expect([...keys.values()].filter((v) => v === s).length, s).toBeGreaterThan(20);
    expect(keys.has('w.helm')).toBe(false);
  });

  it('cuts every language into parts that together are exactly its source', async () => {
    for (const lang of LANG_CODES) {
      const file = `${WORK}/${lang}.ts`;
      const code = readFileSync(file, 'utf8');
      const { gloss } = parseWork(code, file);
      const want = (await import(/* @vite-ignore */ resolve(file))).default as { ui: object; gloss: Record<string, unknown> };
      // The parser sees every entry of the file.
      expect(gloss.map((e) => e.key).sort(), lang).toEqual(Object.keys(want.gloss).sort());
      const core = workPartSource(code, file, lang, 'core', '/registry.ts');
      const inCore = gloss.filter((e) => core.includes(`${JSON.stringify(e.key)}: `)).length;
      let inSectors = 0;
      for (const s of sectorIds) {
        const part = workPartSource(code, file, lang, s, '/registry.ts');
        inSectors += gloss.filter((e) => part.includes(`${JSON.stringify(e.key)}: `)).length;
        if (gloss.some((e) => keys.get(e.key) === s)) expect(core, `${lang} ${s}`).toContain(`${JSON.stringify(`${file}?work-part=${s}`)}`);
      }
      expect(inCore + inSectors, lang).toBe(gloss.length);
      expect(inSectors, lang).toBeGreaterThan(gloss.length / 3);
    }
  });

  it('knows the part of a module the build made', () => {
    expect(workPartOf('/app/src/i18n/work/pl.ts?work-part=care')).toEqual({ lang: 'pl', part: 'care' });
    expect(workPartOf('/app/src/i18n/work/ti.ts?work-part=core')).toEqual({ lang: 'ti', part: 'core' });
    expect(workPartOf('/app/src/i18n/work/pl.ts')).toBeUndefined();
    expect(workPartOf(null)).toBeUndefined();
  });
});

describe('the build', () => {
  // The real path: on a Mac the temp folder (/var/folders/…) is a link to /private/var/…, and the
  // pack's own import of ./registry.js and the test's import would then be two module copies.
  const out = realpathSync(mkdtempSync(join(tmpdir(), 'vloertaal-work-')));
  afterAll(() => rmSync(out, { recursive: true, force: true }));

  it('gives the language’s file the core and a named file per sector, which together are the source', async () => {
    await build({
      configFile: false,
      logLevel: 'silent',
      plugins: [workSectorSplit()],
      build: {
        outDir: out,
        emptyOutDir: true,
        minify: false,
        copyPublicDir: false,
        modulePreload: false,
        rolldownOptions: { preserveEntrySignatures: 'strict', input: { pack: 'src/i18n/packs/pl.ts', registry: 'src/i18n/workSectors.ts' }, output: { entryFileNames: 'assets/[name].js' } },
      },
    });
    const files = readdirSync(join(out, 'assets'));
    for (const s of sectorIds) expect(files.some((f) => new RegExp(`^pl-${s}-[\\w-]{8}\\.js$`).test(f)), s).toBe(true);
    const url = (f: string) => pathToFileURL(resolve(out, 'assets', f)).href;
    const pack = (await import(url('pack.js'))).default as LanguagePack;
    const registry = (await import(url('registry.js'))).workSectorFiles as typeof workSectorFiles;
    const loaders = registry.pl!;
    expect(Object.keys(loaders).sort()).toEqual([...sectorIds].sort());
    const gloss = { ...pack.work.gloss };
    for (const s of sectorIds) {
      const m = await loaders[s as SectorId]!();
      expect(m.url, s).toMatch(new RegExp(`pl-${s}-`));
      for (const k of Object.keys(m.default.gloss)) expect(pack.work.gloss[k], k).toBeUndefined();
      Object.assign(gloss, m.default.gloss);
    }
    const want = (await import('../src/i18n/work/pl')).default;
    expect(gloss).toEqual(want.gloss);
    expect(pack.work.ui).toEqual(want.ui);
    // The core has no sector's texts: a few kB each, and much less than the whole.
    expect(Object.keys(pack.work.gloss).length).toBeLessThan(Object.keys(want.gloss).length * 0.7);
  }, 120_000);
});

describe('loading the sector files (src/i18n/index.ts)', () => {
  it('waits for them, merges them in, and counts a language without them as complete', async () => {
    // In the tests the language's file has every text (no sector files): complete at once.
    expect(isWorkSectorsLoaded('pl', 'all')).toBe(true);
    expect(isWorkSectorsLoaded(null, 'all')).toBe(true);
    // A language as the build cuts it: the core, and sector files that load on demand.
    const ro = (await import('../src/i18n/packs/ro')).default;
    const care = Object.fromEntries(Object.entries(ro.work.gloss).filter(([k]) => keys.get(k) === 'care'));
    const core = Object.fromEntries(Object.entries(ro.work.gloss).filter(([k]) => keys.get(k) !== 'care'));
    let asked = 0;
    workSectorFiles.ro = { care: async () => { asked++; return { default: { ui: {}, gloss: care }, url: 'https://x/assets/ro-care-AAAA1111.js' }; } };
    try {
      registerPack({ ...ro, work: { ui: ro.work.ui, gloss: core } });
      const id = Object.keys(care)[0];
      expect(getHelpLanguage('ro')!.gloss[id]).toBeUndefined();
      expect(isWorkSectorsLoaded('ro', ['care'])).toBe(false);
      expect(isWorkSectorsLoaded('ro', ['production'])).toBe(true);
      expect(isWorkSectorsLoaded('ro', 'all')).toBe(false);
      await Promise.all([ensureWorkSectors('ro', ['care']), ensureWorkSectors('ro', 'all')]);
      expect(asked).toBe(1);
      expect(isWorkSectorsLoaded('ro', 'all')).toBe(true);
      expect(getHelpLanguage('ro')!.gloss[id]).toBeTruthy();
    } finally {
      delete workSectorFiles.ro;
      registerPack(ro);
    }
  });
});

/** A help language that notes every text a screen reads. */
function noting(code: 'pl' | 'ti' | 'ar'): { lang: HelpLanguage; read: Set<string> } {
  const real = getHelpLanguage(code)!;
  const read = new Set<string>();
  const gloss = new Proxy(real.gloss, { get: (t, k) => { if (typeof k === 'string') read.add(k); return t[k as string]; } });
  return { lang: { ...real, gloss }, read };
}
/** The sector texts read that are not in `allowed`. */
const outside = (read: Set<string>, allowed: readonly SectorId[]) => [...read].filter((k) => keys.has(k) && !allowed.includes(keys.get(k)!)).map((k) => `${k} (${keys.get(k)})`);
const draw = (el: ReactElement) => renderToStaticMarkup(el);
const noop = () => {};
const done = (ids: string[]) => Object.fromEntries(ids.map((id) => [id, { best: 1, times: 1 }]));
const lessonsOf = (unitId: string) => units.find((u) => u.id === unitId)!.lessons.filter((l) => !l.id.endsWith('.mix')).map((l) => l.id);

describe('the screens that do not wait for every sector file (src/lib/workNeed.ts)', () => {
  it('a lesson of a sector unit, a Belgian one too, knows its sector', () => {
    expect(lessonSector(lessonsOf('u.factory')[0])).toBe('production');
    expect(lessonSector(`be.${lessonsOf('u.kas')[0]}`)).toBe('horticulture');
    expect(lessonSector('l.hello')).toBeUndefined();
    expect(startWorkSectors({ sector: 'care', completed: done(['l.hello', lessonsOf('u.kas')[1]]) }).sort()).toEqual(['care', 'horticulture']);
    expect(startWorkSectors({ sector: 'none', completed: {} })).toEqual([]);
    expect(workNeedFor('lesson', { sector: 'care' })).toBe('all');
    expect(workNeedFor('words', { sector: 'care' })).toBe('all');
    expect(workNeedFor('settings', { sector: 'care' })).toEqual([]);
    expect(workNeedFor('home', { sector: 'care' })).toEqual(['care']);
  });

  it('the home and a topic read only the own sector’s texts and those of the lessons done', () => {
    for (const code of ['pl', 'ti'] as const) {
      for (const sector of ['production', 'none', undefined] as const) {
        const p: Progress = { ...emptyProgress, onboarded: true, helpLang: code, sector, completed: done(['l.hello', ...lessonsOf('u.kas').slice(0, 2), ...lessonsOf('u.contract')]) };
        const allowed = startWorkSectors(p);
        expect(START_VIEWS.has('home') && START_VIEWS.has('topic')).toBe(true);
        const home = noting(code);
        draw(createElement(Route, { progress: p, lang: home.lang, onStart: noop, onPick: noop, onAll: noop, onDaily: noop }));
        expect(home.read.size, 'the home reads its titles from the help language').toBeGreaterThan(2);
        expect(outside(home.read, allowed), `${code} ${sector} home`).toEqual([]);
        // "Gelukt?" on the home: the line of a lesson done (here one of the greenhouse).
        const line = workTryLine(lessonsOf('u.kas')[0]);
        if (line) {
          const g = noting(code);
          draw(createElement(GeluktLine, { line, lang: g.lang, onOpen: noop }));
          expect(outside(g.read, allowed), `${code} gelukt`).toEqual([]);
        }
        for (const unit of units.filter((u) => unitSector(u.id))) {
          const t = noting(code);
          draw(createElement(TopicPage, { unit, progress: p, lang: t.lang, onBack: noop, onStart: noop }));
          expect(outside(t.read, allowed), `${code} ${sector} topic ${unit.id}`).toEqual([]);
        }
      }
    }
  }, 60_000);

  it('Settings and the other screens of CORE_VIEWS read no sector’s texts', () => {
    const p: Progress = { ...emptyProgress, onboarded: true, helpLang: 'ar', sector: 'construction', playLessons: 99, completed: done(allLessons.map((l) => l.id)) };
    expect(CORE_VIEWS.has('settings')).toBe(true);
    const n = noting('ar');
    const settings = (page?: SettingsPage) => createElement(Settings, {
      progress: p, lang: n.lang, page, onPage: noop, onReturn: noop, onLang: noop, onGender: noop, onSector: noop,
      onTheme: noop, onTextSize: noop, onVoice: noop, onQuiet: noop, onReset: noop, onRestore: noop, onCertificate: noop,
    });
    draw(settings());
    for (const page of Object.keys(SETTINGS_PARENT) as SettingsPage[]) draw(settings(page));
    draw(createElement(About, { lang: n.lang, dutch: false }));
    draw(createElement(News, { lang: n.lang, onBack: noop, all: true }));
    draw(createElement(KlankOverview, { lang: n.lang, onBack: noop, onOpen: noop }));
    draw(createElement(KeepScreen, { lang: n.lang, onDone: noop }));
    draw(createElement(Milestone, { streak: 5, lang: n.lang, onDone: noop, days: [], best: 5 }));
    expect(outside(n.read, [])).toEqual([]);
  }, 60_000);
});
