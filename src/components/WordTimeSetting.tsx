import { useEffect, useRef, useState, type ReactElement } from 'react';
import { langTag, ui } from '../i18n';
import type { HelpLanguage, UiKey } from '../i18n/types';
import type { Word } from '../content/types';
import { stillMotion } from '../lib/calm';
import { ECHO_GAP_MS, turnMs } from '../lib/sayAloud';
import { wordTimeFactor, wordTimeStep } from '../lib/wordTime';
import { Bi } from './Bi';
import { IntroCard, wordAfterMeaningMs } from './Exercises';
import { SayIcon, SpeakerIcon } from './Icons';
import { NlPair } from './NlPair';
import { WordTimeSlider } from './WordTimeSlider';

/** The names of the steps: with the slider (src/components/WordTimeSlider.tsx). */
export { WORD_TIME_KEYS } from './WordTimeSlider';

/** The word of the example and of "Probeer het": a short, first word with a picture. */
const SAMPLE: Word = { id: 'w.helm', nl: 'de helm', en: 'the helmet', emoji: '⛑️' };
/** About how long the voice takes to say a short word (only for the picture of the four parts). */
const SAY_ABOUT_MS = 1000;

export type WordTimePart = 'see' | 'hear' | 'say' | 'again';
const PART_KEYS: Record<WordTimePart, UiKey> = { see: 'wordTimeSee', hear: 'wordTimeHear', say: 'wordTimeSay', again: 'wordTimeHearAgain' };
const PART_NL: Record<WordTimePart, string> = { see: 'Het woord verschijnt', hear: 'De stem zegt het', say: 'Jij zegt het', again: 'De stem zegt het nog een keer' };

/**
 * The four parts of a new word's card at a factor, in ms, for the picture on the page: the wait
 * before the Dutch word, the voice, the learner's turn, and the pause plus the voice once more.
 * The voice's own time does not change with the slider (that is "Tempo").
 */
export function wordTimeParts(factor: number, text = SAMPLE.nl): { part: WordTimePart; ms: number }[] {
  return [
    { part: 'see', ms: wordAfterMeaningMs(factor) },
    { part: 'hear', ms: SAY_ABOUT_MS },
    { part: 'say', ms: turnMs(text, factor) },
    { part: 'again', ms: Math.round(ECHO_GAP_MS * factor) + SAY_ABOUT_MS },
  ];
}

/** An eye: "the word appears". */
const EyeIcon = ({ size = 20 }: { size?: number }) => (
  <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable="false">
    <path d="M2.5 12s3.6-6.5 9.5-6.5S21.5 12 21.5 12s-3.6 6.5-9.5 6.5S2.5 12 2.5 12z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="3" fill="currentColor" />
  </svg>
);
const PART_ICON: Record<WordTimePart, (size: number) => ReactElement> = {
  see: (s) => <EyeIcon size={s} />,
  hear: (s) => <SpeakerIcon size={s} />,
  say: (s) => <SayIcon size={s} />,
  again: (s) => <SpeakerIcon size={s} />,
};

const noAnswer = () => {};

/**
 * "Tijd per woord" in Settings (Lessen): a slider of five steps, from "Veel tijd" (the turtle,
 * left) to "Weinig tijd" (right), left to right in every language (a scale). Under it the four
 * parts of a word's card as a bar, each part as long as it takes, so the learner sees what changes;
 * and "Probeer het", which shows a real word card with the chosen time (a new one on each tap).
 */
export function WordTimeSetting({ lang, soundOff }: { lang?: HelpLanguage; soundOff: boolean }) {
  const [step, setStep] = useState(wordTimeStep);
  const [demo, setDemo] = useState(0);
  const demoRef = useRef<HTMLDivElement>(null);
  const parts = wordTimeParts(wordTimeFactor(step));
  const total = parts.reduce((n, p) => n + p.ms, 0);
  const tag = lang ? langTag(lang.code) : 'nl';
  const seconds = (ms: number) => `${(ms / 1000).toLocaleString(tag, { maximumFractionDigits: 1 })} s`;
  useEffect(() => {
    if (demo) demoRef.current?.scrollIntoView?.({ block: 'nearest', behavior: stillMotion() ? 'auto' : 'smooth' });
  }, [demo]);
  return (
    <div className="wt">
      <p className="max3-hint max3-hint-top"><Bi text={ui('wordTimeHint', lang)} /></p>
      <WordTimeSlider lang={lang} onStep={setStep} />
      {/* The four parts of a word's card, each as wide as it takes; the legend says what they are. */}
      <div className="wt-bar" dir="ltr" aria-hidden>
        {parts.map((p) => (
          <span key={p.part} className={`wt-seg wt-seg-${p.part}`} style={{ flexGrow: p.ms }}>{PART_ICON[p.part](18)}</span>
        ))}
      </div>
      <ol className="wt-parts">
        {parts.map((p) => (
          <li key={p.part} className={`wt-part wt-part-${p.part}`}>
            <span className="wt-dot" aria-hidden>{PART_ICON[p.part](18)}</span>
            <span className="wt-part-name"><NlPair nl={PART_NL[p.part]} text={ui(PART_KEYS[p.part], lang)} nlClass="wt-part-nl" /></span>
            <span className="wt-part-s" dir="ltr">{seconds(p.ms)}</span>
          </li>
        ))}
      </ol>
      <p className="wt-total" dir="ltr" aria-hidden>≈ {seconds(total)}</p>
      <p className="max3-hint"><Bi text={ui('wordTimeVoice', lang)} /></p>
      <button type="button" className="btn btn-ghost wt-try" onClick={() => setDemo((n) => n + 1)}>
        <NlPair nlFirst nl="Probeer het" text={ui('wordTimeTry', lang)} className="wt-try-help" nlClass="wt-try-nl" />
      </button>
      {demo > 0 && (
        <div className="wt-demo" ref={demoRef} key={demo}>
          <IntroCard ex={{ kind: 'intro', word: SAMPLE }} lang={lang} locked={false} onAnswer={noAnswer} soundOff={soundOff} demo />
        </div>
      )}
    </div>
  );
}
