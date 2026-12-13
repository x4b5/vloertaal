import { KEYS, STORES } from './storageKeys';
import { loadedTipsUrl, tipForLesson } from './tips';
import { loadedLessonTextsUrl } from '../content/lessonTexts';
import { loadedBeTaalUrl } from '../content/taalBe';
import { findItem, phrasebookIds, teachingLessons } from '../content/curriculum';
import { courseUnits } from '../content/courses';
import { ruleStepTexts } from '../content/regels/course';
import { rulesTrackOn, trackOfId } from './track';
import type { UiCode } from '../i18n/types';
import { mixLessonFor } from '../content/review';
import type { Lesson, Unit } from '../content/types';
import { tokenize } from './answers';
import { allMatches } from './matches';
import { clipSrc, clipUrl, recordedIndexReady, voicesIndexUrl } from './audio';
import { castVoices, type VoiceRef } from './voices';
import { persistStorage } from './install';
import { dataSaverOn } from './dataSaver';
import { ensureRegionTexts, ensureWorkSectors, isRegionTextsLoaded, isWorkSectorsLoaded, LANG_CODES, loadedPackUrls } from '../i18n';
import { anyRegionLoaded, loadedRegionUrls } from '../content/regio';
import { loadedPicturesUrl } from '../pictures';

/**
 * "Save for offline", per unit: on a bus, in a greenhouse or on a site without signal the unit
 * still opens and still speaks. The page puts the app itself (index.html, the hashed JS, CSS and
 * fonts) and every recorded clip the unit can play, in the voices chosen now, in a cache of its
 * own (OFFLINE_CACHE). The service worker (public/sw.js) answers sound from that cache first and
 * everything else from the network first, falling back to any cache.
 *
 * What is saved is listed on this device only (localStorage), so a unit can be removed again
 * without touching what another saved unit still needs. Nothing leaves the phone.
 */
export const OFFLINE_CACHE = STORES.offlineCache;
const KEY = KEYS.offline;
/** A unit's clip is about 8 kB (many are single words): for the size shown before saving. */
const CLIP_BYTES = 8_000;

/* ---- Which Dutch lines a unit can say (pure, tested) ---- */

/** Every Dutch line spoken in one lesson: words, sentences, chats, its culture tip and the single word tiles. */
function lessonTexts(lesson: Lesson, add: (text: string) => void): void {
  // The work-rules track: each text block of each step (one speaker, one clip or device voice).
  for (const step of lesson.steps ?? []) for (const text of ruleStepTexts(step)) add(text);
  for (const w of lesson.words) add(w.nl);
  for (const s of lesson.sentences) add(s.nl);
  for (const d of lesson.dialogues ?? []) {
    add(d.prompt.nl);
    add(d.reply.nl);
  }
  const tip = tipForLesson(lesson.id);
  if (tip) {
    add(tip.phrase.nl);
    if (tip.situation.nl) add(tip.situation.nl);
  }
  // A tap on a tile of "build the sentence" says that one word.
  for (const text of [...lesson.sentences.map((s) => s.nl), ...lesson.words.map((w) => w.nl)])
    for (const token of tokenize(text)) add(token.toLowerCase());
}

/**
 * The Dutch lines a unit can speak, in course order without repeats. The mixed review at the end
 * of a unit may bring items of two related units (once those are done), so with all lessons done
 * as the widest case those are included too.
 */
export function unitTexts(unit: Unit, all: Unit[] = courseUnits(trackOfId(unit.id))): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  const add = (text: string) => {
    const t = text.trim();
    if (t && !seen.has(t)) {
      seen.add(t);
      out.push(t);
    }
  };
  for (const lesson of unit.lessons) lessonTexts(lesson, add);
  // The work-rules track has no mixed review (its lessons are all written out).
  if (trackOfId(unit.id) === 'regels') return out;
  const everything = Object.fromEntries(teachingLessons.map((l) => [l.id, true]));
  lessonTexts(mixLessonFor(unit, all, everything), add);
  return out;
}

/**
 * The recorded clips (paths relative to the app) for these lines in these voices; a line
 * without a recording is said by the phone and needs no file. `resolve` is clipUrl in the app.
 */
export function clipPaths(texts: string[], voices: VoiceRef[], resolve: (text: string, voice: VoiceRef) => string | undefined): string[] {
  const out = new Set<string>();
  for (const voice of voices)
    for (const text of texts) {
      const path = resolve(text, voice);
      if (path) out.add(path);
    }
  return [...out];
}

/** The voices a lesson speaks with now: the learner's choice and the four characters. */
export function currentVoices(preferred: VoiceRef): VoiceRef[] {
  return [...new Set<VoiceRef>([preferred, ...castVoices()])];
}

/** A short key for a set of voices, to notice when a unit was saved with other voices. */
export function voicesKey(voices: VoiceRef[]): string {
  return voices.map((v) => v ?? 'auto').sort().join('|');
}

/** "3.4 MB" (or "800 kB"), one decimal under 10 MB. */
export function formatBytes(bytes: number): string {
  if (bytes < 1_000_000) return `${Math.max(1, Math.round(bytes / 1000))} kB`;
  const mb = bytes / 1_000_000;
  return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
}

/* ---- What is saved on this device ---- */

export interface SavedUnit {
  urls: string[];
  bytes: number;
  voices: string;
}
interface Saved {
  units: Record<string, SavedUnit>;
  /** The app files saved with them (refreshed after an update). */
  shell: string[];
}

function loadSaved(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    const s = raw ? (JSON.parse(raw) as Partial<Saved>) : null;
    if (s && typeof s.units === 'object' && s.units) return { units: s.units, shell: Array.isArray(s.shell) ? s.shell : [] };
  } catch {
    // Blocked storage: nothing is listed as saved.
  }
  return { units: {}, shell: [] };
}

function writeSaved(s: Saved): void {
  try {
    if (Object.keys(s.units).length) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
  } catch {
    // Ignore: the cache stays, the list is lost (a new save lists it again).
  }
}

export type OfflineState =
  | { status: 'none' }
  | { status: 'saving'; done: number; total: number }
  | { status: 'saved'; bytes: number; stale: boolean }
  | { status: 'error'; reason: 'space' | 'failed' };

const jobs = new Map<string, OfflineState>();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((fn) => fn());

export function onOfflineChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function offlineSupported(): boolean {
  return typeof window !== 'undefined' && 'caches' in window && typeof fetch === 'function';
}

/** Where a unit stands on this device; `voices`: the key of the voices chosen now. */
export function offlineState(unitId: string, voices: string): OfflineState {
  const job = jobs.get(unitId);
  if (job) return job;
  const saved = loadSaved().units[unitId];
  return saved ? { status: 'saved', bytes: saved.bytes, stale: saved.voices !== voices } : { status: 'none' };
}

export function savedUnitIds(): string[] {
  return Object.keys(loadSaved().units);
}

const abs = (path: string) => new URL(path, document.baseURI).href;

/**
 * The app itself: the page, its scripts, styles, fonts and icons, as loaded now (Vite's hashed
 * files under assets/ included). Same origin only; recorded sound is listed per unit.
 */
export function shellUrls(): string[] {
  const out = new Set<string>([abs('./'), abs('./manifest.webmanifest'), abs(voicesIndexUrl())]);
  const sameOrigin = (href: string) => {
    try {
      const u = new URL(href, document.baseURI);
      if (u.origin === location.origin && !u.pathname.endsWith('.mp3') && !u.pathname.endsWith('/sw.js')) out.add(u.href);
    } catch {
      // Not a URL: skip.
    }
  };
  document.querySelectorAll<HTMLScriptElement>('script[src]').forEach((s) => sameOrigin(s.src));
  // (vloertaal-screen: the files of the screens loaded when needed, src/lazyScreens.tsx, which the
  // build names in index.html: also the ones not opened on this visit, so they open offline too.)
  document.querySelectorAll<HTMLLinkElement>('link[href]:is([rel="stylesheet"], [rel="modulepreload"], [rel="vloertaal-screen"], [rel="manifest"], [rel~="icon"], [rel="apple-touch-icon"])').forEach((l) => sameOrigin(l.href));
  // Every font file the app declares, also the ones not used yet on this visit (a font face
  // loads only when its characters show up: the emoji font's parts, Polish or Vietnamese
  // letters), so a saved unit never shows empty boxes offline.
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // Another origin's stylesheet (Google Fonts would be one): not ours to save.
    }
    for (const rule of Array.from(rules)) {
      if (!(rule instanceof CSSFontFaceRule)) continue;
      for (const url of fontFileUrls(rule.style.getPropertyValue('src'))) {
        try {
          sameOrigin(new URL(url, sheet.href ?? document.baseURI).href);
        } catch {
          // Not a URL: skip.
        }
      }
    }
  }
  // The help language's own file (loaded on demand, src/i18n/index.ts), whatever the resource list
  // kept; and the learner's region's file and its texts (src/content/regio), when a region is on.
  for (const url of [...loadedPackUrls(), ...loadedRegionUrls()]) sameOrigin(url);
  const pics = loadedPicturesUrl();
  if (pics) sameOrigin(pics);
  // The "Zo werkt het hier" tips (their own file, src/lib/tips.ts).
  const tips = loadedTipsUrl();
  if (tips) sameOrigin(tips);
  // The lesson texts of the work and sector units (their own file, src/content/lessonTexts.ts).
  const texts = loadedLessonTextsUrl();
  if (texts) sameOrigin(texts);
  // The Belgian lessons (their own file, src/content/taalBe), when loaded on this visit.
  const be = loadedBeTaalUrl();
  if (be) sameOrigin(be);
  for (const e of performance.getEntriesByType?.('resource') ?? []) {
    const u = new URL(e.name);
    // Fonts, CSS and JS; not data the app fetched for a moment (the count, backups).
    if (/\.(js|css|woff2?|svg|png|ico|webmanifest)$/.test(u.pathname)) sameOrigin(e.name);
  }
  return [...out];
}

/** The .woff2 files in a @font-face `src` (the .woff fallbacks are for browsers this app doesn't run in). */
export function fontFileUrls(src: string): string[] {
  return allMatches(src, /url\(\s*["']?([^"')]+?)["']?\s*\)/g).map((m) => m[1]).filter((u) => /\.woff2(?:[?#]|$)/.test(u));
}

/** The emergency phrases (the Hulp tab), in Dutch: they go along with every saved topic of the
 *  language course, so they speak offline too, also the ones never played. */
export function phrasebookTexts(): string[] {
  return phrasebookIds.map((id) => findItem(id)?.nl.trim()).filter((t): t is string => Boolean(t));
}

/** The files a unit needs, as absolute URLs: the app and the unit's clips in these voices (and,
 *  in the language course, the emergency phrases in the learner's own voice). */
export async function unitFiles(unit: Unit, voices: VoiceRef[]): Promise<{ shell: string[]; clips: string[] }> {
  await recordedIndexReady();
  const phrases = trackOfId(unit.id) === 'taal' ? clipPaths(phrasebookTexts(), voices.slice(0, 1), clipUrl) : [];
  // With the recording's version (?v=<take>.<text>, src/lib/audio.ts clipSrc), the address the app
  // plays from: a line recorded again gets a new address, so the service worker never plays the
  // saved copy of the old recording in its place (13 December 2026: "Hoi, ik ben Ali" after "Henk").
  return { shell: shellUrls(), clips: [...new Set([...clipPaths(unitTexts(unit), voices, clipUrl), ...phrases])].map((p) => abs(clipSrc(p))) };
}

/** A saved clip's address for the recording there is now: the same file with its current ?v= (an
 *  address of another kind stays as it is). */
export function currentClipUrl(url: string, base: string = document.baseURI): string {
  const u = new URL(url);
  const at = u.pathname.indexOf('/audio-el/');
  if (at < 0) return url;
  return new URL(clipSrc(`.${u.pathname.slice(at)}`), base).href;
}

/**
 * The saved units' clips follow the recordings there are now: a line recorded again (a new take,
 * or a new text) is fetched at its new address and the old copy goes; a unit saved before 13
 * December 2026 (clips kept without a version) gets the versioned addresses. A unit whose new clips
 * can't all be fetched keeps what it had (the service worker plays that copy only offline).
 */
async function refreshSavedClips(cache: Cache): Promise<void> {
  await recordedIndexReady();
  for (const [id, unit] of Object.entries(loadSaved().units)) {
    const next = [...new Set(unit.urls.map((u) => currentClipUrl(u)))];
    if (next.length === unit.urls.length && next.every((u, i) => u === unit.urls[i])) continue;
    try {
      const bytes = await fill(cache, next, () => {}, new Set(unit.urls));
      const now = loadSaved();
      if (!now.units[id]) continue;
      now.units[id] = { ...now.units[id], urls: next, bytes };
      writeSaved(now);
      await prune(cache, now, unit.urls);
    } catch {
      // Offline after all, a file missing or no room: this unit keeps its clips of before.
    }
  }
}

const isQuota = (e: unknown) => {
  const name = (e as { name?: string })?.name ?? '';
  return name === 'QuotaExceededError' || name === 'NS_ERROR_DOM_QUOTA_REACHED' || /quota/i.test(String((e as Error)?.message ?? ''));
};

/** How long one file may take before a save counts as failed (a link that connects but stalls). */
const FILE_MS = 60_000;

/** A signal that aborts after `ms` (AbortSignal.timeout is missing before iOS 16). */
function timeoutSignal(ms: number): AbortSignal {
  if (typeof AbortSignal.timeout === 'function') return AbortSignal.timeout(ms);
  const c = new AbortController();
  setTimeout(() => c.abort(), ms);
  return c.signal;
}

/**
 * Fetches each URL and puts it in the cache, a few at a time; returns the bytes stored. One file
 * that fails stops the others, and the error comes only once every worker has stopped: no file
 * lands (or repaints the progress) after the caller's clean-up.
 */
export async function fill(cache: Cache, urls: string[], progress: (n: number) => void, have: Set<string>): Promise<number> {
  let bytes = 0;
  let done = 0;
  let next = 0;
  let failed: { error: unknown } | undefined;
  const one = async (url: string) => {
    if (have.has(url)) {
      const hit = await cache.match(url);
      if (hit) {
        bytes += (await hit.blob()).size;
        return;
      }
    }
    const res = await fetch(url, { cache: 'no-cache', headers: { 'x-vloertaal-save': '1' }, signal: timeoutSignal(FILE_MS) });
    if (!res.ok || res.status !== 200) throw new Error(`${res.status} ${url}`);
    const blob = await res.clone().blob();
    await cache.put(url, res);
    bytes += blob.size;
  };
  const worker = async () => {
    while (!failed && next < urls.length) {
      try {
        await one(urls[next++]);
      } catch (error) {
        failed ??= { error };
        return;
      }
      if (!failed) progress(++done);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  if (failed) throw failed.error;
  return bytes;
}

/** Removes cached URLs no saved unit (or the app shell, while any unit is saved) still needs. */
async function prune(cache: Cache, saved: Saved, candidates: string[]): Promise<void> {
  const keep = new Set<string>([...Object.values(saved.units).flatMap((u) => u.urls), ...(Object.keys(saved.units).length ? saved.shell : [])]);
  await Promise.all(candidates.filter((u) => !keep.has(u)).map((u) => cache.delete(u)));
}

/** Saves a unit for offline use. The state (progress, saved, error) arrives via onOfflineChange. */
export async function saveUnitOffline(unit: Unit, voices: VoiceRef[]): Promise<void> {
  if (!offlineSupported() || jobs.get(unit.id)?.status === 'saving') return;
  jobs.set(unit.id, { status: 'saving', done: 0, total: 1 });
  emit();
  let cache: Cache | undefined;
  const before = loadSaved();
  const had = new Set<string>([...before.shell, ...Object.values(before.units).flatMap((u) => u.urls)]);
  let shell: string[] = [];
  let clips: string[] = [];
  try {
    // Every help language's file comes along (shellUrls lists the loaded ones), when the learner
    // turned the switch on (by default only the topic: see offlineAuto).
    if (offlineChosen()) await loadEveryLanguage();
    ({ shell, clips } = await unitFiles(unit, voices));
    const total = shell.length + clips.length;
    jobs.set(unit.id, { status: 'saving', done: 0, total });
    emit();
    // Not enough room left at all: say so before downloading anything.
    const est = await navigator.storage?.estimate?.().catch(() => undefined);
    if (est?.quota && est.usage !== undefined && est.quota - est.usage < clips.length * CLIP_BYTES * 1.2) throw Object.assign(new Error('quota'), { name: 'QuotaExceededError' });
    // Not by default: Firefox asks the learner, and the first finished lesson asks anyway (App.tsx).
    if (offlineChosen()) persistStorage();
    cache = await caches.open(OFFLINE_CACHE);
    let n = 0;
    const tick = () => {
      n++;
      // Repaint at most every few files.
      if (n === total || n % 4 === 0) {
        jobs.set(unit.id, { status: 'saving', done: n, total });
        emit();
      }
    };
    await fill(cache, shell, tick, new Set());
    const bytes = await fill(cache, clips, tick, had);
    const after = loadSaved();
    after.units[unit.id] = { urls: clips, bytes, voices: voicesKey(voices) };
    after.shell = shell;
    writeSaved(after);
    jobs.delete(unit.id);
    // App files of an older version, still listed with the units saved before; and this unit's
    // clips of before (another voice) that no saved unit uses any more.
    if (cache) await prune(cache, after, [...before.shell, ...(before.units[unit.id]?.urls ?? [])]);
  } catch (e) {
    // Undo what this attempt added (files other saved units use stay).
    if (cache) await prune(cache, loadSaved(), [...shell, ...clips].filter((u) => !had.has(u))).catch(() => {});
    jobs.set(unit.id, { status: 'error', reason: isQuota(e) ? 'space' : 'failed' });
  }
  emit();
}

/** Removes a unit from this device (files another saved unit uses stay). */
export async function removeUnitOffline(unitId: string): Promise<void> {
  const saved = loadSaved();
  const gone = saved.units[unitId];
  jobs.delete(unitId);
  if (gone) {
    delete saved.units[unitId];
    writeSaved(saved);
    if (offlineSupported()) {
      if (!Object.keys(saved.units).length) await caches.delete(OFFLINE_CACHE).catch(() => false);
      else await prune(await caches.open(OFFLINE_CACHE), saved, gone.urls).catch(() => {});
    }
  }
  emit();
}

/** Clears an error, back to "Save for offline". */
export function dismissOfflineError(unitId: string): void {
  if (jobs.get(unitId)?.status === 'error') {
    jobs.delete(unitId);
    emit();
  }
}

/**
 * On opening the app online (production): when units are saved, the app files in the offline
 * cache follow the version now running, so a saved unit opens with the newest app, and their clips
 * follow the recordings there are now (refreshSavedClips). When the browser cleared the cache, the
 * list is cleared too.
 */
export async function refreshOfflineShell(): Promise<void> {
  const saved = loadSaved();
  if (!Object.keys(saved.units).length || !offlineSupported()) return;
  if (!(await caches.has(OFFLINE_CACHE))) {
    writeSaved({ units: {}, shell: [] });
    emit();
    return;
  }
  if (!navigator.onLine) return;
  if (offlineChosen()) await loadEveryLanguage();
  const shell = shellUrls();
  try {
    const cache = await caches.open(OFFLINE_CACHE);
    await fill(cache, shell, () => {}, new Set());
    const next = { ...loadSaved(), shell };
    writeSaved(next);
    await prune(cache, next, saved.shell);
    await refreshSavedClips(cache);
  } catch {
    // Offline after all, or no room: the files saved before stay.
  }
}

/**
 * Fetches the help-language files loaded on this visit once more, now through the service worker,
 * so its cache keeps them (they loaded before it was running) and the app opens offline next time.
 * Also every app script this visit loaded (`resources`, the performance entries): the files a
 * language's file imports (a chunk it shares with another file) are not named in the page, so the
 * worker would not have them, and offline the language's file would not run.
 */
export function warmUrls(own: (string | undefined)[], resources: string[], origin: string): string[] {
  const out = new Set(own.filter((u): u is string => Boolean(u)));
  for (const r of resources) {
    try {
      const u = new URL(r);
      if (u.origin === origin && /\/assets\/[^/]+\.js$/.test(u.pathname)) out.add(u.href);
    } catch {
      // Not a URL: skip.
    }
  }
  return [...out];
}

export function warmLanguageCache(): void {
  if (!navigator.serviceWorker?.controller) return;
  const resources = (performance.getEntriesByType?.('resource') ?? []).map((e) => e.name);
  for (const url of warmUrls([...loadedPackUrls(), ...loadedRegionUrls(), loadedPicturesUrl(), loadedTipsUrl(), loadedLessonTextsUrl(), loadedBeTaalUrl()], resources, location.origin)) fetch(url).catch(() => {});
}

/**
 * The emergency phrases in the learner's voice, fetched once while online (the service worker
 * keeps played clips): the Hulp tab speaks offline too, also without "Keep lessons on this phone".
 */
export async function warmPhrases(voice: VoiceRef): Promise<void> {
  if (!navigator.serviceWorker?.controller || navigator.onLine === false) return;
  await recordedIndexReady();
  for (const p of clipPaths(phrasebookTexts(), [voice], clipUrl)) {
    // The address the clip plays from (with its version, src/lib/audio.ts clipSrc): the one the service worker keeps.
    const url = abs(clipSrc(p));
    if (!(await caches.match(url).catch(() => undefined))) await fetch(url).catch(() => {});
  }
}

let everyLanguage: Promise<void> | null = null;

/**
 * "Keep lessons on this phone", turned on by the learner (offlineChosen), also keeps all the help
 * languages' files (about 40 kB zipped each), so the help language can be switched without
 * internet too. Loads the ones not here yet (once; again after a failure).
 */
/** The files kept for switching without internet: the nine help languages, plus the Dutch work-rules track while it is offered. */
const keptCodes = (): readonly UiCode[] => (rulesTrackOn() ? [...LANG_CODES, 'nl'] : LANG_CODES);

/** A help language's files are here: its pack with every sector file of its work translations (src/i18n/workSectors.ts),
 *  and its region texts while a region's file is (a learner of a region). */
const languageHere = (c: UiCode): boolean => isWorkSectorsLoaded(c, 'all') && (!anyRegionLoaded() || isRegionTextsLoaded(c));

export function loadEveryLanguage(): Promise<void> {
  const codes = keptCodes();
  if (codes.every(languageHere)) return Promise.resolve();
  const region = anyRegionLoaded();
  everyLanguage ??= Promise.all(codes.flatMap((c) => [ensureWorkSectors(c, 'all').catch(() => {}), region ? ensureRegionTexts(c).catch(() => {}) : null])).then(() => { everyLanguage = null; });
  return everyLanguage;
}

/** Are all help languages' files in the offline cache's app files (the saved shell)? */
function languagesKept(): boolean {
  const shell = new Set(loadSaved().shell);
  const urls = loadedPackUrls();
  const codes = keptCodes();
  return codes.every(languageHere) && urls.length >= codes.length && [...urls, ...loadedRegionUrls()].every((u) => shell.has(u));
}

/**
 * With the setting turned on by the learner and topics already saved: put every help language's
 * file with them (a phone that saved its topics before this existed, or switched the setting on
 * later). Online only.
 */
export async function keepLanguagesOffline(): Promise<void> {
  if (!offlineSupported() || !offlineChosen() || !savedUnitIds().length || navigator.onLine === false) return;
  if (languagesKept()) return;
  await refreshOfflineShell();
}

/** Development screenshots only (src/dev/ShotHarness.tsx): show a unit in a fixed state. */
export function showOfflineStateForShot(unitId: string, state: OfflineState): void {
  jobs.set(unitId, state);
  emit();
}

/* ---- "Keep lessons on this phone": one switch in Settings → This phone ---- */

const AUTO_KEY = KEYS.offlineAuto;

/** The switch while storage is blocked: it holds for this visit. */
let autoMemory: boolean | null = null;

/** The switch as the learner set it in Settings; null: never set (the default holds). */
function offlineChoice(): boolean | null {
  try {
    const v = localStorage.getItem(AUTO_KEY);
    return v === '1' ? true : v === '0' ? false : null;
  } catch {
    return autoMemory;
  }
}

/**
 * Whether lessons are kept on this phone automatically.
 *
 * Never chosen: ON, unless the phone's Data Saver is on (src/lib/dataSaver.ts), or a unit was
 * saved by hand before (the old per-unit button: on, as before). Off by default, offline every
 * clip failed: a learner on a bus or in a greenhouse heard nothing, and "What do you hear?" still
 * came, with speakers that did nothing (the evaluation of phase 3, 4 November 2026).
 *
 * What it costs (measured on the recordings in public/audio-el, 4 November 2026): the current
 * topic in the voices its lessons speak with (the learner's voice and the four colleagues,
 * currentVoices: without them the colleagues' speakers would be silent offline) is about 2.2 MB
 * (median of the 40 topics; 1.2 MB to 4.9 MB; in one voice it would be about 0.5 MB), fetched
 * once, 1.5 s after the home shows (src/components/Offline.tsx useAutoOffline), and only online.
 * On the phone: the topic now and any topic started but not finished; a finished topic is removed
 * again (autoOfflinePlan), so it stays a few MB. By default only the topic: the files of every
 * help language (about 40 kB each) and asking the browser to keep the storage (a prompt in
 * Firefox) come along only when the learner turns the switch on (offlineChosen). Data Saver on:
 * nothing is fetched ahead; the switch in Settings still turns it on by hand.
 */
export function offlineAuto(): boolean {
  const chosen = offlineChoice();
  if (chosen !== null) return chosen;
  return savedUnitIds().length > 0 || !dataSaverOn();
}

/**
 * The learner turned "Keep lessons on this phone" on in Settings themself (not just the
 * default): then every help language's file comes along too (to switch languages without
 * internet), and the browser is asked to keep the storage.
 */
export function offlineChosen(): boolean {
  return offlineChoice() === true;
}

/** Turns the setting on or off (off removes every saved topic from this phone). */
export function setOfflineAuto(on: boolean): void {
  autoMemory = on;
  try {
    localStorage.setItem(AUTO_KEY, on ? '1' : '0');
  } catch {
    // Blocked storage: the switch holds for this visit only.
  }
  if (!on) for (const id of savedUnitIds()) void removeUnitOffline(id);
  emit();
}

export interface AutoOfflinePlan {
  /** The unit to save now (the current topic, not saved yet or saved with other voices). */
  save?: string;
  /** Saved units that may go: finished, and not the current topic. */
  release: string[];
}

/**
 * What "Keep lessons on this phone" does now (pure, tested): the current topic is saved, and
 * finished topics are released again. A topic that is saving, or failed on this visit, is left
 * alone (no retry loop on a bad connection; turning the switch off and on tries again).
 */
export function autoOfflinePlan({ current, saved, done, busy = [] }: {
  current: string | null;
  /** The saved units, and whether each was saved with other voices than the ones chosen now. */
  saved: Record<string, { stale: boolean }>;
  /** Whether a unit is finished. */
  done: (unitId: string) => boolean;
  /** Units saving now or failed on this visit. */
  busy?: string[];
}): AutoOfflinePlan {
  const release = Object.keys(saved).filter((id) => id !== current && done(id));
  const save = current && !busy.includes(current) && (!saved[current] || saved[current].stale) ? current : undefined;
  return save ? { save, release } : { release };
}

/** The saved units with their voices state, and the units busy now (for autoOfflinePlan). */
export function offlineSnapshot(voices: string): { saved: Record<string, { stale: boolean }>; busy: string[] } {
  const all = loadSaved().units;
  const saved = Object.fromEntries(Object.entries(all).map(([id, u]) => [id, { stale: u.voices !== voices }]));
  const busy = [...jobs.entries()].filter(([, s]) => s.status === 'saving' || s.status === 'error').map(([id]) => id);
  return { saved, busy };
}
