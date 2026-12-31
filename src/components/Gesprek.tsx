import { useEffect, useMemo, useRef, useState } from 'react';
import { gloss, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { autoSpeak, canSay, speak } from '../lib/audio';
import { breakable } from '../lib/dutch';
import type { GesprekTurn } from '../lib/gesprekTurns';
import { learnerVoice, voiceFor } from '../lib/voices';
import { Bi } from './Bi';
import { BramSays } from './BramSays';
import { castFor, Character, colleaguesOf, useTalking, type CharacterId } from './Characters';
import { ChromeBack } from './ChromeBack';
import { ChevronIcon, SpeakerIcon } from './Icons';
import { NlPair } from './NlPair';
import { useVoices } from './useVoices';
import '../gesprek.css';

/** Topics whose lines name who speaks: "Ik ben Jada", "ik ben je nieuwe buurvrouw". */
const FIXED: Record<string, CharacterId> = { 'u.firstday': 'jada', 'u.society': 'jada', 'be.u.society': 'jada' };

/** The other person of a topic's conversation: one and the same, all the way through. */
export function gesprekPartner(unitId: string, lang?: HelpLanguage): CharacterId {
  return FIXED[unitId] ?? castFor(unitId, colleaguesOf(lang?.gender));
}

/** What is on the screen at once: at most one line of the other person and the learner's answer. */
export function gesprekSteps(turns: readonly GesprekTurn[]): GesprekTurn[][] {
  const steps: GesprekTurn[][] = [];
  for (const turn of turns) {
    const last = steps[steps.length - 1];
    if (last?.length === 1 && last[0].role === 'them' && turn.role === 'me') last.push(turn);
    else steps.push([turn]);
  }
  return steps;
}

export type GesprekAt = 'intro' | number | 'end';

/**
 * "Een gesprek": a topic's conversation of 4 to 6 turns (src/content/gesprekken.ts), after its last
 * lesson and from the topic's page. The other person says a line (heard by itself), the learner
 * says the answer aloud; what was said stays above, as in a chat on a phone. The second time the
 * learner's own lines are hidden: only the meaning, until "Hoor het".
 *
 * Nothing is recorded, scored or stored. At most three things to tap: the other line, the
 * learner's own line, and on.
 */
export function Gesprek({ unitId, turns, lang, onBack, onDone, start = 'intro', byHeart = false }: {
  unitId: string;
  turns: readonly GesprekTurn[];
  lang?: HelpLanguage;
  /** The back arrow. */
  onBack: () => void;
  /** "Later" on the first page and "Klaar" at the end. */
  onDone: () => void;
  /** Screenshots: the page to start on, and the round from memory. */
  start?: GesprekAt;
  byHeart?: boolean;
}) {
  useVoices();
  const [at, setAt] = useState<GesprekAt>(start);
  const [memory, setMemory] = useState(byHeart);
  /** The step whose hidden line the learner asked for ("Hoor het"). */
  const [shown, setShown] = useState<number | null>(null);
  const steps = useMemo(() => gesprekSteps(turns), [turns]);
  const them = gesprekPartner(unitId, lang);
  const rtl = lang?.dir === 'rtl';
  const dir = rtl ? 'rtl' : undefined;
  const now = typeof at === 'number' ? steps[at] : undefined;
  const heard = now?.find((t) => t.role === 'them')?.line.nl;
  const talking = useTalking(heard ? [heard] : [], false);

  useEffect(() => {
    if (heard) autoSpeak(heard, false, 'nl', voiceFor(them));
  }, [heard, at, them]);

  // A new step: the focus goes to it (a screen reader reads it), and it is in view.
  const nowRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; if (start === 'intro') return; }
    nowRef.current?.focus({ preventScroll: true });
    if (typeof at === 'number' && at > 0) window.scrollTo(0, document.documentElement.scrollHeight);
    else window.scrollTo(0, 0);
  }, [at, start]);

  const go = (from: number) => setAt(from < steps.length ? from : 'end');
  const again = () => { setMemory(true); setShown(null); setAt(0); };

  const row = (turn: GesprekTurn, current: boolean) => {
    const mine = turn.role === 'me';
    const voice = mine ? learnerVoice(lang?.gender) : voiceFor(them);
    const hidden = mine && current && memory && shown !== at;
    const hear = () => {
      if (hidden && typeof at === 'number') setShown(at);
      speak(turn.line.nl, false, 'nl', voice);
    };
    return (
      <div key={turn.line.id} className={`gp-row gp-${turn.role} ${current ? 'gp-now' : 'gp-past'}`}>
        {!mine && current && <span className="gp-face" aria-hidden><Character who={them} size={92} talking={talking} /></span>}
        <div className="gp-bubble">
          {mine && current && <span className="gp-say"><Bi text={ui('sayItAloud', lang)} /></span>}
          <span className="gp-text">
            {!hidden && <span className="gp-line" lang="nl" dir="ltr">{breakable(turn.line.nl)}</span>}
            {current && <Bi className={hidden ? 'gp-help gp-help-only' : 'gp-help'} text={gloss(turn.line.id, turn.line.en, lang)} />}
          </span>
          {current && (hidden || canSay(turn.line.nl, voice)) && (
            <button type="button" className={`btn gp-hear max3-say ${hidden ? 'gp-hear-wide' : ''}`} onClick={hear} aria-label={hidden ? undefined : `${ui('samenHear', lang).help ?? ui('samenHear', lang).en}`}>
              <SpeakerIcon size={24} />
              {hidden && <Bi className="btn-label" text={ui('samenHear', lang)} />}
            </button>
          )}
        </div>
      </div>
    );
  };

  const main = (label: React.ReactNode, onClick: () => void, className: string) => (
    <button type="button" className={`btn btn-go btn-primary ${className}`} onClick={onClick} dir={dir}>
      {label}
      <span className="btn-block" aria-hidden><ChevronIcon size={26} /></span>
    </button>
  );
  const quiet = (label: React.ReactNode, className: string) => (
    <button type="button" className={`btn btn-ghost ${className}`} onClick={onDone} dir={dir}>{label}</button>
  );

  let body: React.ReactNode;
  let foot: React.ReactNode;
  if (at === 'intro') {
    body = (
      <div className="gp-intro">
        <span className="gp-intro-cast" aria-hidden><Character who={them} size={150} /></span>
        <p className="gp-intro-text"><Bi text={ui('gesprekIntro', lang)} /></p>
        <p className="gp-note muted"><Bi text={ui('samenNoScore', lang)} /></p>
      </div>
    );
    foot = (
      <>
        {main(<Bi className="btn-label" text={ui('start', lang)} />, () => go(0), 'gp-go')}
        {quiet(<Bi className="btn-label" text={ui('certLater', lang)} />, 'gp-later')}
      </>
    );
  } else if (at === 'end') {
    body = (
      <div className="gp-end" ref={nowRef} tabIndex={-1}>
        <BramSays text={ui('gesprekEnd', lang)} tail="down" />
        <span className="gp-end-cast" aria-hidden><Character who="bram" mood="pleased" size={150} /></span>
      </div>
    );
    // The first time the second round is the yellow one; after it, on.
    const done = <Bi className="btn-label" text={ui('samenStop', lang)} />;
    foot = memory ? main(done, onDone, 'gp-done') : (
      <>
        {main(<Bi className="btn-label" text={ui('gesprekAgain', lang)} />, again, 'gp-again')}
        {quiet(done, 'gp-done')}
      </>
    );
  } else {
    body = (
      <div className="gp-chat">
        {steps.slice(0, at).flatMap((s) => s.map((t) => row(t, false)))}
        <div className="gp-step" key={`${memory}-${at}`} ref={nowRef} tabIndex={-1}>{steps[at].map((t) => row(t, true))}</div>
      </div>
    );
    foot = main(<Bi className="btn-label" text={ui('samenNext', lang)} />, () => go(at + 1), 'gp-next');
  }

  return (
    <div className="player gp" dir={dir}>
      <div className="screen-head gp-head" dir={dir}>
        <ChromeBack lang={lang} onBack={onBack} />
        <h1 className="gp-title"><NlPair nlFirst nl="Een gesprek" nlClass="gp-title-nl" text={ui('gesprekTitle', lang)} /></h1>
      </div>
      <div className="player-body gp-body">{body}</div>
      <footer className="player-foot">
        <div className="foot-inner"><div className="foot-actions">{foot}</div></div>
      </footer>
    </div>
  );
}
