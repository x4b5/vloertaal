import { KEYS } from './storageKeys';
import { CONTACT_EMAIL } from '../content/about';
import type { Access } from './access';
import { type Exercise, isRuleExercise } from './exercises';

/**
 * "Iets melden" for testers: a small flag in the lesson's header that opens a mail to
 * hoi@vloertaal.nl with the place already filled in (lesson, step, the word or sentence, help
 * language, phone, deploy). The tester only writes what they saw (and adds a screenshot).
 *
 * On by default again (the owner, 30 November 2026): while coaches test the app, every report
 * counts, and a tester should not have to find a switch first. From 31 October to 30 November it was
 * off by default: for a learner it was a fourth button in every lesson, in Dutch only, that jumps to
 * the mail app; turn the default back once learners use the app on their own. It goes off:
 *  - by opening vloertaal.nl/?test=0 (?test or ?test=1 switches it on again);
 *  - or with the switch at the bottom of Over ("Tik om uit te zetten"), remembered on this phone. In
 *    the app itself, because an app on an iPhone's home screen keeps its own storage, apart from
 *    Safari: a link opened in Safari does not reach it.
 * Questions and mistakes still reach us through Over › "Vraag of fout?" (the mail address).
 * It is a tool, not a step of the lesson: like the ✕ it is not one of the three things to tap.
 */

const KEY = KEYS.tester;

/** ?test=0 switches the flag off for this phone, ?test (or ?test=1) on again. Called once at the start. */
export function readTesterParam(search: string): void {
  const v = new URLSearchParams(search).get('test');
  if (v === null) return;
  setTesterSwitch(v !== '0');
}

/** Is the flag on on this phone? On unless switched off ('0'); on too when storage is blocked (the default). */
export function testerSwitch(): boolean {
  try {
    return localStorage.getItem(KEY) !== '0';
  } catch {
    return true;
  }
}

/** The switch under Over. False when the phone can't remember it (blocked storage). */
export function setTesterSwitch(on: boolean): boolean {
  try {
    localStorage.setItem(KEY, on ? '1' : '0');
    return testerSwitch() === on;
  } catch {
    return false;
  }
}

/**
 * Does this phone show "Iets melden"? The switch decides (on by default), for every version: the
 * sneak preview needs no code, so 'sample' says nothing about who is testing. `access` stays for
 * the callers.
 */
export function testerMode(_access?: Access | null): boolean {
  return testerSwitch();
}

/**
 * Does the first lesson with the flag explain it (a short note in Dutch, once)? For who reads
 * Dutch and came to test: a phone that switched the flag on itself (?test, or the switch under
 * Over), and the work-rules track (in Dutch). Not for a learner who reads little Dutch: a Dutch
 * sentence over their first lesson is only in the way. (Not "the sneak preview" either: since it
 * needs no code, every new learner has it.)
 */
export function explainReport(_access: Access | null | undefined, dutch: boolean): boolean {
  if (dutch) return true;
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Does a tap on the flag first say what it does (the owner, 19 December 2026, after the fresh-eyes
 * round: a wrong tap opened a mail in Dutch at once)? A short sheet in the help language, "Write an
 * email" or back to the lesson. Not for who switched the flag on themselves (?test, or the switch
 * under Over): they came to report, the mail opens at once.
 */
export function reportAsks(): boolean {
  try {
    return localStorage.getItem(KEY) !== '1';
  } catch {
    return true;
  }
}

/** What a step is about, by id (and the Dutch, so a mail is readable without the source). */
export function exerciseRef(ex: Exercise): string {
  if (isRuleExercise(ex)) return `${ex.kind} ${ex.step.id}`;
  switch (ex.kind) {
    case 'intro':
    case 'meaning':
    case 'dutch':
    case 'listen':
    case 'type':
      return `${ex.kind} ${ex.word.id} (${ex.word.nl})`;
    case 'match':
      return `${ex.kind} ${ex.words.map((w) => w.id).join(', ')}`;
    case 'build':
    case 'snap':
      return `${ex.kind} ${ex.sentence.id} (${ex.sentence.nl})`;
    case 'chat':
      return `${ex.kind} ${ex.dialogue.prompt.id} (${ex.dialogue.prompt.nl})`;
    case 'tip':
    case 'situation':
      return `${ex.kind} ${ex.tip.id}`;
    case 'saying':
      return `${ex.kind} ${ex.saying.id}`;
    case 'speak':
      return `${ex.kind} ${ex.item.id} (${ex.item.nl})`;
    case 'klank':
      return `${ex.kind} ${ex.klank}`;
  }
}

/** The phone in a few words: system and browser, from the user agent (nothing that identifies anyone). */
export function deviceLabel(ua: string): string {
  const os = /Android [\d.]+/.exec(ua)?.[0]
    ?? (/iPhone OS ([\d_]+)/.exec(ua) ? `iOS ${/iPhone OS ([\d_]+)/.exec(ua)![1].replace(/_/g, '.')}` : null)
    ?? (/Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'onbekend');
  const browser = /SamsungBrowser\/[\d.]+/.exec(ua)?.[0]
    ?? /(?:Edg|EdgA)\/\d+/.exec(ua)?.[0]
    ?? /Firefox\/\d+/.exec(ua)?.[0]
    ?? /(?:Chrome|CriOS)\/\d+/.exec(ua)?.[0]
    ?? (/Safari\//.test(ua) ? 'Safari' : 'onbekend');
  return `${os} · ${browser}`;
}

export interface ReportPlace {
  lessonId: string;
  /** The lesson's title as the tester sees it (help language) and in Dutch. */
  title: string;
  /** 0-based step and the number of steps now (with mistakes queued again). */
  step: number;
  steps: number;
  exercise: Exercise;
  /** Help-language code, or null for English only. */
  lang: string | null | undefined;
  device: string;
  build: string;
}

/** The mailto: link for one place in a lesson. Dutch: the testers write in Dutch. */
export function reportMail(p: ReportPlace): string {
  const subject = `Melding: ${p.title} (stap ${p.step + 1})`;
  const body = [
    'Wat zag je? Een schermfoto helpt.',
    '',
    '',
    '',
    '--- Laat dit staan: zo vinden we de plek ---',
    `Les: ${p.lessonId} · ${p.title}`,
    `Stap: ${p.step + 1} van ${p.steps}`,
    `Oefening: ${exerciseRef(p.exercise)}`,
    `Hulptaal: ${p.lang ?? 'en'}`,
    `Telefoon: ${p.device}`,
    `Versie: ${p.build}`,
  ].join('\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const HINT_KEY = KEYS.reportHint;

/** The first time on this phone the flag shows: say what it is for (once; then remembered). */
export function firstReportHint(): boolean {
  try {
    if (localStorage.getItem(HINT_KEY)) return false;
    localStorage.setItem(HINT_KEY, '1');
    return true;
  } catch {
    return false;
  }
}
