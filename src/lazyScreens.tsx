import { Component, lazy, Suspense, type ComponentType, type ReactNode } from 'react';
import { Splash } from './components/Splash';
import { recoverFromLoadError } from './lib/appUpdate';
import { LOAD_ERROR } from './lib/errors';

/**
 * Screens a learner does not need on the first open, each in a file of its own, so the app's
 * main file is smaller on a slow phone connection: Settings, the pocket card, the day-streak
 * milestone with the reminder and home-screen pages and the backup (Milestone, Keep), the
 * coaches' page, the test "Wat ken je al?" and the owner's admin page.
 *
 * Calm, never a spinner:
 *  - main.tsx renders the first screen once its file is here (with the help language), so the
 *    splash of index.html stays up meanwhile (needAtStart, from App.tsx);
 *  - a few seconds after the start every screen's file loads in the background (warmScreensLater),
 *    and a screen whose file is here renders at once, without a moment of empty screen;
 *  - before that (a quick tap), the app background shows for a moment, the bottom bar stays.
 *  - Their file did not come (no connection, nothing saved): the splash with "Try again".
 *
 * Offline: the build names these files in index.html (vite.config.ts, lazyScreenLinks), so the
 * service worker keeps them with the app and "Lessen bewaren" saves them (src/lib/offline.ts,
 * shellUrls). Only import() of src/components/ files here: that is how the build finds them.
 */

/** One file of screens: loads once (again after a failure) and remembers what it gave. */
interface Part<M> {
  load: () => Promise<M>;
  loaded: () => M | undefined;
}

function part<M>(importer: () => Promise<M>): Part<M> {
  let mod: M | undefined;
  let pending: Promise<M> | null = null;
  return {
    load: () => (pending ??= importer().then(
      (m) => (mod = m),
      (e: unknown) => { pending = null; throw e; },
    )),
    loaded: () => mod,
  };
}

const settings = part(() => import('./components/Settings'));
const pocket = part(() => import('./components/PocketCard'));
const milestone = part(() => import('./components/Milestone'));
const coaches = part(() => import('./components/Coaches'));
const admin = part(() => import('./components/Admin'));
const certificate = part(() => import('./components/Certificate'));
/** "Luister op de werkvloer": only opened once a scene's mix is on the server, so not warmed. */
const scene = part(() => import('./components/Scene'));
/** "Het verhaal": its screens and the Dutch story itself (src/content/verhaal.ts). */
const story = part(() => import('./components/Verhaal'));
/** "Wat ken je al?": the test, its offer, result and page; its line on the home is in ToetsHomeLine.tsx. */
const toets = part(() => import('./components/Toets'));
/** "Oefen samen": a chat for two, after a lesson. */
const samen = part(() => import('./components/Samen'));
/** "Mijn woorden", and the words the search on "Alle onderwerpen" finds (the same rows). */
const myWords = part(() => import('./components/MyWords'));
/** "Een gesprek": a topic's conversation, with the conversations themselves (src/content/gesprekken.ts). */
const gesprek = part(() => import('./components/GesprekScreen'));
/** "Dit ken ik al": how the short check of a topic went. */
const check = part(() => import('./components/Check'));
/** "Wat is er nieuw?" (from Over) and the card for a colleague: out of the start (24 December 2026). */
const news = part(() => import('./components/News'));
const colleague = part(() => import('./components/ColleagueCard'));
/** The sizes that keep every lesson screen on one screen (src/components/useFitScreen.ts): first, a lesson may open soon. */
const fitScreen = part(() => import('./components/FitScreen'));
const PARTS: Part<unknown>[] = [fitScreen, news, colleague, check, myWords, settings, pocket, milestone, coaches, admin, certificate, story, toets, samen, gesprek];

/** The file of a screen of App (its View name), when it has one of its own. */
const OF_VIEW: Partial<Record<string, Part<unknown>>> = { settings, news, colleague, mywords: myWords, pocket, coaches, admin, certificate, kaart: certificate, keep: milestone, streak: milestone, stopped: milestone, scene, story, stories: story, samen, gesprek, 'check-result': check, toets, 'toets-result': toets, 'toets-page': toets, 'toets-offer': toets };

/** The app background while a screen's file loads: no spinner, nothing to tap, nothing jumps. */
function Waiting() {
  return <div className="screen-wait" aria-busy="true" style={{ minHeight: '100dvh' }} />;
}

/** A file that did not come (offline, not saved, or an old file name after an update), as the browsers word it. */
export function isLoadError(e: unknown): boolean {
  const text = e instanceof Error ? `${e.name} ${e.message}` : String(e);
  return LOAD_ERROR.test(text);
}

/**
 * A screen's file did not load. An older version's file, gone after an update: the page reloads
 * into the new version by itself (src/lib/appUpdate.ts). Offline, not saved: the splash with "Try
 * again" (reloads; also by itself when back online). That reload goes to the home, so a learner
 * offline is never stuck on a screen whose file is missing (a reload would restore that screen).
 * Any other error is not ours: it goes on up, as before.
 */
class LoadFailed extends Component<{ children: ReactNode }, { error: unknown; checked: boolean }> {
  state = { error: null as unknown, checked: false };
  static getDerivedStateFromError(error: unknown) {
    return { error, checked: false };
  }
  private reload = () => {
    try { history.replaceState(null, '', location.pathname + location.search); } catch { /* keep the address */ }
    location.reload();
  };
  componentDidCatch(error: unknown) {
    if (!isLoadError(error)) return;
    void recoverFromLoadError(error).then((reloading) => { if (!reloading) this.setState({ checked: true }); });
  }
  componentDidUpdate() {
    if (this.state.error) window.addEventListener('online', this.reload);
  }
  componentWillUnmount() {
    window.removeEventListener('online', this.reload);
  }
  render() {
    const { error, checked } = this.state;
    if (error && !isLoadError(error)) throw error;
    // While it asks the server for a newer version: the calm splash, without "Try again" yet.
    return error ? <Splash failed={checked} onRetry={this.reload} /> : this.props.children;
  }
}

/** A screen of a file of its own, used as the component itself (same props). */
function screen<M, P extends object>(of: Part<M>, pick: (m: M) => ComponentType<P>, name: string, Wait: ComponentType = Waiting): ComponentType<P> {
  type Loaded = { default: ComponentType<P> };
  const make = () => lazy((): Promise<Loaded> => {
    const m = of.loaded();
    // Already here (loaded in the background): a thenable that answers at once, so React renders
    // the screen in this same pass, without suspending (no fallback, no remount).
    if (m) return { then: (done: (v: Loaded) => void) => done({ default: pick(m) }) } as unknown as Promise<Loaded>;
    return of.load().then(
      (mod) => ({ default: pick(mod) }),
      (e: unknown) => {
        // React keeps a failed lazy component failed: the next try (after "Try again", or the
        // screen opened again) gets a new one.
        Lazy = make();
        throw e;
      },
    );
  });
  let Lazy = make();
  function Screen(props: P) {
    const Shown = Lazy as unknown as ComponentType<P>;
    return (
      <LoadFailed>
        <Suspense fallback={<Wait />}>
          <Shown {...props} />
        </Suspense>
      </LoadFailed>
    );
  }
  Screen.displayName = name;
  return Screen;
}

export const Settings = screen(settings, (m) => m.Settings, 'Settings');
export const PocketCardScreen = screen(pocket, (m) => m.PocketCardScreen, 'PocketCardScreen');
export const Milestone = screen(milestone, (m) => m.Milestone, 'Milestone');
export const KeepScreen = screen(milestone, (m) => m.KeepScreen, 'KeepScreen');
export const StreakStopped = screen(milestone, (m) => m.StreakStopped, 'StreakStopped');
export const Coaches = screen(coaches, (m) => m.Coaches, 'Coaches');
export const Admin = screen(admin, (m) => m.Admin, 'Admin');
export const CertificateScreen = screen(certificate, (m) => m.CertificateScreen, 'CertificateScreen');
export const CertEarned = screen(certificate, (m) => m.CertEarned, 'CertEarned');
export const CoachCardScreen = screen(certificate, (m) => m.CoachCardScreen, 'CoachCardScreen');
export const StoryScreen = screen(story, (m) => m.StoryScreen, 'StoryScreen');
export const StoryList = screen(story, (m) => m.StoryList, 'StoryList');
export const Samen = screen(samen, (m) => m.Samen, 'Samen');
export const Gesprek = screen(gesprek, (m) => m.GesprekScreen, 'Gesprek');
export const CheckResult = screen(check, (m) => m.CheckResult, 'CheckResult');
export const News = screen(news, (m) => m.News, 'News');
export const ColleagueCard = screen(colleague, (m) => m.ColleagueCard, 'ColleagueCard');
export const SceneScreen = screen(scene, (m) => m.SceneScreen, 'SceneScreen');
export const MyWords = screen(myWords, (m) => m.MyWords, 'MyWords');
export const FoundWords = screen(myWords, (m) => m.FoundWords, 'FoundWords', () => null);
export const ToetsOfferPage = screen(toets, (m) => m.ToetsOfferPage, 'ToetsOfferPage');
export const ToetsPage = screen(toets, (m) => m.ToetsPage, 'ToetsPage');
export const ToetsPlayer = screen(toets, (m) => m.ToetsPlayer, 'ToetsPlayer');
export const ToetsResult = screen(toets, (m) => m.ToetsResult, 'ToetsResult');

let start: Promise<void> = Promise.resolve();

/**
 * The first screen (App's View names; 'stopped': the "streak stopped" page on the home) needs its
 * file: loading starts now, and startScreens() is done when it is here (or failed: the screen then
 * shows "Try again" itself).
 */
export function needAtStart(...views: string[]): void {
  const parts = [...new Set(views.map((v) => OF_VIEW[v]).filter((p): p is Part<unknown> => Boolean(p)))];
  start = Promise.all(parts.map((p) => p.load().catch(() => {}))).then(() => {});
}

/** Done when the first screen's file is here (main.tsx waits for it, with the help language). */
export function startScreens(): Promise<void> {
  return start;
}

/** Loads every screen's file (once; again after a failure). Never rejects. */
export function warmScreens(): Promise<void> {
  return Promise.all(PARTS.map((p) => p.load().catch(() => {}))).then(() => {});
}

/** `fn` after `delay` ms, once the phone is idle (at most 5 s later). Returns a cancel. */
export function whenIdle(fn: () => void, delay = 3000): () => void {
  let idle: number | undefined;
  const timer = window.setTimeout(() => {
    if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(fn, { timeout: 5000 });
    else fn();
  }, delay);
  return () => {
    window.clearTimeout(timer);
    if (idle !== undefined) window.cancelIdleCallback?.(idle);
  };
}

/** After the start, when the phone is idle: every screen's file, so each opens at once. Returns a cancel. */
export function warmScreensLater(delay = 3000): () => void {
  return whenIdle(() => { void warmScreens(); }, delay);
}
