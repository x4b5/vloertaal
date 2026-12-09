/**
 * iPhone, Vloertaal on the home screen, iOS 26 (December 2026): the lesson's Continue button and
 * the bottom navigation stood partly under the screen's bottom edge. The window the page is laid
 * out in is taller than what shows: everything pinned to its bottom (the lesson's footer, the
 * bottom navigation, the "Stop?" sheet) is cut off by the difference.
 *
 * Measured on a phone (8 December 2026, iPhone 393×852): the page draws under the status bar
 * (a safe area of 59 px on top) but is laid out 59 px taller than the screen. At the top of a page
 * the bottom 59 px are under the edge; scrolled down, iOS slides the whole window up by those
 * 59 px, so the bottom bar shows whole and the top bar goes off the top. A fixed lift was right
 * at the top of a page and left a gap under the bar further down (the owner: the bar must not
 * change while scrolling). So the strip is measured as it is now: the part of the laid-out window
 * under the bottom of what shows (the visual viewport), at every scroll.
 *
 * A window that starts under the status bar (no safe area on top) while what shows is as tall as
 * the screen reaches the status bar's height past the edge as well (the first fix, 5 December 2026).
 *
 * Two values go on <html> (with the class screen-cut while either is there):
 *  --screen-cut: the strip now, by which styles.css lifts the bottom bars;
 *  --screen-short: the strip with the window not slid (at the top of a page), by which a short
 *    page (a lesson with little on it) ends within the screen. It does not change while scrolling,
 *    so the page's height does not either.
 * Everywhere else neither is set.
 */

/** The status bar's height in points of an iPhone, by its portrait screen size (the safe-area top it reports when drawn under). */
const STATUS_BAR: Record<string, number> = {
  '375x667': 20, // SE (2nd, 3rd), 6–8
  '414x736': 20, // 6–8 Plus
  '375x812': 47, // X, XS, 11 Pro (44), 12 mini, 13 mini (50)
  '414x896': 48, // XR, 11 (48), XS Max, 11 Pro Max (44)
  '390x844': 47, // 12, 13, 14, 16e
  '428x926': 47, // 12, 13 Pro Max, 14 Plus
  '393x852': 59, // 14 Pro, 15, 15 Pro, 16
  '430x932': 59, // 14 Pro Max, 15 Plus, 15 Pro Max, 16 Plus
  '402x874': 62, // 16 Pro, 17, 17 Pro
  '440x956': 62, // 16 Pro Max, 17 Pro Max
  '420x912': 68, // Air
};

export interface ScreenFacts {
  iphone: boolean;
  standalone: boolean;
  screenW: number;
  screenH: number;
  innerW: number;
  innerH: number;
  /** The height the page is laid out in: that of a fixed box from the window's top to its bottom (px). */
  viewH: number;
  /** env(safe-area-inset-top) in px. */
  insetTop: number;
  /** What shows of the window (window.visualViewport): its height, how far it is slid down, its zoom. */
  shownH?: number;
  shownTop?: number;
  scale?: number;
}

/** More than this is a measurement gone wrong, or the keyboard, not a strip under the edge. */
const MAX_CUT = 140;

/** How many px of the window's bottom are under the screen's edge now (0 when none). */
export function screenCut(f: ScreenFacts): number {
  if (!f.iphone || !f.standalone) return 0;
  // Zoomed in with two fingers: what shows is a part of the page on purpose.
  if (f.scale !== undefined && Math.abs(f.scale - 1) > 0.01) return 0;
  const portrait = f.innerW <= f.innerH;
  const w = Math.min(f.screenW, f.screenH);
  const h = Math.max(f.screenW, f.screenH);
  const shownH = f.shownH ?? f.innerH;
  const shownTop = f.shownTop ?? 0;
  // The laid-out window under the bottom of what shows.
  const below = Math.max(0, f.viewH - (shownTop + shownH));
  // What shows itself past the screen's edge: it starts under the status bar (no safe area on top;
  // iOS hides the status bar in landscape) or is taller than the screen.
  const top = portrait && f.insetTop < 1 ? STATUS_BAR[`${w}x${h}`] ?? 0 : 0;
  const past = Math.max(0, top + shownH - (portrait ? h : w));
  return clamp(below + past);
}

function clamp(px: number): number {
  const cut = Math.round(px);
  return cut > 1 && cut <= MAX_CUT ? cut : 0;
}

/** The height of a hidden fixed box with these styles (px). */
function box(style: string): number {
  const el = document.createElement('div');
  el.style.cssText = `position:fixed;left:0;top:0;width:1px;visibility:hidden;pointer-events:none;${style}`;
  document.body.appendChild(el);
  const px = el.getBoundingClientRect().height;
  el.remove();
  return px;
}

/**
 * The height the page is laid out in (see ScreenFacts.viewH): that of a fixed box from the window's
 * top to its bottom, the box the bottom bars stand in. Not 100vh or 100dvh: on the same phone
 * (9 December 2026) those read 59 px more while the fixed box was as tall as the screen, and the
 * bottom bar then stood 59 px above the edge with nothing under it.
 */
export function layoutHeight(): number {
  return box('bottom:0');
}

/** The sizes that change only when the window does (measured with boxes: not at every scroll). */
function sizes(): Omit<ScreenFacts, 'shownH' | 'shownTop' | 'scale'> {
  const nav = navigator as Navigator & { standalone?: boolean };
  return {
    iphone: /iPhone|iPod/.test(nav.userAgent),
    standalone: !!nav.standalone || !!window.matchMedia?.('(display-mode: standalone)').matches,
    screenW: screen.width,
    screenH: screen.height,
    innerW: window.innerWidth,
    innerH: window.innerHeight,
    viewH: layoutHeight(),
    insetTop: box('height:env(safe-area-inset-top)'),
  };
}

function shown(): Pick<ScreenFacts, 'shownH' | 'shownTop' | 'scale'> {
  const vv = window.visualViewport;
  return vv ? { shownH: vv.height, shownTop: vv.offsetTop, scale: vv.scale } : {};
}

/** The strip measured now (for the measurements under "Versie"). */
export function currentScreenCut(): number {
  return screenCut({ ...sizes(), ...shown() });
}

/** Keeps --screen-cut and --screen-short up to date (start, scrolling, turning the phone, the window changing size). */
export function watchScreenCut(): void {
  if (typeof window === 'undefined' || !/iPhone|iPod/.test(navigator.userAgent)) return;
  const root = document.documentElement;
  let base = sizes();
  let frame = 0;
  const set = (name: string, px: number) => {
    if (px > 0) root.style.setProperty(name, `${px}px`);
    else root.style.removeProperty(name);
  };
  const apply = () => {
    frame = 0;
    const now = shown();
    const cut = screenCut({ ...base, ...now });
    const short = screenCut({ ...base, ...now, shownTop: 0 });
    root.classList.toggle('screen-cut', cut > 0 || short > 0);
    set('--screen-cut', cut);
    set('--screen-short', short);
  };
  // Scrolling: only what shows is measured again, once a frame.
  const soon = () => { if (!frame) frame = requestAnimationFrame(apply); };
  const again = () => { base = sizes(); apply(); };
  again();
  // iOS can settle the window's size a moment after the start, or after coming back to the app.
  setTimeout(again, 400);
  window.addEventListener('resize', again);
  window.visualViewport?.addEventListener('resize', again);
  window.visualViewport?.addEventListener('scroll', soon);
  window.addEventListener('scroll', soon, { passive: true });
  window.addEventListener('pageshow', again);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) again(); });
  window.addEventListener('orientationchange', () => setTimeout(again, 300));
}
