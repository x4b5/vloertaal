import { useState } from 'react';
import { ui } from '../i18n';
import type { HelpLanguage, UiKey } from '../i18n/types';
import { setWordTimeStep, WORD_TIME_NL, WORD_TIME_STEPS, wordTimeStep } from '../lib/wordTime';
import { Bi } from './Bi';
import { SlowIcon } from './Icons';
import { NlPair } from './NlPair';

/** The name of each step ("Tijd per woord", src/lib/wordTime.ts), left (most time) to right. */
export const WORD_TIME_KEYS: readonly UiKey[] = ['wordTimeLots', 'wordTimeMore', 'tempoNormal', 'wordTimeLess', 'wordTimeLittle'];

/** Two arrows forward: "less time", at the fast end of the slider. */
export const FastIcon = ({ size = 28 }: { size?: number }) => (
  <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable="false">
    <path d="M3.5 6.5L10.5 12l-7 5.5zM12.5 6.5L19.5 12l-7 5.5z" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

/**
 * The slider of "Tijd per woord": five steps, from "Veel tijd" (the turtle, left) to "Weinig tijd"
 * (right), left to right in every language (a scale), with the chosen step's name under it. In
 * Settings (WordTimeSetting) and on a new word's card itself (IntroCard, the owner, 20 December
 * 2026: "bij de woordkaarten ook het tempo kunnen bepalen"). The choice is saved at once;
 * `onStep` lets the page show its effect.
 */
export function WordTimeSlider({ lang, onStep }: { lang?: HelpLanguage; onStep?: (step: number) => void }) {
  const [step, setStep] = useState(wordTimeStep);
  const name = ui(WORD_TIME_KEYS[step], lang);
  return (
    <>
      <label className="wt-slider" dir="ltr">
        <span className="sr-only"><Bi text={ui('wordTime', lang)} /></span>
        <SlowIcon size={30} />
        <input
          type="range" min={0} max={WORD_TIME_STEPS - 1} step={1} value={step}
          aria-valuetext={`${WORD_TIME_NL[step]}${name.help ? ` (${name.help})` : ''}`}
          onChange={(e) => {
            const s = Number(e.currentTarget.value);
            setStep(s);
            setWordTimeStep(s);
            onStep?.(s);
          }}
        />
        <FastIcon size={28} />
      </label>
      <p className="wt-now" aria-live="polite">
        <NlPair nlFirst nl={WORD_TIME_NL[step]} text={name} nlClass="wt-now-nl" />
      </p>
    </>
  );
}
