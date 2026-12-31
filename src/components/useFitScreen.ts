import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from 'react';

/**
 * Every screen of a lesson on one screen, without scrolling (Xavier, 25 December 2026: "Zorg dat dit
 * op 1 scherm alles is te zien en je niet naar beneden hoeft te swipen", not only on the word card).
 *
 * How tall an exercise is depends on the word, the help language and the phone, so it is measured:
 * while the exercise does not end above the footer, the player gets the next fit step (`data-fit`
 * "1", "1 2", … on .player; src/fit.css says what each step makes smaller: first empty room and the
 * drawing, only then a little of the text). A screen that fits keeps its full size.
 *
 * A page that is only read (a tip, a rule card, a story) can be longer than any phone: when the
 * last step is not enough, its lines are spread over pages, and Continue turns the page.
 */
type Fitter = typeof import('./FitScreen');
/** The measuring and its sizes (FitScreen.ts). Without it (a file that did not come) a lesson scrolls, as it did before. */
let fitter: Fitter | null = null;
let pending: Promise<void> | null = null;
function loadFitter(): Promise<void> {
  pending ??= import('./FitScreen').then((m) => { fitter = m; }, () => { pending = null; });
  return pending;
}

/** What is known of the exercise on screen: its fit step, and the lines of each page when it is spread. */
export interface FitMemory {
  level: number;
  spread: HTMLElement[][];
  page: number;
}

interface FitOptions {
  player: RefObject<HTMLElement | null>;
  slide: RefObject<HTMLElement | null>;
  foot: RefObject<HTMLElement | null>;
  /** The exercise on screen: a new one starts at its full size. */
  exercise: string;
  /** Answered: the feedback label makes the footer taller. */
  checked: boolean;
  /** A page that is only read: may be spread over pages. */
  readPage: boolean;
  /** The footer scrolls with the page (200% zoom): then the page scrolls anyway. */
  off: boolean;
}

export interface FitPages {
  page: number;
  pages: number;
  /** To the next (1) or the previous (-1) page; false when there is none. */
  turn: (by: 1 | -1) => boolean;
}

export function useFitScreen({ player, slide, foot, exercise, checked, readPage, off }: FitOptions): FitPages {
  const [at, setAt] = useState({ exercise, page: 0, pages: 1 });
  const here = at.exercise === exercise;
  const page = here ? at.page : 0;
  const pages = here ? at.pages : 1;
  const mem = useRef<FitMemory>({ level: 0, spread: [], page: 0 });
  mem.current.page = page;

  // A new exercise: the full size again. In a cleanup, so it is done before the new exercise's own
  // layout effects measure (useFitText.ts).
  useLayoutEffect(() => {
    const p = player.current;
    return () => {
      mem.current = { level: 0, spread: [], page: 0 };
      if (p) { delete p.dataset.fit; delete p.dataset.paged; }
    };
  }, [exercise, player]);

  useLayoutEffect(() => {
    const p = player.current;
    const s = slide.current;
    const f = foot.current;
    if (!p || !s || !f || off) return undefined;
    let live = true;
    let stop: (() => void) | undefined;
    const start = () => {
      if (!live || !fitter) return;
      stop = fitter.startFit(p, s, f, mem.current, {
        checked,
        readPage,
        onPages: (now, count) => setAt((a) => (a.exercise === exercise && a.page === now && a.pages === count ? a : { exercise, page: now, pages: count })),
      });
    };
    if (fitter) start();
    else void loadFitter().then(start);
    return () => { live = false; stop?.(); };
  }, [exercise, checked, readPage, off, player, slide, foot]);

  // The page turned: show its lines before the browser paints.
  useLayoutEffect(() => {
    if (player.current && mem.current.spread.length > 1) fitter?.showPage(player.current, mem.current.spread, page);
  }, [page, player]);

  const turn = useCallback((by: 1 | -1) => {
    const to = page + by;
    if (to < 0 || to >= pages) return false;
    setAt({ exercise, page: to, pages });
    return true;
  }, [exercise, page, pages]);
  return { page, pages, turn };
}
