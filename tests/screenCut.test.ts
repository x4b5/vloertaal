import { describe, expect, it } from 'vitest';
import { screenCut, type ScreenFacts } from '../src/lib/screenCut';

// An iPhone 15 (393×852), home-screen app, portrait.
const base: ScreenFacts = { iphone: true, standalone: true, screenW: 393, screenH: 852, innerW: 393, innerH: 852, insetTop: 59 };

describe('screenCut (the iOS 26 home-screen window past the bottom edge)', () => {
  it('is 0 when the app draws under the status bar as it should', () => {
    expect(screenCut(base)).toBe(0);
  });
  it('is 0 when the window stops above the bottom edge', () => {
    expect(screenCut({ ...base, insetTop: 0, innerH: 793 })).toBe(0);
  });
  it('is the status bar when the window starts under it but is as tall as the screen', () => {
    expect(screenCut({ ...base, insetTop: 0 })).toBe(59);
    expect(screenCut({ ...base, screenW: 390, screenH: 844, innerW: 390, innerH: 844, insetTop: 0 })).toBe(47);
  });
  it('is the overflow when the window is taller than the screen', () => {
    expect(screenCut({ ...base, innerH: 911 })).toBe(59);
  });
  it('does nothing in the browser, on other phones, or on an unknown screen size', () => {
    expect(screenCut({ ...base, insetTop: 0, standalone: false })).toBe(0);
    expect(screenCut({ ...base, insetTop: 0, iphone: false })).toBe(0);
    expect(screenCut({ ...base, screenW: 400, screenH: 900, innerW: 400, innerH: 900, insetTop: 0 })).toBe(0);
  });
  it('ignores the status bar in landscape', () => {
    expect(screenCut({ ...base, innerW: 852, innerH: 393, insetTop: 0 })).toBe(0);
  });
});
