import { dutchUi } from './track';
import type { HelpLanguage } from '../i18n/types';
import type { Exercise } from './exercises';
import { wordTimeFactor } from './wordTime';

/**
 * Continue comes a little later on a card that asks to say something out loud (the owner,
 * 17 November 2026): the learner first sees "Zeg het hardop" (src/lib/sayAloud.ts), is then more
 * inclined to say it, and only after that is Continue there. A soft nudge, never a lock:
 *  - Continue waits until "Zeg het hardop" is done: the bar under the line that gives the time to
 *    say it (turnMs, 1.6 to 6 s) is full (the owner, 14 December 2026: "pas vullen als zeg het
 *    hardop klaar is") and the voice has said the word again (Xavier, 23 December 2026: a quick
 *    tap cut that second time off). Then it fills in GO_DELAY_MS (half a second: "heel snel") and
 *    can be tapped;
 *  - at the latest GO_HOLD_MAX_MS after the card came, so nobody is ever stuck (a sound that never
 *    ends, no "Zeg het hardop" at all);
 *  - only the first time a card comes by: a repeat, or going back to it, has Continue at once;
 *  - only on a card that really shows the line (goHoldId): the Dutch course has none on its word cards.
 * On a new word's card the button is out of sight while it waits, and there at once, whole, when the
 * word was said the second time (Xavier, 29 December 2026: the filling bar added nothing there).
 * On the other cards it is there while it waits: grey and not tappable, then filling like a progress
 * bar (src/components/GoFill.tsx). Its place is kept: nothing moves.
 */
// 23 November 2026: 1500 -> 800 ms after the line, at most 3 s. 14 December 2026 (the owner): only
// once "Zeg het hardop" is done, then quickly: 500 ms after its bar is full. 23 December 2026: after the voice's second time too (sayAloud.ts echoOver).
export const GO_DELAY_MS = 500;
/** A new word's card: no bar that fills, so Continue comes at once (Xavier, 29 December 2026). */
const isWord = (id: string | undefined): boolean => id?.startsWith('intro:') ?? false;
/**
 * The longest wait: the line shows by itself after a sound that never ends (SAY_FALLBACK_MS, 8 s),
 * and its bar takes at most 6 s (turnMs): Continue is there by then in any case, also when the
 * voice's second time is still to come.
 */
export const GO_HOLD_MAX_MS = 15_000;

/**
 * The longest wait of one card: on a word card longer with "Veel tijd" or "Meer tijd" (src/lib/wordTime.ts
 * stretches its waits, the bar up to twice 6 s), never shorter than GO_HOLD_MAX_MS.
 */
export function goHoldMaxMs(id: string | undefined, factor = wordTimeFactor()): number {
  return isWord(id) ? Math.round(GO_HOLD_MAX_MS * Math.max(1, factor)) : GO_HOLD_MAX_MS;
}

/** The cards whose Continue came once: they are not held again (a repeat, or going back). */
const opened = new Set<string>();

/** Is this card new, so its Continue is held back? */
export function shouldHoldGo(id: string): boolean {
  return !opened.has(id);
}

/** Forget which cards were held (tests; a new lesson session starts the app again anyway). */
export function forgetGoHolds(): void {
  opened.clear();
}

export interface GoHold {
  /** "Zeg het hardop" is done (its bar is full): Continue comes GO_DELAY_MS later, on a new word's card at once (at the first call only). */
  done: () => void;
  /** The card is left: nothing opens, and it counts as not seen yet. */
  stop: () => void;
}

/**
 * Starts holding the Continue of the card `id`. `onOpen` is told once, when Continue may show.
 */
export function startGoHold(id: string, onOpen: () => void): GoHold {
  let over = false;
  let afterLine: ReturnType<typeof setTimeout> | undefined;
  const clear = () => {
    clearTimeout(longest);
    clearTimeout(afterLine);
  };
  const open = () => {
    if (over) return;
    over = true;
    clear();
    opened.add(id);
    onOpen();
  };
  const longest = setTimeout(open, goHoldMaxMs(id));
  return {
    done: () => {
      if (over || afterLine !== undefined) return;
      afterLine = setTimeout(open, isWord(id) ? 0 : GO_DELAY_MS);
    },
    stop: () => {
      over = true;
      clear();
    },
  };
}

/**
 * The id of a card whose Continue is held, or undefined when it is not: exactly the cards that show
 * "Zeg het hardop" (a new word, the "Zeg het zo" page of a tip, "Zo zeg je het"). Mirrors their own
 * conditions; tests/goHold.test.ts renders the cards to keep the two together.
 */
export function goHoldId(ex: Exercise, lang?: HelpLanguage): string | undefined {
  switch (ex.kind) {
    case 'intro': return dutchUi(lang) ? undefined : `intro:${ex.word.id}`;
    case 'tip': return ex.part === 'say' && !dutchUi(lang) ? `tip:${ex.tip.id}` : undefined;
    case 'model': return `model:${ex.step.id}`;
    default: return undefined;
  }
}

/** Marks "the Continue of card `key` (a place in the lesson) holding `id` has opened". */
export function goOpenedKey(key: string, id: string): string {
  return `${key}|${id}`;
}

/** Is the Continue of this card held back right now? `opened`: the goOpenedKey of the last card that opened. */
export function goHeld(id: string | undefined, key: string, opened: string): boolean {
  return id !== undefined && opened !== goOpenedKey(key, id) && shouldHoldGo(id);
}

/**
 * The class of the footer button while held: `btn-filling` (grey, then filling up: src/components/GoFill.tsx), on a
 * new word's card with `btn-waiting` (out of sight, no bar); `btn-filled` once this card's fill is done (its
 * normal self, without the fade-in of a new Continue playing again); else none.
 */
export function goClass(id: string | undefined, key: string, opened: string): '' | 'btn-filling btn-waiting' | 'btn-filling' | 'btn-filled' {
  if (id === undefined) return '';
  if (goHeld(id, key, opened)) return isWord(id) ? 'btn-filling btn-waiting' : 'btn-filling';
  return opened === goOpenedKey(key, id) ? 'btn-filled' : '';
}
