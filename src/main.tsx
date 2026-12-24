import { StrictMode, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import App from './App';
import { BootFailed, Crashed, Splash } from './components/Splash';
import { SaveFailedNote } from './components/SaveFailedNote';
import { DemoBar } from './components/DemoBar';
import { demoOn } from './lib/demo';
import { startScreens } from './lazyScreens';
import { loadProgress } from './lib/progress';
import { readTesterParam } from './lib/report';
import { readOneAppParam } from './lib/oneApp';
import { readInkParam } from './lib/inkStyle';
import { reportError, watchErrors } from './lib/errors';
import { watchForUpdates } from './lib/appUpdate';
import { applyTheme } from './lib/theme';
import { applyTextSize } from './lib/textSize';
import { applyCalm } from './lib/calm';
import { welcomeAtStart } from './lib/welcome';
import { watchScreenCut } from './lib/screenCut';
import { applyEnglish } from './lib/english';
import { refreshOfflineShell, warmLanguageCache, warmPhrases } from './lib/offline';
import { ensureLanguage, ensureRegionTexts, ensureWorkSectors, LANG_CODES } from './i18n';
import { startWorkSectors } from './lib/workNeed';
import { ensureRegion } from './content/regio';
import { ensureRegionFor } from './lib/region';
import type { UiCode } from './i18n/types';
import { setRulesTrack } from './lib/track';
import { setDeviceRate } from './lib/audio';
import { loadFirstPictures, loadPictures } from './pictures';
import { firstPicturesEnough } from './pictures/firstTopics';
import { loadTips } from './lib/tips';
import { loadLessonTexts } from './content/lessonTexts';
import { beTaalWanted, loadBeTaal } from './content/taalBe';
import { homeOf } from './content/country';
import { ensureUpdates } from './content/updatesLive';
import '@fontsource-variable/lexend';
import '@fontsource/big-shoulders-stencil-display/800';
import './styles.css';
// The drawn cards of the work-rules track (after styles.css: they build on its .slip).
import './cards.css';

const params = new URLSearchParams(location.search);
// vloertaal.nl/?test: this phone shows "Iets melden" in lessons (testers; ?test=0 off). src/lib/report.ts
readTesterParam(location.search);
// vloertaal.nl/?nieuw=1: "Eén app" on for this phone (fase 1 en 2, off on the site; ?nieuw=0 off). src/lib/oneApp.ts
readOneAppParam(location.search);
// vloertaal.nl/?inkt=1: the drawing style "Inkt en kleur" on for this phone (?inkt=0 off). src/lib/inkStyle.ts
readInkParam(location.search);
// Where the app goes wrong, counted without anything about the learner (src/lib/errors.ts).
watchErrors();

// Apply the saved theme before the first paint, so there is no light/dark flash.
// Dev screenshot pages follow the browser's colour scheme instead.
applyTheme(import.meta.env.DEV && params.get('shot') ? 'auto' : loadProgress().theme);
// The text size too, so the first paint already has it (screenshots: &text=large|xl).
applyTextSize(import.meta.env.DEV && params.get('shot') ? (params.get('text') as 'large' | 'xl' | null) ?? 'normal' : loadProgress().textSize);
// "Rustig scherm" too (screenshots: &calm=on|off).
applyCalm(import.meta.env.DEV && params.get('shot') ? (params.get('calm') as 'on' | 'off' | null) ?? 'off' : loadProgress().calm);
// The warm welcome, as the four colleagues come up on the splash (where the browser allows sound already).
if (!(import.meta.env.DEV && params.get('shot'))) void welcomeAtStart(Boolean(loadProgress().quiet));
// An iPhone home-screen app whose window reaches past the screen's bottom (iOS 26): lift the bottom bars.
watchScreenCut();

// English next to the help language: hidden unless "Show English too" is on (screenshots: &en=1).
applyEnglish(import.meta.env.DEV && params.get('shot') ? params.get('lang') : loadProgress().helpLang, import.meta.env.DEV && params.get('shot') ? params.get('en') === '1' : undefined);

const langBoot = ensureLanguage(loadProgress().helpLang).catch(() => {});
// With it the work translations of the learner's own sector and of the sectors of the lessons they
// finished (a file per sector, scripts/workSectors.ts): the home shows them (src/lib/workNeed.ts).
// The other sectors' files load after the first screen (App.tsx).
const workBoot = loadProgress().onboarded ? ensureWorkSectors(loadProgress().helpLang, startWorkSectors(loadProgress())).catch(() => {}) : null;
// The learner's region's file and texts (only while the regions are on and a region is chosen:
// src/lib/region.ts), so a returning learner of a region has its unit and map on the first screen.
const regionBoot = ensureRegionFor(loadProgress().region, loadProgress().helpLang).catch(() => {});
// The word pictures of the first topics load alongside (their own small file); a returning learner's
// first screen has them.
const picsFirst = loadFirstPictures().catch(() => {});
// The "Zo werkt het hier" tips load alongside too (their own file, src/lib/tips.ts): no first screen
// shows one, a returning learner's lessons need them.
const tipsBoot = loadTips().catch(() => {});
// The lesson texts of the work and sector units load alongside as well (their own file,
// src/content/lessonTexts.ts): the app waits for them like for the help language's file.
const textsBoot = loadLessonTexts().catch(() => {});
// All the other word pictures, a much bigger file. A learner past the first topics needs them on the
// first screen; for a new one they come behind the files that every first screen waits for.
const newHere = firstPicturesEnough(loadProgress().completed);
const picsAll = (newHere ? Promise.all([picsFirst, tipsBoot, textsBoot, langBoot]) : Promise.resolve()).then(() => loadPictures()).catch(() => {});
const picsBoot = newHere ? picsFirst : picsAll;
// The logbook (src/content/updatesLive.ts, not in the start file): a returning learner's home may
// show a notice from it ("Er is iets veranderd"), so it loads alongside. A new visitor never sees one.
const newsBoot = loadProgress().onboarded ? ensureUpdates().catch(() => {}) : null;
// The Belgian lessons (their own file, src/content/taalBe loadBeTaal): only for a learner in
// Belgium, whose first screen waits for them (App.tsx beReady).
const beBoot = beTaalWanted(loadProgress().country, homeOf(loadProgress())) ? loadBeTaal().catch(() => {}) : null;
// The stylesheet loads without blocking the splash (vite.config.ts): React waits for it. Its link
// notes a failure itself (data-failed), as it may come before this script runs.
const appCss = document.querySelector<HTMLLinkElement>('link[data-app-css]');
const cssBoot = new Promise<boolean>((done) => {
  if (appCss?.dataset.failed) return done(false);
  // A sheet that did not load throws on reading its rules.
  const hasRules = () => { try { return Boolean(appCss?.sheet?.cssRules.length); } catch { return false; } };
  if (!appCss || appCss.media === 'all' || hasRules()) return done(true);
  appCss.addEventListener('load', () => done(true));
  appCss.addEventListener('error', () => done(false));
});
/** Without the stylesheet the app can't draw: the splash says so, with "Try again" (also when back online). */
const cssFailed = () => {
  const again = () => location.reload();
  window.addEventListener('online', again, { once: true });
  render(<Splash failed onRetry={again} />);
};
// Crashed: a drawing error shows the splash with "Try again" (or, at the start, the screen with
// its two ways out), never a blank screen.
let root: Root | null = null;
const render = (node: ReactNode) => {
  // The links for search engines under the splash (src/lib/siteLinks.ts): the app has its own ways.
  document.getElementById('site-links')?.remove();
  // From here on the app's own screens handle what breaks (Crashed, BootFailed): index.html's
  // splash no longer turns an error of a start file into its own "Er ging iets mis" (vite.config.ts bootRetry).
  (window as { vloertaalDrawn?: boolean }).vloertaalDrawn = true;
  root ??= createRoot(document.getElementById('root')!);
  // A coach's demonstration: its bar above every screen, also above a screen that broke (src/lib/demo.ts).
  root.render(<StrictMode>{demoOn() && <DemoBar />}<Crashed>{node}</Crashed></StrictMode>);
};
/**
 * Anything that goes wrong on the way to the first screen: the screen that says the app can't
 * start, with its two ways out (src/components/Splash.tsx BootFailed), never a splash that stays
 * up without a button (as until 4 November 2026). Counted like a script error (src/lib/errors.ts).
 */
const bootFailed = (e: unknown) => {
  console.error(e);
  reportError('script', e);
  render(<BootFailed />);
};

if (import.meta.env.DEV && params.get('shot')) {
  // Dev screenshots (never in the production bundle): the shot's help language and the pictures first.
  // &lang=nl is the work-rules track (its Dutch screens): RULES_TRACK is on for it (and with &rules=1).
  if (params.get('lang') === 'nl' || params.get('rules') === '1') setRulesTrack(true);
  if (params.get('lang') === 'nl') setDeviceRate('regels');
  const shotLang: UiCode | undefined = params.get('lang') === 'nl' ? 'nl' : LANG_CODES.find((c) => c === params.get('lang'));
  // The region Zuid-Limburg's file and texts too (development only: its shots, &region=zl).
  void Promise.all([import('./dev/ShotHarness'), loadPictures(), loadTips(), loadLessonTexts(), loadBeTaal(), ensureLanguage(shotLang), ensureRegion('zl'), ensureRegionTexts(shotLang)]).then(([{ ShotHarness }]) =>
    render(<ShotHarness shot={params.get('shot')!} lang={params.get('lang')} word={params.get('word')} />));
} else {
  // The saved help language's texts first (index.html's static splash stays up meanwhile), so the
  // first screen has its help text. If that fails (offline, nothing saved), App shows the splash and retries.
  // Also the first screen's own file, when it has one (src/lazyScreens.tsx: a reload on Settings).
  // The first screen's file waits at most 2.5 s (a stalled connection): after that the screen's own
  // calm placeholder covers the rest (src/lazyScreens.tsx), never a splash that stays up.
  const screensBoot = Promise.race([startScreens(), new Promise<void>((done) => window.setTimeout(done, 2500))]);
  // The help language's file, the region and the pictures wait at most 8 s (a connection that hangs):
  // then App draws its own splash, which offers "Try again" and goes on when the file comes.
  const filesBoot = Promise.race([Promise.all([langBoot, workBoot, regionBoot, loadProgress().onboarded ? picsBoot : null, newsBoot, beBoot]), new Promise<void>((done) => window.setTimeout(done, 8000))]);
  // (With the note for when saving the progress fails: src/components/SaveFailedNote.tsx.)
  void Promise.all([cssBoot, filesBoot, screensBoot]).then(([css]) => (css ? render(<><App /><SaveFailedNote /></>) : cssFailed())).catch(bootFailed);
}

// Offline support: cache the app after the first visit (production only).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
    // Units saved for offline use get the app files of this version (src/lib/offline.ts).
    // (After the help language's file is here: it is part of the app saved with them.)
    void Promise.all([langBoot, workBoot, regionBoot, picsAll, beBoot]).then(() => window.setTimeout(() => { refreshOfflineShell(); }, 3000));
    // The help language's file may have loaded before the service worker ran: let it keep a copy.
    navigator.serviceWorker.ready.then(() => window.setTimeout(warmLanguageCache, 1500)).catch(() => {});
    // The big file of word pictures may come after that on a slow line: a copy of it too
    // (as late as the one above, so it never competes with the first screen).
    void picsAll.then(() => navigator.serviceWorker.ready).then(() => window.setTimeout(warmLanguageCache, 1500)).catch(() => {});
    // The emergency phrases of the language course, for offline (not in the work-rules track).
    const saved = loadProgress();
    if (saved.onboarded && saved.helpLang !== 'nl') navigator.serviceWorker.ready.then(() => window.setTimeout(() => { void warmPhrases(saved.voice ?? null); }, 6000)).catch(() => {});
  });
  // An app kept open on the home screen picks up a new version when it comes back (src/lib/appUpdate.ts).
  watchForUpdates();
}
