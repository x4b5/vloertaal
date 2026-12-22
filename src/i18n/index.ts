import { mixLessonId, relatedUnits } from '../content/review';
import { beTaalUnitIds } from '../content/taalBe';
import { langMeta, languageMeta, langTag } from './meta';
import type { LanguagePack, RegionTextPack } from './packs/types';
import type { CultureTranslation } from './culture/types';
import type { SectorId } from '../content/sectors';
import { workSectorFiles } from './workSectors';
import type { Gender, HelpLanguage, HelpLanguageSource, LangCode, LangText, PluralCategory, PluralForms, UiCode, UiKey, UiText } from './types';
import { allForms, forGender, GENDERED_LANGS, isPlural, PLURAL_CATEGORIES, uiEn } from './types';

export { languageMeta, langMeta, langTag, languageMark, metaLanguage, LANG_CODES, NL_META, NL_MORE, type LangMeta } from './meta';

/**
 * The help languages are loaded on demand: each is its own file (src/i18n/packs), so the first
 * screen does not wait for all of them. ensureLanguage(code) loads one (the app waits for it at
 * start and when the language changes, showing the splash); getHelpLanguage then returns it
 * straight away. The language list and the guess page need only src/i18n/meta.ts. In the build a
 * language's file holds the core of its work translations; each sector's own texts are a small
 * file of their own (ensureWorkSectors below, scripts/workSectors.ts).
 */
const loaders: Record<UiCode, () => Promise<{ default: LanguagePack }>> = {
  ar: () => import('./packs/ar'),
  ti: () => import('./packs/ti'),
  fa: () => import('./packs/fa'),
  prs: () => import('./packs/prs'),
  so: () => import('./packs/so'),
  uk: () => import('./packs/uk'),
  tr: () => import('./packs/tr'),
  pl: () => import('./packs/pl'),
  ro: () => import('./packs/ro'),
  bg: () => import('./packs/bg'),
  es: () => import('./packs/es'),
  pt: () => import('./packs/pt'),
  fr: () => import('./packs/fr'),
  de: () => import('./packs/de'),
  // The work-rules track: the screens in plain Dutch, plus the rules course (src/lib/track.ts).
  nl: () => import('./packs/nl'),
};

/**
 * The region texts (src/i18n/regio/<lang>.ts) are a file of their own per help language, loaded
 * only while the regions are on and needed (ensureRegionTexts: a learner of a region, or the
 * Settings row "Waar woon je?"), so no language's file carries them. The Dutch track has none
 * (its screens are Dutch already).
 */
const regionLoaders: Partial<Record<UiCode, () => Promise<{ default: RegionTextPack }>>> = {
  ar: () => import('./packs/regio-ar'),
  ti: () => import('./packs/regio-ti'),
  fa: () => import('./packs/regio-fa'),
  prs: () => import('./packs/regio-prs'),
  so: () => import('./packs/regio-so'),
  uk: () => import('./packs/regio-uk'),
  tr: () => import('./packs/regio-tr'),
  pl: () => import('./packs/regio-pl'),
  ro: () => import('./packs/regio-ro'),
  bg: () => import('./packs/regio-bg'),
  es: () => import('./packs/regio-es'),
  pt: () => import('./packs/regio-pt'),
  fr: () => import('./packs/regio-fr'),
  de: () => import('./packs/regio-de'),
};

/**
 * "Het verhaal" (src/content/verhaal.ts) per help language: a file of its own, loaded only for a
 * learner who gets a part of it today or looks one up again (ensureStoryTexts).
 */
const storyLoaders: Partial<Record<UiCode, () => Promise<{ default: RegionTextPack }>>> = {
  ar: () => import('./packs/verhaal-ar'),
  ti: () => import('./packs/verhaal-ti'),
  fa: () => import('./packs/verhaal-fa'),
  prs: () => import('./packs/verhaal-prs'),
  so: () => import('./packs/verhaal-so'),
  uk: () => import('./packs/verhaal-uk'),
  tr: () => import('./packs/verhaal-tr'),
  pl: () => import('./packs/verhaal-pl'),
  ro: () => import('./packs/verhaal-ro'),
  bg: () => import('./packs/verhaal-bg'),
  es: () => import('./packs/verhaal-es'),
  pt: () => import('./packs/verhaal-pt'),
  fr: () => import('./packs/verhaal-fr'),
  de: () => import('./packs/verhaal-de'),
};

const packs = new Map<UiCode, LanguagePack>();
const sources = new Map<UiCode, HelpLanguageSource>();
const packUrls = new Map<UiCode, string>();
const pending = new Map<UiCode, Promise<void>>();
const regionTexts = new Map<UiCode, RegionTextPack>();
const regionPending = new Map<UiCode, Promise<void>>();
const storyTexts = new Map<UiCode, RegionTextPack>();
const storyPending = new Map<UiCode, Promise<void>>();
const NO_TEXTS: CultureTranslation = { ui: {}, gloss: {} };
/** The sector files of the work translations loaded so far, per help language (see ensureWorkSectors). */
const sectorTexts = new Map<UiCode, Map<SectorId, CultureTranslation>>();
const sectorUrls = new Map<string, string>();
const sectorPending = new Map<string, Promise<void>>();

/** Workplace-culture, work-and-rights, About, learning and (once loaded) region texts live in their own files; merge them in.
 *  So do the work translations of the sectors loaded so far (`w`, see ensureWorkSectors). */
function merge(p: LanguagePack, r: CultureTranslation = NO_TEXTS, w: CultureTranslation[] = [], story: CultureTranslation = NO_TEXTS): HelpLanguageSource {
  const l = p.base;
  const mix = l.ui.mixLesson ?? uiEn.mixLesson;
  return {
    ...l,
    ui: { ...l.ui, ...p.culture.ui, ...p.work.ui, ...p.about.ui, ...p.learn.ui, ...p.sayings.ui, ...p.sounds.ui, ...p.kunJeNu.ui, ...p.be.ui, ...p.notices.ui, ...r.ui },
    gloss: {
      ...l.gloss, ...p.culture.gloss, ...p.work.gloss, ...Object.assign({}, ...w.map((t) => t.gloss)), ...p.about.gloss, ...p.learn.gloss, ...p.sayings.gloss, ...p.sounds.gloss, ...p.kunJeNu.gloss, ...p.be.gloss, ...p.notices.gloss, ...r.gloss, ...story.gloss,
      // Every unit's "Mixed review" lesson shares one title.
      ...Object.fromEntries([...Object.keys(relatedUnits), ...beTaalUnitIds].map((id) => [mixLessonId(id), isPlural(mix) ? mix.other : mix])),
    },
  };
}

/** Puts a loaded pack in place (also used by src/i18n/all.ts, which loads every pack at once for tests). */
export function registerPack(pack: LanguagePack): void {
  const code = pack.base.code;
  packs.set(code, pack);
  packUrls.set(code, pack.url);
  rebuild(code);
}

/** Puts a help language's region texts in place (merged into its pack now, or when that loads). */
export function registerRegionTexts(pack: RegionTextPack): void {
  regionTexts.set(pack.code, pack);
  rebuild(pack.code);
}

/** Puts a help language's story texts in place (merged into its pack now, or when that loads). */
export function registerStoryTexts(pack: RegionTextPack): void {
  storyTexts.set(pack.code, pack);
  rebuild(pack.code);
}

function rebuild(code: UiCode): void {
  const pack = packs.get(code);
  if (!pack) return;
  sources.set(code, merge(pack, regionTexts.get(code)?.texts, [...(sectorTexts.get(code)?.values() ?? [])], storyTexts.get(code)?.texts));
  for (const key of [...cache.keys()]) if (key.startsWith(`${code}:`)) cache.delete(key);
}

export function isLanguageLoaded(code: UiCode | null | undefined): boolean {
  return !code || sources.has(code);
}

/**
 * Loads a help language's pack (once; again after a failure, e.g. offline). Resolves at once for
 * English only (null) or a pack already here.
 */
export function ensureLanguage(code: UiCode | null | undefined): Promise<void> {
  if (!code || sources.has(code) || !loaders[code]) return Promise.resolve();
  let p = pending.get(code);
  if (!p) {
    p = loaders[code]().then((m) => registerPack(m.default)).finally(() => pending.delete(code));
    pending.set(code, p);
  }
  return p;
}

/**
 * A help language's work translations of the sectors' own units are files of their own in the build
 * (scripts/workSectors.ts): its main file names them once loaded (src/i18n/workSectors.ts). `need`:
 * some sectors, or 'all'. In development and the tests there are none: everything is in the main file.
 */
export type WorkSectorNeed = readonly SectorId[] | 'all';

/** The sector files of `need` that this help language has (none before its main file is here). */
function sectorFilesOf(code: UiCode, need: WorkSectorNeed): SectorId[] {
  const files = workSectorFiles[code] ?? {};
  const own = Object.keys(files) as SectorId[];
  return need === 'all' ? own : need.filter((s) => own.includes(s));
}

/** Puts a sector file of a help language's work translations in place (merged into its pack). */
export function registerWorkSector(code: UiCode, sector: SectorId, texts: CultureTranslation, url?: string): void {
  let map = sectorTexts.get(code);
  if (!map) sectorTexts.set(code, (map = new Map()));
  map.set(sector, texts);
  if (url) sectorUrls.set(`${code}:${sector}`, url);
  rebuild(code);
}

/**
 * Are the help language's work translations of `need` here: its main file, and the sector files
 * of those sectors? (True for English only, and for a language without sector files.)
 */
export function isWorkSectorsLoaded(code: UiCode | null | undefined, need: WorkSectorNeed): boolean {
  if (!code || !loaders[code]) return true;
  if (!sources.has(code)) return false;
  const here = sectorTexts.get(code);
  return sectorFilesOf(code, need).every((s) => here?.has(s));
}

/**
 * Loads the help language's main file (ensureLanguage) and then its sector files of `need` (each
 * once; again after a failure). The main file names them, so they are asked for once it is here:
 * at start a small file right after the big one (src/main.tsx), from the phone once the service
 * worker keeps them.
 */
export function ensureWorkSectors(code: UiCode | null | undefined, need: WorkSectorNeed): Promise<void> {
  if (!code || !loaders[code]) return Promise.resolve();
  return ensureLanguage(code).then(() => {
    const here = sectorTexts.get(code);
    const files = workSectorFiles[code] ?? {};
    return Promise.all(sectorFilesOf(code, need).filter((s) => !here?.has(s)).map((s) => {
      const key = `${code}:${s}`;
      let p = sectorPending.get(key);
      if (!p) {
        p = files[s]!().then((m) => registerWorkSector(code, s, m.default, m.url)).finally(() => sectorPending.delete(key));
        sectorPending.set(key, p);
      }
      return p;
    })).then(() => {});
  });
}

/** Are a help language's region texts here (or does it have none: English only, the Dutch track)? */
export function isRegionTextsLoaded(code: UiCode | null | undefined): boolean {
  return !code || !regionLoaders[code] || regionTexts.has(code);
}

/**
 * Loads a help language's region texts (once; again after a failure). The caller decides that they
 * are needed (src/lib/region.ts): never while the regions are off, so nothing is fetched then.
 */
export function ensureRegionTexts(code: UiCode | null | undefined): Promise<void> {
  const load = code ? regionLoaders[code] : undefined;
  if (!code || !load || regionTexts.has(code)) return Promise.resolve();
  let p = regionPending.get(code);
  if (!p) {
    p = load().then((m) => registerRegionTexts(m.default)).finally(() => regionPending.delete(code));
    regionPending.set(code, p);
  }
  return p;
}

/** Are the story's texts in this help language here (or does it need none: English only, the Dutch track)? */
export function isStoryTextsLoaded(code: UiCode | null | undefined): boolean {
  return !code || !storyLoaders[code] || storyTexts.has(code);
}

/** Loads the story's texts in a help language (once; again after a failure, e.g. offline). */
export function ensureStoryTexts(code: UiCode | null | undefined): Promise<void> {
  const load = code ? storyLoaders[code] : undefined;
  if (!code || !load || storyTexts.has(code)) return Promise.resolve();
  let p = storyPending.get(code);
  if (!p) {
    p = load().then((m) => registerStoryTexts(m.default)).finally(() => storyPending.delete(code));
    storyPending.set(code, p);
  }
  return p;
}

/** The files of the packs loaded on this visit: saved with the app for offline use (src/lib/offline.ts).
 *  The region texts and the sector files of the work translations loaded on this visit too (each is a file of its own). */
export function loadedPackUrls(): string[] {
  return [...packUrls.values(), ...sectorUrls.values(), ...[...regionTexts.values(), ...storyTexts.values()].map((r) => r.url)].filter((u) => /^https?:/.test(u));
}

/** The loaded help languages' sources, in picker order (checks and tests; see src/i18n/all.ts). */
export function loadedSources(): HelpLanguageSource[] {
  return languageMeta.flatMap((m) => sources.get(m.code) ?? []);
}

/** Every form of a gloss as written (m, f and x where it is by gender), for a loaded help language. */
export function glossForms(code: UiCode, id: string): string[] {
  return allForms(sources.get(code)?.gloss[id]);
}

const resolveAll = (texts: Record<string, LangText | undefined>, gender?: Gender): Record<string, string> =>
  Object.fromEntries(Object.entries(texts).flatMap(([k, t]) => (t === undefined ? [] : [[k, forGender(t, gender)]])));

/** A plural object's forms for one gender (only the categories it has; `other` always). */
const pluralFor = (t: Extract<UiText, { other: LangText }>, gender?: Gender): PluralForms =>
  Object.fromEntries(PLURAL_CATEGORIES.flatMap((c) => (t[c] === undefined ? [] : [[c, forGender(t[c], gender)]]))) as PluralForms;

/**
 * A help language for one learner: every gendered text resolved once, for their gender
 * (fallback: their form, then the both-forms `x`, then the masculine). Every lookup (ui, gloss,
 * lang.ui.x, lang.gloss[id]) then reads plain strings in the right form.
 */
function resolve(src: HelpLanguageSource, gender?: Gender): HelpLanguage {
  const plural: Partial<Record<UiKey, PluralForms>> = {};
  const ui: Record<string, string> = {};
  for (const [k, t] of Object.entries(src.ui) as [UiKey, UiText | undefined][]) {
    if (t === undefined) continue;
    if (isPlural(t)) {
      plural[k] = pluralFor(t, gender);
      ui[k] = plural[k].other;
    } else ui[k] = forGender(t, gender);
  }
  return { ...src, gender, ui, plural, gloss: resolveAll(src.gloss, gender) };
}

const cache = new Map<string, HelpLanguage>();

/** Does the help language change "I am sick" / "you are new" for a woman or a man? */
export function hasGender(code: UiCode | null | undefined): boolean {
  return Boolean(code && GENDERED_LANGS.includes(code as LangCode));
}

/**
 * The help language, resolved for the learner's gender. Undefined for English only, and also
 * while its pack has not loaded yet (call ensureLanguage first; the app shows its splash meanwhile).
 */
export function getHelpLanguage(code: UiCode | null | undefined, gender?: Gender | null): HelpLanguage | undefined {
  const src = code ? sources.get(code) : undefined;
  if (!src || !langMeta(code)) return undefined;
  const g = gender ?? undefined;
  const key = `${src.code}:${g ?? ''}`;
  let lang = cache.get(key);
  if (!lang) {
    lang = resolve(src, g);
    cache.set(key, lang);
  }
  return lang;
}

/**
 * An English string plus, when available, the same string in the help language. And in Dutch
 * (`nl`), for the coach who reads along: only once the Dutch screen texts are loaded
 * (src/lib/coachDutch.ts): for the app's own texts (ui) and for the texts of the tips that have
 * a Dutch version (src/i18n/coach). Never for the meaning of a word or a sentence: its Dutch is
 * the word itself, and would give the answer away.
 */
export interface Bilingual {
  en: string;
  help?: string;
  lang?: HelpLanguage;
  nl?: string;
}

/** The Dutch texts for the coach's line (src/lib/coachDutch.ts): the screens' and the tips'; none until loaded. */
let coachNl: (Pick<HelpLanguage, 'ui' | 'plural'> & { gloss: Readonly<Record<string, string>> }) | undefined;

/**
 * Puts the Dutch screen texts in place for the coach's line (or takes them away: undefined).
 * `skip`: keys whose Dutch says something else than the screen does (the work-rules track's own).
 * `tips`: the tips' texts in Dutch, by gloss id.
 */
export function registerCoachDutch(src: HelpLanguageSource | undefined, skip: ReadonlySet<UiKey> = new Set(), tips: Readonly<Record<string, string>> = {}): void {
  if (!src) {
    coachNl = undefined;
    return;
  }
  const all = resolve(src);
  const keep = <T,>(texts: Partial<Record<string, T>> | undefined) =>
    Object.fromEntries(Object.entries(texts ?? {}).filter(([k]) => !skip.has(k as UiKey)));
  coachNl = { ui: keep(all.ui) as HelpLanguage['ui'], plural: keep(all.plural) as HelpLanguage['plural'], gloss: tips };
}

/** A tip's text in Dutch for the coach's line (src/i18n/coach), by its id; undefined until loaded, or when it has none. */
export function coachGloss(id: string): string | undefined {
  return coachNl?.gloss[id];
}

export function ui(key: UiKey, lang?: HelpLanguage): Bilingual {
  return { en: uiEn[key], help: lang?.ui[key], lang, nl: coachNl?.ui[key] };
}

export function gloss(id: string, en: string, lang?: HelpLanguage): Bilingual {
  return { en, help: lang?.gloss[id], lang, nl: coachNl?.gloss[id] };
}

/**
 * One change applied to every line of a text: the English, the help language and the coach's
 * Dutch. For a change that is the same in each language (a number, a name); a date is written
 * per language, so those fill each line themselves.
 */
export function mapText(text: Bilingual, change: (line: string) => string): Bilingual {
  return { ...text, en: change(text.en), help: text.help === undefined ? undefined : change(text.help), nl: text.nl === undefined ? undefined : change(text.nl) };
}

/** Two UI strings as one text (a space between), in both languages. */
export function joinUi(a: Bilingual, b: Bilingual): Bilingual {
  return { ...a, en: `${a.en} ${b.en}`, help: a.help && b.help ? `${a.help} ${b.help}` : a.help ?? b.help, nl: a.nl && b.nl ? `${a.nl} ${b.nl}` : undefined };
}

/** Fills {n} in both languages of a UI string. */
export function fillN(text: Bilingual, n: number): Bilingual {
  return { ...text, en: text.en.replace('{n}', String(n)), help: text.help?.replace('{n}', String(n)), nl: text.nl?.replace('{n}', String(n)) };
}

/** A {n} string without its number, for places that show the number big on its own
 *  ("3" + "in a row"): no "label: n" punctuation to wrap or reorder in right-to-left text. */
export function withoutN(text: Bilingual): Bilingual {
  const drop = (s: string) => s.replace(/\s*\{n\}\s*/, ' ').replace(/\s+/g, ' ').trim();
  return { ...text, en: drop(text.en), help: text.help && drop(text.help), nl: text.nl && drop(text.nl) };
}

/** Strings with a count that have their own singular form ("1 day", not "1 days"). */
const SINGULAR: Partial<Record<UiKey, UiKey>> = {
  daysUnit: 'daysUnitOne',
  wordsUnit: 'wordsUnitOne',
  wordsLearnedN: 'wordsLearnedOne',
  tomorrowN: 'tomorrowOne',
  wordsStrongerN: 'wordsStrongerOne',
  recordN: 'recordOne',
  streakStopped: 'streakStoppedOne',
  lessonsUnit: 'lessonsUnitOne',
  topicsUnit: 'topicsUnitOne',
  bramDueN: 'bramDueOne',
  backupFileN: 'backupFileOne',
  backupPhoneN: 'backupPhoneOne',
  geluktDoneN: 'geluktDoneOne',
};

/** Intl.PluralRules per language (Dari follows Persian; an unknown code falls back to the device's language). */
const PLURAL_LOCALE: Partial<Record<UiCode, string>> = { prs: 'fa' };
const pluralRules = new Map<string, Intl.PluralRules>();

/** The CLDR plural category of `n` in a language: "one", "few", "many", … (English: "en"). */
export function pluralCategory(code: UiCode | 'en', n: number): PluralCategory {
  const locale = (code !== 'en' && PLURAL_LOCALE[code]) || code;
  let rules = pluralRules.get(locale);
  if (!rules) {
    // Very old WebViews have no Intl.PluralRules: 1 and the rest ("other" is always there).
    try {
      rules = new Intl.PluralRules(locale);
    } catch {
      return n === 1 ? 'one' : 'other';
    }
    pluralRules.set(locale, rules);
  }
  return rules.select(n) as PluralCategory;
}

/**
 * A UI string for a count of `n`. The help language picks its plural form when it has a plural
 * object for the key (Polish 1 dzień, 2 dni, 5 dni; Arabic zero/one/two/few/many/other); without
 * one, and in English, the old pair: the singular "XxxOne" key when n is 1, else the key itself.
 */
export function uiCount(key: UiKey, n: number, lang?: HelpLanguage): Bilingual {
  const pair = n === 1 ? SINGULAR[key] ?? key : key;
  const forms = lang?.plural?.[key];
  const help = forms ? forms[pluralCategory(lang!.code, n)] ?? forms.other : lang?.ui[pair];
  const nlForms = coachNl?.plural?.[key];
  const nl = nlForms ? nlForms[pluralCategory('nl', n)] ?? nlForms.other : coachNl?.ui[pair];
  return { en: uiEn[pair], help, lang, nl };
}

/** uiCount with the number filled in. */
export function fillCount(key: UiKey, n: number, lang?: HelpLanguage): Bilingual {
  return fillN(uiCount(key, n, lang), n);
}

/**
 * What a screen reader says for a text (aria-label, title, sr-only): the help language when
 * there is one, English only without it. English is hidden from help-language users on screen,
 * so it is not read out to them either.
 */
export function said(text: Bilingual): string {
  return text.help ?? text.en;
}

/** The `lang` attribute for said(text): the help language's code, or English. */
export function saidLang(text: Bilingual): string {
  return text.help && text.lang ? langTag(text.lang.code) : 'en';
}
