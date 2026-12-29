import '../tekst.css';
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

/**
 * The other way round (Xavier, 28 December 2026: "kunnen de afbeeldingen en animaties iets groter, met
 * als voorwaarde dat alles op 1 pagina blijft"): where there is room left, the drawings take it. A new
 * exercise starts at `--grow: 1` (src/fit.css says how large that is) and goes down until it fits.
 */
const GROW_STEPS = 20;
/**
 * Room kept free under an unanswered question for what comes with the answer, so the drawings do not
 * jump then: Continue (a word or a picture picked: the options themselves say what is right), or
 * Continue with the feedback label above it (a sentence, a chat, a situation; beside it on a wide screen).
 */
const ANSWER_ROOM = { go: 110, feedback: 170 };
const ONLY_GO = '.choices-pics, .speaker-word, .match-guided, .hear-pick-choices';
/** More comes under the question first ("Laat de antwoorden zien", the tiles after the sentence). */
const MORE_ROOM = 250;
/** How far each exercise has grown (per exercise its own FitMemory), and whether the footer was still empty then. */
const grown = new WeakMap<FitMemory, { step: number; empty: boolean }>();
/** Nothing to answer here: Continue comes a moment after the page, and what is measured with it counts. */
const NO_QUESTION = '.intro-card, .tip-page-read, .tip-say-page, .saying-card';

/**
 * How wide a word card's drawing may be: what moves in it goes outside its square, up to the card's
 * edge (docs/tekenstijl.md "Beweging"), so a drawing with a long way to go gets less, and one that
 * stands still nearly all of the card. `up`: how far something comes from above, as a part of the width.
 */
export function pictureRoom(card: number, out: number, up: number, moves: boolean): { width: number; up: number } {
  // (A moving drawing has "Nog een keer", 44 px, beside it.)
  return { width: Math.round(Math.min(card / (1 + 2 * out), card - (moves ? 100 : 24))), up: Math.min(0.3, up) };
}

function measurePicture(s: HTMLElement): { width: number; up: number } | null {
  const card = s.querySelector<HTMLElement>('.intro-card');
  const svg = card?.querySelector<SVGSVGElement>('svg.emoji-xl');
  const box = svg?.viewBox?.baseVal;
  const here = svg?.getScreenCTM?.()?.inverse();
  if (!card || !svg || !box?.width || !here) return null;
  let out = 0;
  let up = 0;
  for (const el of svg.querySelectorAll<SVGGElement>('[style*="--mv-dx"]')) {
    const at = (el.parentNode as SVGGraphicsElement).getScreenCTM?.();
    if (!at) continue;
    const m = here.multiply(at);
    const b = el.getBBox();
    const dx = parseFloat(el.style.getPropertyValue('--mv-dx')) || 0;
    const dy = parseFloat(el.style.getPropertyValue('--mv-dy')) || 0;
    for (const x of [b.x + dx, b.x + b.width + dx]) for (const y of [b.y + dy, b.y + b.height + dy]) {
      const px = m.a * x + m.c * y + m.e - box.x;
      const py = m.b * x + m.d * y + m.f - box.y;
      out = Math.max(out, -px / box.width, px / box.width - 1);
      up = Math.max(up, -py / box.width);
    }
  }
  return pictureRoom(card.clientWidth, out, up, Boolean(svg.querySelector('[class*="mv-"]')));
}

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
  const footEmpty = () => f.classList.contains('foot-empty');
  const setGrow = (n: number) => {
    grown.set(mem, { step: n, empty: footEmpty() });
    if (n) { p.dataset.grow = ''; p.style.setProperty('--grow', String(n / GROW_STEPS)); }
    else { delete p.dataset.grow; p.style.removeProperty('--grow'); }
  };
  /** The exercise, and the footer under it, within the height the player always has. */
  const fits = (keep = 0) => {
    const room = parseFloat(getComputedStyle(p).minHeight) || window.innerHeight;
    const box = s.getBoundingClientRect();
    const body = s.parentElement!;
    const pad = getComputedStyle(body);
    // (A wide screen has a little padding under the exercise, a phone none.)
    const end = box.bottom - p.getBoundingClientRect().top + (parseFloat(pad.paddingBottom) || 0);
    if (keep) {
      // On a wide screen the exercise stands in the middle: the room above it counts too.
      const above = box.top - body.getBoundingClientRect().top - (parseFloat(pad.paddingTop) || 0);
      keep = Math.max(0, keep - Math.max(0, above));
    }
    const margin = parseFloat(getComputedStyle(f).marginTop) || 0;
    return end + margin + f.offsetHeight + keep <= room + 1;
  };
  /** What an unanswered question still needs under it. */
  const stillToCome = () => {
    if (checked || !footEmpty()) return 0;
    const onlyGo = window.innerWidth >= 760 || s.querySelector(`${ONLY_GO}, ${NO_QUESTION}`);
    return (onlyGo ? ANSWER_ROOM.go : ANSWER_ROOM.feedback) + (s.querySelector('.situation-show') ? MORE_ROOM : 0);
  };
  /** Continue came under a page without a question: measure it again, from the largest. */
  const goCame = () => Boolean(grown.get(mem)?.empty) && !footEmpty() && Boolean(s.querySelector(NO_QUESTION));
  const fit = (fromFull: boolean) => {
    // Something the learner opened (the ⓘ, a source) is longer on purpose: leave the page as it is.
    if (s.querySelector('details[open]')) return;
    const last = grown.get(mem);
    const fresh = fromFull || !last || goCame();
    const was = fresh ? 0 : mem.level;
    showOnly(mem.spread.flat(), mem.spread.flat());
    mem.spread = [];
    delete p.dataset.paged;
    // Within one exercise only smaller, so nothing goes up and down while it is being done.
    let n = was;
    // The drawings first: as large as there is room for, and within one exercise only smaller too.
    let g = n ? 0 : fresh ? GROW_STEPS : last.step;
    const keep = fresh ? stillToCome() : 0;
    setLevel(n);
    if (fresh) {
      // On a phone "Meer tijd" stands beside the question, which gets the rest of the line.
      const time = s.querySelector<HTMLElement>('.intro-time-btn');
      if (time) p.style.setProperty('--time-w', `${time.offsetWidth}px`);
      const pic = measurePicture(s);
      if (pic) { p.style.setProperty('--pic-max', `${pic.width}px`); p.style.setProperty('--pic-up', String(pic.up)); }
    }
    setGrow(g);
    while (g > 0 && !fits(keep)) setGrow(--g);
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
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { if (!mem.spread.length && (goCame() || !fits())) fit(false); }) : null;
  ro?.observe(s);
  ro?.observe(f);
  return () => {
    live = false;
    // The next exercise measures its own (useFitText.ts) before this comes back.
    delete p.dataset.grow;
    for (const v of ['--grow', '--pic-max', '--pic-up', '--time-w']) p.style.removeProperty(v);
    window.removeEventListener('resize', onResize);
    ro?.disconnect();
  };
}
