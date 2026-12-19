import type { UiCode } from '../i18n/types';
import type { Progress } from './progress';

/**
 * "Voorlezen", the read-aloud mode (the didactics review of 5 December 2026, improvement 1; the UX
 * review, finding 1): for a learner who does not read easily in their own language (Alfa A/B in
 * the Raamwerk Alfabetisering NT2). Asked once in the first run ("Lees je makkelijk in je eigen
 * taal?", src/components/ReadEasy.tsx; "nee" turns it on) and changeable in Settings › Lessen.
 * In the mode:
 *  - the help-language texts of a lesson get a listen button (HelpSay: its recording in
 *    public/audio-help, else the phone's voice): the meaning on a word card, the question of an
 *    exercise, the options of "Wat betekent dit?" and the meanings in a chat;
 *  - the question is said by itself the first time a kind of exercise comes in a lesson;
 *  - the lesson asks fewer things to read (src/lib/exercises.ts buildLesson `readAloud`): picture
 *    cards before text cards, and typing what you hear later in the course (READ_ALOUD_TYPE_FROM).
 * Off by default; a learner from before it keeps the app as it was.
 */
export const readAloudOn = (p: Pick<Progress, 'readAloud'>): boolean => p.readAloud === true;

/**
 * The mode as it is now, for the screens outside a lesson (the UX round, 19 December 2026: "Lees
 * het me voor" stopped at the lesson's door). App sets it on every render, before its screens
 * render (like the quiet mode, src/lib/audio.ts setQuietAudio), so no screen needs the progress
 * passed down for it. Off until App says otherwise.
 */
let modeNow = false;
export const setReadAloudNow = (on: boolean): void => { modeNow = on; };
export const readAloudNow = (): boolean => modeNow;

/**
 * The first run asks the question for a help language only: not for English only (null), and not
 * in the work-rules track ('nl', all Dutch, every text with its own Dutch speaker). And only when
 * the help language can be heard on this phone (`heard`: its recordings, or the phone's own voice
 * for it, src/lib/helpHeard.ts): "Nee, lees het me voor" must not promise what the phone cannot do
 * (the owner, 19 December 2026, C8b of the fresh-eyes round: few phones have a voice for Tigrinya,
 * Somali or Dari, and there are no recordings yet). Without a voice, Settings › Lessen still has
 * "Voorlezen" (its pictures first and less to read work without a voice too).
 */
export const asksReading = (helpLang: UiCode | null | undefined, heard: (code: UiCode) => boolean = () => true): boolean =>
  helpLang != null && helpLang !== 'nl' && heard(helpLang);

/**
 * In the mode, typing what you hear ("Schrijf wat je hoort", dictation with letters) starts at this
 * unit (0-based) of the learner's path instead of PROGRESSION.type: before it, the word is heard
 * and picked from written cards (the type exercise's `pick`). 15 (was 14) since "Basis" came in as
 * the third topic (5 December 2026), as the steps of PROGRESSION: every later topic keeps its step.
 */
export const READ_ALOUD_TYPE_FROM = 15;
