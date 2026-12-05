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
  /** env(safe-area-inset-top) in px. */
  insetTop: number;
}

/** How many px of the window's bottom are past the screen's edge (0 when none). */
export function screenCut(f: ScreenFacts): number {
  if (!f.iphone || !f.standalone) return 0;
  const portrait = f.innerW <= f.innerH;
  const w = Math.min(f.screenW, f.screenH);
  const h = Math.max(f.screenW, f.screenH);
  // Landscape: iOS hides the status bar there; only a window taller than the screen counts.
  if (!portrait) return Math.max(0, Math.round(f.innerH - w));
  // A window taller than the screen.
  if (f.innerH > h + 1) return Math.round(f.innerH - h);
  // The window starts under the status bar (no safe area on top) but is as tall as the screen.
  if (f.insetTop < 1 && f.innerH >= h - 1) return STATUS_BAR[`${w}x${h}`] ?? 0;
  return 0;
}

function insetTop(): number {
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:env(safe-area-inset-top);visibility:hidden;pointer-events:none';
  document.body.appendChild(el);
  const px = el.getBoundingClientRect().height;
  el.remove();
  return px;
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
    insetTop: insetTop(),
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
  window.addEventListener('resize', apply);
  window.addEventListener('orientationchange', () => setTimeout(apply, 300));
}
