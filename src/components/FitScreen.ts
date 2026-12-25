import '../fit.css';
import type { FitMemory } from './useFitScreen';

/**
 * The measuring behind useFitScreen.ts, with its sizes (src/fit.css), in a file of their own: no
 * first screen is a lesson, so it is not in the start (src/lazyScreens.tsx loads it in the background;
 * scripts/bundle-size.mjs).
 */
export const FIT_STEPS_SCREEN = 4;
/** One step more once it is answered: what the learner no longer needs makes room for the feedback. */
const FIT_STEPS_ANSWERED = 5;

/** What can go to a next page, in the order of the page. Never something inside an opened ⓘ. */
const PAGE_ITEMS = '.tip-line, .tip-body .bi-nl, .rule-line, .be-note, .tip-abroad, .rule-title-help, .rule-advice, .info-more';
/** Side matter (ⓘ, the source): never alone on a page. */
const SIDE_ITEM = '.info-more';

/** The lines of each page: `fits(items)` says whether these fit together on one page. */
export function spreadPages<T>(items: readonly T[], fits: (page: readonly T[], first: boolean) => boolean, isSide: (item: T) => boolean): T[][] {
  const pages: T[][] = [];
  let cur: T[] = [];
  for (const item of items) {
    // One item that is too tall by itself still gets its page (the page then scrolls, as before).
    if (cur.length && !fits([...cur, item], pages.length === 0)) {
      pages.push(cur);
      cur = [];
    }
    cur.push(item);
  }
  if (cur.length) pages.push(cur);
  const last = pages[pages.length - 1];
  const before = pages[pages.length - 2];
  if (last && before && last.every(isSide) && before.length > 1) last.unshift(before.pop()!);
  return pages;
}

function showOnly(list: readonly HTMLElement[], on: readonly HTMLElement[]): void {
  for (const el of list) {
    if (on.includes(el)) delete el.dataset.off;
    else el.dataset.off = '';
  }
}

/** Shows the lines of page `n` of a long read page, and no others. */
export function showPage(p: HTMLElement, spread: readonly HTMLElement[][], n: number): void {
  p.dataset.paged = n > 0 ? 'next' : 'first';
  showOnly(spread.flat(), spread[n] ?? []);
}

/**
 * Fits the exercise `s` above the footer `f` of the player `p`, now and whenever something changes
 * size; `mem` is what is known of this exercise. Returns the clean-up.
 */
export function startFit(p: HTMLElement, s: HTMLElement, f: HTMLElement, mem: FitMemory, { checked, readPage, onPages }: {
  checked: boolean;
  readPage: boolean;
  onPages: (page: number, pages: number) => void;
}): () => void {
  const setLevel = (n: number) => {
    if (n) p.dataset.fit = Array.from({ length: n }, (_, i) => i + 1).join(' ');
    else delete p.dataset.fit;
  };
  /** The exercise, and the footer under it, within the height the player always has. */
  const fits = () => {
    const room = parseFloat(getComputedStyle(p).minHeight) || window.innerHeight;
    const end = s.getBoundingClientRect().bottom - p.getBoundingClientRect().top;
    const margin = parseFloat(getComputedStyle(f).marginTop) || 0;
    return end + margin + f.offsetHeight <= room + 1;
  };
  const fit = (fromFull: boolean) => {
    // Something the learner opened (the ⓘ, a source) is longer on purpose: leave the page as it is.
    if (s.querySelector('details[open]')) return;
    const was = mem.level;
    showOnly(mem.spread.flat(), mem.spread.flat());
    mem.spread = [];
    delete p.dataset.paged;
    // Within one exercise only smaller, so nothing goes up and down while it is being done.
    let n = fromFull ? 0 : was;
    setLevel(n);
    while (n < (checked ? FIT_STEPS_ANSWERED : FIT_STEPS_SCREEN) && !fits()) setLevel(++n);
    // (Very long feedback on a very small phone: the lesson scrolls the answer into view, LessonPlayer.tsx.)
    const ok = fits();
    mem.level = n;
    if (!ok && readPage) {
      const items = [...s.querySelectorAll<HTMLElement>(PAGE_ITEMS)].filter((el) => !el.closest('.info-more-body'));
      mem.spread = spreadPages(items, (some, first) => {
        p.dataset.paged = first ? 'first' : 'next';
        showOnly(items, some);
        return fits();
      }, (el) => el.matches(SIDE_ITEM));
      if (mem.spread.length < 2) {
        showOnly(items, items);
        mem.spread = [];
        delete p.dataset.paged;
      }
    }
    const count = Math.max(1, mem.spread.length);
    const now = Math.min(mem.page, count - 1);
    if (count > 1) showPage(p, mem.spread, now);
    onPages(now, count);
  };

  fit(false);
  let live = true;
  void document.fonts?.ready.then(() => { if (live) fit(false); });
  let width = window.innerWidth;
  let height = window.innerHeight;
  const onResize = () => {
    if (window.innerWidth === width && window.innerHeight === height) return;
    width = window.innerWidth;
    height = window.innerHeight;
    fit(true);
  };
  window.addEventListener('resize', onResize);
  // More on the page than a moment ago (the next word's tiles, the reply in the chat, Continue in the footer).
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { if (!mem.spread.length && !fits()) fit(false); }) : null;
  ro?.observe(s);
  ro?.observe(f);
  return () => {
    live = false;
    window.removeEventListener('resize', onResize);
    ro?.disconnect();
  };
}
