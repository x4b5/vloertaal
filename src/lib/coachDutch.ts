import { registerCoachDutch } from '../i18n';
import type { UiKey } from '../i18n/types';
import { KEYS } from './storageKeys';

/**
 * The "NL" button in a lesson, for the coach who sits next to the learner (asked by language
 * volunteers, November 2026): the learner reads their own language, the coach cannot. Switched
 * on, the Dutch of the app's own texts (questions, instructions, buttons) shows in a line under
 * the help line, so both read along. Off by default; remembered on this phone only.
 *
 * The Dutch is the work-rules track's (src/i18n/nl.ts): every screen text is there already. It is
 * a file of its own, fetched the first time the button is on (loadCoachDutch). One mechanism for
 * every screen: Bi adds a `bi-nl` line once the texts are here, and styles.css shows it while
 * <html> has the class `nl-on`. The tips ("Zo werkt het hier", the situation, its answers and
 * the why) have their Dutch in src/i18n/coach, loaded along: the tips of the first topics so far.
 */
const KEY = KEYS.coachNl;
export const NL_ON_CLASS = 'nl-on';

/**
 * Texts that say something else in the work-rules track than in the Dutch course ("{n} regels
 * geleerd", not words): the keys src/i18n/nl.ts marks `// regels` (tests/coachDutch.test.ts keeps
 * the two the same). They get no Dutch line: a wrong one is worse than none.
 */
export const RULES_ONLY: ReadonlySet<UiKey> = new Set<UiKey>([
  'appTagline', 'englishOnly', 'newWords', 'wordsLearnedN', 'phrasebook', 'phrasebookHint', 'helpLanguage',
  'voice', 'voiceNone', 'cultureTips', 'cultureTipsHint', 'reviewTodayN', 'quietHint', 'tomorrowN',
  'firstWordsTomorrow', 'wordsStrongerN', 'tagTip', 'wordsUnit', 'wordsUnitOne', 'wordsLearnedOne',
  'tomorrowOne', 'wordsStrongerOne', 'wordsPractised', 'gateWho', 'bramDueN', 'bramDueOne', 'bramPerfect',
  'bramHard', 'bramIntro', 'reviewWaiting', 'resetKeeps',
]);

/** The choice for this visit when the device can't store it (private mode). */
let memory = false;

export function wantsCoachDutch(): boolean {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return memory;
  }
}

export function setWantsCoachDutch(on: boolean): void {
  memory = on;
  try {
    if (on) localStorage.setItem(KEY, '1');
    else localStorage.removeItem(KEY);
  } catch {
    // Private mode: the choice holds for this visit only.
  }
}

/** The Dutch line shows: the button is on, and the screens are not Dutch already (the work-rules track). */
export function coachDutchShown(langCode: string | null | undefined, on: boolean): boolean {
  return on && langCode !== 'nl';
}

/** Sets or clears `nl-on` on <html> for this help language and the stored choice. */
export function applyCoachDutch(langCode: string | null | undefined, on = wantsCoachDutch()): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle(NL_ON_CLASS, coachDutchShown(langCode, on));
}

let loading: Promise<void> | null = null;

/**
 * Fetches the Dutch screen texts and the tips' Dutch (once; again after a failure, e.g. offline) and puts them in
 * place. The caller renders again when it resolves: only then do the screens have a Dutch line.
 */
export function loadCoachDutch(): Promise<void> {
  // The tips' file not coming does not hold the screen texts back: they show without the tips.
  const tips = import('../i18n/coach').then((m) => m.default, () => ({}));
  loading ??= Promise.all([import('../i18n/nl'), tips])
    .then(([screens, tipTexts]) => registerCoachDutch(screens.default, RULES_ONLY, tipTexts))
    .catch((err: unknown) => {
      loading = null;
      throw err;
    });
  return loading;
}
