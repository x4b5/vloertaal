/**
 * iPhone, Vloertaal on the home screen, iOS 26 (December 2026): the lesson's Continue button
 * stood under the screen's bottom edge, so the learner had to swipe up to reach it. Since
 * iOS 26.1 a home-screen web app no longer draws under the status bar (env(safe-area-inset-top)
 * reads 0), but its window keeps the height of the whole screen. The window then reaches the
 * status bar's height past the bottom edge, and everything pinned to its bottom (the lesson's
 * footer, the bottom navigation, the "Stop?" sheet) is cut off by that much.
 *
 * This measures that strip and puts it in --screen-cut on <html> (with the class screen-cut);
 * styles.css lifts the bottom bars by it and keeps a short page within the screen. Everywhere
 * else neither is set. A window taller than the screen itself counts the same way.
 *
 * Measured on a phone (8 December 2026, iPhone 393×852): the strip was still there after the
 * first fix. window.innerHeight need not be the height the page is laid out in: the height of
 * a fixed full-window box (and 100dvh) can be the taller one. So the window's height here is the
 * largest of those, and its top on the screen is 0 when the app draws under the status bar
 * (a safe area on top) or the status bar's height when it starts under it.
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
  /** The height the page is laid out in: the largest of a fixed full-window box, 100dvh and 100vh (px). */
  viewH: number;
  /** env(safe-area-inset-top) in px. */
  insetTop: number;
}

/** More than this is a measurement gone wrong, not a strip under the edge. */
const MAX_CUT = 140;

/** How many px of the window's bottom are past the screen's edge (0 when none). */
export function screenCut(f: ScreenFacts): number {
  if (!f.iphone || !f.standalone) return 0;
  const portrait = f.innerW <= f.innerH;
  const w = Math.min(f.screenW, f.screenH);
  const h = Math.max(f.screenW, f.screenH);
  const tall = Math.max(f.innerH, f.viewH);
  // Landscape: iOS hides the status bar there; only a window taller than the screen counts.
  if (!portrait) return clamp(tall - w);
  // Where the window starts on the screen: at the top when it draws under the status bar, else under it.
  const top = f.insetTop >= 1 ? 0 : STATUS_BAR[`${w}x${h}`] ?? 0;
  return clamp(top + tall - h);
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

/** The height the page is laid out in (see ScreenFacts.viewH). */
export function layoutHeight(): number {
  return Math.max(box('bottom:0'), box('height:100dvh'), box('height:100vh'));
}

function facts(): ScreenFacts {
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

/** The strip measured now (for the measurements under "Versie"). */
export function currentScreenCut(): number {
  return screenCut(facts());
}

/** Keeps --screen-cut up to date (start, turning the phone, the window changing size). */
export function watchScreenCut(): void {
  if (typeof window === 'undefined' || !/iPhone|iPod/.test(navigator.userAgent)) return;
  const root = document.documentElement;
  const apply = () => {
    const cut = currentScreenCut();
    root.classList.toggle('screen-cut', cut > 0);
    if (cut > 0) root.style.setProperty('--screen-cut', `${cut}px`);
    else root.style.removeProperty('--screen-cut');
  };
  apply();
  // iOS can settle the window's size a moment after the start, or after coming back to the app.
  setTimeout(apply, 400);
  window.addEventListener('resize', apply);
  window.visualViewport?.addEventListener('resize', apply);
  window.addEventListener('pageshow', apply);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) apply(); });
  window.addEventListener('orientationchange', () => setTimeout(apply, 300));
}
