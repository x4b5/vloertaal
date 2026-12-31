import { KEYS } from '../lib/storageKeys';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { sounds } from '../lib/audio';
import { stillMotion } from '../lib/calm';

/**
 * Showing how, once: the first time a learner meets a kind of exercise whose way of answering is
 * not obvious (building a sentence with tiles, matching pairs, typing with letter tiles), a hand
 * moves to the first right tile and taps it twice, without words. It does not answer: the
 * learner taps. Shown once per kind, on this phone; a tap anywhere ends it.
 *
 * Why: test and task formats are learned conventions, read differently by learners with little
 * schooling than designers expect (Altherr Flores); digital skills are a threshold for them
 * (Lezen & Schrijven). reports/Leerwetenschap en tweede taal.md, voorstel 10.
 *
 * The exercise marks its first right tile with `data-demo` (src/components/Exercises.tsx). With
 * the calm screen or reduced motion the hand stands still on the tile (the global rule stops it).
 * `klank` (the first sound card) is remembered here, but its hand stays until the learner has
 * listened: Continue comes only then (src/components/KlankStep.tsx).
 */
export type HowKind = 'build' | 'match' | 'type' | 'klank';

const KEY = KEYS.shownHow;
let memory: string[] = [];

function shown(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]') as unknown;
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return memory;
  }
}

export function markShown(kind: HowKind): void {
  const next = [...new Set([...shown(), kind])];
  memory = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode: once for this visit.
  }
}

/** Has this kind been shown on this phone? */
export const howShown = (kind: HowKind) => shown().includes(kind);

/** How long the hand stays (ms): two taps, then it goes. */
export const SHOW_HOW_MS = 3200;
/** Every hand waits a moment, so the learner sees the screen first and then the hand pop up, with a
 *  "blob" (the owner, 23 December 2026). The same wait is in styles.css (.tap-here). */
export const HAND_DELAY_MS = 1200;

export function ShowHow({ kind, root }: { kind: HowKind | null; root: RefObject<HTMLElement | null> }) {
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!kind || howShown(kind)) return undefined;
    let alive = true;
    const hide = () => setAt(null);
    const start = window.setTimeout(() => {
      const el = root.current?.querySelector<HTMLElement>('[data-demo]');
      if (!alive || !el) return;
      const r = el.getBoundingClientRect();
      setAt({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      sounds.blob();
      markShown(kind);
      window.addEventListener('pointerdown', hide, { once: true });
    }, HAND_DELAY_MS);
    const end = window.setTimeout(hide, HAND_DELAY_MS + SHOW_HOW_MS);
    return () => {
      alive = false;
      window.clearTimeout(start);
      window.clearTimeout(end);
      window.removeEventListener('pointerdown', hide);
    };
  }, [kind, root]);
  if (!at) return null;
  return (
    <span className="show-how" style={{ left: at.x, top: at.y }} aria-hidden>
      <span className="show-how-ring" />
      <PointingHand className="show-how-hand" />
    </span>
  );
}

/**
 * "Tap here first": the hand at a speaker, until the learner taps. It pops up after a moment with a
 * "blob" and keeps tapping, with a ring at its fingertip. Still with less motion or "Rustig scherm".
 */
export function TapHere({ className = '', width }: { className?: string; width: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const id = window.setTimeout(() => {
      // A small phone: the speaker may lie under the footer; bring it into view with its hand.
      ref.current?.parentElement?.scrollIntoView?.({ block: 'nearest', behavior: stillMotion() ? 'auto' : 'smooth' });
      sounds.blob();
    }, HAND_DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <span ref={ref} className={`tap-here ${className}`} aria-hidden>
      <span className="tap-here-ring" />
      <PointingHand width={width} />
    </span>
  );
}

/**
 * A pointing hand, the fingertip at the top left (10, 4 of 48 × 56: the spot it taps). The app's one
 * "tap here" sign: the show of how it works, and the speaker of "Zeg het zo" (12 December 2026).
 */
export function PointingHand({ className, width = 48 }: { className?: string; width?: number }) {
  return (
    <svg className={className} viewBox="0 0 48 56" width={width} height={(width * 56) / 48} focusable="false" aria-hidden>
      <path
        d="M10 4c2.8 0 5 2.2 5 5v15.5l1.4-.7c2.4-1.2 5.3-.3 6.5 2l.3.6 1.7-.6c2.4-.8 5 .3 6 2.6l.2.5 1.5-.4c2.6-.6 5.2 1 5.8 3.6l2.5 11c1.4 6.3-2.6 12.5-8.9 13.9l-6.4 1.4c-4.4 1-9-.7-11.7-4.3L4.2 39.6c-1.5-2-1.1-4.9.9-6.4 1.6-1.2 3.8-1.2 5.4 0V9c0-2.8-1.3-5 .5-5z"
        fill="#fffaf0" stroke="#26211c" strokeWidth="2.6" strokeLinejoin="round"
      />
    </svg>
  );
}
