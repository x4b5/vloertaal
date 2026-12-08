import { describe, expect, it } from 'vitest';
import { screenCut, type ScreenFacts } from '../src/lib/screenCut';

// An iPhone 15 (393×852), home-screen app, portrait.
const base: ScreenFacts = { iphone: true, standalone: true, screenW: 393, screenH: 852, innerW: 393, innerH: 852, viewH: 852, insetTop: 59 };

describe('screenCut (the iOS 26 home-screen window past the bottom edge)', () => {
  it('is 0 when the app draws under the status bar as it should', () => {
    expect(screenCut(base)).toBe(0);
  });
  it('is 0 when the window stops above the bottom edge', () => {
    expect(screenCut({ ...base, insetTop: 0, innerH: 793, viewH: 793 })).toBe(0);
  });
  it('is the status bar when the window starts under it but is as tall as the screen', () => {
    expect(screenCut({ ...base, insetTop: 0 })).toBe(59);
    expect(screenCut({ ...base, screenW: 390, screenH: 844, innerW: 390, innerH: 844, viewH: 844, insetTop: 0 })).toBe(47);
  });
  it('is the overflow when the window is taller than the screen', () => {
    expect(screenCut({ ...base, innerH: 911, viewH: 911 })).toBe(59);
  });
  it('does nothing in the browser, on other phones, or on an unknown screen size', () => {
    expect(screenCut({ ...base, insetTop: 0, standalone: false })).toBe(0);
    expect(screenCut({ ...base, insetTop: 0, iphone: false })).toBe(0);
    expect(screenCut({ ...base, screenW: 400, screenH: 900, innerW: 400, innerH: 900, viewH: 900, insetTop: 0 })).toBe(0);
  });
  it('ignores the status bar in landscape', () => {
    expect(screenCut({ ...base, innerW: 852, innerH: 393, viewH: 393, insetTop: 0 })).toBe(0);
  });
  // 8 December 2026, iPhone 393×852: Continue still under the edge, the header 59 px down.
  it('uses the height the page is laid out in when innerHeight is shorter', () => {
    // Starts under the status bar, innerHeight right (793) but laid out 852 tall.
    expect(screenCut({ ...base, insetTop: 0, innerH: 793, viewH: 852 })).toBe(59);
    // Draws under the status bar, innerHeight the screen's, but laid out 59 px taller.
    expect(screenCut({ ...base, viewH: 911 })).toBe(59);
  });
  it('ignores a measurement that cannot be a strip under the edge', () => {
    expect(screenCut({ ...base, viewH: 1400 })).toBe(0);
  });
  // 8 December 2026, the same phone: scrolled down, iOS slid the whole window up by the strip,
  // so the bottom bar showed whole; a fixed lift would then leave a gap under it.
  it('follows the window sliding up while scrolling', () => {
    const tall = { ...base, viewH: 911 };
    expect(screenCut({ ...tall, shownH: 852, shownTop: 0, scale: 1 })).toBe(59);
    expect(screenCut({ ...tall, shownH: 852, shownTop: 30, scale: 1 })).toBe(29);
    expect(screenCut({ ...tall, shownH: 852, shownTop: 59, scale: 1 })).toBe(0);
  });
  it('leaves the keyboard and a pinch zoom alone', () => {
    expect(screenCut({ ...base, shownH: 852 - 336, shownTop: 0, scale: 1 })).toBe(0);
    expect(screenCut({ ...base, shownH: 426, shownTop: 100, scale: 2 })).toBe(0);
  });
});
