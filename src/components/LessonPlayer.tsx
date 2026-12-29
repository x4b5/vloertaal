import { ShowHow } from './ShowHow';
import { BreatherCard, BreatherChoices } from './Breather';
import { breatherIn } from '../lib/breather';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { goKnown, markGoKnown } from '../lib/goKnown';
import { stillMotion } from '../lib/calm';
import { BeNote } from './BeNote';
import { lessonNlOnly } from '../content/taalBe';
import { borderLesson } from '../content/country';
import type { Lesson, Sentence, Word } from '../content/types';
import type { SectorChoice } from '../content/sectors';
import { gloss, joinUi, said, saidLang, ui, withoutN, type Bilingual } from '../i18n';
import type { Gender, HelpLanguage, UiKey } from '../i18n/types';
import { autoSpeak, endLessonPace, hasClip, onSoundNeedsInternet, playSounds, sounds, speak, startLessonPace, stopSpeech, surelySilent } from '../lib/audio';
import { playing, pointsFor } from '../lib/play';
import { getSpeakSpeed, resetSpeakSpeed } from '../lib/speakSpeed';
import { GO_DELAY_MS, goClass, goHeld, goHoldId, goHoldMaxMs, goOpenedKey, shouldHoldGo, startGoHold, type GoHold } from '../lib/goHold';
import { GoFill } from './GoFill';
import { readMs } from '../lib/wordTime';
import { realPaceReplay } from '../lib/tempo';
import { unitOfLesson } from '../content/courses';
import { prepareLessonSound } from '../lib/lessonClips';
import { heardVoice, lessonLines } from './lessonLines';

/**
 * Nothing on this phone can say what this step needs heard, as far as is known: no recording and
 * no Dutch phone voice, or offline a recording that is not on the phone (surelySilent: no index
 * yet counts as heard). In the voice the step is heard in (a sentence built by ear: its speaker's).
 */
export const cantBeHeard = (e: Exercise) => unheard(e, (text) => !surelySilent(text, heardVoice(e)));
import { useVoices } from './useVoices';
import { tileDiff } from '../lib/answers';
import { breakable } from '../lib/dutch';
import { buildLesson, comesBack, forRetry, isGraded, isReadPage, isRuleExercise, needsAudio, readBackAt, unheard, warmUpLength, wordsInSentence, type Exercise, type RuleKind } from '../lib/exercises';
import { ChromeBack } from './ChromeBack';
import { useFitScreen } from './useFitScreen';
import { feedbackMeaningKey, feedbackTitle } from '../lib/feedbackTitle';
import { offerSkipSound } from '../lib/skipSound';
import { deviceLabel, firstReportHint, reportAsks, reportMail } from '../lib/report';
import { dutchUi } from '../lib/track';
import { CoachNl } from './CoachNl';
import { sayingQuestion } from '../content/sayings';
import { chatWhy, cutDutch } from '../lib/tips';
import { barParts, nextMisses, nextRun, runStampFor } from '../lib/lessonRun';
import { type WarmBoxes, warmUpLesson } from '../lib/warmup';
import { clearSave, loadSave, makeSave, restoreSave, writeSave } from '../lib/resume';
import { learnerCharacter, learnerVoice, voiceFor } from '../lib/voices';
import { nonLatinHelp, pickInsteadOfTyping, typeAsPick, writingInput } from '../lib/writing';
import { castFor, colleaguesOf, sentenceCast, snapColleague, tipCast, type CharacterId } from './Characters';
import { Bi, CoachLine, HelpText } from './Bi';
import { PlayName } from './SpeakButton';
import { NlPair } from './NlPair';
import { HelpSay, SayToggle } from './HelpSay';
import { FlameIcon } from './StreakArt';
import {
  BlocksIcon, BubblesIcon, BulbIcon, CheckIcon, ChevronDownIcon, ChevronIcon, CloseIcon, EarIcon, FlagIcon, KeyboardIcon, ListIcon, PairIcon,
  PictureIcon, AskIcon, CalcIcon, NoInternetIcon, QuestionIcon, SignpostIcon, SparkleIcon, SpeakerIcon, SpeakerOffIcon, StopIcon, MouthIcon,
} from './Icons';
import { CardStep, cardTag, ModelLine, PayslipStep, RuleCard, RuleFeedbackBody, ruleAnnouncement, ruleVerdict, SceneCard, TrueFalse, WhatDo, WhoAsk } from './RuleSteps';
import { MicIcon, SpeakExercise } from './Speaking';
import { isWord, resetMicForLesson, speakingOn, speakSkipped } from '../lib/speaking';
import { releaseMic } from '../lib/micStream';
import { listenOn } from '../lib/listen';
import { speakCardId } from '../lib/spaced';
import type { BraveLine, SpeakEvent } from '../lib/chorus';
import {
  type Answer,
  BuildExercise,
  ChatExercise,
  DutchExercise,
  IntroCard,
  ListenExercise,
  MatchExercise,
  MeaningExercise,
  TypeExercise,
  SituationExercise,
  SnapExercise,
  TipCard,
  SayingCard,
  ComesBack,
  READ_ALOUD_OFF,
  ReadAloudMode,
} from './Exercises';
import { KlankStep } from './KlankStep';

export interface LessonResult {
  accuracy: number;
  review: boolean;
  /** Graded exercises answered right the first time, out of all graded exercises. */
  right: number;
  total: number;
  /** Per word asked on its own (meaning, picture, listen, type): right every first time? */
  words: Record<string, boolean>;
  /** Listening exercises left out ("I can't listen now", or sound switched off midway): not in
   *  `total`, and the result says so ("2 skipped, not counted"). */
  skipped?: number;
  /** The cards answered right with an answer the learner made (a word written, a sentence built,
   *  a sentence said), for today's review (lib/spaced.ts applyReview). Left out when this learner
   *  could not make one (another script without writing, or without sound): the old rule then. */
  made?: string[];
  /** Words typed "almost" right (a typo, the article): they stay in their box (lib/spaced.ts applyReview). */
  almost?: string[];
  /** Words wrong only in writing (a dictation written wrong, every other question on them right):
   *  from box 3 on they go one box down, not back to box 1 (lib/spaced.ts wrongCard). */
  written?: string[];
  /** The cards of the warm-up (src/lib/warmup.ts): their answers in `words` move as in today's review. */
  warm?: string[];
  /** "Spelmodus" (src/lib/play.ts): the points of this lesson. Only in the game mode. */
  points?: number;
}

function solution(ex: Exercise): { text: string; nl: boolean } {
  switch (ex.kind) {
    case 'meaning':
      return { text: ex.word.en, nl: false };
    case 'build':
      return { text: ex.sentence.nl, nl: true };
    case 'chat':
      return { text: ex.reverse ? ex.dialogue.prompt.nl : ex.dialogue.reply.nl, nl: true };
    case 'match':
    case 'tip':
    case 'saying':
    case 'speak':
    case 'klank':
      return { text: '', nl: false };
    case 'situation':
      return { text: ex.tip.options.find((o) => o.best)!.en, nl: false };
    // A rules step: the feedback label shows the best answer and the why (RuleFeedbackBody);
    // nothing is said by itself after the answer.
    case 'scene':
    case 'rule':
    case 'truefalse':
    case 'whatdo':
    case 'whoask':
    case 'model':
    case 'payslip':
    case 'card':
      return { text: '', nl: false };
    // "Snap je het?" says its sentence slowly itself, after a wrong meaning (SnapExercise).
    case 'snap':
      return { text: '', nl: false };
    default:
      return { text: ex.word.nl, nl: true };
  }
}

/** Who says the answer: in a chat the right reply is "your" line (Amina, or Bram for a man);
 *  a built sentence belongs to its speaker; a tip or situation to its colleague; single words to Bram. */
function answerVoice(ex: Exercise, gender?: Gender): CharacterId {
  // A reversed chat's answer is the colleague's question (their voice).
  return ex.kind === 'chat' && ex.reverse ? castFor(ex.dialogue.prompt.id, colleaguesOf(gender))
    : ex.kind === 'chat' ? learnerCharacter(gender)
    : ex.kind === 'build' ? sentenceCast(ex.sentence)
    : ex.kind === 'situation' || ex.kind === 'tip' ? tipCast(ex.tip, gender)
    : ex.kind === 'saying' ? tipCast(sayingQuestion(ex.saying), gender)
    : 'bram';
}


/**
 * The kraft tag above each exercise: a fixed pictogram per kind of exercise, a short Dutch
 * label, and the same word in the help language (English without one). The steps of the
 * work-rules track have a Dutch label only (the track reads in Dutch: no `key`).
 */
type TagIcon = (p: { size?: number }) => React.ReactElement;
const RULE_TAG: Record<RuleKind, { nl: string; Icon: TagIcon }> = {
  scene: { nl: 'Verhaal', Icon: PictureIcon },
  rule: { nl: 'Regel', Icon: BulbIcon },
  truefalse: { nl: 'Waar of niet waar?', Icon: QuestionIcon },
  // Not "Wat doe je?": many situations are about someone else ("Wat kan Kevin het beste doen?"),
  // and a "je" above them switches person (docs/taal-a2.md, regel 5).
  whatdo: { nl: 'Wat is het beste?', Icon: SignpostIcon },
  whoask: { nl: 'Wie vraag je het?', Icon: AskIcon },
  model: { nl: 'Zo zeg je het', Icon: BubblesIcon },
  payslip: { nl: 'Je loonstrook', Icon: ListIcon },
  // "Reken het uit", or "Lees het kaartje" for a card without a sum (KindTag's `label`).
  card: { nl: 'Reken het uit', Icon: CalcIcon },
};
const KIND_TAG: Record<Exclude<Exercise['kind'], RuleKind>, { nl: string; key: UiKey; Icon: TagIcon }> = {
  intro: { nl: 'Nieuw woord', key: 'newWord', Icon: SparkleIcon },
  meaning: { nl: 'Betekenis', key: 'tagMeaning', Icon: AskIcon },
  dutch: { nl: 'Kies', key: 'tagPick', Icon: PictureIcon },
  listen: { nl: 'Luisteren', key: 'tagListen', Icon: EarIcon },
  type: { nl: 'Typen', key: 'tagType', Icon: KeyboardIcon },
  match: { nl: 'Paren', key: 'tagMatch', Icon: PairIcon },
  build: { nl: 'Zin', key: 'tagBuild', Icon: BlocksIcon },
  chat: { nl: 'Gesprek', key: 'tagChat', Icon: BubblesIcon },
  tip: { nl: 'Tip', key: 'tagTip', Icon: BulbIcon },
  saying: { nl: 'Gezegde', key: 'tagSaying', Icon: BubblesIcon },
  situation: { nl: 'Situatie', key: 'tagSituation', Icon: SignpostIcon },
  speak: { nl: 'Spreken', key: 'tagSpeak', Icon: MicIcon },
  klank: { nl: 'Klank', key: 'tagSound', Icon: MouthIcon },
  // (Never shown: "Snap je het?" does not come back in the retry round, where the tag shows.)
  snap: { nl: 'Luisteren', key: 'tagListen', Icon: EarIcon },
};

function KindTag({ kind, lang, nlLabel }: { kind: Exercise['kind']; lang?: HelpLanguage; nlLabel?: string }) {
  if (kind in RULE_TAG || dutchUi(lang)) {
    // Dutch only: a rules step, or the work-rules track's own Dutch label for the kind.
    const rule = RULE_TAG[kind as RuleKind];
    const { nl, Icon } = rule ?? KIND_TAG[kind as Exclude<Exercise['kind'], RuleKind>];
    const label = rule ? nlLabel ?? nl : ui(KIND_TAG[kind as Exclude<Exercise['kind'], RuleKind>].key, lang).help ?? nl;
    return (
      <span className="tag tag-kind">
        <span className="tag-icon" aria-hidden><Icon size={20} /></span>
        <span className="tag-nl" lang="nl">{label}</span>
      </span>
    );
  }
  const { nl, key, Icon } = KIND_TAG[kind as Exclude<Exercise['kind'], RuleKind>];
  const word = ui(key, lang);
  const same = !word.help && word.en.toLowerCase() === nl.toLowerCase();
  return (
    <span className="tag tag-kind">
      <span className="tag-icon" aria-hidden><Icon size={20} /></span>
      <span className="tag-nl" lang="nl">{nl}</span>
      {!same && (word.help && lang
        ? <HelpText className="tag-help" text={word.help} lang={lang} />
        : <span className="tag-help" lang="en">{word.en}</span>)}
    </span>
  );
}

/** The retry phase: "Herhalen · nog N" with the help language large (like the kind tag). */
function RepeatTag({ left, lang }: { left: number; lang?: HelpLanguage }) {
  const word = ui('tagRepeat', lang);
  // The work-rules track: one Dutch label, no second line.
  if (dutchUi(lang)) {
    return (
      <span className="tag tag-kind tag-repeat">
        <span className="tag-nl" lang="nl">Herhalen</span>
        <span className="tag-count" lang="nl">· {left}</span>
      </span>
    );
  }
  return (
    <span className="tag tag-kind tag-repeat">
      <span className="tag-nl" lang="nl">Herhalen</span>
      {word.help && lang ? <HelpText className="tag-help" text={word.help} lang={lang} /> : <span className="tag-help" lang="en">{word.en}</span>}
      <span className="tag-count" lang="nl">· {left}</span>
    </span>
  );
}

/** The answer as a pair for the feedback label: Dutch = meaning (English + help language). */
function answerPair(ex: Exercise, lang?: HelpLanguage): { nl?: string; meaning: Bilingual } | null {
  switch (ex.kind) {
    case 'meaning':
    case 'dutch':
    case 'listen':
    case 'type':
    case 'intro':
      return { nl: ex.word.nl, meaning: gloss(ex.word.id, ex.word.en, lang) };
    case 'build':
      return { nl: ex.sentence.nl, meaning: gloss(ex.sentence.id, ex.sentence.en, lang) };
    case 'chat': {
      const line = ex.reverse ? ex.dialogue.prompt : ex.dialogue.reply;
      return { nl: line.nl, meaning: gloss(line.id, line.en, lang) };
    }
    case 'situation': {
      const best = ex.tip.options.find((o) => o.best)!;
      return { meaning: gloss(best.id, best.en, lang) };
    }
    case 'snap':
      return { nl: ex.sentence.nl, meaning: gloss(ex.sentence.id, ex.sentence.en, lang) };
    default:
      return null;
  }
}

/** A piece of the status region's announcement, in its own language (a screen reader switches voice). */
export interface LivePart { text: string; lang: string; dir?: 'ltr' | 'rtl' }

/**
 * What the status region says after Check: the outcome, then the right answer. Right: "Goed zo!
 * Correct. <answer>". Wrong: "Het goede antwoord is: <answer>" (the title is the lead). Each piece
 * keeps its language, so the Dutch is read with a Dutch voice and the help language with its own
 * (one plain string in the page's lang="nl" read "kamizelka odblaskowa" with a Dutch voice).
 */
export function announcement(e: Exercise, correct: boolean, lang?: HelpLanguage, almost?: boolean, given?: string): LivePart[] {
  const rv = isRuleExercise(e) ? ruleVerdict(e, correct, given) : null;
  if (rv) return [{ text: ruleAnnouncement(rv), lang: 'nl' }];
  const inOwn = (b: Bilingual): LivePart => ({ text: said(b), lang: saidLang(b), dir: b.help && b.lang ? b.lang.dir : undefined });
  const parts: LivePart[] = [{ text: feedbackTitle(correct, e.kind, almost), lang: 'nl' }];
  if (correct) {
    const outcome = inOwn(ui(feedbackMeaningKey(correct, almost, e.kind), lang));
    parts.push({ ...outcome, text: /[.!?。።؟]$/.test(outcome.text) ? outcome.text : `${outcome.text}.` });
  }
  // Help-language users hear their language, not the English that is hidden on screen.
  const p = answerPair(e, lang);
  if (p?.nl) parts.push({ text: `${p.nl} =`, lang: 'nl', dir: 'ltr' });
  if (p) parts.push(inOwn(p.meaning));
  return parts.filter((x) => x.text);
}

/** The status region's content: each piece in its own language, a space between. */
export function LiveParts({ parts }: { parts: readonly LivePart[] }) {
  return <>{parts.map((x, i) => <span key={i} lang={x.lang} dir={x.dir}>{i ? ' ' : ''}{x.text}</span>)}</>;
}

/** Reduced motion: no smooth scrolling, no movement (see "Reduced motion" in styles.css). */
/** How long the note after a sound change stays (two languages, read slowly). */
export const SOUND_NOTE_MS = 9000;

function reducedMotion(): boolean {
  return stillMotion();
}

/**
 * A run of 3, 5 or 8: a small label over the progress bar for 1.5 s (fades and slides in 6 px,
 * stays, fades out): a still flame, the number and "in a row" in the help language (English
 * without one). It lives in the lesson header, so it is in view whatever the exercise below does
 * and never covers it.
 */
function RunLabel({ n, lang }: { n: number; lang?: HelpLanguage }) {
  const text = withoutN(ui('inARow', lang));
  return (
    <span className="run-label" aria-hidden>
      <span className="run-label-tape" />
      <FlameIcon lit size={20} />
      <b className="run-label-n">{n}</b>
      {text.help && lang ? <HelpText className="run-label-text" text={text.help} lang={lang} /> : <span className="run-label-text" lang="en">{text.en}</span>}
    </span>
  );
}

/** The square block at the end of the main button: a check before answering, an arrow after. */
function ButtonBlock({ icon }: { icon: 'check' | 'next' | 'listen' }) {
  return (
    <span className="btn-block" aria-hidden>
      {icon === 'check' ? <CheckIcon size={26} /> : icon === 'listen' ? <SpeakerIcon size={26} /> : <ChevronIcon size={26} />}
    </span>
  );
}

/** The words asked in these steps, each once, in the order they came. */
function wordsOf(steps: readonly Exercise[]): Word[] {
  const words = steps.flatMap((e) => (e.kind === 'meaning' || e.kind === 'dutch' || e.kind === 'listen' || e.kind === 'type' ? [e.word] : []));
  return words.filter((w, i) => words.findIndex((x) => x.id === w.id) === i);
}

type PlayerProps = Parameters<typeof LessonRun>[0];

/** A line on where the verb stands, under a sentence: the rule in Dutch and in the help language, with its listen button. */
function VerbLine({ nl, text, lang }: { nl: string; text: Bilingual; lang?: HelpLanguage }) {
  return (
    <p className="feedback-verb">
      <NlPair nlFirst nl={nl} nlClass="feedback-verb-nl" text={text} />
      <HelpSay text={text.help} en={text.en} lang={lang} cut={cutDutch({ words: ['heb', 'ben', 'gaan', 'komen', 'beginnen'] })} />
    </p>
  );
}

/**
 * The why on the feedback label (a situation; a chat after a wrong pick): the help language large,
 * the English small. It is the longest help-language text after the answer (about rights and
 * manners), so it can be heard in the help language too, as the situation above it (HelpSay; the
 * UX evaluation, 4 November 2026), in English too for who chose no help language (the owner, 23
 * December 2026): hidden when there is no recording and no phone voice for it.
 */
export function WhyLine({ why, lang, rtl }: { why: Bilingual; lang?: HelpLanguage; rtl: boolean }) {
  return (
    <div className="help-say-row feedback-why-row">
      <div className="feedback-meaning feedback-why">
        <span className={`bi-en ${why.help && why.lang ? 'en-support' : ''}`} lang="en" dir={rtl ? 'ltr' : undefined}>{why.en}</span>
        {why.help && why.lang && <HelpText text={why.help} lang={why.lang} />}
        {/* The coach's Dutch line (the "NL" button in a lesson). */}
        {why.lang?.code !== 'nl' && <CoachLine nl={why.nl} />}
      </div>
      <HelpSay text={why.help} en={why.en} lang={lang} cut={cutDutch()} />
    </div>
  );
}

/**
 * The lesson. "Start again" for a lesson stopped halfway is on the home (it clears the saved
 * place before the lesson opens); the pause sheet is always Keep going / sound / Stop.
 */
/** "Spelmodus": the hit stop, how long everything holds still on a right answer before the juice plays. */
export const HIT_STOP_MS = 110;

/** "Spelmodus": the angles of the stars that burst from the points counter. */
const BURST = [0, 45, 90, 135, 180, 225, 270, 315];

/** "Spelmodus": a short buzz of the phone with an answer (where the phone can; never in the calm screen). */
function buzz(pattern: number | number[]): void {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(pattern);
  } catch {
    // No vibration: the screen and the sound say it.
  }
}

export function LessonPlayer(props: PlayerProps) {
  return <LessonRun {...props} />;
}

function LessonRun({ lesson, review, lang, onQuit, onFinish, exercises, repeats, startAt = 0, backSignal = 0, quiet = false, onQuiet, resumable = false, fresh = false, sector, sayings, report = false, reportHint: explain = false, fast = false, easy = false, check: isCheck = false, speakTogether, speakBrave, onSpeak, readAloud = false, breather: mayRest = false, warm }: {
  lesson: Lesson;
  review: boolean;
  /** Fixed exercise list (used by the screenshot harness); normally built from the lesson. */
  exercises?: Exercise[];
  /** Mistakes already queued to come back (screenshot harness, to show the retry phase). */
  repeats?: Exercise[];
  startAt?: number;
  lang?: HelpLanguage;
  /** Stop (the pause sheet): where the lesson was, step `step` (0-based) of `steps`, for the count. */
  onQuit: (at: { step: number; steps: number }) => void;
  /** Goes up by one each time the system Back button is pressed during the lesson. */
  backSignal?: number;
  onFinish: (r: LessonResult) => void;
  /** "Without sound" (a saved setting): no listening, speaking or writing exercises, nothing
   *  plays by itself. */
  quiet?: boolean;
  /** Switches "Without sound" on or off for good (the pause sheet). */
  onQuiet?: (quiet: boolean) => void;
  /**
   * Keep this lesson's place on the device (src/lib/resume.ts): saved after every answer and when
   * the app is hidden, picked up again on the next start, cleared when the lesson is finished.
   */
  resumable?: boolean;
  /**
   * "Start again": the lesson starts from the top, but the saved place is kept until the first
   * answer (a mis-tap on "Start again" followed by Stop loses nothing).
   */
  fresh?: boolean;
  /** "Herhaal vandaag" of the language course: a rest after the words, to go on or be done for today (src/lib/breather.ts). */
  breather?: boolean;
  /** The warm-up before this lesson, if any (src/lib/warmup.ts warmUpFor). */
  warm?: WarmBoxes;
  /** The learner's sector: later exercise kinds follow the place on their own path. */
  sector?: SectorChoice;
  /** The first lesson of "Uitdrukkingen en gezegden" is done: a lesson with a saying of its own shows it. */
  sayings?: boolean;
  /** Tester mode (src/lib/report.ts): a flag in the header mails this place in the lesson. */
  report?: boolean;
  /** The first time, a short note says what the flag is for (src/lib/report.ts explainReport). */
  reportHint?: boolean;
  /** "Sneller" (src/lib/pace.ts): less introduction in a new lesson. */
  fast?: boolean;
  /** After many mistakes (src/lib/pace.ts): a shorter lesson. */
  easy?: boolean;
  /** "Ik ken dit al: korte check" (src/lib/instapCheck.ts): a test, so no hand that shows where to
   *  tap (it points at the right tile, and would give the first word away). */
  check?: boolean;
  /** "Zeg het samen" before recording in this lesson's "Zeg het" (src/lib/chorus.ts chorusDue). */
  speakTogether?: boolean;
  /** Bram's line at this lesson's "Zeg het", if any (src/lib/chorus.ts braveLine). */
  speakBrave?: BraveLine | null;
  /** What this lesson's "Zeg het" tells (met, skipped, recorded), kept on this phone (src/lib/chorus.ts). */
  onSpeak?: (what: SpeakEvent) => void;
  /** "Voorlezen" (src/lib/readAloud.ts): help-language texts get a listen button, the question is
   *  said the first time its kind comes, and the lesson asks fewer things to read. */
  readAloud?: boolean;
}) {
  const persist = resumable && !exercises;
  // An interrupted run of this lesson (same review mode), less than a week old (src/lib/resume.ts RESUME_MAX_AGE).
  const [saved] = useState(() => {
    const s = persist && !fresh ? loadSave(lesson.id) : null;
    return s && s.review === review ? s : null;
  });
  // The lesson is built from a seed, so a saved run rebuilds the same exercises.
  const [seed] = useState(() => saved?.seed ?? (Date.now() >>> 0));
  // The tempo of this lesson (src/lib/tempo.ts): in the later themes a line played a second time
  // plays at the real pace. Started during the first render, before the first exercise says its
  // line (a child's effect runs before this component's); ended when the lesson is left.
  const paceKey = `${lesson.id}:${seed}`;
  const [realReplay] = useState(() => {
    const on = realPaceReplay(unitOfLesson(lesson.id)?.id);
    startLessonPace(paceKey, on);
    return on;
  });
  // A lesson starts at normal speed: a quarter left over from "Hoe zeg je het?" must not slow it.
  useEffect(() => {
    resetSpeakSpeed();
  }, []);
  useEffect(() => {
    startLessonPace(paceKey, realReplay);
    return () => endLessonPace(paceKey);
  }, [paceKey, realReplay]);
  // The lesson is planned once, with the setting it started with; switching sound off midway
  // skips the listening exercises that are left instead (see audioOff).
  // The warm-up as the lesson started: a stopped lesson goes on with its own (or without one).
  const [warmAtStart] = useState(() => (saved ? saved.warm : warm));
  const [warmLesson] = useState(() => (warmAtStart ? warmUpLesson(warmAtStart) : undefined));
  const warmN = exercises ? 0 : warmUpLength(warmLesson);
  const [quietAtStart] = useState(() => saved?.quiet ?? quiet);
  // Speaking practice (Settings switch, on by default). A save made with the other setting no
  // longer matches the built list (its kinds differ), so that lesson simply starts fresh.
  const [speakAtStart] = useState(speakingOn);
  // Every lesson tries the microphone again (a failure in an earlier lesson does not carry over).
  useState(resetMicForLesson);
  // The lesson's end lets go of the microphone, should a recording still hold it (src/lib/micStream.ts).
  useEffect(() => { return releaseMic; }, []);
  const [nonLatinAtStart] = useState(() => nonLatinHelp(lang));
  const [sayingsAtStart] = useState(() => Boolean(sayings));
  const [paceAtStart] = useState(() => ({ fast, easy }));
  // "Voorlezen" as the lesson started (it plans the lesson, as "Without sound" does).
  const [readAloudAtStart] = useState(() => Boolean(readAloud));
  /** The questions said by themselves in this lesson so far (once per kind; ReadAloudMode). */
  const [readMode] = useState(() => ({ heard: new Set<string>() }));
  // "Wat zeg je?" only for a chat whose lines are recorded (public/audio-el/voices.json), checked
  // once at the start: the colleague's line and the reply are then heard, never the phone voice.
  const [recordedAtStart] = useState(() => (text: string) => hasClip(text, learnerVoice(lang?.gender)));
  // "Snap je het?" (today's review) only with a sentence recorded in its colleague's voice (said at
  // the real pace, a phone voice at that pace is hard even for a Dutch ear) and translated into the
  // help language (its meaning is the question).
  const [snapFitsAtStart] = useState(() => (s: Sentence) => hasClip(s.nl, voiceFor(snapColleague(s))) && (!lang || dutchUi(lang) || Boolean(lang.gloss[s.id])));
  const initial = useMemo(
    // A learner who reads only another script gets picture cards (or cards with speakers) where
    // a review would show Latin-only text cards (lib/exercises.ts readableDutch).
    () => exercises ?? buildLesson(lesson, { review, seed, quiet: quietAtStart, speak: speakAtStart, nonLatin: nonLatinAtStart, sector, sayings: sayingsAtStart, ...paceAtStart, recorded: recordedAtStart, snapFits: snapFitsAtStart, readAloud: readAloudAtStart, warm: warmLesson }),
    [exercises, lesson, review, seed, quietAtStart, speakAtStart, nonLatinAtStart, sector, sayingsAtStart, paceAtStart, recordedAtStart, snapFitsAtStart, readAloudAtStart, warmLesson],
  );
  // The saved place in that list, with the mistakes queued then (null: start from the top).
  // A mistake comes back in a new form made from its place in the queue (forRetry, as check() does).
  const [resumed] = useState(() => (saved ? restoreSave(saved, initial, (e, at) => forRetry(e, lesson, seed + at)) : null));
  const [queue, setQueue] = useState<Exercise[]>(() => resumed?.queue ?? [...initial, ...(repeats ?? [])]);
  const [index, setIndex] = useState(() => resumed?.index ?? startAt);
  /** Where today's review rests (null: nowhere), and whether it rests now, with `index` already on the step after it. */
  const [rest] = useState(() => (mayRest ? breatherIn(initial) : null));
  const [resting, setResting] = useState(() => rest !== null && startAt === rest.at);
  /** The rest comes once: when the words are done. */
  const rested = useRef(resting);
  /** For each exercise queued after the built list: the built exercise it came back from (-1: given
   *  from outside, `repeats`), so the place can be saved (lib/resume.ts makeSave). */
  const retryFrom = useRef<number[]>(resumed ? [...saved!.repeats] : (repeats ?? []).map(() => -1));
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [checked, setChecked] = useState(false);
  /** A speaking exercise in its compare-and-rate step: its own buttons go on, Continue hides. */
  const [speakRating, setSpeakRating] = useState(false);
  const graded = useRef(saved && resumed ? { right: saved.right, total: saved.total } : { right: 0, total: 0 });
  /** Right answers in a row (graded exercises only); a miss resets it without a word. */
  const [run, setRun] = useState(resumed ? saved!.run : 0);
  /** "Spelmodus" (src/lib/play.ts): on for this lesson as it starts. Its points (from 0 on a resumed
   *  lesson: the save does not keep them), and the last gain, which floats up from the counter. */
  const [play] = useState(playing);
  const points = useRef(0);
  const [gain, setGain] = useState<{ n: number; k: number } | null>(null);
  /** The lesson's root, for the hit stop. */
  const playerRef = useRef<HTMLDivElement>(null);
  /**
   * The hit stop: on a right answer in the game mode everything in the lesson holds its first frame
   * for HIT_STOP_MS (the impact: the card a little bigger, Bram crouched, the stamp not down yet),
   * then lets go, so the hit lands with weight. Before the first paint (layout effect), so the
   * frozen frame is what shows. Nothing moves with less motion or Kalm anyway.
   */
  const hitKey = play && checked && answer?.correct ? `${index}` : '';
  useLayoutEffect(() => {
    if (!hitKey) return;
    const el = playerRef.current;
    // (Not the exercise before, still sliding out after a quick answer: only this moment holds.)
    const ghost = ghostRef.current;
    const held = (el?.getAnimations?.({ subtree: true }) ?? []).filter((a) => {
      const target = (a.effect as KeyframeEffect | null)?.target;
      return a.playState === 'running' && !(ghost && target instanceof Node && ghost.contains(target));
    });
    held.forEach((a) => a.pause());
    const t = window.setTimeout(() => held.forEach((a) => { try { a.play(); } catch { /* gone with the exercise */ } }), HIT_STOP_MS);
    return () => { window.clearTimeout(t); held.forEach((a) => { try { if (a.playState === 'paused') a.play(); } catch { /* gone */ } }); };
  }, [hitKey]);
  /** Misses in a row: the character's "oops" plays on the first one only. */
  const [misses, setMisses] = useState(resumed ? saved!.misses : 0);
  /** The main button turns into the outcome-coloured Continue 120 ms after Check. */
  const [swapped, setSwapped] = useState(false);
  /** The run label (runs of 3, 5, 8), shown 300 ms after Check for 1.5 s, also past Continue;
   *  `sweep` replays the bar highlight and keys the label. */
  const [runLabel, setRunLabel] = useState<number | null>(null);
  const [sweep, setSweep] = useState(0);
  useEffect(() => {
    if (!runLabel) return;
    const t = window.setTimeout(() => setRunLabel(null), 1500);
    return () => window.clearTimeout(t);
  }, [runLabel, sweep]);
  /** Screen-reader announcement, filled one tick after Check (the region itself is always there). */
  const [live, setLive] = useState<LivePart[]>([]);
  /** The Check choreography's timers; cleared on Continue and when the lesson closes. */
  const timers = useRef<number[]>([]);
  const later = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)); };
  const clearTimers = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };
  useEffect(() => {
    const list = timers;
    return () => {
      list.current.forEach((t) => window.clearTimeout(t));
      stopSpeech(); // leaving the lesson: stop talking too
    };
  }, []);
  /** The exercise on screen and a layer for the one leaving (a copy that slides out, 160 ms). */
  const slideRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  /** The new exercise's entrance (staggered); the class comes off afterwards, so later state
   *  changes (a shake, a flash) never replay it. */
  const [entering, setEntering] = useState(true);
  useEffect(() => {
    if (!entering) return;
    const t = window.setTimeout(() => setEntering(false), 700);
    return () => window.clearTimeout(t);
  }, [entering, index]);
  const rtl = lang?.dir === 'rtl';
  const goRef = useRef<HTMLButtonElement>(null);
  const wordResults = useRef<Record<string, boolean>>(resumed ? { ...saved!.words } : {});
  /** Cards answered right with a made answer (LessonResult.made). */
  const made = useRef(new Set<string>());
  /** Words typed almost right (LessonResult.almost). */
  const almostIds = useRef(new Set<string>());
  /** Words written wrong in a dictation, and words wrong in any other question (LessonResult.written). */
  const writtenWrong = useRef(new Set<string>());
  const otherWrong = useRef(new Set<string>());
  /** "Without sound" without a saved setting to switch (screenshot harness). */
  const [cantListen, setCantListen] = useState(false);
  const soundOff = quiet || cantListen;
  // Not "no speech engine": the recorded clips play without one (a WebView inside WhatsApp has
  // none). An exercise nothing can say is left out on its own (unheard, mayBeHeard).
  const audioOff = soundOff;
  /** Listening exercises left out, counted out loud on the result. */
  const skipped = useRef(0);
  /** Short line after the sound changed: 'off' = without sound, 'on' = sound on. It stays long
   *  enough to read slowly in two languages (WCAG 2.2.1); the pause sheet keeps saying it after.
   *  'net': a line could not be heard for want of internet ("Geen internet: het geluid werkt nu
   *  niet.", phase 3, 4 November 2026), so the silence has a reason. */
  const [soundNote, setSoundNote] = useState<'off' | 'lesson' | 'on' | 'net' | null>(null);
  useEffect(() => {
    if (!soundNote) return;
    const t = setTimeout(() => setSoundNote(null), SOUND_NOTE_MS);
    return () => clearTimeout(t);
  }, [soundNote]);
  useEffect(() => {
    return onSoundNeedsInternet(() => setSoundNote('net'));
  }, []);

  // A sentence built by ear becomes the usual one (meaning shown) when the learner can't listen;
  // so does "pick the Dutch word" on text cards for a learner who reads another script (the
  // cards' speakers were their way in): "what does it mean" instead.
  const queued = queue[index];
  // Re-checked when the phone's voices or the recorded voices arrive (see unheard), and when the
  // lesson's clips were looked for on the phone (`onPhone`, below: offline only those play).
  const voices = useVoices();
  /** Goes up each time it is known anew which of this lesson's clips are on the phone. */
  const [onPhone, setOnPhone] = useState(0);
  const ex: Exercise = useMemo(() => {
    if (queued && queued.kind === 'build' && queued.audio && (audioOff || cantBeHeard(queued))) return { ...queued, audio: undefined };
    // (As in "Voorlezen": Dutch text cards that can't be heard would have to be read.)
    if (queued && queued.kind === 'dutch' && queued.textOnly && (nonLatinAtStart || readAloudAtStart) && (audioOff || surelySilent(queued.word.nl))) {
      return { kind: 'meaning', word: queued.word, options: queued.options };
    }
    return queued;
  }, [queued, audioOff, nonLatinAtStart, readAloudAtStart, voices.device, voices.recorded, onPhone]); // eslint-disable-line react-hooks/exhaustive-deps
  // The lesson's sound, ready before it is tapped (src/lib/lessonClips.ts): its clips are looked
  // for on the phone, and online fetched ahead in the background, from the exercise on screen on.
  // Once, as the lesson opens; stopped when it closes.
  useEffect(() => {
    const order = [...queue.slice(index), ...queue.slice(0, index)];
    return prepareLessonSound(lessonLines(order, lang?.gender), () => setOnPhone((n) => n + 1));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /*
   * Resume: the place is saved after every answer (on the exercise that comes next) and when the
   * app goes to the background. The last exercise answered keeps the save from before it, so a
   * reload there asks it again instead of losing the lesson. Finishing clears the save.
   */
  const latest = useRef({ queue, index, checked, run, misses });
  latest.current = { queue, index, checked, run, misses };
  const finished = useRef(false);
  const writeNow = useCallback(() => {
    if (!persist || finished.current) return;
    const s = latest.current;
    const at = s.checked ? s.index + 1 : s.index;
    if (at >= s.queue.length) return;
    // Started again: the old save stays until the first answer.
    if (fresh && at === 0) return;
    const save = makeSave({
      lessonId: lesson.id, review, quiet: quietAtStart, seed, initial, queue: s.queue, index: at, from: retryFrom.current,
      right: graded.current.right, total: graded.current.total, words: wordResults.current,
      run: s.run, misses: s.misses, now: Date.now(), warm: warmAtStart,
    });
    if (save) writeSave(save);
  }, [persist, fresh, lesson.id, review, quietAtStart, seed, initial, warmAtStart]);
  useEffect(() => { writeNow(); }, [writeNow, index, checked, queue.length]);
  useEffect(() => {
    if (!persist) return;
    // A save that no longer fits the lesson (changed in an update) is dropped.
    if (saved && !resumed) clearSave(lesson.id);
    const onHide = () => { if (document.visibilityState === 'hidden') writeNow(); };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', writeNow);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', writeNow);
    };
  }, [persist, writeNow]); // eslint-disable-line react-hooks/exhaustive-deps
  // The "Melden" hint, once per phone (src/lib/report.ts), for 8 seconds at most; only for who
  // reads Dutch and came to test (explainReport).
  const [reportHint, setReportHint] = useState(() => report && explain && firstReportHint());
  // The coach's Dutch texts arrived (the "NL" button, CoachNl): render again, so every text gets its Dutch line.
  const [, setCoachNl] = useState(0);
  useEffect(() => {
    if (!reportHint) return;
    const t = window.setTimeout(() => setReportHint(false), 8000);
    return () => window.clearTimeout(t);
  }, [reportHint]);
  // Gone at the next card too (the UX round, 19 December 2026: on the work rules' first cards,
  // which have no answer, it lay over the back arrow and the question for two cards).
  const hintAt = useRef(index);
  useEffect(() => { if (index !== hintAt.current) setReportHint(false); }, [index]);
  // The ✕ and the system Back button open the pause sheet (a resumable lesson keeps its place).
  const [askQuit, setAskQuit] = useState(false);
  /** "Melden" tapped: first what it does, in the help language (src/lib/report.ts reportAsks). */
  const [askReport, setAskReport] = useState(false);
  const reportRef = useRef<HTMLAnchorElement>(null);
  const askReportRef = useRef(false);
  askReportRef.current = askReport;
  const hadReport = useRef(false);
  useEffect(() => {
    if (hadReport.current && !askReport) reportRef.current?.focus({ preventScroll: true });
    hadReport.current = askReport;
  }, [askReport]);
  /** The ✕: focus goes back to it when the pause sheet closes (its buttons are gone then). */
  const closeRef = useRef<HTMLButtonElement>(null);
  const hadSheet = useRef(false);
  useEffect(() => {
    if (hadSheet.current && !askQuit) closeRef.current?.focus({ preventScroll: true });
    hadSheet.current = askQuit;
  }, [askQuit]);
  const firstBack = useRef(backSignal);
  useEffect(() => {
    if (backSignal === firstBack.current) return;
    // Back opens the pause sheet; Back while it is open means "never mind": close it. Back with
    // "Melden" open closes that sheet only.
    if (askReportRef.current) { setAskReport(false); return; }
    setAskQuit((open) => !open);
  }, [backSignal]);
  const footRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  /**
   * The footer is pinned to the bottom, unless it would take more than three quarters of the
   * screen (200% zoom): then it scrolls with the page. A long feedback label scrolls inside
   * itself instead (styles.css, .feedback-text), so Continue stays in view. --foot-h keeps focused
   * elements clear of a pinned footer (scroll-padding), and moreBelow shows a soft shadow on
   * its top edge while there is more of the exercise underneath it.
   */
  const [footStatic, setFootStatic] = useState(false);
  const measureRef = useRef<(() => void) | null>(null);
  const [moreBelow, setMoreBelow] = useState(false);
  useEffect(() => {
    const foot = footRef.current;
    const body = bodyRef.current;
    if (!foot || !body) return;
    const root = document.documentElement;
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const tall = foot.offsetHeight > window.innerHeight * 0.75;
        setFootStatic(tall);
        root.style.setProperty('--foot-h', `${tall ? 0 : foot.offsetHeight}px`);
        // "More below" only when the exercise itself (not just the page's bottom padding) runs
        // more than a few pixels under the footer, and the page can still scroll there.
        const slide = slideRef.current;
        const hidden = slide ? slide.getBoundingClientRect().bottom - foot.getBoundingClientRect().top : 0;
        const canScroll = root.scrollHeight - (window.scrollY + window.innerHeight) > 4;
        setMoreBelow(!tall && canScroll && hidden > 12);
      });
    };
    measureRef.current = measure;
    measure();
    // No ResizeObserver before iOS 13.4: the scroll, resize and animation events below still measure.
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    ro?.observe(foot);
    ro?.observe(body);
    // The page shrinks when the content does, or when an entering exercise's slide-in ends.
    body.addEventListener('animationend', measure);
    body.addEventListener('transitionend', measure);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      measureRef.current = null;
      body.removeEventListener('animationend', measure);
      body.removeEventListener('transitionend', measure);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      root.style.removeProperty('--foot-h');
    };
  }, []);
  // A new screen (or Check): observe this exercise's slide, so the arrow follows its size.
  useEffect(() => {
    const slide = slideRef.current;
    measureRef.current?.();
    if (!slide || typeof ResizeObserver !== 'function') return;
    const ro = new ResizeObserver(() => measureRef.current?.());
    ro.observe(slide);
    return () => ro.disconnect();
  }, [index, checked]);
  // After "Check" the feedback label grows the sticky footer. Keep the learner's pick, the right
  // option and the stamp in view above it: scroll just enough, never past the question's top.
  useEffect(() => {
    if (!checked) return;
    const raf = requestAnimationFrame(() => {
      const foot = footRef.current;
      // A footer that scrolls with the page (200% zoom): bring the feedback label into view.
      if (foot && footStatic) {
        foot.querySelector('.feedback')?.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
        return;
      }
      // (A chat's reply bubble is not among them: the label repeats the reply, the options matter.)
      // (A drawn card's row that lit up counts too, the payslip's as well: it is what the answer is about.)
      const marked = document.querySelectorAll<HTMLElement>('.player-body .choice.wrong, .player-body .choice.right, .player-body .answer-line, .player-body .slip-hit');
      if (!foot || !marked.length) return;
      const bottom = Math.max(...[...marked].map((el) => el.getBoundingClientRect().bottom));
      const top = Math.min(...[...marked].map((el) => el.getBoundingClientRect().top));
      // The header (close, sound, progress bar) is sticky: nothing may slide under it.
      const head = document.querySelector('.player-top')?.getBoundingClientRect().bottom ?? 0;
      const limit = foot.getBoundingClientRect().top - 12;
      // The pick and the right answer matter more than the tag and the question above them
      // (both stay one scroll away): they may slide under the header, the marked options not.
      const room = top - head - 8;
      let by = Math.min(bottom - limit, Math.max(0, room));
      // Not both in view (a picture choice on a short phone, the pick in the row below): the
      // learner's own pick, with its word, comes first; the label names the right answer.
      const pick = document.querySelector<HTMLElement>('.player-body .choice.wrong')?.getBoundingClientRect();
      if (pick && pick.bottom - by > limit) by = Math.min(pick.bottom - limit, Math.max(0, pick.top - head - 8));
      if (bottom > limit && by > 0) window.scrollBy({ top: by, behavior: reducedMotion() ? 'auto' : 'smooth' });
    });
    return () => cancelAnimationFrame(raf);
  }, [checked]); // eslint-disable-line react-hooks/exhaustive-deps
  /** A complete answer (a tap on an option, the last word of a sentence) is graded at once;
   *  only typing waits for Check. */
  const checkRef = useRef<(a: Answer) => void>(() => {});
  const onAnswer = useCallback((a: Answer | null) => {
    setAnswer(a);
    if (a?.done) checkRef.current(a);
  }, []);
  /** The feedback label has more text below what fits (it scrolls inside itself). */
  const fbRef = useRef<HTMLDivElement>(null);
  const [fbMore, setFbMore] = useState(false);
  const measureFb = useCallback(() => {
    const el = fbRef.current;
    setFbMore(Boolean(el && el.scrollHeight - el.scrollTop - el.clientHeight > 6));
  }, []);
  useEffect(() => {
    if (!checked) { setFbMore(false); return; }
    const t = window.setTimeout(measureFb, 420);
    return () => window.clearTimeout(t);
  }, [checked, measureFb]);

  // A new exercise starts at the top (the last one may have been scrolled to show its feedback).
  useEffect(() => {
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'auto' });
  }, [index, resting]);
  // A new exercise: focus its question, so a screen reader starts there (typing keeps the input).
  useEffect(() => {
    if (!resting && queue[index]?.kind === 'type' && document.activeElement?.tagName === 'INPUT') return;
    // A card without a question (a saying) marks its heading with data-prompt.
    const h = slideRef.current?.querySelector<HTMLElement>('.prompt, [data-prompt]');
    if (!h) return;
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
    // Only the index (and the rest) matters: the queue grows when a mistake is queued, on the same exercise.
  }, [index, resting]); // eslint-disable-line react-hooks/exhaustive-deps

  /** The exercise on screen comes back once at the end, in a new form (lib/exercises.ts forRetry). */
  function queueRetry() {
    retryFrom.current = [...retryFrom.current, index];
    setQueue((q) => [...q, forRetry(ex, lesson, seed + q.length)]);
  }

  function check(given: Answer | null = answer) {
    const answer = given;
    if (!answer || checked) return;
    if (!isGraded(ex)) return next();
    if (index < initial.length) {
      // (The warm-up does not count in the lesson's result: src/lib/warmup.ts.)
      if (index >= warmN) {
        graded.current.total += 1;
        if (answer.correct) graded.current.right += 1;
      }
      if (ex.kind === 'meaning' || ex.kind === 'dutch' || ex.kind === 'listen' || ex.kind === 'type') {
        wordResults.current[ex.word.id] = (wordResults.current[ex.word.id] ?? true) && answer.correct;
      }
      // A rules question: per step (its id), for the daily review of the track (M4).
      if (isRuleExercise(ex)) wordResults.current[ex.step.id] = (wordResults.current[ex.step.id] ?? true) && answer.correct;
      // A built sentence: its sentence card in "Herhaal vandaag" (lib/spaced.ts addLessonSentences).
      if (ex.kind === 'build') wordResults.current[ex.sentence.id] = (wordResults.current[ex.sentence.id] ?? true) && answer.correct;
      // Made by the learner, not picked: a word written, a sentence built.
      if (answer.correct && !answer.almost && ex.kind === 'type' && !typeAsPick(ex, lang)) made.current.add(ex.word.id);
      if (answer.correct && answer.almost && ex.kind === 'type') almostIds.current.add(ex.word.id);
      if (answer.correct && ex.kind === 'build') made.current.add(ex.sentence.id);
      // Wrong in a dictation the learner wrote (not one picked from three), or wrong in another way.
      if (!answer.correct && (ex.kind === 'meaning' || ex.kind === 'dutch' || ex.kind === 'listen' || ex.kind === 'type')) {
        (ex.kind === 'type' && !typeAsPick(ex, lang) ? writtenWrong : otherWrong).current.add(ex.word.id);
      }
      // A match or a sentence that counts as a mistake: the words the wrong taps were on go back
      // to the first box of the review cards too (one stray tap is forgiven, as in the grading).
      if (!answer.correct && answer.missed?.length) {
        const ids = ex.kind === 'match' ? answer.missed
          : ex.kind === 'build' ? wordsInSentence(answer.missed, index < warmN ? warmLesson!.words : lesson.words).map((w) => w.id)
          : [];
        for (const id of ids) { wordResults.current[id] = false; otherWrong.current.add(id); }
      }
    }
    // A finished match board already gave its feedback tile by tile. Two or more wrong taps make
    // it a mistake, which comes back once at the end (as a built sentence does).
    if (ex.kind === 'match') {
      if (!answer.correct && index < initial.length) {
        queueRetry();
        return next(1);
      }
      return next();
    }
    // The choreography (styles.css, "Answer moment"): t=0 the options colour, the chime plays
    // and the character reacts; the stamp lands at 60 ms and the label rises at 120 ms, when the
    // button becomes the green or red Continue; the run stamp follows at 300 ms and the answer
    // is spoken at 700 ms (right) or 450 ms (wrong).
    clearTimers();
    const newRun = nextRun(run, answer.correct);
    setRun(newRun);
    setMisses(nextMisses(misses, answer.correct));
    setChecked(true);
    setSwapped(false);
    later(120, () => {
      setSwapped(true);
      // Enter goes on from here, also after picking with the number keys.
      goRef.current?.focus({ preventScroll: true });
    });
    if (answer.correct) {
      const stamp = runStampFor(newRun);
      if (play) {
        // Points for a graded answer, more in a run; the counter shows the gain floating up.
        const n = isGraded(ex) ? pointsFor(newRun, true, answer.almost) : 0;
        if (n) { points.current += n; setGain((g) => ({ n, k: (g?.k ?? 0) + 1 })); }
        playSounds.correct(newRun);
        buzz(stamp ? [18, 50, 28] : 14);
        if (stamp) later(300, () => playSounds.combo());
      } else sounds.correct();
      if (stamp) later(300, () => { setRunLabel(stamp); setSweep((k) => k + 1); });
    } else {
      sounds.wrong();
      if (play) buzz([30, 40, 30]);
      // A mistake comes back once at the end of the lesson; no endless loops.
      // It comes back in a new form: other order, other wrong options (lib/exercises.ts forRetry).
      // ("Snap je het?" does not: its sentence is shown and said right away, comesBack.)
      if (index < initial.length && comesBack(ex)) queueRetry();
    }
    // A sentence built in another right order is said as it was built (its tiles light along).
    const sol = ex.kind === 'build' && answer.line ? { ...solution(ex), text: answer.line } : solution(ex);
    const said = announcement(ex, answer.correct, lang, answer.almost, answer.given?.[0]);
    later(30, () => setLive(said));
    // The answer is said by the character on screen, so a woman never speaks with a man's voice:
    // in a chat the right reply is "your" line (Amina); a built sentence belongs to its speaker.
    const who = answerVoice(ex, lang?.gender);
    // The chosen speed only where its slider is on screen: "Zet het vooraan" (front) has none, so it plays as it is.
    if (sol.nl) later(answer.correct ? 700 : 450, () => autoSpeak(sol.text, false, 'nl', voiceFor(who), ex.kind === 'build' && !ex.front && !ex.past ? getSpeakSpeed() : 1));
  }
  checkRef.current = check;

  /** Copy the exercise on screen into the ghost layer, where it slides out while the next comes in. */
  function leave() {
    const from = slideRef.current;
    const layer = ghostRef.current;
    if (!from || !layer) return;
    const copy = from.cloneNode(true) as HTMLElement;
    copy.classList.remove('ex-enter');
    copy.classList.add('ex-leave');
    copy.setAttribute('aria-hidden', 'true');
    copy.setAttribute('inert', '');
    // Not replaceChildren (missing before Chrome 86 and iOS 14): the next exercise would not come.
    layer.textContent = '';
    layer.appendChild(copy);
    setEntering(true);
    const t = window.setTimeout(() => copy.remove(), 200);
    timers.current.push(t);
  }

  function finish() {
    const { right, total } = graded.current;
    finished.current = true;
    if (persist) clearSave(lesson.id);
    if (play) playSounds.done();
    else sounds.done();
    // Without a way to make an answer (another script without writing, no sound), no `made`.
    const canMake = !soundOff && !pickInsteadOfTyping(lang);
    // (A lesson resumed from a save has lost which words those were: the old rule for them, box 1.)
    const written = [...writtenWrong.current].filter((id) => !otherWrong.current.has(id));
    onFinish({ accuracy: total ? right / total : 1, review, right, total, words: wordResults.current, skipped: skipped.current, ...(canMake ? { made: [...made.current] } : {}), ...(almostIds.current.size ? { almost: [...almostIds.current] } : {}), ...(written.length ? { written } : {}), ...(warmN ? { warm: Object.keys(warmAtStart!) } : {}), ...(play ? { points: points.current } : {}) });
  }

  function reset() {
    clearTimers();
    // What the last screen was still saying must not run on into the next one.
    stopSpeech();
    setAnswer(null);
    setChecked(false);
    setSwapped(false);
    setSpeakRating(false);
    setLive([]);
  }

  /** A speaking exercise is passed over only without sound (not graded, so not counted as
   *  skipped either). Without a usable microphone it stays, as "say it out loud" (Speaking.tsx). */
  const cantSpeak = (e: Exercise) => e.kind === 'speak' && speakSkipped(soundOff);

  /** On to the next exercise; `queued`: retries just added this moment (not in `queue` yet). */
  function next(queued?: number) {
    const coming = typeof queued === 'number' ? queued : 0;
    // A sentence said ("Zeg het", never graded): it gets a spoken-sentence card (lib/spaced.ts).
    // So does the sentence of "Probeer het vandaag" said at the end (`work`). ("Wat zeg je?" after
    // a chat is a reply of that chat, not a sentence of the lesson: no card.)
    if (ex?.kind === 'speak' && index < initial.length && !isWord(ex.item) && !ex.turn) {
      wordResults.current[speakCardId(ex.item.id)] = true;
      made.current.add(speakCardId(ex.item.id));
    }
    reset();
    moveOn(index + 1, coming);
  }

  /**
   * To the exercise at `start`, or the first one after it that can be done now. Audio-only
   * exercises are skipped when the learner can't listen right now, or when nothing on this phone
   * can say the line (no recording yet, no Dutch phone voice; offline, a recording not on the
   * phone: cantBeHeard); and speaking that can't happen. `coming`: retries just queued.
   */
  function moveOn(start: number, coming = 0) {
    let i = start;
    while (i < queue.length && (((audioOff || cantBeHeard(queue[i])) && needsAudio(queue[i])) || cantSpeak(queue[i]))) {
      if (i < initial.length && needsAudio(queue[i])) skipped.current += 1;
      i++;
    }
    if (i >= queue.length + coming) {
      finish();
    } else {
      leave();
      setIndex(i);
      if (rest && !rested.current && i >= rest.at && i < initial.length) { rested.current = true; setResting(true); }
    }
  }
  /** On after the rest: the step that waited. */
  const goOn = () => { reset(); leave(); setResting(false); };

  // Offline, a listening step on screen whose clip turned out not to be on the phone (the lesson
  // was opened again on it, or the connection went while it waited): left out like the next ones,
  // as "Without sound" does (counted as skipped). The line "Geen internet" says why.
  useEffect(() => {
    if (!onPhone || resting || checked || audioOff || !needsAudio(ex) || !cantBeHeard(ex)) return;
    reset();
    if (index < initial.length) skipped.current += 1;
    moveOn(index + 1);
  }, [onPhone, resting]); // eslint-disable-line react-hooks/exhaustive-deps

  /** The read page this question goes with (lib/exercises.ts readBackAt), while it is unanswered. */
  const backTo = checked || resting ? null : readBackAt(queue, index, initial.length);
  /** Back to that page to read it again: nothing is graded there, so nothing is lost; its
   *  Continue comes back to this question. */
  function readBack() {
    if (backTo === null) return;
    reset();
    setIndex(backTo);
  }

  /** Leave the listening, speaking or writing exercise on screen (unanswered) for the next one
   *  that needs no sound. */
  function skipAudio() {
    reset();
    // Only exercises that would have counted are "skipped" (a mistake coming back is not).
    if (index < initial.length && needsAudio(ex)) skipped.current += 1;
    let i = index + 1;
    while (i < queue.length && (needsAudio(queue[i]) || cantSpeak(queue[i]))) { if (i < initial.length && needsAudio(queue[i])) skipped.current += 1; i++; }
    if (i >= queue.length) finish();
    else {
      leave();
      setIndex(i);
    }
  }

  /** "Without sound" from the pause sheet (a saved setting), or sound back on. From now on the
   *  listening, speaking and writing exercises are left out (they replace the old "I can't
   *  listen / speak / write now" buttons). */
  function setSound(off: boolean) {
    if (onQuiet) onQuiet(off);
    // The saved setting holds it; without one (screenshot harness), this lesson does. Sound back
    // on also ends "Ik kan nu niet luisteren" (below).
    setCantListen(onQuiet ? false : off);
    setSoundNote(off ? 'off' : 'on');
    // Switched off while such an exercise waits for an answer: go on without it.
    if (off && !checked && (needsAudio(ex) || ex.kind === 'speak')) skipAudio();
  }

  /** "Ik kan nu niet luisteren": without sound for this lesson only, the setting stays as it is.
   *  It switched the saved setting off until 19 December 2026: a learner who tapped it once on a
   *  bus heard nothing the next day either, and did not find the switch (the fresh-eyes round). */
  function skipSoundThisLesson() {
    setCantListen(true);
    setSoundNote('lesson');
    if (!checked && (needsAudio(ex) || ex.kind === 'speak')) skipAudio();
  }
  const verdict: 'right' | 'wrong' | undefined = checked && answer && isGraded(ex) ? (answer.correct ? 'right' : 'wrong') : undefined;
  const props = { lang, locked: checked, onAnswer, verdict, run, misses };
  const key = resting ? 'rest' : `${index}`;
  // Continue comes once "Zeg het hardop" is done on a card that asks it (src/lib/goHold.ts): on a new
  // word out of sight until then, else grey and then filling; only the first time the card comes by.
  const sayId = resting ? undefined : goHoldId(ex, lang);
  // A new word in steps (Xavier, 28 December 2026): first the picture and its meaning, and this button
  // says "Luister"; a tap brings the Dutch word and its voice, and the same button is Continue again.
  const [wordKey, setWordKey] = useState('');
  const asks = ex.kind === 'intro' && sayId !== undefined && shouldHoldGo(sayId) && wordKey !== key;
  // Then the word is there to be read, and said after readMs. The button is gone right after the tap, no
  // bar (Xavier, 29 December 2026), until the word was said twice.
  const [readKey, setReadKey] = useState('');
  const toSay = ex.kind === 'intro' && !soundOff && !surelySilent(ex.word.nl) ? ex.word.nl : '';
  const reading = wordKey === key && readKey !== key && toSay !== '';
  useEffect(() => {
    if (!reading) return undefined;
    const t = setTimeout(() => setReadKey(key), readMs(toSay));
    return () => clearTimeout(t);
  }, [reading, key, toSay]);
  const holdId = asks || reading ? undefined : sayId;
  const [goOpened, setGoOpened] = useState('');
  const [sayTick, setSayTick] = useState(0);
  const goHold = useRef<GoHold | null>(null);
  const held = goHeld(holdId, key, goOpened);
  const goLook = reading ? 'btn-filling btn-waiting' : goClass(holdId, key, goOpened);
  useEffect(() => {
    if (holdId === undefined || !shouldHoldGo(holdId)) return undefined;
    const h = startGoHold(holdId, () => setGoOpened(goOpenedKey(key, holdId)));
    goHold.current = h;
    return () => { h.stop(); goHold.current = null; };
  }, [key, holdId]);
  // The card tells that its "Zeg het hardop" is done (after its own effects: the hold exists by then).
  useEffect(() => { if (sayTick > 0) goHold.current?.done(); }, [sayTick]);
  // (Which card's "Zeg het hardop" is done: Continue starts to fill on that card only.)
  const [sayKey, setSayKey] = useState('');
  const onSayDone = () => { setSayTick((n) => n + 1); setSayKey(key); };
  // The footer button changes under the finger (Check becomes Continue; Continue brings a card
  // that answers itself, as a new word does): the second tap of a double tap is not a new tap.
  const footChanged = useRef(0);
  useEffect(() => { footChanged.current = performance.now(); }, [index, checked]);
  /** "Verder" only until the button has been used once (src/lib/goKnown.ts); then the arrow alone. */
  const [knowsGo, setKnowsGo] = useState(goKnown);
  const footTap = () => {
    // Held: a tap does what Continue waits for (the UX round, 19 December 2026: a learner who taps
    // fast saw a grey button that did nothing and thought the app was broken). On "Zeg het zo"
    // that is listening first: the sentence plays, as the pointing hand asks. Else nothing yet.
    if (held) {
      if (bodyRef.current?.querySelector('.tip-speak-hand')) bodyRef.current.querySelector<HTMLButtonElement>('.tip-speak .speak-glyph')?.click();
      return;
    }
    if (performance.now() - footChanged.current < 300) return;
    if (reading) return;
    if (asks) { footChanged.current = performance.now(); setWordKey(key); return; }
    if (turnPage(1)) return;
    if (checked || autoContinue) { if (!knowsGo) { markGoKnown(); setKnowsGo(true); } }
    if (checked) next();
    else check();
  };
  /** "Klaar voor vandaag" comes where Continue was: a second, quick tap meant for Continue must not
   *  end the review. */
  const restTap = (go: () => void) => { if (performance.now() - footChanged.current >= 600) go(); };
  let body: React.ReactNode;
  switch (ex.kind) {
    // "Zeg het hardop" under a new word's card asks to say it softly without sound (src/lib/sayAloud.ts).
    case 'intro': body = <IntroCard key={key} ex={ex} {...props} soundOff={soundOff} onSayDone={onSayDone} ask={asks} reading={reading} />; break;
    case 'meaning': body = <MeaningExercise key={key} ex={ex} {...props} />; break;
    case 'dutch': body = <DutchExercise key={key} ex={ex} {...props} />; break;
    case 'listen': body = <ListenExercise key={key} ex={ex} {...props} />; break;
    case 'match': body = <MatchExercise key={key} ex={ex} {...props} />; break;
    case 'build': body = <BuildExercise key={key} ex={ex} {...props} />; break;
    case 'type': body = <TypeExercise key={key} ex={ex} {...props} />; break;
    case 'chat': body = <ChatExercise key={key} ex={ex} {...props} />; break;
    case 'tip': body = <TipCard key={key} ex={ex} {...props} soundOff={soundOff} onSayDone={onSayDone} />; break;
    case 'saying': body = <SayingCard key={key} ex={ex} {...props} />; break;
    case 'klank': body = <KlankStep key={key} ex={ex} {...props} soundOff={soundOff} />; break;
    case 'situation': body = <SituationExercise key={key} ex={ex} {...props} />; break;
    case 'snap': body = <SnapExercise key={key} ex={ex} {...props} />; break;
    // "Laat de telefoon luisteren (proef)": the Dutch course only (never Werkregels); src/lib/listen.ts.
    // "Toen en nu" (src/lib/firstVoice.ts): the lessons keep a sentence's first recording on the phone.
    // "Zeg het samen" and Bram's "Fouten mogen" (src/lib/chorus.ts): when the lesson says so.
    case 'speak': body = <SpeakExercise key={key} ex={ex} lang={lang} onAnswer={onAnswer} onRating={setSpeakRating} listen={!dutchUi(lang) && listenOn()} together={speakTogether} brave={speakBrave} onSpeak={onSpeak} startHelp thenNow />; break;
    case 'scene': body = <SceneCard key={key} ex={ex} {...props} />; break;
    case 'rule': body = <RuleCard key={key} ex={ex} {...props} />; break;
    case 'truefalse': body = <TrueFalse key={key} ex={ex} {...props} />; break;
    case 'whatdo': body = <WhatDo key={key} ex={ex} {...props} />; break;
    case 'whoask': body = <WhoAsk key={key} ex={ex} {...props} />; break;
    case 'model': body = <ModelLine key={key} ex={ex} {...props} soundOff={soundOff} onSayDone={onSayDone} />; break;
    case 'payslip': body = <PayslipStep key={key} ex={ex} {...props} />; break;
    case 'card': body = <CardStep key={key} ex={ex} {...props} />; break;
  }

  const feedback = checked && isGraded(ex) && answer;
  // The answer as a pair: "het hesje = the safety vest", help language underneath.
  // (In a chat this is what the right reply means; in a situation, the usual choice.)
  const pair = answerPair(ex, lang);
  // The heading is Dutch ("Goed zo!" / "Het goede antwoord is:"); its meaning sits under it in small type.
  // A situation is graded like the rest: the usual choice is green with a check; any other
  // choice is red with a cross and the best answer under it (never a neutral sheet).
  const outcome: 'right' | 'wrong' | null = feedback ? (answer.correct ? 'right' : 'wrong') : null;
  // A rules question: Dutch only (its title, the picked option's line, the best answer, why).
  const ruleFb = feedback && isRuleExercise(ex) ? ruleVerdict(ex, answer.correct, answer.given?.[0]) : null;
  const headingMeaning = ruleFb ? null : feedback ? ui(feedbackMeaningKey(answer.correct, answer.almost, ex.kind), lang) : null;
  /** Right, not "almost": no heading ("Goed zo!"), the green and the check say it (also in Werkregels). */
  const quietRight = Boolean(feedback && answer.correct && !answer.almost);
  const pairHelp = pair?.meaning.help ?? '';
  // A wrong sentence: the right one as tiles, the words that were out of place or missing
  // underlined in red (a position diff of the tiles laid against the solution).
  const diff = feedback && !answer.correct && ex.kind === 'build' && answer.given ? tileDiff(answer.given, ex.sentence.nl) : null;
  // A built sentence or a chat reply: a ▶ that says it again in the speaker's voice, the Dutch
  // (as tiles after a wrong sentence), its meaning large in the help language, English small.
  const sayable = feedback && pair?.nl && (ex.kind === 'build' || ex.kind === 'chat');
  // A built sentence is said by the speaker in its bubble (with its meaning), so the label has no
  // second one (feedback of the maker, 2 November: say it once).
  const replay = sayable && ex.kind !== 'build' && pair?.nl ? (
    <button
      type="button"
      className="replay-btn"
      onClick={() => speak(pair.nl!, false, 'nl', voiceFor(answerVoice(ex, lang?.gender)))}
      title={said(ui('playAgain', lang))}
    >
      <PlayName text={pair.nl} help={lang} say="playAgain" />
      {/* The same speaker as every other "listen" button: one sign for hearing Dutch. */}
      <SpeakerIcon size={26} />
    </button>
  ) : null;
  // "Zet het vooraan": the verb comes right after the words put first ("Morgen werk ik"): it is
  // boxed in the sentence, with one line "Het werkwoord staat op plek 2." (said in the help
  // language). Explicit rule plus examples beats examples alone (Spada & Tomita 2010); the verb in
  // second place comes in stages (Verhagen 2009). reports/Leerwetenschap en tweede taal.md, voorstel 12.
  const verbAt = feedback && ex.kind === 'build' && ex.front ? ex.front.phrase.trim().split(/\s+/).length : -1;
  // "Zeg dat het klaar is": the clamp boxed, "heb" or "ben" in place 2 and the verb at the end, with
  // one line that says so (in the help language too), as "Zet het vooraan" does for its verb.
  // The done form is the done line's last word; in another right order it may stand elsewhere.
  const doneWord = ex.kind === 'build' && ex.past ? (ex.sentence.nl.split(' ').at(-1) ?? '').replace(/[.!?]+$/, '') : '';
  const pastSaid = feedback && doneWord ? (pair?.nl ?? '').split(' ').map((w) => w.replace(/[.!?]+$/, '')) : [];
  const doneAt = pastSaid.indexOf(doneWord);
  const clampAt = doneAt > 1 ? [1, doneAt] : [];
  // A done line with "ben" (3 of the 18) also says when it is "ben"; the others keep the short rule.
  const withBen = clampAt.length > 0 && pastSaid[1]?.toLowerCase() === 'ben';
  const marked = (i: number) => i === verbAt || clampAt.includes(i);
  // The places counted, so "plek 2" is not read as the second word (the owner, 19 December 2026:
  // "Elke dag kijk ik": "kijk" is the third word): the words put first are one group with a small
  // 1 over it, the verb has a 2. With more than one word put first, one line more says that words
  // that belong together are one place.
  const placeNum = (n: number) => <span className="place-num" aria-hidden>{n}</span>;
  const frontGroup = verbAt > 1;
  const pairLine = pair && sayable ? (
    <div className="feedback-pair feedback-say">
      <div className="pair-say" dir="ltr">
        {diff ? (
          <span className={`pair-tiles ${verbAt > 0 ? 'pair-places' : ''}`} lang="nl">
            {(() => {
              const tile = (t: { word: string; ok: boolean }, i: number) => (
                <span key={i} className={`ftile ${t.ok ? '' : 'ftile-miss'} ${marked(i) ? 'ftile-verb' : ''} ${i < verbAt ? 'ftile-front' : ''}`}>
                  {i === verbAt && placeNum(2)}
                  {breakable(t.word)}
                  {!t.ok && <span className="sr-only" lang={saidLang(ui('incorrect', lang))}> ({said(ui('incorrect', lang))})</span>}
                </span>
              );
              if (verbAt <= 0) return diff.map(tile);
              // The words put first: one place, one group with its 1.
              return [
                <span key="front" className="ftile-group">{placeNum(1)}{diff.slice(0, verbAt).map(tile)}</span>,
                ...diff.slice(verbAt).map((t, j) => tile(t, verbAt + j)),
              ];
            })()}
          </span>
        ) : (
          <strong className={`pair-nl ${verbAt > 0 ? 'pair-places' : ''}`} lang="nl">
            {verbAt > 0
              ? (() => {
                const words = (pair.nl ?? '').split(' ');
                return (
                  <>
                    <span className="place-group">{placeNum(1)}{words.slice(0, verbAt).join(' ')}</span>{' '}
                    <span className="verb-mark place-verb">{placeNum(2)}{words[verbAt]}</span>
                    {words.length > verbAt + 1 ? ' ' : ''}{breakable(words.slice(verbAt + 1).join(' '))}
                  </>
                );
              })()
              : verbAt >= 0 || clampAt.length
              ? (pair.nl ?? '').split(' ').map((w, i, all) => <span key={i}>{marked(i) ? <span className="verb-mark">{w}</span> : breakable(w)}{i < all.length - 1 ? ' ' : ''}</span>)
              : breakable(pair.nl ?? '')}
          </strong>
        )}
        {/* To hear it again: optional, so at the end (the right), as every optional speaker. */}
        {replay}
      </div>
      {/* A built sentence's meaning is in the bubble right above (the task): not again here. */}
      {ex.kind !== 'build' && pairHelp && lang && <HelpText className="pair-gloss" text={pairHelp} lang={lang} />}
      {ex.kind !== 'build' && <span className={`pair-en ${pairHelp && lang ? 'en-support' : ''}`} lang="en" dir={rtl ? 'ltr' : undefined}>{pair.meaning.en}</span>}
      {verbAt >= 0 && frontGroup && <VerbLine nl="Woorden die bij elkaar horen, tellen samen als één plek." text={ui('verbPlaceGroup', lang)} lang={lang} />}
      {verbAt >= 0 && <VerbLine nl="Het werkwoord staat op plek 2." text={ui('verbSecond', lang)} lang={lang} />}
      {clampAt.length > 0 && (
        <VerbLine
          nl={`Klaar: heb of ben op plek 2, het werkwoord aan het eind.${withBen ? ' Ben bij gaan, komen en beginnen, en als je naar een andere plek gaat.' : ''}`}
          text={withBen ? joinUi(ui('pastRule', lang), ui('pastRuleBen', lang)) : ui('pastRule', lang)}
          lang={lang}
        />
      )}
    </div>
  ) : pair && (
    <div className="feedback-pair">
      {/* "de helm = the helmet" is one left-to-right unit, also inside right-to-left text. */}
      <span className="pair-main" dir="ltr">
        {pair.nl && <strong lang="nl" dir="ltr">{breakable(pair.nl)}</strong>}
        {/* "= thank you" stays on one line when it is short; it may move under the Dutch as a
            whole, but never breaks inside. */}
        <span className={`pair-rest ${pair.meaning.en.length <= 28 ? 'pair-short' : ''} ${pairHelp && lang ? 'en-support' : ''}`} dir="ltr">
          {pair.nl && <span className="pair-eq">= </span>}
          <span className="bi-en" lang="en" dir="ltr">{pair.meaning.en}</span>
        </span>
      </span>
      {pairHelp && lang && (
        <HelpText text={pairHelp} lang={lang} />
      )}
    </div>
  );
  // Situations explain why the usual answer works here.
  // A chat after a wrong pick: one short line on why the right reply fits.
  const chatReason = ex.kind === 'chat' && !ex.reverse && feedback && !answer.correct ? chatWhy(ex.dialogue.reply.id) : undefined;
  const why = ex.kind === 'situation' ? gloss(ex.tip.why.id, ex.tip.why.en, lang) : chatReason ? gloss(chatReason.id, chatReason.en, lang) : null;
  const whyLine = why && <WhyLine why={why} lang={lang} rtl={rtl} />;
  // Everything of an exercise on one screen (src/components/useFitScreen.ts); a long page that is
  // only read comes in pages.
  const readPages = useFitScreen({ player: playerRef, slide: slideRef, foot: footRef, exercise: key, checked, readPage: !resting && isReadPage(ex), off: footStatic });
  const turnPage = (by: 1 | -1) => {
    if (!readPages.turn(by)) return false;
    footChanged.current = performance.now();
    stopSpeech();
    // The title (it stays on every page) again, so a screen reader reads on from the new lines.
    slideRef.current?.querySelector<HTMLElement>('.prompt')?.focus({ preventScroll: true });
    return true;
  };
  const autoContinue = ex.kind === 'intro' || ex.kind === 'match' || ex.kind === 'tip' || ex.kind === 'saying' || ex.kind === 'speak' || ex.kind === 'klank' || (isRuleExercise(ex) && !isGraded(ex));
  // One bar: ink for done, yellow for where you are, a kraft tail for mistakes that come back.
  const bar = barParts(index, checked, initial.length, queue.length);
  const doneCount = Math.round(bar.done * bar.slots);
  /** In the retry phase: how many mistakes are left, this one included. */
  const repeatsLeft = index >= initial.length ? queue.length - index : 0;
  /** Type what you hear, shown as "hear and pick the written word" (lib/writing.ts), or as real
   *  dictation (`writing`), which offers "I can't write this yet" instead of "I can't listen". */
  const typePick = ex.kind === 'type' && typeAsPick(ex, lang);
  /** Dictation with the keyboard: the one exercise that needs Check (to say the word is done). */
  const typing = ex.kind === 'type' && !typePick && writingInput(lang) === 'keys';

  /** The footer button: Continue after an answer, Check while typing (nothing before a tap). */
  const showGo = !resting && !speakRating && Boolean(checked || answer || typing);
  /** The footer button is Continue (not Check): after the answer, or on a step that only goes on. */
  /** On a new word: it says "Luister" and brings the word (without sound it is Continue's own button). */
  const saysListen = (asks && toSay !== '') || reading;
  const goIsContinue = ((checked && swapped) || autoContinue) && !saysListen;
  // A plain right answer where the screen already shows the Dutch and its meaning (the word in
  // the bubble or the prompt, the meaning in the green option): no label that says it all again
  // ("Vloertaal rustiger": say it once). The green, the check and the sound say "right"; the
  // status region still says "Goed zo! het hesje = the safety vest". A label stays when it adds
  // something: a why, "almost", a wrong answer, a sentence (its meaning and speaker), writing.
  // "Which picture is it?" (and its text cards): the Dutch is in the bubble and on the green card,
  // the picture shows the meaning; "ja = yes" under it said it twice (feedback of the maker,
  // 2 November). A chat's
  // right reply is in the bubble and in the green option, with its meaning and its speaker: a
  // third time on a label was too much (feedback of the maker, 1 November). The same for "What do
  // you hear?" picked from written words (typing in the first topics, typeAsPick): the green card
  // has the word, its meaning, its picture and its speaker (feedback of the maker, 2 November).
  // A wrong answer too (feedback of the maker, 2 November): the green option already shows the
  // right one with its meaning, the red one what was picked, and "comes back later" that it
  // returns; the label only repeated it ("Het goede antwoord is: tot morgen = see you tomorrow").
  // It stays when it explains something (a chat's why, a situation, a rules question, "almost").
  // A situation (and the question on a saying) after a wrong pick: the usual answer is green in the
  // list, so the label holds only why it works (feedback of the maker, 2 November). A sentence
  // built right: it stands on the answer line, its meaning and speaker are in the bubble; with
  // "Zet het vooraan" the label stays for the verb on place 2.
  const builtRight = ex.kind === 'build' && !ex.front && !ex.past && Boolean(answer?.correct) && !answer?.almost;
  // "Snap je het?": the sentence, its meaning and what to learn from it are in the exercise itself.
  const answerShown = ex.kind === 'meaning' || ex.kind === 'dutch' || ex.kind === 'listen' || ex.kind === 'chat' || ex.kind === 'situation' || ex.kind === 'snap' || typePick || builtRight;
  const cardless = Boolean(feedback) && !answer?.almost && !ruleFb && !why && answerShown;
  /** A wrong answer whose right one is already on screen, with an explanation (a chat's why): the
   *  label holds only that explanation, like a right answer with a why. */
  const whyOnly = Boolean(feedback && answer && !answer.correct && answerShown && why && !ruleFb);
  // Answered: the question steps back (styles.css "the spotlight after the answer"). Matching has
  // no Check; it is answered when the last pair is made.
  const answered = checked || (ex.kind === 'match' && answer !== null);

  /** "Melden": a mail to hoi@vloertaal.nl with this place in the lesson filled in (src/lib/report.ts). */
  const reportHref = report ? reportMail({
    lessonId: lesson.id,
    title: lesson.title,
    step: index,
    steps: queue.length,
    exercise: ex,
    lang: lang?.code,
    device: deviceLabel(navigator.userAgent),
    build: (import.meta.env.VITE_BUILD as string | undefined) ?? 'dev',
  }) : undefined;
  return (
    // A right-to-left help language mirrors the whole player (header, cards, feedback); the Dutch
    // and English in it keep their own direction (lang="nl" / lang="en" isolates, styles.css).
    <div ref={playerRef} className={`player ${rtl ? 'player-rtl' : ''} ${answered ? 'is-answered' : ''} ${play && checked && answer ? (answer.correct ? 'play-hit' : 'play-miss') : ''}`} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="player-top" inert={askQuit || askReport}>
        {/* The only control up here: ✕ opens the pause sheet (keep going, without sound, stop). */}
        <button ref={closeRef} type="button" className="icon-btn lesson-close" onClick={() => setAskQuit(true)} aria-label={said(ui('quitLesson', lang))} lang={saidLang(ui('quitLesson', lang))} aria-haspopup="dialog"><CloseIcon size={28} /></button>
        <div className="bar-wrap">
          <div
            className="lbar"
            role="progressbar"
            aria-label={said(ui('lessonProgress', lang))}
            lang={saidLang(ui('lessonProgress', lang))}
            aria-valuemin={0}
            aria-valuemax={bar.slots}
            aria-valuenow={doneCount}
            aria-valuetext={`${doneCount} / ${bar.slots}`}
          >
            {bar.tail > 0 && <span className="lbar-tail" style={{ width: `${bar.tail * 100}%` }} />}
            {bar.now !== null && (
              <span className="lbar-now" style={{ width: `${100 / bar.slots}%`, transform: `translateX(${(rtl ? -1 : 1) * bar.now * 100}%)` }} />
            )}
            <span className="lbar-fill" style={{ transform: `scaleX(${bar.done})` }} />
            {/* A thin notch between exercises, so the steps can be counted (up to ~20 read fine). */}
            <span className="lbar-ticks" style={{ '--n': bar.slots } as React.CSSProperties} />
            {sweep > 0 && <span key={sweep} className="lbar-sweep" />}
          </div>
          {/* The run label sits over the progress bar, inside the header: it never covers the
              exercise's tag or question. */}
          {runLabel && <RunLabel key={sweep} n={runLabel} lang={lang} />}
        </div>
        {/* "Spelmodus": the points so far; a gain floats up from it (src/lib/play.ts). Read as
            "Punten: 120"; the gain is not read (the total says it). */}
        {play && (
          <span className="play-score" role="img" aria-label={`${said(ui('playPoints', lang))}: ${points.current}`} lang={saidLang(ui('playPoints', lang))}>
            <span className="play-star" aria-hidden>★</span>
            <span key={gain?.k ?? 0} className="play-score-n">{points.current}</span>
            {gain && <span key={`g${gain.k}`} className="play-gain" aria-hidden>+{gain.n}</span>}
            {/* A burst of stars from the counter with every gain (CSS only; none with less motion). */}
            {gain && (
              <span key={`b${gain.k}`} className="play-burst" aria-hidden>
                {BURST.map((a) => <i key={a} style={{ '--a': `${a}deg` } as React.CSSProperties} />)}
              </span>
            )}
          </span>
        )}
        {/* The screen's heading for screen readers (one h1 per screen, as elsewhere); the visible
            name shows on wider screens only. */}
        <h1 className="sr-only"><Bi text={gloss(lesson.titleId ?? lesson.id, lesson.title, lang)} /></h1>
        <span className="lesson-name" aria-hidden>
          <Bi text={gloss(lesson.titleId ?? lesson.id, lesson.title, lang)} />
        </span>
        <SayToggle lang={lang} />
        {/* "NL", for the coach who reads along: the Dutch under every question and button
            (src/lib/coachDutch.ts). Not in the work-rules track: its screens are Dutch already. */}
        {!dutchUi(lang) && <CoachNl langCode={lang?.code} onLoaded={() => setCoachNl((n) => n + 1)} />}
        {/* "Melden" (off by default, on for testers with ?test or the switch under Over, src/lib/report.ts): mail this place (lesson, step, word) to hoi@vloertaal.nl. In Dutch. */}
        {report && (
          <a
            className="icon-btn lesson-report"
            href={reportHref}
            onClick={(e) => { if (reportAsks()) { e.preventDefault(); setAskReport(true); } }}
            aria-haspopup={reportAsks() ? 'dialog' : undefined}
            aria-label={`Iets melden · ${said(ui('reportLabel', lang))}`}
            title={`Iets melden · ${said(ui('reportLabel', lang))}`}
            lang="nl"
            ref={reportRef}
          >
            <FlagIcon size={22} />
            <span className="lesson-report-label">Melden</span>
          </a>
        )}
        {/* Once per phone, in the first lesson with the flag: what it is for. Not a button (it
            goes by itself, after the first answer or a few seconds). */}
        {report && reportHint && !checked && (
          <div className="report-hint" role="note" lang="nl">
            Iets gezien, of een tip? Tik op <strong>Melden</strong>. Dan mail je ons, met de plek erbij.
          </div>
        )}
        {/* The sound note hangs just under the header, never over the close button, the sound
            toggle or the progress bar. */}
        {/* The status region is always there (one added together with its text is often not
            read out); only the note inside it comes and goes. */}
        <div className="sound-note-live" role="status">
          {soundNote && (
            <div className={`sound-note ${soundNote === 'net' ? 'sound-note-net' : ''}`} key={soundNote}>
              {soundNote === 'on' ? <SpeakerIcon size={20} /> : soundNote === 'net' ? <NoInternetIcon size={20} /> : <SpeakerOffIcon size={20} />}
              <Bi text={ui(soundNote === 'off' ? 'soundOffToast' : soundNote === 'lesson' ? 'soundOffLesson' : soundNote === 'net' ? 'noInternetSound' : 'soundOn', lang)} />
            </div>
          )}
        </div>
      </header>

      {/* A wrong answer in the first round comes back at the end; in the retry round it does not (the stamp says which). */}
      <ReadAloudMode.Provider value={readAloud ? { on: true, heard: readMode.heard } : READ_ALOUD_OFF}>
      <ComesBack.Provider value={index < initial.length && comesBack(ex)}>
      <div className="player-body" ref={bodyRef} inert={askQuit || askReport}>
        <div className="ex-ghost" ref={ghostRef} aria-hidden />
        {/* The first time a kind of exercise comes: a hand shows where to tap, once (ShowHow). */}
        <ShowHow key={`how-${key}`} kind={!isCheck && !resting && (ex.kind === 'build' || ex.kind === 'match' || ex.kind === 'type') ? ex.kind : null} root={bodyRef} />
        <div className={`ex-slide ${entering ? 'ex-enter' : ''}`} key={key} ref={slideRef}>
        {/* A question in parts on more pages: the back arrow to the page before, to read it again. */}
        {/* On a later page of a long tip or rule: back to the page before (shown by src/fit.css). */}
        {(backTo !== null || readPages.pages > 1) && <div className={`ex-back ${backTo === null ? 'ex-back-page' : ''}`}><ChromeBack lang={lang} onBack={() => { if (!turnPage(-1)) readBack(); }} /></div>}
        {/* The Belgian course: a lesson that is still the Dutch one says so, on its first step. */}
        {index === warmN && lesson.rule?.note && <p className="rule-country-note" role="note" lang="nl">{lesson.rule.note}</p>}
        {/* The language course in Belgium: a Dutch lesson that differs there says so (docs/taal-belgie.md). */}
        {index === warmN && !lesson.steps?.length && lessonNlOnly(lesson.id) && <BeNote lang={lang} className="rule-country-note" />}
        {/* Lives in one country, works in the other: insurance, tax and benefits can be different. */}
        {index === warmN && borderLesson(lesson.id) && <BeNote lang={lang} kind="border" className="rule-country-note" />}
        {/* The warm-up: words and a sentence of earlier lessons (src/lib/warmup.ts). */}
        {index < warmN && <p className="build-earlier"><NlPair nl="Uit een eerdere les" nlClass="build-earlier-nl" text={ui('fromEarlier', lang)} /></p>}
        {/* The kind of exercise is not labelled ("BETEKENIS"): the question says it ("Vloertaal
            rustiger", docs/rustiger.md). Only what tells something stays: the mistakes still to
            come back, and a work-rules card's own task ("Reken het uit"). */}
        {!resting && (repeatsLeft > 0 || ex.kind === 'card') && <div className="ex-tag">
          {repeatsLeft > 0 ? (
            <>
              {/* Retry phase: the mistakes come back, and the learner sees how many are left. */}
              {/* The chip says it in the help language too (large), the Dutch small beside it. */}
              {/* One line: the tag says "repeat" and how many are left (a second line said the
                  same, feedback of the maker, 2 November). */}
              <RepeatTag left={repeatsLeft} lang={lang} />
            </>
          ) : (
            <KindTag kind={typePick ? 'listen' : ex.kind} lang={lang} nlLabel={ex.kind === 'card' ? cardTag(ex.step) : undefined} />
          )}
        </div>}
        {resting && rest ? <BreatherCard words={wordsOf(initial.slice(0, rest.at))} right={wordResults.current} lang={lang} /> : body}
        {/* The pause sheet's "Zonder geluid", right where it is needed (src/lib/skipSound.ts). */}
        {!resting && offerSkipSound(ex, { checked, soundOff }) && (
          <button type="button" className="skip-sound" onClick={skipSoundThisLesson}>
            <SpeakerOffIcon size={18} />
            <Bi text={ui('cantListen', lang)} />
          </button>
        )}
        </div>
      </div>
      </ComesBack.Provider>
      </ReadAloudMode.Provider>
      {/* With nothing in it yet (an answer is a tap on an option), the footer takes no room, so it
          never covers the last option; a still chevron (not a button) then says there is more. */}
      <footer className={`player-foot ${footStatic ? 'foot-static' : ''} ${moreBelow ? 'foot-more' : ''} ${!showGo && !feedback && !resting ? 'foot-empty' : ''}`} ref={footRef} inert={askQuit || askReport}>
        {moreBelow && !checked && !showGo && !resting && (
          <span className="foot-more-hint" aria-hidden><ChevronDownIcon size={22} /></span>
        )}
        {/* More of the exercise underneath: a visible "more" chevron (the shadow alone is easy to miss). */}
        {/* Only beside a footer button: with nothing in the footer, nothing is hidden under it. */}
        {moreBelow && !checked && showGo && (
          <button
            type="button"
            className="foot-more-btn"
            aria-label={said(ui('scrollDown', lang))}
            lang={saidLang(ui('scrollDown', lang))}
            onClick={() => window.scrollBy({ top: Math.round(window.innerHeight * 0.4), behavior: reducedMotion() ? 'auto' : 'smooth' })}
          >
            <ChevronDownIcon size={22} />
          </button>
        )}
        {/* A long tip or rule in pages: which one this is. */}
        {readPages.pages > 1 && (
          <span className="page-dots" role="img" aria-label={`${readPages.page + 1} / ${readPages.pages}`}>
            {Array.from({ length: readPages.pages }, (_, i) => <span key={i} className={i === readPages.page ? 'is-now' : ''} />)}
          </span>
        )}
        <div className="foot-inner">
          {/* Always present, so screen readers hear what is put in it one tick after Check. */}
          <div className="sr-only" role="status"><LiveParts parts={live} /></div>
          {feedback && outcome && !cardless && (
            <div className={`feedback feedback-${outcome}`}>
              <span className="feedback-tape" aria-hidden />
              <span className="feedback-icon" aria-hidden>
                {outcome === 'right' ? <CheckIcon size={26} /> : <CloseIcon size={26} />}
              </span>
              {/* A right-to-left help language: the whole label reads from the right, with the
                  Dutch and English pieces kept in their own direction. */}
              <div className={`feedback-text ${fbMore ? 'has-more' : ''}`} dir={rtl ? 'rtl' : undefined} ref={fbRef} onScroll={measureFb} tabIndex={fbMore ? 0 : undefined}>
                {/* Heading: the help language first and large; the Dutch words and English under it. */}
                {/* A plain right answer has no heading ("Goed zo!"): the green and the check say it,
                    the status region says it aloud. "Bijna goed" and "Het goede antwoord is" stay. */}
                {!quietRight && !whyOnly && <div className={`feedback-head ${headingMeaning?.help ? 'has-help' : ''}`}>
                  {headingMeaning?.help && lang && <HelpText className="feedback-help" text={headingMeaning.help} lang={lang} />}
                  <div className="feedback-line">
                    <span className="feedback-title" lang="nl" dir={rtl ? 'ltr' : undefined}>
                      {ruleFb ? ruleFb.title : feedbackTitle(answer.correct, ex.kind, answer.almost)}
                    </span>
                    {headingMeaning?.help && <span className="feedback-sep en-support" aria-hidden>·</span>}
                    {headingMeaning && <span className={`feedback-en ${headingMeaning.help && lang ? 'en-support' : ''}`} lang="en" dir={rtl ? 'ltr' : undefined}>{headingMeaning.en}</span>}
                  </div>
                </div>}
                {ruleFb && <RuleFeedbackBody v={ruleFb} lang={lang} />}
                {(pairLine || whyLine) && !quietRight && !whyOnly && <hr className="feedback-rule" />}
                {/* After a wrong answer the heading is the lead; the answer itself is green with a check. */}
                {/* Right with an explanation (a situation): the answer is already green in the list,
                    so only the why ("Vloertaal rustiger": say it once). */}
                {whyOnly ? null : !answer.correct && pairLine ? (
                  <div className="feedback-answer">
                    <span className="feedback-answer-check" aria-hidden><CheckIcon size={20} /></span>
                    {pairLine}
                  </div>
                ) : quietRight && whyLine ? null : pairLine}
                {whyLine}
              </div>
              {fbMore && <span className="feedback-more" aria-hidden><ChevronDownIcon size={20} /></span>}
            </div>
          )}
          {resting && rest ? <BreatherChoices minutes={rest.minutes} lang={lang} onGo={() => restTap(goOn)} onDone={() => restTap(finish)} /> : <div className="foot-actions">
            {/* One button per exercise. A tap on an option is the answer, so before it there is no
                button at all; only typing has Check (disabled until something is typed). After
                the answer it keeps focus and becomes Continue in the outcome's colour. While a
                spoken try is compared, "Sounds the same" is the one way on, so it is not shown. */}
            {showGo && <button
              key={key}
              type="button"
              className={`btn btn-go ${checked && swapped && outcome ? `btn-${outcome} btn-swap` : 'btn-primary'} ${goIsContinue && knowsGo ? 'btn-icon-only' : ''} ${goLook}`}
              dir={rtl ? 'rtl' : undefined}
              disabled={!answer}
              aria-disabled={held || reading || undefined}
              onClick={footTap}
              ref={goRef}
              aria-label={goIsContinue && knowsGo ? said(ui('continue', lang)) : undefined}
              lang={goIsContinue && knowsGo ? saidLang(ui('continue', lang)) : undefined}
            >
              {/* The help language large, the English small under it (just English without one).
                  Continue: its word only until it was used once; then the arrow alone. */}
              {!(goIsContinue && knowsGo) && <Bi className="btn-label" text={ui(saysListen ? 'tagListen' : goIsContinue ? 'continue' : 'check', lang)} />}
              <ButtonBlock icon={saysListen ? 'listen' : goIsContinue ? 'next' : 'check'} />
              {/* Held, not on a new word: all grey until "Zeg het hardop" is done, then filling in half a second (src/components/GoFill.tsx). */}
              {goLook === 'btn-filling' && <GoFill ms={goHoldMaxMs(holdId)} waitFor={sayKey === key} runMs={GO_DELAY_MS} />}
            </button>}
          </div>}
        </div>
      </footer>
      {askReport && <ReportSheet lang={lang} href={reportHref} onBack={() => setAskReport(false)} />}
      {askQuit && (
        <PauseSheet
          lang={lang}
          kept={persist}
          soundOff={soundOff}
          onKeep={() => setAskQuit(false)}
          onSound={() => { setAskQuit(false); setSound(!soundOff); }}
          onStop={() => onQuit({ step: index, steps: queue.length })}
        />
      )}
    </div>
  );
}

/**
 * "Melden" tapped (the owner, 19 December 2026): first a short sheet in the help language, so a
 * wrong tap does not open a mail in Dutch at once. Two buttons: write the mail (with the place in
 * the lesson filled in), or back to the lesson. Escape and a tap beside it go back too.
 */
export function ReportSheet({ lang, href, onBack }: { lang?: HelpLanguage; href?: string; onBack: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onBack(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);
  return (
    <div className="sheet-backdrop" onClick={onBack}>
      <div className="sheet report-sheet" role="alertdialog" aria-modal="true" aria-labelledby="report-title" aria-describedby="report-hint" onClick={(e) => e.stopPropagation()}>
        <h2 id="report-title" className="sheet-title max3-title">
          <NlPair nl="Iets melden" nlClass="max3-title-nl" text={ui('reportLabel', lang)} />
        </h2>
        <p id="report-hint" className="sheet-hint"><Bi text={ui('reportAsk', lang)} /></p>
        <div className="onb-say report-say"><HelpSay text={ui('reportAsk', lang).help} lang={lang} /></div>
        <div className="sheet-actions">
          <a className="btn btn-go btn-primary" href={href} onClick={onBack} autoFocus>
            <Bi text={ui('reportWrite', lang)} />
            <ButtonBlock icon="next" />
          </a>
          <button type="button" className="btn sheet-second" onClick={onBack}>
            <span className="sheet-second-icon" aria-hidden><ChevronIcon size={24} /></span>
            <Bi text={ui('keepGoing', lang)} />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * The pause sheet behind the ✕: always three big buttons, each with its icon. Keep going is the
 * main one; then "Without sound" (leave out listening, speaking and writing from now on); then
 * Stop. Help (the phrasebook) is one tap further: Stop, then Help in the bottom bar. "Start again"
 * lives on the home, next to Continue (on the topic page when "Herhaal vandaag" takes its place on
 * the home): a fourth button here would break the 3.
 * "Without sound" is one on/off button with one meaning: always that label and the crossed-out
 * speaker, pressed (with a check, like a picked card) while the sound is off. It used to turn
 * into "Sound on" with a speaker while pressed, so a screen reader said "Sound on, pressed" with
 * the sound off, and in Settings "Sound on" is the current state (4 November 2026).
 * kept: the lesson's place is saved (resume), so the hint says the progress stays.
 * toets: the sheet of "Wat ken je al?" (the owner, 19 December 2026: ✕ and Back stopped the test at
 * once, ten minutes of answers gone): two buttons, Keep going and Stop the test; no "Without sound".
 */
export function PauseSheet({ lang, kept, soundOff = false, onKeep, onSound, onStop, toets = false }: {
  lang?: HelpLanguage;
  kept: boolean;
  soundOff?: boolean;
  onKeep: () => void;
  onSound?: () => void;
  onStop: () => void;
  toets?: boolean;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onKeep(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onKeep]);
  return (
    <div className="sheet-backdrop" onClick={onKeep}>
      <div className="sheet pause-sheet" role="alertdialog" aria-modal="true" aria-labelledby="quit-title" aria-describedby="quit-hint" onClick={(e) => e.stopPropagation()}>
        <span className="sheet-hazard" aria-hidden />
        {/* A neutral title: the sheet offers going on, a quiet lesson (or starting again) and stopping. */}
        <h2 id="quit-title" className="sheet-title max3-title">
          <NlPair nl="Pauze" nlClass="max3-title-nl" text={ui('pauseTitle', lang)} />
        </h2>
        <p id="quit-hint" className="sheet-hint">
          {kept && <span className="sheet-hint-nl" lang="nl">Je voortgang blijft bewaard.</span>}
          <Bi text={ui(toets ? 'toetsQuitHint' : kept ? 'quitKept' : 'quitHint', lang)} />
        </p>
        <div className="sheet-actions">
          <button type="button" className="btn btn-go btn-primary" onClick={onKeep} autoFocus>
            <Bi text={ui('keepGoing', lang)} />
            <ButtonBlock icon="next" />
          </button>
          {onSound && (
            <button type="button" className={`btn sheet-second sheet-sound ${soundOff ? 'picked' : ''}`} onClick={onSound} aria-pressed={soundOff}>
              <span className="sheet-second-icon" aria-hidden><SpeakerOffIcon size={24} /></span>
              <Bi text={ui('withoutSound', lang)} />
              {soundOff && <span className="sheet-sound-check" aria-hidden><CheckIcon size={22} /></span>}
            </button>
          )}
          <button type="button" className="btn sheet-stop" onClick={onStop}>
            <span className="sheet-second-icon sheet-stop-icon" aria-hidden><StopIcon size={24} /></span>
            <Bi text={ui(toets ? 'stopToets' : 'stopLesson', lang)} />
          </button>
        </div>
      </div>
    </div>
  );
}

