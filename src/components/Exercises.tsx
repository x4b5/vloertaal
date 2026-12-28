import { createContext, Fragment, type RefObject, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ChatLine } from '../content/types';
import type { CultureTip } from '../content/tipTypes';
import { sayingQuestion } from '../content/sayings';
import { gloss, langTag, mapText, said as srText, saidLang, ui, type Bilingual } from '../i18n';
import type { HelpLanguage, UiKey } from '../i18n/types';
import { checkTyped, nextTileOrder, orderLine, sentenceOrders, tokenize, typoMarks, wordMarks } from '../lib/answers';
import { autoSpeak, autoSpeakAt, autoSpeakHelp, onSpeech, sounds, speak, surelySilent } from '../lib/audio';
import { followSayAloud, sayMode, stillInMs, turnMs, type SayMode } from '../lib/sayAloud';
import { wordTimeFactor } from '../lib/wordTime';
import { stillMotion } from '../lib/calm';
import { dutchUi } from '../lib/track';
import { allTiles, buildSteps, endMark, choicePictures, frontSteps, matchAsked, pastSteps, sentencePicture, tileLabel, typedLookalikes, type Exercise } from '../lib/exercises';
import { shuffle } from '../lib/random';
import { breakable, sentences, wordSize } from '../lib/dutch';
import { SpokenWords, useWordLight } from './SpokenWords';
import { RecordYourself } from './RecordYourself';
import { SpeedSlider } from './SpeedSlider';
import { WordTimeSlider } from './WordTimeSlider';
import { useSpeakSpeed } from './useSpeakSpeed';
import { tilesMatchLine } from '../lib/wordLight';
import { Bi, CoachLine, HelpText, withTerms } from './Bi';
import { InfoMore } from './InfoMore';
import { SourceNote } from './SourceNote';
import { NlPair } from './NlPair';
import { CAST, castFor, Character, colleaguesOf, MeAvatar, sentenceCast, snapColleague, type CharacterId, type Mood, tipCast, useTalking, wordCast } from './Characters';
import { CheckIcon, ChevronDownIcon, CloseIcon, RestartIcon, SayIcon, SlowIcon, SpeakerIcon } from './Icons';
import { TapHere } from './ShowHow';
import { BUILD_FORGIVEN_TAPS, cheerFor, matchStart, matchTap, stepGrade, type MatchState } from '../lib/lessonRun';
import { learnerVoice, voiceFor } from '../lib/voices';
import { klankMarkDue, type WordKlank } from '../lib/wordKlank';
import { WordPicture } from '../pictures';
import { hasPicture, introPicture } from '../lib/wordPicture';
import { PlayName, SpeakButton } from './SpeakButton';
import { letterSteps } from '../lib/letters';
import { createRng } from '../lib/random';
import { typeAsPick, writingInput } from '../lib/writing';
import { HelpSay, useVoiceTip } from './HelpSay';
import { cutDutch } from '../lib/tips';
import { SituationText } from './SituationText';
import { useFitText } from './useFitText';
import { BeNote } from './BeNote';
import { tipNlOnly } from '../content/taalBe';
import { isTaalBeId } from '../content/taalBe/ids';
import { rightsTipNotes, splitClosing, tipBody } from '../lib/tipText';
import { AbroadLine } from './AbroadLine';
import { dropAsk } from '../lib/dropAsk';
import { firstTimes, STAMP_LATER_TIMES, TAP_TO_HEAR_TIMES } from '../lib/firstTimes';

export interface Answer {
  correct: boolean;
  /** Accepted, but with a spelling note. */
  almost?: boolean;
  /** Sentence building: the tiles in the order the learner put them. */
  given?: string[];
  /** Sentence building: the line of the order it was built in (the sentence, or one of its right
   *  `alt` orders), said after it (src/lib/answers.ts orderLine). */
  line?: string;
  /** The answer is complete: grade it now (a tap on an option, the last word of a sentence).
   *  Without it the learner still finishes with Check (typing). */
  done?: boolean;
  /** Tapped answers: what the wrong taps were on. A match: the ids of the words that got a
   *  wrong tap; a sentence: the Dutch words at the places that got one (LessonPlayer feeds them
   *  to the review cards when the answer counts as a mistake). */
  missed?: string[];
}

interface Props<K extends Exercise['kind']> {
  ex: Extract<Exercise, { kind: K }>;
  lang?: HelpLanguage;
  /** True after "Check": inputs freeze and the right answer is highlighted. */
  locked: boolean;
  onAnswer: (a: Answer | null) => void;
  /** After "Check" on a graded exercise: was the answer right? Characters react to it. */
  verdict?: 'right' | 'wrong';
  /** Right answers in a row, this one included (0 after a miss): sets how big the cheer is. */
  run?: number;
  /** Misses in a row, this one included: the "oops" gesture plays on the first only. */
  misses?: number;
}

type Verdict = Props<'meaning'>['verdict'];

/**
 * How a character in an exercise feels about the verdict. A right answer is a calm nod with a
 * smile (and a thumb up for some); a wrong one a brief head tilt. The run does not make it
 * bigger (the run label shows the run). `calm` characters (the colleague in a chat or a
 * situation) only ever nod. The pose holds until Continue, so a still frame reads as "right"
 * or "wrong".
 */
export function moodFor(verdict: Verdict, rest: Mood = 'idle', calm = false): Mood {
  if (verdict === 'right') return calm ? 'pleased' : 'happy';
  if (verdict === 'wrong') return 'sad';
  return rest;
}

/** Reaction tiers by run (lib/lessonRun.ts) and by misses in a row, as classes. The calm style
 *  gives them (almost) the same look; they stay as hooks. */
export function reactClass(verdict: Verdict, run = 1, misses = 1): string {
  if (verdict === 'right' && cheerFor(run) === 'pump') return 'ch-small';
  if (verdict === 'right' && cheerFor(run) === 'big') return 'ch-big';
  if (verdict === 'wrong' && misses > 1) return 'ch-calm';
  return '';
}

/**
 * A colleague beside the question (or saying the word in a speech bubble). `quietUntilChecked`:
 * the mouth only moves with the spoken answer after Check, never when the learner taps an
 * option (that would give the answer away).
 */
function Speaker({ who, lines, verdict, run, misses, size, quietUntilChecked = false }: {
  who: CharacterId;
  lines: string[];
  verdict?: Verdict;
  run?: number;
  misses?: number;
  size?: number;
  quietUntilChecked?: boolean;
}) {
  const talking = useTalking(quietUntilChecked && !verdict ? [] : lines, !quietUntilChecked);
  return (
    <span className={`speaker-char ${size ? 'speaker-char-sm' : ''}`}>
      <Character who={who} mood={moodFor(verdict)} talking={talking} size={size} className={reactClass(verdict, run, misses)} />
    </span>
  );
}

/** Bram beside a question that has no speech bubble (picture choice, listening, typing). */
function PromptWithBram({ text, verdict, run, misses, word, quietUntilChecked, kind }: {
  text: Bilingual;
  verdict?: Verdict;
  run?: number;
  misses?: number;
  word: string;
  quietUntilChecked?: boolean;
  /** "Voorlezen": the kind of question, said by itself once per lesson (Prompt). */
  kind?: string;
}) {
  return (
    <div className="prompt-row">
      <Prompt text={text} kind={kind} />
      <Speaker who="bram" lines={[word]} verdict={verdict} run={run} misses={misses} size={68} quietUntilChecked={quietUntilChecked} />
    </div>
  );
}

/** Does a wrong answer here come back later in the lesson (its first round), or not (the retry round)? */
export const ComesBack = createContext(true);

/**
 * "Voorlezen" (src/lib/readAloud.ts), from the lesson player: `on` gives the help-language texts
 * of a lesson a listen button (HelpSay: its recording, else the phone's voice; none without
 * either) and says a question by itself the first time its kind comes in the lesson; `heard`
 * holds the kinds said so far in this lesson.
 */
export interface ReadAloudState { on: boolean; heard: Set<string> }
export const READ_ALOUD_OFF: ReadAloudState = { on: false, heard: new Set() };
export const ReadAloudMode = createContext<ReadAloudState>(READ_ALOUD_OFF);

/** A help-language text's listen button, only in "Voorlezen". */
function ModeSay({ text, lang }: { text?: string; lang?: HelpLanguage }) {
  return useContext(ReadAloudMode).on ? <HelpSay text={text} lang={lang} /> : null;
}

/** The one rubber stamp in a lesson, brick-red on a wrong pick: STRAKS WEER when the question
 *  comes back at the end of the lesson, NIET GOED in the retry round. A right answer gets no stamp
 *  (its check, the green label and the green button say it already). Decorative: the feedback
 *  label below says the same in words. */
function WrongStamp({ lang }: { lang?: HelpLanguage }) {
  const back = useContext(ComesBack);
  // STRAKS WEER the first few times only: it explains that a mistake comes back; once that is
  // known, the red cross and the bar's kraft tail say it (the owner's choice, 2 November 2026).
  const [shown] = useState(() => !back || firstTimes('stamp-later', STAMP_LATER_TIMES));
  const sub = ui(back ? 'stampLater' : 'incorrect', lang);
  if (!shown) return null;
  return (
    <span className="stamp stamp-wrong" aria-hidden>
      <span className="stamp-word" lang="nl">{back ? <>Straks<br />weer</> : <>Niet<br />goed</>}</span>
      {/* The Dutch marker in the help language too, small under it (English without one). */}
      {sub.help && lang ? <HelpText className="stamp-sub" text={sub.help} lang={lang} /> : <span className="stamp-sub" lang="en">{sub.en}</span>}
    </span>
  );
}

/** A wrong tap's mark (a short shake, red, a small cross) stays a moment, then goes: calm
 *  feedback, and the exercise waits for the right one. */
/**
 * Tiles that change under the finger: after a right tile the next set appears in the same place,
 * and the second tap of a double tap would land on it (and count as a wrong tap). A tap in the
 * first moment after a change is not counted.
 */
function useSettledTiles(ms = 250) {
  const changed = useRef(0);
  return {
    changed: () => { changed.current = performance.now(); },
    settling: () => performance.now() - changed.current < ms,
  };
}

/**
 * After the tile or card that had the focus is gone (a new set of tiles) or switched off (a pair
 * made), the first one still to tap gets it: a keyboard or screen-reader user keeps their place.
 * Not on the first draw (the prompt has the focus then).
 */
function useRefocus(box: RefObject<HTMLElement | null>, change: unknown) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const active = document.activeElement as HTMLButtonElement | null;
    if (active && active !== document.body && !active.disabled) return;
    // None left (the last pair made): the footer's Continue.
    const to = box.current?.querySelector<HTMLButtonElement>('button:not([disabled])') ?? document.querySelector<HTMLButtonElement>('.player-foot .btn-go:not([disabled])');
    to?.focus({ preventScroll: true });
  }, [change]); // eslint-disable-line react-hooks/exhaustive-deps
}

function useMiss<T>(): [T | null, (v: T | null) => void] {
  const [miss, setMiss] = useState<{ v: T } | null>(null);
  useEffect(() => {
    if (!miss) return;
    const t = window.setTimeout(() => setMiss(null), 900);
    return () => window.clearTimeout(t);
  }, [miss]);
  return [miss ? miss.v : null, (v) => setMiss(v === null ? null : { v })];
}

/**
 * The question. Focus moves here on a new exercise (tabIndex -1), see LessonPlayer.
 * In "Voorlezen" (ReadAloudMode) it has a listen button in the help language beside it, and the
 * first time a kind of question comes in the lesson it is said by itself, after the exercise's own
 * Dutch (`kind`: the key it is counted by; by default the question itself).
 */
function Prompt({ text, quiet = false, kind }: { text: Bilingual; quiet?: boolean; kind?: string }) {
  const mode = useContext(ReadAloudMode);
  const say = mode.on && !quiet && Boolean(text.help && text.lang) && !dutchUi(text.lang);
  const key = kind ?? text.en;
  useEffect(() => {
    if (!say || mode.heard.has(key)) return;
    // Counted when it really starts (a screen left before that, or React's second run, does not count).
    return autoSpeakHelp(text.help!, text.lang!.code, () => mode.heard.add(key));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // `quiet`: only for a screen reader (a hint the learner has seen often enough).
  const heading = (
    <h2 className={quiet ? 'prompt sr-only' : 'prompt'} tabIndex={-1}>
      <Bi text={text} />
    </h2>
  );
  return say ? <div className="prompt-say">{heading}<HelpSay text={text.help} lang={text.lang} /></div> : heading;
}

/**
 * The Dutch word comes this long after the card (the owner, 14 December 2026: "eerst het woord in
 * de hulptaal, dan het Nederlandse woord met de uitspraak"): first the picture and the meaning, then
 * the Dutch word appears under them and is said. Its place is kept meanwhile, so nothing moves.
 */
export const WORD_AFTER_MEANING_MS = 1000;
/** WORD_AFTER_MEANING_MS with "Tijd per woord" (src/lib/wordTime.ts). */
export function wordAfterMeaningMs(factor = wordTimeFactor()): number {
  return Math.round(WORD_AFTER_MEANING_MS * factor);
}

export function IntroCard({ ex, lang, onAnswer, soundOff = false, onSayDone, demo = false, ask = false, reading = false }: Props<'intro'> & {
  /** The Dutch word waits for the learner's tap on "Luister", the footer button (LessonPlayer). */
  ask?: boolean;
  /** The word is there to be read first; its voice waits (LessonPlayer, src/lib/wordTime.ts readMs). */
  reading?: boolean;
  /** The example in Settings ("Tijd per woord", src/components/WordTimeSetting.tsx): no "tap to hear"
   *  hint, and it does not count as one of the hint's first times. */
  demo?: boolean;
  /** "Zonder geluid" (or "Ik kan nu niet luisteren"): the say-it line asks to say it softly, at once. */
  soundOff?: boolean;
  /** "Zeg het hardop" is done (its bar is full): Continue fills then (src/lib/goHold.ts). */
  onSayDone?: () => void;
}) {
  const { word } = ex;
  const card = useRef<HTMLDivElement>(null);
  // "Tap to hear" on the word cards of the first lessons only: the word plays by itself, and after
  // a few cards the big speaker says it (the owner's choice, 2 November 2026). A screen reader
  // still hears it as the card's heading.
  const [hint] = useState(() => !demo && firstTimes('tap-to-hear', TAP_TO_HEAR_TIMES));
  // A moving picture (docs/tekenstijl.md "Beweging", the owner's trial of 5 November 2026) moves
  // once with the word's sound; a tap on the speaker says the word again and draws the picture
  // anew (a new key), so it moves again with it. "Nog een keer" beside the picture (Xavier, 28 December 2026) does that
  // without the sound.
  const [play, setPlay] = useState(0);
  // In steps (Xavier, 28 December 2026: picture, two words and the voice at once was too much, and
  // the learner decides when to go on): first the picture moves, with the meaning; a tap on "Luister"
  // brings the Dutch word and its voice, over a picture that stands `still`. A tap on the speaker
  // moves it again. Without `ask` (Settings' example, a word seen before) the word comes by itself.
  const [paced] = useState(ask);
  const [still, setStill] = useState(false);
  // A hard Dutch sound in the word (ui in "huis"): its letters are marked (src/lib/wordKlank.ts).
  const [klank] = useState(() => (demo || dutchUi(lang) ? undefined : klankMarkDue(word.nl)));
  // First the meaning, then the Dutch word (WORD_AFTER_MEANING_MS).
  const [nlShown, setNlShown] = useState(false);
  // "Tijd per woord" on the card itself (the owner, 20 December 2026: the time is set where it is
  // felt, docs/ontwerpprincipes.md 3): the turtle ("Meer tijd") in the card's corner opens the slider.
  // A new step plays the card again with that time (`run`), so the learner feels the change at once.
  const [timeOpen, setTimeOpen] = useState(false);
  const [run, setRun] = useState(0);
  const timeHere = !demo && !dutchUi(lang);
  const timePanel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (timeOpen) timePanel.current?.scrollIntoView?.({ block: 'nearest', behavior: stillMotion() ? 'auto' : 'smooth' });
  }, [timeOpen]);
  useEffect(() => { onAnswer({ correct: true }); }, [word, onAnswer]);
  useEffect(() => {
    setNlShown(false);
    if (ask) return undefined;
    if (paced && run === 0) { setStill(true); setNlShown(true); return undefined; }
    const t = window.setTimeout(() => setNlShown(true), wordAfterMeaningMs());
    return () => window.clearTimeout(t);
  }, [word, run, ask, paced]);
  // The word is said when it appears, by the say-it line (IntroSayLine), right after it starts to
  // follow the word, so its start is never missed. The picture is drawn anew then, so a moving
  // picture moves with the sound. Without that line (the Dutch-only track has no word cards) here.
  // Bram beside "Zeg het hardop" (Xavier, 23 December 2026): he says the word, opens his hands to the
  // learner for as long as the bar runs, then says it once more.
  const [myTurn, setMyTurn] = useState(false);
  const bramTalks = useTalking([word.nl], false);
  useEffect(() => { setMyTurn(false); }, [word, run]);
  const sayWord = useCallback(() => {
    if (!paced) setPlay((n) => n + 1);
    autoSpeak(word.nl);
  }, [word, paced]);
  const noLine = dutchUi(lang);
  useEffect(() => { if (nlShown && noLine) sayWord(); }, [nlShown, noLine, sayWord]);
  return (
    <div className="exercise">
      <Prompt text={ui('tapToHear', lang)} quiet={!hint} />
      {/* Abstract words get no picture (it would mislead): a calm word card, gloss + word + sound. */}
      {/* A moving picture waits at its start until the word is said (`pic-wait`, styles.css), so it
          moves once, with the word: drawn at once with the card, it would start moving before
          the word and start again when the word is said (the owner, 20 December 2026). */}
      <div ref={card} className={`card intro-card ${introPicture(word) ? '' : 'intro-word-only'}${paced ? (still ? ' pic-still' : '') : play === 0 || !nlShown ? ' pic-wait' : ''}`}>
        {timeHere && (
          <button
            type="button" className={`icon-btn intro-time-btn${timeOpen ? ' is-open' : ''}`}
            aria-expanded={timeOpen} aria-controls="intro-time" aria-label={`Tijd per woord${ui('wordTime', lang).help ? ` (${ui('wordTime', lang).help})` : ''}`}
            onClick={() => setTimeOpen((o) => !o)}
          >
            <SlowIcon size={26} />
            {/* What it gives, in words (Xavier, 23 December 2026: a turtle alone did not say it). */}
            <span className="intro-time-text"><NlPair nl="Meer tijd" nlClass="intro-time-nl" text={ui('wordTimeMore', lang)} /></span>
          </button>
        )}
        {introPicture(word) && <WordPicture key={still ? 'still' : play} className="emoji-xl" id={word.id} emoji={word.emoji} size={140} />}
        {/* Shown only while the picture has a moving part (styles.css); nothing to play with less motion. */}
        {introPicture(word) && !stillMotion() && (
          <button type="button" className="icon-btn intro-again" aria-label={`Bekijk nog een keer${ui('watchAgain', lang).help ? ` (${ui('watchAgain', lang).help})` : ''}`} onClick={() => { setStill(false); setPlay((n) => n + 1); }}>
            <RestartIcon size={24} />
          </button>
        )}
        {word.literal ? (
          // A saying: what the words say (the picture shows that too), then what it means.
          <SayingLines literal={gloss(`${word.id}.lit`, word.literal, lang)} meaning={gloss(word.id, word.en, lang)} lang={lang} />
        ) : (
          <span className="intro-meaning-row">
            <Bi className="intro-meaning" text={gloss(word.id, word.en, lang)} />
            {/* "Voorlezen": the meaning can be heard in the help language. */}
            <ModeSay text={gloss(word.id, word.en, lang).help} lang={lang} />
          </span>
        )}
        {/* The Dutch word, under its meaning, once the meaning has been seen; its place kept until then. */}
        <div className={`intro-nl ${wordSize(word.nl)} ${nlShown ? 'is-in' : 'is-waiting'}`} aria-hidden={nlShown ? undefined : true}>
          <span lang="nl">{klank ? <KlankWord nl={word.nl} klank={klank} /> : breakable(word.nl)}</span>
          {/* One speaker: normal speed, then slowly on the next tap (SpeakButton). */}
          <span className="intro-sounds" inert={reading} onClickCapture={() => { setStill(false); setPlay((n) => n + 1); }}>
            <SpeakButton text={word.nl} help={lang} />
          </span>
        </div>
      </div>
      {/* Not in the work-rules track (it has no word cards; its screens are Dutch only). Followed
          once the Dutch word is there (before, its place is kept). */}
      {!dutchUi(lang) && (
        <div className={`intro-say${myTurn ? ' is-mine' : ''}`}>
          <Character who="bram" className="intro-bram" mood={myTurn ? 'yourTurn' : 'tells'} talking={bramTalks && !myTurn} size={104} />
          {nlShown && !reading
            ? <IntroSayLine text={word.nl} soundOff={soundOff} card={card} lang={lang} onSayDone={onSayDone} onStart={sayWord} onTurn={setMyTurn} />
            : <SayAloudLine shown={null} pulse={0} lang={lang} />}
        </div>
      )}
      {/* Under "Zeg het hardop", so the bar that gets more time stays in view (23 December 2026; it
          stood above it and pushed it under the footer). */}
      {timeHere && timeOpen && (
        <div ref={timePanel} className="wt intro-time" id="intro-time">
          <WordTimeSlider lang={lang} onStep={() => setRun((n) => n + 1)} />
        </div>
      )}
      {/* No "Neem jezelf op" on a word card since 12 December 2026 (the owner: the screen got too
          busy, and the word said once more after the bar, "Klopte het?", lets the learner compare
          without a recording). It stays on a tip's "Zeg het zo": a whole sentence. */}
    </div>
  );
}

/** The word with the letters of its hard sound marked, broken at its seams as without the mark. */
function KlankWord({ nl, klank }: { nl: string; klank: WordKlank }) {
  const shown = breakable(nl);
  // Where the letters are in the shown text: past the soft hyphens before them.
  let at = 0;
  for (let n = 0; n < klank.at || shown[at] === '\u00ad'; at++) if (shown[at] !== '\u00ad') n++;
  const end = at + klank.letters.length;
  return <>{shown.slice(0, at)}<b className="intro-klank-mark">{shown.slice(at, end)}</b>{shown.slice(end)}</>;
}

/**
 * "Zeg het hardop" under a word card, from the moment the Dutch word is there (IntroCard). `onStart`
 * says the word: called here, right after the line starts to follow it (the effects of one
 * component run in order), so the line always hears the word start, also when an effect runs twice.
 */
export function IntroSayLine({ text, soundOff, card, lang, onSayDone, onStart, onTurn }: { text: string; soundOff: boolean; card: RefObject<HTMLDivElement | null>; lang?: HelpLanguage; onSayDone?: () => void; onStart?: () => void; onTurn?: (mine: boolean) => void }) {
  const mode = sayMode(soundOff, surelySilent(text));
  // "Tijd per woord" (src/lib/wordTime.ts): the turn and the pause before the echo, read once per card.
  const [factor] = useState(wordTimeFactor);
  const say = useSayAloud(text, mode, () => stillInMs(card.current?.querySelector('.word-pic')), false, factor);
  useEffect(() => { onStart?.(); }, [text]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (say.done) onSayDone?.(); }, [say.done]); // eslint-disable-line react-hooks/exhaustive-deps
  // The learner's turn: from the "your turn" sign until the bar is full (Bram's open hands, IntroCard).
  useEffect(() => {
    if (!say.pulse) return undefined;
    onTurn?.(true);
    const id = setTimeout(() => onTurn?.(false), say.turn);
    return () => clearTimeout(id);
  }, [say.pulse]); // eslint-disable-line react-hooks/exhaustive-deps
  return <SayAloudLine {...say} lang={lang} />;
}

/**
 * The say-it line's state on a word card: shown (with its text) and how often the "your turn"
 * sign has played. Before it shows, the line keeps its place (hidden), so nothing below moves.
 */
export function useSayAloud(text: string, mode: SayMode, stillIn: () => number, atOnce = false, factor = 1): { shown: SayMode | null; pulse: number; turn: number; done: boolean } {
  // `atOnce`: a sentence that does not play by itself ("Zeg het zo" of a tip): the line shows at
  // once, and the "your turn" sign plays after the learner has heard it (the owner, 5 November 2026).
  const [shown, setShown] = useState<SayMode | null>(mode === 'quiet' || atOnce ? mode : null);
  const [pulse, setPulse] = useState(0);
  const [echoOver, setEchoOver] = useState(false);
  const still = useRef(stillIn);
  still.current = stillIn;
  const up = useRef(shown !== null);
  up.current = shown !== null;
  /** The mode the line was followed in before (null: this card's first). */
  const before = useRef<SayMode | null>(null);
  useEffect(() => {
    // The sound switched on or off while the line is up: it keeps its place, its text follows.
    const was = (atOnce && before.current === null) || (up.current && before.current !== null && before.current !== mode);
    before.current = mode;
    return followSayAloud(text, mode, { shown: setShown, pulse: () => setPulse((n) => n + 1), echoOver: () => setEchoOver(true) }, { stillIn: () => still.current(), factor }, was);
  }, [text, mode, atOnce, factor]);
  // Done: the bar of the first "your turn" is full and the word was said once more ("Klopte het?"),
  // or no echo comes (Continue starts to fill then, src/lib/goHold.ts). Until 23 December 2026 the
  // full bar was enough: Continue came while the voice was speaking, and a quick tap cut it off.
  // A replay (a new pulse) does not start it again.
  const [barFull, setBarFull] = useState(false);
  const turned = pulse > 0;
  useEffect(() => {
    if (!turned || barFull) return undefined;
    const id = setTimeout(() => setBarFull(true), turnMs(text, factor));
    return () => clearTimeout(id);
  }, [turned, barFull, text, factor]);
  return { shown, pulse, turn: turnMs(text, factor), done: barFull && echoOver };
}

/** The Dutch of the two lines, written here (as NlPair's nl elsewhere): importing src/i18n/nl.ts
 *  would put the whole Dutch UI in the start bundle (5 November 2026, the bundle-size check). */
const SAY_NL = { sayItAloud: 'Zeg het hardop.', sayItQuietly: 'Zeg het zachtjes, of in je hoofd.' } as const;

/** "Zeg het hardop." (or softly, in your head) in Dutch and the help language, after the lips with
 *  their sound waves: on "your turn" the lips move and the waves light up once, then all stands
 *  still. Not a button. */
export function SayAloudLine({ shown, pulse, turn = 0, lang, dutchOnly = false }: { shown: SayMode | null; pulse: number; turn?: number; lang?: HelpLanguage; dutchOnly?: boolean }) {
  const key = shown === 'quiet' ? 'sayItQuietly' : 'sayItAloud';
  const text = ui(key, lang);
  return (
    <p
      // "Jouw beurt" (sayAloud.ts turnMs): after the sound, the line lights up and the bar under it
      // fills in the time to say it again; then it is calm again. Continue is there all the time.
      // A new key starts it again after each play.
      key={pulse ? `turn-${pulse}` : 'line'}
      className={`say-aloud ${shown ? '' : 'is-waiting'}${pulse && turn ? ' is-turn' : ''}`}
      style={pulse && turn ? ({ '--turn-ms': `${turn}ms` } as React.CSSProperties) : undefined}
      aria-hidden={shown ? undefined : true}
    >
      {/* A new key replays the lips and waves (a new element starts its animation again). */}
      <SayIcon key={pulse} size={28} className={pulse ? 'is-pulsing' : ''} />
      <span className="say-aloud-text">
        {/* The Dutch keeps its own direction in a right-to-left screen (its full stop at its end,
            also when it wraps), set to the right there (styles.css). */}
        <span className="say-aloud-nl" lang="nl" dir="ltr">{SAY_NL[key]}</span>
        {/* The work-rules track is Dutch only (dutchOnly): no translation under it. */}
        {dutchOnly ? null : text.help && text.lang ? <HelpText text={text.help} lang={text.lang} /> : <span className="bi-help" lang="en">{text.en}</span>}
      </span>
      {pulse && turn ? <span className="say-aloud-bar" aria-hidden /> : null}
    </p>
  );
}

/** A saying's two lines: "Literally: a little egg" (small), then "It means: very easy" (as a word's meaning). */
function SayingLines({ literal, meaning, lang }: { literal: Bilingual; meaning: Bilingual; lang?: HelpLanguage }) {
  return (
    <div className="saying-lines">
      <p className="saying-literal">
        <span className="saying-label"><Bi text={ui('literally', lang)} /></span>
        <Bi text={literal} />
      </p>
      <p className="saying-meaning">
        <span className="saying-label"><Bi text={ui('itMeans', lang)} /></span>
        <Bi className="intro-meaning" text={meaning} />
      </p>
    </div>
  );
}

export type ChoiceState = 'right' | 'wrong' | 'picked' | '';

/** Tests only: the option a ChoiceGrid starts with as picked (a static render cannot tap one). */
let pickForTest: string | null = null;
export function setChoicePickForTest(id: string | null): void {
  pickForTest = id;
}

/**
 * How long the options of "Which one is …?" wait (ms) before they show (the owner, 12 December
 * 2026): first the question is read, then the words to pick from come. Their place is kept
 * meanwhile (only invisible, and no pick), so nothing moves; then they come in softly.
 */
export const OPTIONS_HOLD_MS = 1200;

export function ChoiceGrid<T extends { id: string }>({ options, render, correctId, locked, onAnswer, onPick, className, style, stamp = true, lang, side, holdMs = 0 }: {
  options: T[];
  /** The options wait this long (ms) before they show and can be picked (0: at once). */
  holdMs?: number;
  lang?: HelpLanguage;
  /** A control beside each card (its own button, e.g. a speaker that only plays the option). */
  side?: (w: T) => React.ReactNode;
  /** NOG EENS on a wrong pick (not in a situation, where another choice is not "wrong"). */
  stamp?: boolean;
  className?: string;
  style?: React.CSSProperties;
  /** An option's content; `state`: 'right' / 'wrong' (picked, not right) after Check, 'picked' before, else ''. */
  render: (w: T, state: ChoiceState) => React.ReactNode;
  correctId: string;
  locked: boolean;
  onAnswer: (a: Answer | null) => void;
  onPick?: (w: T) => void;
}) {
  const [picked, setPicked] = useState<string | null>(pickForTest);
  // Held back at first (holdMs), not when the answer is there already (the question seen again).
  const [held, setHeld] = useState(() => holdMs > 0 && !locked);
  const [came] = useState(held);
  useEffect(() => {
    if (!held) return undefined;
    const t = window.setTimeout(() => setHeld(false), holdMs);
    return () => window.clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (w: T) => {
    if (locked || held) return;
    sounds.tap();
    setPicked(w.id);
    onPick?.(w);
    // A tap is the answer: it is graded at once and the options lock (LessonPlayer). `given`:
    // which option it was (a rules question shows that option's own feedback).
    onAnswer({ correct: w.id === correctId, done: true, given: [w.id] });
  };
  // Number keys 1–9 pick an option, like the hints on each card say.
  useEffect(() => {
    if (locked) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      // Only with focus on the page itself, the question or an option: never while typing in a
      // field, and never behind a sheet (the emergency phrases, the pause sheet).
      const t = document.activeElement as HTMLElement | null;
      const free = !t || t === document.body || t.classList.contains('prompt') || Boolean(t.closest('.choices'));
      if (!free || t?.closest('input, textarea, select, [contenteditable="true"], [role="dialog"], [role="alertdialog"]')) return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= options.length) pick(options[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <div className={`choices ${locked ? 'checked' : ''} ${held ? 'choices-held' : came ? 'choices-came' : ''} ${className ?? ''}`} style={style} aria-hidden={held || undefined}>
      {options.map((w, i) => {
        const state: ChoiceState = locked
          ? w.id === correctId
            ? 'right'
            : w.id === picked
              ? 'wrong'
              : ''
          : w.id === picked
            ? 'picked'
            : '';
        // After Check the options stay focusable (aria-disabled, not disabled) and say what
        // they were; the number box shows a check or a cross, so colour is never the only cue.
        // After a wrong pick the right option is only outlined ("reveal"), never filled like a win.
        const card = (
          <button
            key={w.id}
            type="button"
            className={`choice ${state} ${state === 'right' && picked !== w.id ? 'reveal' : ''} ${locked && !state ? 'faded' : ''}`}
            aria-pressed={w.id === picked}
            aria-disabled={locked || undefined}
            onClick={() => pick(w)}
          >
            <span className="choice-num" aria-hidden>
              {state === 'right' ? <CheckIcon size={26} /> : state === 'wrong' ? <CloseIcon size={26} /> : i + 1}
            </span>
            {render(w, state)}
            {state === 'right' && <span className="sr-only" lang={saidLang(ui('correctAnswer', lang))}>, {srText(ui('correctAnswer', lang))}</span>}
            {state === 'wrong' && <span className="sr-only" lang={saidLang(ui('incorrect', lang))}>, {srText(ui('yourAnswer', lang))}: {srText(ui('incorrect', lang))}</span>}
            {state === 'wrong' && stamp && <WrongStamp lang={lang} />}
          </button>
        );
        return side ? <div key={w.id} className={`choice-wrap ${locked && !state ? 'faded' : ''}`}>{card}{side(w)}</div> : card;
      })}
    </div>
  );
}

/** Dutch word shown → pick the English meaning. */
export function MeaningExercise({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'meaning'>) {
  const who = wordCast(ex.word.id, 'meaning');
  const readAloud = useContext(ReadAloudMode).on;
  useEffect(() => { autoSpeak(ex.word.nl, false, 'nl', voiceFor(who)); }, [ex.word, who]);
  const pics = choicePictures(ex.word, ex.options);
  return (
    <div className="exercise">
      <Prompt text={ui('whatDoesThisMean', lang)} />
      <div className={`speaker speaker-word ${wordSize(ex.word.nl)}`}>
        <Speaker who={who} lines={[ex.word.nl]} verdict={verdict} run={run} misses={misses} />
        <div className="speaker-bubble">
          <span className="speaker-nl" lang="nl">{breakable(ex.word.nl)}</span>
          <SpeakButton text={ex.word.nl} help={lang} voice={voiceFor(who)} />
        </div>
      </div>
      <ChoiceGrid
        className="choices-rows"
        options={ex.options}
        correctId={ex.word.id}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        // "Voorlezen": each meaning can be heard in the help language, beside its card and outside
        // its tap area (as the answers of a situation): hearing never picks it.
        side={readAloud ? (w) => <HelpSay text={gloss(w.id, w.en, lang).help} lang={lang} /> : undefined}
        render={(w, state) => (
          <>
            {/* A small picture of each option (abstract words keep a text-only row). When the
                answer has no picture, no option shows one: the one row without a picture
                would give it away. */}
            {pics[ex.options.indexOf(w)] && <WordPicture className="choice-pic" id={w.id} emoji={w.emoji} size={56} />}
            {/* A wrong pick says which Dutch word that meaning is, as "What do you hear?" says what
                each word means (the owner's request, 4 November 2026). Only the wrong one: the
                right one's Dutch is the word in the bubble ("Vloertaal rustiger": say it once). */}
            {state === 'wrong' ? (
              <span className="choice-text">
                <Bi className="choice-label" text={gloss(w.id, w.en, lang)} />
                <span lang="nl" className="choice-gloss choice-gloss-nl">{breakable(w.nl)}</span>
              </span>
            ) : locked && state !== 'right' ? (
              // For the coach who reads along (the "NL" button, src/lib/coachDutch.ts): after the
              // answer the cards not picked say their Dutch word too. Never before: it would give
              // the answer away. Shown by styles.css only while "NL" is on.
              <span className="choice-text">
                <Bi className="choice-label" text={gloss(w.id, w.en, lang)} />
                <span lang="nl" className="coach-word">{breakable(w.nl)}</span>
              </span>
            ) : <Bi className="choice-label" text={gloss(w.id, w.en, lang)} />}
          </>
        )}
      />
    </div>
  );
}

/**
 * Picture cards: the DUTCH word is said and written, and the learner picks its picture (so it
 * can't be solved from the help language alone); the pictures get their Dutch names after the
 * answer. Text cards (`textOnly`): the meaning is shown and the learner picks the Dutch word.
 */
export function DutchExercise(props: Props<'dutch'>) {
  return props.ex.textOnly ? <DutchFromMeaning {...props} /> : <PictureFromDutch {...props} />;
}

/** Hear and read the Dutch word → pick its picture. */
function PictureFromDutch({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'dutch'>) {
  // Ear training (today's review): the voice of the day's turn, and the word written only after
  // the answer (before, the two pictures would be a reading match: "man" or "maan").
  const ear = ex.ear !== undefined;
  const who = ear ? CAST[ex.ear! % CAST.length] : wordCast(ex.word.id, 'dutch');
  useEffect(() => { autoSpeak(ex.word.nl, false, 'nl', voiceFor(who)); }, [ex.word, who]);
  return (
    <div className={`exercise pic-from-nl ${ear ? 'pic-by-ear' : ''}`}>
      <Prompt text={ui(ear ? 'whatDoYouHear' : 'whichPicture', lang)} />
      <div className={`speaker speaker-word ${wordSize(ex.word.nl)}`}>
        <Speaker who={who} lines={[ex.word.nl]} verdict={verdict} run={run} misses={misses} />
        <div className="speaker-bubble">
          {(!ear || locked) && <span className="speaker-nl" lang="nl">{breakable(ex.word.nl)}</span>}
          <SpeakButton text={ex.word.nl} help={lang} voice={voiceFor(who)} />
        </div>
      </div>
      <ChoiceGrid
        className={`choices-pics n${ex.options.length} ${ex.options.length % 2 ? 'odd' : 'even'}`}
        style={{ '--n': ex.options.length } as React.CSSProperties}
        options={ex.options}
        correctId={ex.word.id}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        render={(w) => (
          <>
            <WordPicture className="pic-emoji" id={w.id} emoji={w.emoji} size={110} />
            {/* The name only after the answer (before, it would be a reading match). A screen
                reader hears what the picture shows, as a sighted learner sees it. */}
            {locked
              ? <span lang="nl" className={`choice-nl ${wordSize(w.nl)}`}>{breakable(w.nl)}</span>
              : <span className="sr-only">{gloss(w.id, w.en, lang).help ?? w.en}</span>}
          </>
        )}
      />
    </div>
  );
}

/** The coach's line under "Which one is …?" before the answer (the question itself would give the word away). */
export const COACH_WHICH_WORD = 'Welk Nederlands woord betekent dit? Na het antwoord zie je het woord.';

/** The meaning shown → pick the Dutch word (text cards). */
function DutchFromMeaning({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'dutch'>) {
  const meaning = gloss(ex.word.id, ex.word.en, lang);
  const fill = (template: string | undefined, word: string | undefined) =>
    template && word ? template.replace('{word}', word) : undefined;
  // For the coach who reads along ("NL" on, src/lib/coachDutch.ts): "Welke is “de stempas”?" names
  // the answer, so before the answer the line only says what is asked; after it, the whole question.
  const coach = ui('whichOneIs', lang).nl;
  const question: Bilingual = {
    en: ui('whichOneIs').en.replace('{word}', ex.word.en),
    help: fill(lang?.ui.whichOneIs, meaning.help),
    lang,
    ...(coach ? { nl: locked ? coach.replace('{word}', ex.word.nl) : COACH_WHICH_WORD } : {}),
  };
  return (
    <div className="exercise">
      <div className="pic-question">
        <PromptWithBram text={question} word={ex.word.nl} verdict={verdict} run={run} misses={misses} quietUntilChecked kind="whichOneIs" />
      </div>
      <ChoiceGrid
        className="choices-rows choices-words hear-pick-choices"
        options={ex.options}
        correctId={ex.word.id}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        // The question first: the words come a moment later (OPTIONS_HOLD_MS).
        holdMs={OPTIONS_HOLD_MS}
        // Every card has its own speaker (as in "hear and pick"): a learner who reads little, in
        // any script, can hear the words instead of having to read them (speakers are not one of
        // the three things to tap).
        side={(w) => (
          <button type="button" className="choice-say" onClick={() => speak(w.nl)}>
            <PlayName text={w.nl} help={lang} />
            <SpeakerIcon size={24} />
          </button>
        )}
        // A wrong pick says what that word means, as "What do you hear?" does (the owner's
        // request, 4 November 2026). Only the wrong one: the right one's meaning is the question.
        render={(w, state) => (state === 'wrong' ? (
          <span className="choice-text">
            <span lang="nl" className={`choice-nl ${wordSize(w.nl)}`}>{breakable(w.nl)}</span>
            <Bi className="choice-gloss" text={gloss(w.id, w.en, lang)} />
          </span>
        ) : <span lang="nl" className={`choice-nl ${wordSize(w.nl)}`}>{breakable(w.nl)}</span>)}
      />
    </div>
  );
}

/** Only audio → pick the written Dutch word. */
export function ListenExercise({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'listen'>) {
  useEffect(() => { autoSpeak(ex.word.nl); }, [ex.word]);
  return (
    <div className="exercise">
      <PromptWithBram text={ui('whatDoYouHear', lang)} word={ex.word.nl} verdict={verdict} run={run} misses={misses} />
      <div className="listen-buttons">
        <SpeakButton text={ex.word.nl} size="lg" hideText help={lang} />
      </div>
      {/* As in the other "What do you hear?": each option has its own speaker that only plays it;
          a tap on the option itself picks it. */}
      <ChoiceGrid
        className="choices-rows choices-words hear-pick-choices"
        options={ex.options}
        correctId={ex.word.id}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        side={(w) => (
          <button type="button" className="choice-say" onClick={() => speak(w.nl)}>
            <PlayName text={w.nl} help={lang} />
            <SpeakerIcon size={24} />
          </button>
        )}
        render={(w) => (
          <span className="choice-text">
            <span lang="nl" className={`choice-nl ${wordSize(w.nl)}`}>{breakable(w.nl)}</span>
            {locked && <Bi className="choice-gloss" text={gloss(w.id, w.en, lang)} />}
          </span>
        )}
      />
    </div>
  );
}

/**
 * Guided matching: one Dutch word at a time is "on" (said, with its speaker), and the learner
 * taps its meaning among three meaning cards; then the next word. A meaning already matched
 * shows its Dutch word and is no longer a choice, so at most three cards can be tapped. A wrong
 * tap shakes that card with a small cross and the word stays. When the last pair is made,
 * Continue appears.
 */
export function MatchExercise({ ex, lang, onAnswer }: Props<'match'>) {
  // Every word has a meaning card, but only the first MATCH_ASKED are asked (matchAsked): one card is never
  // used, so the last word is never a forced tap on the only card left.
  const all = ex.words;
  const words = useMemo(() => matchAsked(all), [all]);
  // The meaning cards keep one order through the exercise (seeded by the words, so a screenshot
  // or a resumed lesson looks the same).
  const cards = useMemo(() => shuffle(all, createRng(all.map((w) => w.id).join('|').length * 7919 + all.length)), [all]);
  /** The words that got a wrong tap while they were on (fed to the review cards). */
  const missed = useRef<Set<string>>(new Set());
  /** One colleague says all the words of this matching (not a new face for every word). */
  const who = useMemo(() => wordCast(all.map((w) => w.id).join('|'), 'match'), [all]);
  const [state, setState] = useState<MatchState>(matchStart);
  /** The word on screen: it stays a moment after its pair is made (the card flashes green). */
  const [step, setStep] = useState(0);
  const done = useMemo(() => new Set(state.done), [state.done]);
  /** The pair just made: it flashes green before the next word comes on. */
  const [hit, setHit] = useState<string | null>(null);
  /** A wrong meaning: a short shake and a cross. */
  const [miss, setMiss] = useMiss<string>();
  const current = words[step];
  const finished = state.done.length >= words.length;

  useEffect(() => {
    if (!finished) autoSpeak(current.nl, false, 'nl', voiceFor(who));
  }, [current, finished, who]);

  useEffect(() => {
    if (!hit) return;
    const t = window.setTimeout(() => {
      setHit(null);
      setStep((s) => Math.min(s + 1, words.length - 1));
    }, 420);
    return () => window.clearTimeout(t);
  }, [hit, words.length]);

  const cardBox = useRef<HTMLDivElement>(null);
  useRefocus(cardBox, hit);
  /** Said to a screen reader: the pair made, or a wrong card (the cards themselves change silently). */
  const [heard, setHeard] = useState<{ nl?: string; ok: boolean; n: number } | null>(null);
  const pick = (w: (typeof words)[number]) => {
    if (hit) return;
    const r = matchTap(words, state, w.id);
    if (r.state === state) return;
    setState(r.state);
    if (r.hit) {
      sounds.correct();
      setMiss(null);
      setHit(w.id);
      setHeard((h) => ({ nl: w.nl, ok: true, n: (h?.n ?? 0) + 1 }));
      // Graded like a sentence built word by word: one stray wrong tap is forgiven, more is a mistake.
      if (r.finished) onAnswer({ ...stepGrade(r.state.wrong), missed: [...missed.current] });
    } else {
      sounds.tap();
      setMiss(w.id);
      setHeard((h) => ({ ok: false, n: (h?.n ?? 0) + 1 }));
      missed.current.add(current.id);
    }
  };

  return (
    <div className="exercise match-guided">
      <Prompt text={ui('whatDoesThisMean', lang)} kind="match" />
      <div className={`speaker speaker-word ${wordSize(current.nl)}`}>
        <Speaker who={who} lines={finished ? [] : [current.nl]} />
        <div className="speaker-bubble match-on" key={current.id}>
          <span className="speaker-nl" lang="nl">{breakable(current.nl)}</span>
          <SpeakButton text={current.nl} help={lang} voice={voiceFor(who)} />
        </div>
      </div>
      {/* Where the learner is: one dot per pair, filled when made. */}
      <div className="match-dots" aria-hidden>
        {words.map((w, i) => <span key={w.id} className={`match-dot ${done.has(w.id) ? 'is-done' : i === step ? 'is-now' : ''}`} />)}
      </div>
      {/* Always there (a live region that comes and goes is not read); the same words twice in a
          row differ by a space at the end, so they are read again. */}
      <p className="sr-only" aria-live="polite">
        {heard?.nl && <span lang="nl">{heard.nl}: </span>}
        {heard && <span lang={saidLang(ui(heard.ok ? 'correct' : 'incorrect', lang))}>{srText(ui(heard.ok ? 'correct' : 'incorrect', lang))}{heard.n % 2 ? '\u00a0' : ''}</span>}
        {/* After a pair: the next word to match, so a screen reader hears it without going back up. */}
        {heard?.ok && !finished && heard.nl !== current.nl && <span lang="nl"> {current.nl}</span>}
      </p>
      <div className="choices choices-rows match-cards" ref={cardBox}>
        {cards.map((w) => {
          const made = done.has(w.id);
          return (
            <button
              key={w.id}
              type="button"
              className={`choice match match-en ${hit === w.id ? 'match-hit' : made ? 'matched' : ''} ${miss === w.id ? 'shake match-miss' : ''}`}
              disabled={(made && hit !== w.id) || (finished && !made)}
              onClick={() => pick(w)}
              data-demo={state.done.length === 0 && !hit && w.id === current.id ? '' : undefined}
            >
              {hasPicture(w) && <WordPicture className="choice-pic" id={w.id} emoji={w.emoji} size={56} />}
              <span className="match-text">
                <Bi className="choice-label" text={gloss(w.id, w.en, lang)} />
                {made && <span className="match-made" lang="nl" dir="ltr">{breakable(w.nl)}</span>}
              </span>
              {made && <span className="match-check" aria-hidden><CheckIcon size={20} /></span>}
              {miss === w.id && <span className="match-x" aria-hidden><CloseIcon size={16} /></span>}
              {miss === w.id && <span className="sr-only" lang={saidLang(ui('incorrect', lang))}>, {srText(ui('incorrect', lang))}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * The line of "Zet het vooraan" with the words to put first marked (bold, on yellow: not only a
 * colour). The first match, written small or not.
 */
function FrontLine({ nl, phrase }: { nl: string; phrase: string }) {
  const at = nl.toLowerCase().indexOf(phrase.toLowerCase());
  if (at < 0) return <span className="build-front-line" lang="nl" dir="ltr">{nl}</span>;
  return (
    <span className="build-front-line" lang="nl" dir="ltr">
      {nl.slice(0, at)}
      <mark className="build-front-mark">{nl.slice(at, at + phrase.length)}</mark>
      {nl.slice(at + phrase.length)}
    </span>
  );
}

/**
 * The line of "Zeg dat het klaar is" with the words of its verb marked ("Ik **ruim** mijn plek
 * **op**."), as FrontLine marks the words to put first: bold, on yellow. Each word once, in order.
 */
function PastLine({ nl, verb }: { nl: string; verb: readonly string[] }) {
  const left = verb.map((v) => v.toLowerCase());
  const parts = nl.split(/(\s+)/);
  return (
    <span className="build-front-line" lang="nl" dir="ltr">
      {parts.map((part, i) => {
        const word = part.replace(/[.,!?…]+$/, '');
        const k = left.indexOf(word.toLowerCase());
        if (!word || k < 0) return part;
        left.splice(k, 1);
        return <span key={i}><mark className="build-front-mark">{word}</mark>{part.slice(word.length)}</span>;
      })}
    </span>
  );
}

/**
 * Build the sentence word by word: for each next place three words (the right one and two
 * others, lib/exercises.ts buildSteps). A right tap puts the word in the sentence; a wrong tap
 * shakes that word with a small cross and the sentence waits. No Check and no taking words
 * back: the last word grades it (one stray wrong tap is forgiven, two or more are a mistake).
 * `ex.all` (later units): all the sentence's tiles at once plus one that does not fit (allTiles),
 * in a fixed place each; a placed tile leaves an empty spot, so nothing jumps. `ex.front` ("Zet
 * het vooraan"): the line as the learner knows it, its front words marked, is in the bubble with
 * its speaker; it is built again with those words first, three words for each place. `ex.past`
 * ("Zeg dat het klaar is") the same way: the line as the learner knows it, its verb marked, built
 * again as done ("Ik heb mijn plek opgeruimd."), with "heb" beside "ben" and the verb as it was
 * beside its done form (pastSteps).
 */
/**
 * How many words of "Zet het vooraan" stand placed from the start: the marked words (`front.phrase`),
 * when the line starts with them; 0 for any other sentence to build.
 */
export function frontGiven(nl: string, front: { phrase: string } | undefined): number {
  if (!front) return 0;
  const words = tokenize(nl);
  const phrase = tokenize(front.phrase);
  const fits = phrase.length < words.length && phrase.every((w, i) => w.toLowerCase() === words[i].toLowerCase());
  return fits ? phrase.length : 0;
}

/** A sentence to build. With `preview` it is seen and heard first; a tap goes on to the tiles. */
export function BuildExercise(props: Props<'build'>) {
  const [seen, setSeen] = useState(!props.ex.preview);
  return seen || props.verdict || props.locked
    ? <BuildSteps {...props} />
    : <BuildPreview ex={props.ex} lang={props.lang} onReady={() => setSeen(true)} />;
}

/**
 * The sentence before it is built (the first one of the course): the Dutch, its meaning and its
 * voice, played once by itself. Then "Make this sentence" shows the tiles.
 */
function BuildPreview({ ex, lang, onReady }: Pick<Props<'build'>, 'ex' | 'lang'> & { onReady: () => void }) {
  const { sentence } = ex;
  const who = sentenceCast(sentence);
  const pic = useMemo(() => sentencePicture(sentence), [sentence]);
  useEffect(() => { autoSpeak(sentence.nl, false, 'nl', voiceFor(who)); }, [sentence, who]);
  return (
    <div className="exercise build-preview">
      <Prompt text={ui('tagListen', lang)} />
      <div className="speaker speaker-build">
        <Speaker who={who} lines={[sentence.nl]} />
        <div className="speaker-bubble build-bubble">
          {pic && <WordPicture className="build-pic" id={pic.id} emoji={pic.emoji} size={56} />}
          <span className="tip-phrase">
            <NlPair content nlFirst nl={<SpokenWords text={sentence.nl} />} nlClass="tip-phrase-nl" text={gloss(sentence.id, sentence.en, lang)} />
          </span>
          <SpeakButton glyph text={sentence.nl} help={lang} voice={voiceFor(who)} />
        </div>
      </div>
      <button type="button" className="btn situation-show" onClick={onReady}>
        <Bi text={ui('buildSentence', lang)} />
        <ChevronDownIcon size={24} />
      </button>
    </div>
  );
}

function BuildSteps({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'build'>) {
  // One voice per exercise: the speaker says the words and, when it is done, the whole sentence.
  const who = sentenceCast(ex.sentence);
  const pic = useMemo(() => sentencePicture(ex.sentence), [ex.sentence]);
  // Every right order (the sentence's own, then its `alt` ones): a tap that fits another order
  // goes on in that order, with that order's words offered from then on.
  const orders = useMemo(() => sentenceOrders(ex.sentence), [ex.sentence]);
  // "Zet het vooraan": the old first word and, after the front words, the subject beside the verb (frontSteps).
  // "Zeg dat het klaar is": "heb" beside "ben", and the verb as it was beside its done form (pastSteps).
  const allSteps = useMemo(() => orders.map((o, k) => (k === 0 && ex.front ? frontSteps(ex.sentence.nl, ex.tiles, ex.front, ex.salt) : k === 0 && ex.past ? pastSteps(ex.sentence.nl, ex.tiles, ex.past, ex.salt) : buildSteps(k === 0 ? ex.sentence.nl : o.join(' '), ex.tiles, 3, ex.salt))), [ex, orders]);
  const front = ex.front;
  const past = ex.past;
  // Either pattern: the line as the learner knows it is in the bubble, with its own speaker.
  const known = front ?? past;
  // All the tiles at once (never for a sentence by ear or "Zet het vooraan"): each keeps its place.
  const bank = useMemo(() => (ex.all && !ex.audio && !ex.front && !ex.past ? allTiles(ex.sentence.nl, ex.tiles, ex.salt) : null), [ex]);
  const [used, setUsed] = useState<number[]>([]);
  const [path, setPath] = useState(0);
  const words = orders[path];
  const steps = allSteps[path];
  // "Zet het vooraan": the marked words stand at the front of the line from the start (the owner,
  // 12 December 2026: it makes clearer the sentence starts with them); the rest is built after them.
  const given = useMemo(() => frontGiven(ex.sentence.nl, front), [ex.sentence.nl, front]);
  const [at, setAt] = useState(given);
  const wrongTaps = useRef(0);
  /** Every wrong tap: the word tapped and the place it was tapped for (shown after the end). */
  const [wrongs, setWrongs] = useState<{ at: number; word: string }[]>([]);
  const wrongsRef = useRef<{ at: number; word: string }[]>([]);
  /** The wrong word just tapped (a short shake and a cross). */
  const [miss, setMiss] = useMiss<string>();
  const complete = at >= words.length;
  const mark = endMark(ex.sentence.nl);
  // The marks inside the sentence, per word of the order being built (its own line, or an `alt`).
  const marks = useMemo(() => wordMarks(orderLine(ex.sentence, words)), [ex.sentence, words]);
  // A long sentence keeps room for two rows from the start, so the words below never jump.
  const twoRows = ex.sentence.nl.length > 24;
  // Built by ear (later units): the sentence is played at the start and its speaker is there all
  // along; the meaning shows only at the end. The words keep their own speakers.
  const byEar = Boolean(ex.audio);
  useEffect(() => { if (byEar) autoSpeak(ex.sentence.nl, false, 'nl', voiceFor(who)); }, [byEar, ex.sentence, who]);

  const tiles = useSettledTiles();
  const bankBox = useRef<HTMLDivElement>(null);
  useRefocus(bankBox, at);
  // `slot`: the tile's place in the bank (all tiles at once); its shake is that tile's only.
  const tap = (w: string, slot?: number) => {
    if (locked || complete || tiles.settling()) return;
    const order = nextTileOrder(orders, words.slice(0, at), w, path);
    const missKey = slot === undefined ? w : `#${slot}`;
    if (order >= 0) {
      tiles.changed();
      speak(w, false, 'nl', voiceFor(who));
      setMiss(null);
      if (slot !== undefined) setUsed((u) => [...u, slot]);
      if (order !== path) setPath(order);
      const built = orders[order];
      const next = at + 1;
      setAt(next);
      if (next >= built.length) onAnswer({ ...stepGrade(wrongTaps.current, BUILD_FORGIVEN_TAPS), done: true, line: orderLine(ex.sentence, built), missed: [...new Set(wrongsRef.current.map((x) => built[x.at]))] });
    } else {
      // The same wrong tile again is the same mistake (as in the line after the sentence).
      if (!wrongsRef.current.some((x) => x.at === at && x.word === w)) wrongTaps.current += 1;
      wrongsRef.current = [...wrongsRef.current, { at, word: w }];
      setWrongs(wrongsRef.current);
      sounds.tap();
      setMiss(missKey);
    }
  };
  // The bubble's speaker: "Zet het vooraan" plays the line as it was (the new order shows only by
  // building it), and the new sentence once it is built; else the sentence, held back as before.
  // Built in another right order (an `alt`): that order is said, and lit (the owner, 23 November 2026).
  const builtLine = complete ? orderLine(ex.sentence, words) : ex.sentence.nl;
  const bubbleSay = known ? (complete || locked ? ex.sentence.nl : known.nl) : builtLine;
  const sayShown = Boolean(known) || byEar || wrongs.length > 0 || complete || locked;
  // The built sentence is played by itself once it is right (src/components/LessonPlayer.tsx): the tile of
  // the word being said lights up, when the tiles are the words of that very line (not another order).
  const lit = useWordLight(bubbleSay, complete && tilesMatchLine(words, bubbleSay));
  // The speed chosen on the slider that shows when the sentence is done (src/lib/speakSpeed.ts).
  const [speed] = useSpeakSpeed();
  const tileButton = (t: string, label: string, slot?: number) => {
    const key = slot === undefined ? t : `#${slot}`;
    return (
      <>
        <button
          type="button"
          className={`tile tile-with-say ${miss === key ? 'shake tile-miss' : ''}`}
          lang="nl"
          disabled={locked}
          onClick={() => tap(t, slot)}
          // The first right tile, for the one-time show of how it works (components/ShowHow.tsx).
          data-demo={at === 0 && !locked && nextTileOrder(orders, [], t, path) >= 0 ? '' : undefined}
        >
          {/* Written small at the first place too (tileLabel); the tap is checked on the word itself. */}
          {breakable(label)}
          {miss === key && <span className="tile-x" aria-hidden><CloseIcon size={14} /></span>}
          {miss === key && <span className="sr-only" lang={saidLang(ui('incorrect', lang))}>, {srText(ui('incorrect', lang))}</span>}
        </button>
        <button
          type="button"
          className="tile-say"
          onClick={(e) => {
            e.stopPropagation();
            speak(t, false, 'nl', voiceFor(who));
          }}
        >
          <PlayName text={label} help={lang} />
          <SpeakerIcon size={22} />
        </button>
      </>
    );
  };

  return (
    // data-nl: the sentence, for the tap counter (scripts/max3) now that its speaker waits.
    <div className="exercise build-steps" data-nl={ex.sentence.nl}>
      {ex.earlier && <p className="build-earlier"><NlPair nl="Uit een eerdere les" nlClass="build-earlier-nl" text={ui('fromEarlier', lang)} /></p>}
      <Prompt text={ui(front ? 'buildFront' : past ? 'buildPast' : byEar ? 'buildListen' : 'buildSentence', lang)} />
      <div className={`speaker speaker-build ${byEar ? 'build-by-ear' : ''} ${known ? 'build-front' : ''}`}>
        <Speaker who={who} lines={[bubbleSay, ...words]} verdict={verdict} run={run} misses={misses} />
        {/* The meaning, large in the help language, with the sentence's picture word and a
            speaker: hearing the Dutch is the listen-and-build form of the task. */}
        <div className="speaker-bubble build-bubble">
          {/* The whole sentence is held back until a wrong tap or the end: before that, hearing
              it would give the order away (the words' own speakers stay). */}
          {/* By ear the speaker is the task (large, first); otherwise it is optional, at the end. */}
          {sayShown && byEar && <SpeakButton size="lg" hideText text={bubbleSay} help={lang} voice={voiceFor(who)} />}
          {pic && !known && <WordPicture className="build-pic" id={pic.id} emoji={pic.emoji} size={56} />}
          {front && <FrontLine nl={front.nl} phrase={front.phrase} />}
          {past && <PastLine nl={past.nl} verb={past.verb} />}
          {(!byEar || complete || locked) && <Bi className="bubble-text build-gloss" text={gloss(ex.sentence.id, ex.sentence.en, lang)} />}
          {/* "Zet het vooraan": the Dutch line as it was is in this bubble, so its speaker stays with it.
              Otherwise the speaker plays the Dutch sentence: it stands with the tiles (answer line). */}
          {sayShown && !byEar && known && <SpeakButton glyph text={bubbleSay} help={lang} voice={voiceFor(who)} />}
        </div>
      </div>
      {/* The sentence so far (each word says itself on a tap), with a dashed slot where the next word goes. */}
      <div className={`answer-line ${twoRows ? 'answer-two' : ''} ${verdict ? `answer-${verdict}` : ''}`} aria-live="polite" lang="nl" dir="ltr">
        {verdict === 'wrong' && <WrongStamp lang={lang} />}
        {/* Right: no check here, the feedback below has it ("Vloertaal rustiger": say it once);
            a screen reader still hears it. */}
        {verdict === 'right' && (
          <span className="sr-only" lang={saidLang(ui('correctAnswer', lang))}>{srText(ui('correctAnswer', lang))}</span>
        )}
        {words.slice(0, at).map((w, i) => {
          // A placed word says itself on a tap (the owner, 20 December 2026: "als ik op een woord
          // klik wil ik de uitspraak van dat woord zelf kunnen horen"), in the voice of the
          // exercise and at the speed of the slider. A speaker, not a choice: it changes nothing.
          const placed = (
            <button
              type="button" lang="nl"
              className={`tile tile-placed tile-hear${i < given && path === 0 ? ' tile-given' : ''}${i === lit ? ' tile-lit' : ''}`}
              onClick={() => speak(w, false, 'nl', voiceFor(who), speed)}
            >
              {breakable(w)}
            </button>
          );
          // The mark after this word in the sentence ("stil."), once it is placed (wordMarks): kept
          // with its word, so a new row never starts with it.
          return marks[i]
            ? <span key={i} className="tile-with-dot">{placed}<span className="answer-dot" aria-hidden>{marks[i]}</span></span>
            : <Fragment key={i}>{placed}</Fragment>;
        })}
        {!complete && <span className="tile-next" aria-hidden />}
        {/* The sentence's end mark, there from the start (lib/exercises.ts endMark): a question shows
            it is one. Not a tile; dimmed until the sentence is done. */}
        {mark && <span className={complete ? 'answer-end is-done' : 'answer-end'} aria-hidden>{mark}</span>}
        {/* The replay speaker, at the end of the Dutch sentence. Not read out with the sentence (live region off). */}
        {sayShown && !byEar && !known && (
          <span className="answer-say" aria-live="off">
            <SpeakButton glyph text={bubbleSay} help={lang} voice={voiceFor(who)} speed={speed} />
          </span>
        )}
      </div>
      {/* Done: the tiles are gone from below, so there is room to slow the voice down and say the sentence along. */}
      {(complete || locked) && !known && <SpeedSlider lang={lang} />}
      {/* All the tiles at once (later units): one row per tile, each in its own place; a placed
          one leaves an empty spot of its size. Written small, as at the first place (tileLabel). */}
      {!complete && bank && (
        <ul className="tile-bank tile-steps tile-all" dir="ltr" ref={bankBox as RefObject<HTMLUListElement | null>}>
          {bank.map((t, k) => (used.includes(k)
            ? <li key={k} className="tile-slot tile-slot-used" aria-hidden><span className="tile tile-spot">{breakable(tileLabel(t, 0, ex.sentence.nl))}</span><span className="tile-say-spot" /></li>
            : <li key={k} className="tile-slot">{tileButton(t, tileLabel(t, 0, ex.sentence.nl), k)}</li>))}
        </ul>
      )}
      {/* Three words for the next place; each has its own small speaker that only plays it. */}
      {!complete && !bank && (
        <div className="tile-bank tile-steps" dir="ltr" key={at} ref={bankBox}>
          {steps[at].map((t) => (
            <span key={t} className="tile-slot">{tileButton(t, tileLabel(t, at, ex.sentence.nl))}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Hear a word → type it. Forgiving about capitals, articles and one typo. A learner who can't
 * write Latin letters taps letter tiles instead (the word's letters, shuffled, plus a few
 * extra ones); the default for help languages in another script. The keyboard stays one tap
 * away, and the grading is the same either way.
 */
export function TypeExercise(props: Props<'type'>) {
  // Decided once per exercise, so a change in Settings never swaps it halfway.
  const [pick] = useState(() => typeAsPick(props.ex, props.lang));
  return pick ? <HearPickWritten {...props} /> : <TypeWriting {...props} />;
}

/**
 * "Type what you hear" for a learner who reads only a non-Latin script: hear the word and pick
 * it from three written Dutch words, each with its own speaker (hearing never picks). After
 * Check the word's picture shows on its card, and every card says what it means.
 */
function HearPickWritten({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'type'>) {
  useEffect(() => { autoSpeak(ex.word.nl); }, [ex.word]);
  return (
    <div className="exercise hear-pick">
      <PromptWithBram text={ui('whatDoYouHear', lang)} word={ex.word.nl} verdict={verdict} run={run} misses={misses} />
      <div className="listen-buttons">
        <SpeakButton text={ex.word.nl} size="lg" hideText help={lang} />
      </div>
      <ChoiceGrid
        className="choices-rows choices-words hear-pick-choices"
        options={ex.options ?? [ex.word]}
        correctId={ex.word.id}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        side={(w) => (
          <button type="button" className="choice-say" onClick={() => speak(w.nl)}>
            <PlayName text={w.nl} help={lang} />
            <SpeakerIcon size={24} />
          </button>
        )}
        render={(w) => (
          <>
            {/* After Check the heard word shows its picture, on its own card (always in view). */}
            {locked && w.id === ex.word.id && hasPicture(w) && <WordPicture className="choice-pic hear-pick-pic" id={w.id} emoji={w.emoji} size={56} />}
            <span className="choice-text">
              <span lang="nl" className={`choice-nl ${wordSize(w.nl)}`}>{breakable(w.nl)}</span>
              {locked && <Bi className="choice-gloss" text={gloss(w.id, w.en, lang)} />}
            </span>
          </>
        )}
      />
    </div>
  );
}

/**
 * Real dictation. With the keyboard: a text field and Check (the learner says when the word is
 * finished). With letter tiles (Settings, the default for a help language in another script):
 * the word letter by letter, three tiles for each next letter (lib/letters.ts letterSteps); a
 * wrong tile shakes and the word waits; the last letter grades it (one stray wrong tile is
 * forgiven, two or more are a mistake, as in build and match).
 */
function TypeWriting({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'type'>) {
  const [value, setValue] = useState('');
  // Decided once per exercise, so a change in Settings never swaps it halfway.
  const [mode] = useState(() => writingInput(lang));
  const steps = useMemo(() => letterSteps(ex.word.nl, createRng(ex.word.id.length * 7919 + ex.word.nl.length)), [ex.word]);
  const [at, setAt] = useState(0);
  const wrongTaps = useRef(0);
  const [miss, setMiss] = useMiss<number>();
  useEffect(() => { autoSpeak(ex.word.nl); }, [ex.word]);
  const lookalikes = useMemo(() => typedLookalikes(ex), [ex]);
  const typed = (v: string) => {
    setValue(v);
    if (!v.trim()) return onAnswer(null);
    const r = checkTyped(v, ex.word.nl, lookalikes);
    onAnswer({ correct: r !== 'wrong', almost: r === 'almost' });
  };
  const tiles = useSettledTiles();
  const triedWrong = useRef(new Set<string>());
  const letterBox = useRef<HTMLDivElement>(null);
  useRefocus(letterBox, at);
  const tapTile = (i: number) => {
    if (locked || at >= steps.length || tiles.settling()) return;
    const step = steps[at];
    if (step.options[i] !== step.answer) {
      // The same wrong tile again is the same mistake.
      if (!triedWrong.current.has(`${at}:${i}`)) wrongTaps.current += 1;
      triedWrong.current.add(`${at}:${i}`);
      sounds.tap();
      setMiss(i);
      return;
    }
    tiles.changed();
    sounds.tap();
    setMiss(null);
    const v = value + step.answer.text;
    setValue(v);
    setAt(at + 1);
    if (at + 1 >= steps.length) {
      onAnswer({ ...stepGrade(wrongTaps.current), done: true });
    }
  };
  return (
    <div className="exercise">
      <PromptWithBram text={ui('typeWhatYouHear', lang)} word={ex.word.nl} verdict={verdict} run={run} misses={misses} />
      <div className="listen-buttons">
        <SpeakButton text={ex.word.nl} size="lg" hideText help={lang} />
      </div>
      {mode === 'keys' && locked && checkTyped(value, ex.word.nl, lookalikes) === 'almost' ? (
        // Almost (one typo, the article): the learner's own answer stays, with the part that
        // differs marked in it; the right spelling is on the label below, once.
        <div className={`type-input type-display type-almost ${verdict ? `type-${verdict}` : ''}`} lang="nl" dir="ltr">
          {typoMarks(value, ex.word.nl).map((p, i) => (p.typo ? <mark key={i} className="type-typo">{p.text}</mark> : <span key={i}>{p.text}</span>))}
        </div>
      ) : mode === 'keys' ? (
        <input
          lang="nl"
          dir="ltr"
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          readOnly={locked}
          aria-invalid={verdict === 'wrong' || undefined}
          className={`type-input ${verdict ? `type-${verdict}` : ''}`}
          value={value}
          placeholder="…"
          aria-label={srText(ui('yourAnswer', lang))}
          onChange={(e) => typed(e.target.value)}
          // Enter (or the phone keyboard's Done) checks the word, as the Check button does.
          enterKeyHint="done"
          onKeyDown={(e) => {
            if (e.key !== 'Enter' || locked || !value.trim()) return;
            e.preventDefault();
            const r = checkTyped(value, ex.word.nl, lookalikes);
            onAnswer({ correct: r !== 'wrong', almost: r === 'almost', done: true });
          }}
        />
      ) : (
        <>
          {/* The word so far, as on a keyboard. */}
          <div className="type-answer-row" dir="ltr">
            <output
              lang="nl"
              className={`type-input type-display ${verdict ? `type-${verdict}` : ''} ${value ? '' : 'type-empty'}`}
              aria-label={srText(ui('yourAnswer', lang))}
              aria-live="polite"
            >
              {value.replace(/ /g, ' ')}
              {!locked && <span className="type-caret" aria-hidden />}
            </output>
          </div>
          {at < steps.length && (
            <div className="letter-bank letter-steps" dir="ltr" key={at} ref={letterBox}>
              {steps[at].options.map((t, i) => (
                <button
                  key={`${at}-${i}`}
                  type="button"
                  lang="nl"
                  className={`letter-tile letter-${t.kind === 'extra' ? 'letter' : t.kind} ${miss === i ? 'shake letter-miss' : ''}`}
                  disabled={locked}
                  aria-label={t.kind === 'space' ? srText(ui('spaceKey', lang)) : t.label}
                  onClick={() => tapTile(i)}
                  data-demo={at === 0 && !locked && t === steps[0].answer ? '' : undefined}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

/**
 * Complete the conversation: a colleague says a Dutch line, the learner picks the reply. What the
 * colleague said shows in English + help language after the answer (not before).
 * Reversed (`ex.reverse`, later units): "your" reply is given (heard, with what it means) and the
 * learner picks what the colleague asked.
 */
export function ChatExercise(props: Props<'chat'>) {
  return props.ex.reverse ? <ChatReversed {...props} /> : <ChatForward {...props} />;
}

function ChatForward({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'chat'>) {
  const { prompt, reply } = ex.dialogue;
  const [picked, setPicked] = useState<ChatLine | null>(null);
  // Once answered, the bubble has the right reply, also after a wrong pick (the owner, 14 December
  // 2026: only the right answer, shown once and said). The feedback below says it was wrong.
  const said = picked && locked ? reply : picked;
  const mine = picked && locked ? 'right' : '';
  // The colleague asks; "you" are a neutral person icon (MeAvatar), speaking with a voice that
  // follows the gender question (lib/voices.ts learnerVoice). The colleague talks while the line plays.
  const myVoice = learnerVoice(lang?.gender);
  // The pick before "Wat zeg je?" on the sentence of "Probeer het vandaag" (lib/exercises.ts
  // workPick): the tip's colleague, as on the turn after it, and the moment over their line.
  const them = ex.work ? tipCast(ex.work.tip, lang?.gender) : castFor(prompt.id, colleaguesOf(lang?.gender));
  const moment = ex.work ? mapText(gloss(ex.work.when.id, ex.work.when.en, lang), dropAsk) : undefined;
  useEffect(() => { if (prompt.nl) autoSpeak(prompt.nl, false, 'nl', voiceFor(them)); }, [prompt, them]);
  const themTalking = useTalking(prompt.nl ? [prompt.nl] : []);
  // After a right answer it's your turn: "you" say the reply (and talk while it is read out),
  // while the colleague listens. Before that you listen, then think about your answer.
  const replyTurn = verdict === 'right' && picked ? [picked.nl] : [];
  const meTalking = useTalking(replyTurn, replyTurn.length > 0);
  return (
    <div className="exercise">
      <Prompt text={ui(moment ? 'speakTurnPrompt' : 'completeChat', lang)} />
      <div className="chat">
        <div className="chat-row chat-them">
          <span className="chat-char"><Character who={them} mood={moodFor(verdict, 'idle', true)} talking={themTalking && !meTalking} /></span>
          {moment ? (
            <div className="chat-bubble situation-text say-work-when">
              <span className="say-work-kicker"><Bi text={ui('workTryWhen', lang)} /></span>
              {prompt.nl ? <SituationText text={moment} said={prompt.nl} who={them} lang={lang} /> : (
                <span className="help-say-row">
                  <Bi text={moment} />
                  <HelpSay text={moment.help} en={moment.en} lang={lang} cut={cutDutch()} />
                </span>
              )}
            </div>
          ) : (
          <div className="chat-bubble">
            <span className="chat-line" lang="nl"><SpokenWords text={prompt.nl} /></span>
            <SpeakButton glyph text={prompt.nl} help={lang} voice={voiceFor(them)} />
            {/* What was asked: only after the answer. First the learner listens and reads the
                Dutch (the speaker, and every reply has its own); with the translation in view
                the chat could be solved without understanding the colleague. No extra button
                for it ("vertaling" would be a fourth thing to tap next to the three replies). In the
                first units (ex.hint, PROGRESSION.chatHint) it is there from the start: support that fades. */}
            {(locked || ex.hint) && (
              <span className="chat-hint">
                <Bi text={gloss(prompt.id, prompt.en, lang)} />
                <ModeSay text={gloss(prompt.id, prompt.en, lang).help} lang={lang} />
              </span>
            )}
          </div>
          )}
        </div>
        <div className="chat-row chat-me">
          <div className={`chat-bubble chat-bubble-me ${mine}`} aria-live="polite">
            {/* Word by word light (the owner, 9 December 2026): the reply lights up as it is said. */}
            {/* With its own speaker, as the colleague's line (the owner, 9 December 2026): hear the reply again. */}
            {said ? (
              <>
                <span className="chat-line" lang="nl"><SpokenWords text={said.nl} /></span>
                <SpeakButton glyph text={said.nl} help={lang} voice={myVoice} />
                {/* After the answer its meaning is here, once (the choices are gone then). */}
                {locked && <ChatMeaning line={said} lang={lang} />}
              </>
            ) : <span className="chat-blank" aria-hidden />}
          </div>
          <span className="chat-char"><MeAvatar className={reactClass(verdict, run, misses)} /></span>
        </div>
      </div>
      <ChatChoices ex={ex} lang={lang} locked={locked} onAnswer={onAnswer} correctId={reply.id} voice={myVoice} onPick={setPicked} />
    </div>
  );
}

/** The chat the other way round: your answer is there, which question did the colleague ask? */
function ChatReversed({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'chat'>) {
  const { prompt, reply } = ex.dialogue;
  const [picked, setPicked] = useState<ChatLine | null>(null);
  // Once answered, the bubble has the right question, also after a wrong pick (as ChatForward).
  const asked = picked && locked ? prompt : picked;
  const theirs = picked && locked ? 'right' : '';
  const myVoice = learnerVoice(lang?.gender);
  const them = castFor(prompt.id, colleaguesOf(lang?.gender));
  // "You" say your answer first; after a right pick the colleague's question is said.
  useEffect(() => { autoSpeak(reply.nl, false, 'nl', myVoice); }, [reply, myVoice]);
  const meTalking = useTalking([reply.nl]);
  const askTurn = verdict === 'right' && picked ? [picked.nl] : [];
  const themTalking = useTalking(askTurn, askTurn.length > 0);
  return (
    <div className="exercise chat-reversed">
      <Prompt text={ui('chatWhichQuestion', lang)} />
      <div className="chat">
        <div className="chat-row chat-them">
          <span className="chat-char"><Character who={them} mood={moodFor(verdict, 'idle', true)} talking={themTalking && !meTalking} /></span>
          <div className={`chat-bubble chat-bubble-ask ${theirs}`} aria-live="polite">
            {asked ? (
              <>
                <span className="chat-line" lang="nl"><SpokenWords text={asked.nl} /></span>
                <SpeakButton glyph text={asked.nl} help={lang} voice={voiceFor(them)} />
                {locked && <ChatMeaning line={asked} lang={lang} />}
              </>
            ) : <span className="chat-blank chat-blank-q" aria-hidden>?</span>}
          </div>
        </div>
        <div className="chat-row chat-me">
          <div className="chat-bubble chat-bubble-me chat-bubble-given">
            <span className="chat-line" lang="nl"><SpokenWords text={reply.nl} /></span>
            <SpeakButton glyph text={reply.nl} help={lang} voice={myVoice} />
            {/* What you answered, always under it. */}
            <span className="chat-hint">
              <Bi text={gloss(reply.id, reply.en, lang)} />
              <ModeSay text={gloss(reply.id, reply.en, lang).help} lang={lang} />
            </span>
          </div>
          <span className="chat-char"><MeAvatar className={reactClass(verdict, run, misses)} /></span>
        </div>
      </div>
      <ChatChoices ex={ex} lang={lang} locked={locked} onAnswer={onAnswer} correctId={prompt.id} voice={voiceFor(them)} onPick={setPicked} />
    </div>
  );
}

/** A picked line's meaning under it in the chat, after the answer (with "Voorlezen" in the help language). */
function ChatMeaning({ line, lang }: { line: ChatLine; lang?: HelpLanguage }) {
  return (
    <span className="chat-hint">
      <Bi text={gloss(line.id, line.en, lang)} />
      <ModeSay text={gloss(line.id, line.en, lang).help} lang={lang} />
    </span>
  );
}

/**
 * The three lines to pick from in a chat, each with its own speaker (hearing never picks it). Gone
 * once answered (the owner, 14 December 2026: "Ik heet Sara." stood there twice): the speech bubble
 * then has the right line, with its meaning, also after a wrong pick (the feedback below says it
 * was wrong), and it is said aloud (LessonPlayer). So the answer is on the screen once.
 */
function ChatChoices({ ex, lang, locked, onAnswer, correctId, voice, onPick }: Pick<Props<'chat'>, 'ex' | 'lang' | 'locked' | 'onAnswer'> & {
  correctId: string;
  voice: Parameters<typeof speak>[3];
  onPick: (o: ChatLine) => void;
}) {
  if (locked) return null;
  return (
    <ChoiceGrid
      className="choices-rows chat-choices"
      options={ex.options}
      correctId={correctId}
      locked={locked}
      lang={lang}
      onAnswer={onAnswer}
      // The tap is the answer; the right line is then said (LessonPlayer).
      onPick={onPick}
      side={(o) => (
        <span className="choice-sides">
          <button
            type="button"
            className="choice-say"
            onClick={() => speak(o.nl, false, 'nl', voice)}
          >
            <PlayName text={o.nl} help={lang} />
            <SpeakerIcon size={24} />
          </button>
        </span>
      )}
      // No meaning here: before the answer it would give it away, after it the choices are gone.
      // Each line lights up word by word while its own speaker says it (the owner, 9 December 2026).
      render={(o) => (
        <span className="choice-text">
          <span lang="nl" className="choice-nl"><SpokenWords text={o.nl} /></span>
        </span>
      )}
    />
  );
}

/** Tests only: the answer "Snap je het?" starts with as given (a static render cannot tap one). */
let snapStepForTest: 'ok' | 'asked' | null = null;
export function setSnapStepForTest(step: 'ok' | 'asked' | null): void {
  snapStepForTest = step;
}

/** The Dutch of the lines of "Snap je het?" (their help language: the UI key). */
const SNAP_NL: Partial<Record<UiKey, string>> = {
  snapQuestion: 'Snap je het?',
  snapYes: 'Ja, oké.',
  snapGoodAsk: 'Goed dat je het vraagt!',
  snapRight: 'Goed verstaan!',
  snapAskBetter: 'Zie je? Even vragen was beter.',
};

/**
 * "Snap je het?" in today's review (lib/spaced.ts snapLines; the owner's request, 5 November 2026):
 * learners who are ashamed not to understand nod, and nodding is a risk at work. A colleague says a
 * sentence the learner knows at the real pace (src/lib/tempo.ts), once, without the text, and asks
 * "Snap je het?". The two answers are what you would say at work, in Dutch with the help language
 * under it:
 *  - "Ja, oké." → what does it mean (three meanings), at once. Right: a short "Goed verstaan!".
 *    Wrong: "Zie je? Even vragen was beter.", and the sentence slowly, with its text and meaning.
 *  - "Kunt u dat herhalen?" (l.understand's sentence, said in your voice) → the colleague says it
 *    again slowly, "Goed dat je het vraagt!", then the same question.
 * Before the question there is no speaker (a colleague does not repeat it unasked: asking is the
 * way to hear it again); after asking one plays it slowly. At most three things to tap: the two
 * answers, then the three meanings. Only the meaning counts (LessonPlayer), and it does not come
 * back at the end (lib/exercises.ts comesBack): asking costs nothing.
 */
export function SnapExercise({ ex, lang, locked, onAnswer, verdict, run, misses }: Props<'snap'>) {
  const { sentence, ask } = ex;
  const them = snapColleague(sentence);
  const theirVoice = voiceFor(them);
  const myVoice = learnerVoice(lang?.gender);
  const [step, setStep] = useState<'heard' | 'ok' | 'asked'>(() => snapStepForTest ?? 'heard');
  const promptRef = useRef<HTMLHeadingElement>(null);
  // Once, at the real pace, whatever the learner's tempo: as a colleague says it.
  useEffect(() => { autoSpeakAt(sentence.nl, 'real', theirVoice); }, [sentence, theirVoice]);
  // Asked: "Kunt u dat herhalen?" in your voice, then the sentence slowly (when your line ends, or
  // after a few seconds when no end comes: a phone without a voice for it).
  useEffect(() => {
    if (step !== 'asked') return;
    let done = false;
    let timer = 0;
    let off = () => {};
    const again = () => {
      if (done) return;
      done = true;
      off();
      window.clearTimeout(timer);
      autoSpeakAt(sentence.nl, 'slow', theirVoice);
    };
    off = onSpeech((text, on) => { if (text === ask.nl && !on) again(); });
    timer = window.setTimeout(again, 4000);
    speak(ask.nl, false, 'nl', myVoice);
    return () => { done = true; off(); window.clearTimeout(timer); };
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps
  // A new question on the same screen: a screen reader starts there.
  useEffect(() => {
    if (step !== 'heard') promptRef.current?.focus({ preventScroll: true });
  }, [step]);
  // A wrong meaning: the sentence slowly, now with its text and meaning in the bubble.
  useEffect(() => {
    if (verdict !== 'wrong') return;
    const t = window.setTimeout(() => autoSpeakAt(sentence.nl, 'slow', theirVoice), 450);
    return () => window.clearTimeout(t);
  }, [verdict]); // eslint-disable-line react-hooks/exhaustive-deps
  const themTalking = useTalking([sentence.nl]);
  const meTalking = useTalking(step === 'asked' ? [ask.nl] : [], false);
  const answer = (to: 'ok' | 'asked') => {
    if (step !== 'heard') return;
    sounds.tap();
    setStep(to);
  };
  // Number keys 1 and 2 answer, like the numbers on the two cards.
  useEffect(() => {
    if (step !== 'heard') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const t = document.activeElement as HTMLElement | null;
      const free = !t || t === document.body || t.classList.contains('prompt') || Boolean(t.closest('.snap-answers'));
      if (!free || t?.closest('[role="dialog"], [role="alertdialog"]')) return;
      if (e.key === '1') answer('ok');
      if (e.key === '2') answer('asked');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const said = step === 'ok' ? SNAP_NL.snapYes : step === 'asked' ? ask.nl : null;
  const note: UiKey | null = step === 'asked' ? 'snapGoodAsk' : verdict === 'right' ? 'snapRight' : verdict === 'wrong' ? 'snapAskBetter' : null;
  const answers = [
    { id: 'ok' as const, nl: SNAP_NL.snapYes!, text: ui('snapYes', lang) },
    { id: 'asked' as const, nl: ask.nl, text: gloss(ask.id, ask.en, lang) },
  ];
  return (
    <div className="exercise snap">
      <h2 className="prompt" tabIndex={-1} ref={promptRef}>
        {step === 'heard'
          ? <NlPair nlFirst nl={SNAP_NL.snapQuestion} nlClass="snap-prompt-nl" text={ui('snapQuestion', lang)} />
          : <Bi text={ui('whatDoesThisMean', lang)} />}
      </h2>
      <div className="chat">
        <div className="chat-row chat-them">
          <span className="chat-char"><Character who={them} mood={moodFor(verdict, 'idle', true)} talking={themTalking && !meTalking} /></span>
          <div className="chat-bubble snap-bubble">
            {locked ? (
              <>
                <span className="chat-line" lang="nl"><SpokenWords text={sentence.nl} /></span>
                <SpeakButton glyph slow text={sentence.nl} help={lang} voice={theirVoice} />
                <span className="chat-hint">
                  <Bi text={gloss(sentence.id, sentence.en, lang)} />
                </span>
              </>
            ) : step === 'asked' ? (
              // Asked: it may be heard again, slowly (the text still hidden: the question is what it means).
              <SpeakButton glyph slow hideText text={sentence.nl} help={lang} voice={theirVoice} />
            ) : (
              <span className="chat-blank chat-blank-q snap-blank" aria-hidden>…</span>
            )}
          </div>
        </div>
        <div className="chat-row chat-me">
          <div className="chat-bubble chat-bubble-me" aria-live="polite">
            {said ? <span className="chat-line" lang="nl">{said}</span> : <span className="chat-blank" aria-hidden />}
          </div>
          <span className="chat-char"><MeAvatar className={reactClass(verdict, run, misses)} /></span>
        </div>
      </div>
      {note && (
        <p className={`snap-note snap-note-${note}`} aria-live="polite">
          <NlPair nlFirst nl={SNAP_NL[note]} nlClass="snap-note-nl" text={ui(note, lang)} />
        </p>
      )}
      {step === 'heard' ? (
        <div className="choices choices-rows chat-choices snap-answers">
          {answers.map((a, i) => (
            <button key={a.id} type="button" className={`choice snap-answer snap-answer-${a.id}`} onClick={() => answer(a.id)}>
              <span className="choice-num" aria-hidden>{i + 1}</span>
              <span className="choice-text">
                <span lang="nl" className="choice-nl">{a.nl}</span>
                {/* The Dutch is the answer itself, above: no second Dutch line for the coach. */}
                <Bi className="choice-gloss" text={{ ...a.text, nl: undefined }} />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <ChoiceGrid
          className="choices-rows snap-meanings"
          options={ex.options}
          correctId={sentence.id}
          locked={locked}
          lang={lang}
          onAnswer={onAnswer}
          // No STRAKS WEER: it does not come back (comesBack); the note says what to take from it.
          stamp={false}
          render={(o, state) => (state === 'wrong' ? (
            <span className="choice-text">
              <Bi className="choice-label" text={gloss(o.id, o.en, lang)} />
              <span lang="nl" className="choice-gloss choice-gloss-nl">{breakable(o.nl)}</span>
            </span>
          ) : <Bi className="choice-label" text={gloss(o.id, o.en, lang)} />)}
        />
      )}
    </div>
  );
}

/** "How it works here": one Dutch workplace custom, with the sentence to use. Not graded. */
export function TipCard({ ex, lang, onAnswer, soundOff = false, onSayDone }: Props<'tip'> & {
  /** "Zonder geluid" (or "Ik kan nu niet luisteren"): the say-it line asks to say it softly. */
  soundOff?: boolean;
  /** "Zeg het hardop" is done (its bar is full): Continue fills then (src/lib/goHold.ts). */
  onSayDone?: () => void;
}) {
  const { tip, part } = ex;
  // The speed chosen on the slider of the "Zeg het zo" page (src/lib/speakSpeed.ts), shared with "Hoe zeg je het?".
  const [speed] = useSpeakSpeed();
  // "Zeg het hardop" under "Zeg het zo" too (the owner, 5 November 2026): at once (the phrase does
  // not play by itself), the "your turn" sign after the learner has heard it.
  const sayModeHere = sayMode(soundOff, surelySilent(tip.phrase.nl));
  const sayLine = useSayAloud(tip.phrase.nl, sayModeHere, () => 0, true);
  // First listen, then say it, then record (the owner, 12 December 2026): with sound, an arrow
  // points at the speaker until the phrase is played; "Zeg het hardop" shows once it has sounded
  // (the first "your turn"), and "Neem jezelf op" once its bar is full. Without sound: as before.
  const listenFirst = sayModeHere === 'aloud';
  const [tapped, setTapped] = useState(false);
  useEffect(() => {
    if (part === 'read' || !listenFirst) return undefined;
    return onSpeech((said, speaking) => { if (speaking && said === tip.phrase.nl) setTapped(true); });
  }, [part, listenFirst, tip.phrase.nl]);
  const heard = !listenFirst || sayLine.pulse > 0;
  const [recordReady, setRecordReady] = useState(false);
  useEffect(() => {
    if (!heard || recordReady) return undefined;
    const id = setTimeout(() => setRecordReady(true), sayLine.turn);
    return () => clearTimeout(id);
  }, [heard, recordReady, sayLine.turn]);
  // "Zeg het hardop" is done when its bar is full ("Neem jezelf op" comes then, recordReady) and the
  // phrase was said once more; without sound there is no echo to wait for.
  const sayDone = recordReady && (!listenFirst || sayLine.done);
  useEffect(() => { if (part === 'say' && sayDone) onSayDone?.(); }, [part, sayDone]); // eslint-disable-line react-hooks/exhaustive-deps
  const talking = useTalking([tip.phrase.nl]);
  // Said: the colleague opens a hand to the learner while the bar runs, as Bram does on a word card.
  const [myTurn, setMyTurn] = useState(false);
  useEffect(() => {
    if (part !== 'say' || !sayLine.pulse) return undefined;
    setMyTurn(true);
    const id = setTimeout(() => setMyTurn(false), sayLine.turn);
    return () => clearTimeout(id);
  }, [part, sayLine.pulse, sayLine.turn]);
  useEffect(() => { onAnswer({ correct: true }); }, [tip, part, onAnswer]);
  // On its own page the explanation grows into the room above Continue (src/components/useFitText.ts).
  const fitRef = useRef<HTMLDivElement>(null);
  useFitText(fitRef, part === 'read', `${tip.id}|${lang?.code ?? ''}`);
  const read = part !== 'say';
  const say = part !== 'read';
  const badge = (
    <div className="tip-badge">
      {/* The help language large; the Dutch name is a small label under it. */}
      <span className="tip-badge-text tip-badge-swap">
        <NlPair nl="Zo werkt het hier" nlClass="tip-badge-nl" className="tip-badge-main" text={ui('cultureBadge', lang)} />
      </span>
    </div>
  );
  const phrase = (
    <div className={`tip-say ${part === 'say' ? 'tip-say-page' : ''}`}>
      <span className="tip-say-label"><Bi text={ui('sayThis', lang)} /></span>
      <div className="tip-say-row">
        <span className="tip-char"><Character who={tipCast(tip, lang?.gender)} mood={myTurn ? 'yourTurn' : 'idle'} talking={talking && !myTurn} size={part === 'say' ? 120 : 96} /></span>
        <div className="speaker-bubble tip-bubble">
          <span className="tip-phrase">
            <NlPair content nlFirst nl={<SpokenWords text={tip.phrase.nl} />} nlClass="tip-phrase-nl" text={gloss(tip.phrase.id, tip.phrase.en, lang)} />
          </span>
          <span className="tip-speak">
            <SpeakButton glyph text={tip.phrase.nl} help={lang} voice={voiceFor(tipCast(tip, lang?.gender))} speed={part === 'say' ? speed : undefined} />
            {/* "Tap here first": until the phrase is played, on the "Zeg het zo" page with sound. */}
            {part === 'say' && listenFirst && !tapped && !dutchUi(lang) && <TapHere className="tip-speak-hand" width={38} />}
          </span>
        </div>
      </div>
      {/* Slow the voice down to say it along with the lit words. */}
      {part === 'say' && <SpeedSlider lang={lang} />}
      {part === 'say' && !dutchUi(lang) && <SayAloudLine {...sayLine} shown={heard ? sayLine.shown : null} lang={lang} />}
      {part === 'say' && !dutchUi(lang) && sayModeHere === 'aloud' && <RecordYourself lang={lang} hidden={sayLine.shown !== 'aloud' || !recordReady} />}
    </div>
  );
  // Page 2 of the tip: only "Say it like this" and the phrase, big. The badge and the title were on
  // the page before (the back arrow leads there); a screen reader still hears the title first.
  if (!read) {
    return (
      <div className="exercise tip tip-page-say">
        {/* Without the coach's Dutch line: a screen reader would say the title twice. */}
        <h2 className="prompt sr-only"><Bi text={{ ...gloss(tip.id, tip.title, lang), nl: undefined }} /></h2>
        {phrase}
      </div>
    );
  }
  const text = splitClosing(tipBody(tip, lang), lang);
  // A tip about rights: "not checked by an expert yet" with who can help, and once the law check is
  // more than 90 days old, how old it is (src/lib/tipText.ts rightsTipNotes; fase 4).
  const notes = rightsTipNotes(tip, lang);
  const rest = tip.brief && part === 'read' ? noEllipsis(shortTip(text.body, TIP_SENTENCES, sentences(text.body.en).map((_, i) => i).filter((i) => !tip.lead?.includes(i)))) : null;
  return (
    <div ref={fitRef} className={`exercise tip ${part === 'read' ? 'tip-page-read' : ''}`}>
      {badge}
      {/* The tip's drawing, big (the owner, 12 December 2026: so it is clear at a glance what the
          tip is about; until then a 28 px stamp in the badge). */}
      <div className="tip-pic" aria-hidden><WordPicture id="" emoji={tip.emoji} size={120} /></div>
      <h2 className="prompt tip-title"><Bi text={gloss(tip.id, tip.title, lang)} /></h2>
      {/* In Belgium (docs/taal-belgie.md): a Dutch tip that differs there says so; a Belgian tip says it is new. */}
      {tipNlOnly(tip) && <BeNote lang={lang} />}
      {isTaalBeId(tip.id) && <BeNote lang={lang} kind="beta" />}
      {/* The first sentences (the lead); the whole tip is in Hulp › Zo werkt het hier. On a page of
          its own (part 'read') without the "…": that only made the learner look for more here. */}
      <TipBody text={say ? shortTip(text.body, TIP_SENTENCES, tip.lead, tip.phrase.nl) : noEllipsis(shortTip(text.body, TIP_SENTENCES, tip.lead, tip.phrase.nl))} lang={lang} tip={tip} />
      {/* For who came from another country (src/content/abroad.ts): sick and home, WW abroad, A1. */}
      <AbroadLine tip={tip} lang={lang} />
      {say && phrase}
      {/* How old the explanation is: in view, a calm line (a warning stays visible, docs/rustiger.md). */}
      {notes.stale && <p className="be-note be-note-beta tip-law-stale" role="note"><Bi text={notes.stale} /></p>}
      {/* Who can help (the tip's closing line, cut off above) or else what these tips are; with a
          tip about rights also that no expert has checked it yet. Text only: nothing more to tap. */}
      <InfoMore className="tips-note-more" label={ui(rest ? 'infoMore' : 'tipsAbout', lang)}>
        {/* The very first tip shows one sentence (tip.brief); the others are here. */}
        {rest && <TipBody text={rest} lang={lang} tip={tip} />}
        {/* Read aloud in the help language too, as on the "Zo werkt het hier" page. */}
        <p className="tips-note"><Bi text={text.closing ?? ui('tipsNote', lang)} /><HelpSay text={(text.closing ?? ui('tipsNote', lang)).help} en={(text.closing ?? ui('tipsNote', lang)).en} lang={lang} cut={cutDutch({ tip })} /></p>
        {notes.notChecked && <p className="tips-note tips-not-checked"><Bi text={notes.notChecked} /></p>}
      </InfoMore>
      <SourceNote id={tip.id} lang={lang} />
    </div>
  );
}

/**
 * "Zo zeggen ze het": a saying in a lesson of another topic (src/content/sayings.ts), after the
 * sayings unit. A colleague says it (read aloud in their voice), the picture and "Literally" show
 * what the words say, "It means" what it means. Not graded; "What does she mean?" comes next.
 */
export function SayingCard({ ex, lang, onAnswer }: Props<'saying'>) {
  const { saying } = ex;
  const who = tipCast(sayingQuestion(saying), lang?.gender);
  const talking = useTalking([saying.nl]);
  useEffect(() => {
    autoSpeak(saying.nl, false, 'nl', voiceFor(who));
    onAnswer({ correct: true });
  }, [saying, who, onAnswer]);
  return (
    <div className="exercise tip saying">
      <div className="tip-badge">
        <span className="tip-badge-emoji" aria-hidden><WordPicture id="" emoji="💬" size={28} /></span>
        {/* The card's heading (it has no question): focus moves here on a new exercise, as to a
            question's .prompt (LessonPlayer), so a screen reader starts here and not on <body>. */}
        <span className="tip-badge-text tip-badge-swap" role="heading" aria-level={2} data-prompt tabIndex={-1} style={{ outline: 'none' }}>
          <NlPair nl="Zo zeggen ze het" nlClass="tip-badge-nl" className="tip-badge-main" text={ui('sayingBadge', lang)} />
        </span>
      </div>
      <div className="tip-say-row">
        <span className="tip-char"><Character who={who} talking={talking} size={96} /></span>
        <div className="speaker-bubble tip-bubble">
          <span className="tip-phrase"><span lang="nl" className="tip-phrase-nl saying-nl"><SpokenWords text={saying.nl} /></span></span>
          <SpeakButton glyph text={saying.nl} help={lang} voice={voiceFor(who)} />
        </div>
      </div>
      <div className="card saying-card">
        <WordPicture className="saying-picture" id={saying.id} emoji={saying.emoji} size={116} />
        <SayingLines literal={gloss(`${saying.id}.lit`, saying.literal, lang)} meaning={gloss(`${saying.id}.m`, saying.meaning, lang)} lang={lang} />
      </div>
    </div>
  );
}

/** A text's sentences (moved to lib/dutch.ts; kept here for older imports). */
export { sentences };

/** The help text as lines, one per sentence; a folded text's closing "…" stays on the last line. */
function helpLines(text: string): string[] {
  const lines = sentences(text);
  if (lines.length > 1 && lines[lines.length - 1] === '…') lines.splice(-2, 2, `${lines[lines.length - 2]} …`);
  return lines;
}

/** A shortened tip without its closing "…". */
const noEllipsis = (t: Bilingual): Bilingual => mapText(t, (line) => line.replace(/\s*…$/u, ''));

/** Sentences of a tip shown in a lesson. */
export const TIP_SENTENCES = 3;

/** At most this many sentences of a help text whose sentences do not line up with the English. */
export const TIP_FALLBACK_MAX = 4;

/** The sentences at `idx` (in order), with "…" when some are left out. */
function pickSentences(parts: readonly string[], idx: readonly number[]): string {
  const shown = [...new Set(idx)].filter((i) => i >= 0 && i < parts.length).sort((a, b) => a - b);
  const head = shown.map((i) => parts[i]).join(' ');
  return shown.length < parts.length ? `${head} …` : head;
}

/**
 * Which sentences of a help text to show when its sentences do not line up one to one with the
 * English (another count), so the lead's indices can't be used: the first one, then up to
 * TIP_FALLBACK_MAX in all, preferring those with a number ("112", "0800-7000") or a key term of
 * the lead or the phrase ("Juridisch Loket", "Pas op, glad!"); else the first TIP_SENTENCES.
 */
export function fallbackLead(help: readonly string[], keys: readonly string[]): number[] {
  const terms = [...new Set(keys.map((k) => k.toLowerCase()))];
  const score = (t: string) => {
    const low = t.toLowerCase();
    return terms.filter((k) => low.includes(k)).length + (/\p{Nd}/u.test(t) ? 1 : 0);
  };
  const ranked = help.map((t, i) => ({ i, sc: score(t) })).filter(({ i, sc }) => i > 0 && sc > 0).sort((a, b) => b.sc - a.sc || a.i - b.i);
  const picked = [0, ...ranked.slice(0, TIP_FALLBACK_MAX - 1).map(({ i }) => i)];
  for (let i = 1; picked.length < TIP_SENTENCES && i < help.length; i++) if (!picked.includes(i)) picked.push(i);
  return picked.sort((a, b) => a - b);
}

/** Words that say what a sentence is about: numbers, names and Dutch terms (written with a capital
 *  inside a sentence, or with a digit), and the words of the phrase. */
function keyTerms(enLead: readonly string[], phrase?: string): string[] {
  const words = (t: string) => t.split(/[\s,;:()"“”«»!?.]+/u).filter(Boolean);
  const fromEn = enLead.flatMap((t) => words(t).filter((w, k) => /\p{Nd}/u.test(w) || (k > 0 && /^\p{Lu}/u.test(w) && w.length >= 2)));
  const fromPhrase = phrase ? words(phrase).filter((w) => w.length >= 4) : [];
  return [...fromEn, ...fromPhrase];
}

/**
 * A tip's text for a lesson: its first TIP_SENTENCES sentences, or the tip's `lead` (the
 * sentences the situation and the phrase need), in English and in the help language each, with
 * "…" when there is more (the full text stays on the "Zo werkt het hier" page). The lead's
 * indices are of the English sentences; a help text with another number of sentences gets the
 * sentences picked by fallbackLead instead.
 */
export function shortTip(text: Bilingual, n = TIP_SENTENCES, lead?: readonly number[], phrase?: string): Bilingual {
  const en = sentences(text.en);
  const idx = lead ?? Array.from({ length: n }, (_, i) => i);
  const cut = (parts: readonly string[], at: readonly number[]) => (parts.length <= n && !lead ? parts.join(' ') : pickSentences(parts, at));
  // The help language, and the coach's Dutch line (src/lib/coachDutch.ts), each cut the same way.
  const other = (line: string | undefined) => {
    if (line === undefined) return undefined;
    const parts = sentences(line);
    if (!lead || parts.length === en.length) return cut(parts, idx);
    return pickSentences(parts, fallbackLead(parts, keyTerms(idx.map((i) => en[i] ?? ''), phrase)));
  };
  return { ...text, en: cut(en, idx), help: other(text.help), nl: other(text.nl) };
}

/** The tip's text (no "more" button: Continue is the only choice on a tip). */
function TipBody({ text, lang, tip }: { text: Bilingual; lang?: HelpLanguage; tip: CultureTip }) {
  const terms = tip.terms ?? [];
  // The Dutch key terms in bold, once on the page, in the large text only (not in the small English).
  const seen = new Set<string>();
  const voiceTip = useVoiceTip(lang);
  return (
    <div className="tip-body">
      <div className="help-say-row">
        <p>
          {text.help && text.lang ? (
            // The help language one sentence per line (short lines read more easily than a
            // block), English small under it.
            <span className="bi bi-swap tip-lines" dir={text.lang.dir === 'rtl' ? 'rtl' : undefined}>
              <span className="bi-en">
                {helpLines(text.help).map((line, i) => (
                  <span key={i} className="tip-line" lang={langTag(text.lang!.code)} dir={text.lang!.dir}>{withTerms(line, text.lang!, terms, seen)}</span>
                ))}
              </span>
              <span className="bi-help" lang="en" dir={text.lang.dir === 'rtl' ? 'ltr' : undefined}>{text.en}</span>
              <CoachLine nl={text.nl} />
            </span>
          ) : (
            // English only, or Dutch only (the work-rules track): one sentence per line too, as
            // easy-read guidelines advise (the owner, 8 November 2026).
            <span className="bi tip-lines">
              <span className="bi-en" lang={text.lang?.code === 'nl' ? 'nl' : 'en'}>
                {helpLines(text.lang?.code === 'nl' ? text.help ?? text.en : text.en).map((line, i) => (
                  <span key={i} className="tip-line">{withTerms(line, undefined, terms, seen)}</span>
                ))}
              </span>
              {text.lang?.code !== 'nl' && <CoachLine nl={text.nl} />}
            </span>
          )}
        </p>
        <HelpSay text={text.help} en={text.en} lang={lang} cut={cutDutch({ tip })} onSay={voiceTip.onSay} />
      </div>
      {voiceTip.line}
    </div>
  );
}

/** The heading of each kind of situation (src/content/culture.ts SituationAsk). */
const ASK_PROMPT = { whatdo: 'whatDoYouDo', whatsay: 'whatDoYouSay', which: 'whatIsRight' } as const;

/** "What do you do?" (or "What do you say?", "What is right?"): pick the usual answer to a workplace situation. */
export function SituationExercise({ ex, lang, locked, onAnswer, verdict }: Props<'situation'>) {
  const { tip } = ex;
  const best = tip.options.find((o) => o.best)!;
  const who = tipCast(tip, lang?.gender);
  const said = tip.situation.nl;
  // The heading asks the question ("What do you do?"), so the text does not ask it again.
  const full = gloss(tip.situation.id, tip.situation.en, lang);
  const text = tip.situation.ask === 'which' ? full : mapText(full, dropAsk);
  // The Dutch in the situation ("Zeg maar jij, hoor!") is said by the character, as in a chat.
  useEffect(() => { if (said) autoSpeak(said, false, 'nl', voiceFor(who)); }, [said, who]);
  const talking = useTalking(said ? [said] : [], Boolean(said));
  // First the situation alone, then "Show the answers" and the three answers on the same page: the
  // learner reads (or hears) the situation and thinks what to do before the answers come (the
  // owner's idea, 2 November 2026: not everything at once). In the retry round it was read before,
  // so the answers are there at once.
  const firstRound = useContext(ComesBack);
  const [shown, setShown] = useState(!firstRound);
  const open = shown || Boolean(verdict) || locked;
  const answers = useRef<HTMLDivElement>(null);
  const revealed = useRef(false);
  // With the keyboard (or a switch), the focus moves to the first answer; after a tap it does not:
  // a ring on answer 1 would look like it is chosen, or the right one.
  const byKeys = useRef(false);
  useEffect(() => {
    if (!revealed.current || !byKeys.current) return;
    answers.current?.querySelector<HTMLElement>('.choice')?.focus({ preventScroll: true });
  }, [shown]);
  // The first answer appears where the button was: a quick second tap (a double tap) must not
  // answer it. The answers take no taps for a moment after they appear.
  const [settling, setSettling] = useState(false);
  useEffect(() => {
    if (!shown || !revealed.current) return undefined;
    setSettling(true);
    const t = window.setTimeout(() => setSettling(false), 400);
    return () => window.clearTimeout(t);
  }, [shown]);
  return (
    <div className="exercise situation">
      <Prompt text={ui(ASK_PROMPT[tip.situation.ask ?? 'whatdo'], lang)} />
      <div className="speaker">
        <span className="speaker-char"><Character who={who} mood={moodFor(verdict, 'thinking', true)} talking={talking && !verdict} /></span>
        <div className={`speaker-bubble situation-text ${said ? 'situation-says' : ''}`}>
          {said ? (
            <SituationText text={text} said={said} who={who} lang={lang} />
          ) : (
            // Much help-language text: the device reads it aloud when it has a voice for it.
            <span className="help-say-row">
              <Bi text={text} />
              <HelpSay text={text.help} en={text.en} lang={lang} cut={cutDutch({ tip })} />
            </span>
          )}
        </div>
      </div>
      {open ? (
        <div ref={answers} className={`situation-answers ${revealed.current ? 'situation-answers-in' : ''}`} style={settling ? { pointerEvents: 'none' } : undefined}>
          <ChoiceGrid
            className="choices-rows"
            options={ex.options}
            correctId={best.id}
            locked={locked}
            lang={lang}
            onAnswer={onAnswer}
            stamp={false}
            // Each answer can be heard in the help language too (its recording, else the phone's
            // voice; HelpSay), beside the card and outside its tap area, as the Dutch speakers of
            // a chat: a learner who reads little can follow three answers of ten words each. A
            // tap on it only reads; it never picks the answer (the UX evaluation, 4 November 2026).
            side={(o) => <HelpSay text={gloss(o.id, o.en, lang).help} en={o.en} lang={lang} cut={cutDutch({ tip })} />}
            render={(o) => <Bi text={gloss(o.id, o.en, lang)} />}
          />
        </div>
      ) : (
        <button type="button" className="btn situation-show" onClick={(e) => { revealed.current = true; byKeys.current = e.detail === 0; setShown(true); }}>
          <Bi text={ui('showAnswers', lang)} />
          <ChevronDownIcon size={24} />
        </button>
      )}
    </div>
  );
}
