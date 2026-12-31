import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { gloss, langTag, mapText, said, saidLang, ui, type Bilingual } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { autoSpeak, onSpeech, speak, stopSpeech } from '../lib/audio';
import { stillMotion } from '../lib/calm';
import type { Exercise } from '../lib/exercises';
import { sentencePicture } from '../lib/exercises';
import {
  canRecord, isWord, MAX_RECORD_MS, MIC_RETRIES, micBlocked, micRefusedNow, recordMime, setMicBlocked, setMicRefused, SILENCE_MS, speakMode,
  lineStart,
} from '../lib/speaking';
import { MIC_STEPS, micPlatform, micRefusedError, micSteps, watchMicPermission } from '../lib/micHelp';
import { firstDayText, keepFirstVoice, markThenPlayed, thenVoice } from '../lib/firstVoice';
import { BRAVE_LINES, type BraveLine, type SpeakEvent } from '../lib/chorus';
import { judge, localStatus, startListening, verdictOf, type Heard, type Listening, type Verdict } from '../lib/listen';
import { askMic, micAudio, releaseMic } from '../lib/micStream';
import { learnerCharacter, voiceFor } from '../lib/voices';
import { hasPicture } from '../lib/wordPicture';
import { pictureCast, WordPicture } from '../pictures';
import { Bi } from './Bi';
import { NlPair } from './NlPair';
import { castFor, Character, colleaguesOf, sentenceCast, MeAvatar, tipCast, type CharacterId, useTalking } from './Characters';
import { dropAsk } from '../lib/dropAsk';
import { HelpSay } from './HelpSay';
import { cutDutch } from '../lib/tips';
import { SituationText } from './SituationText';
import { LockIcon, SpeakerIcon } from './Icons';
import { SpeakButton } from './SpeakButton';
import { SpokenWords } from './SpokenWords';
import { focusIsLost } from './useFocusLost';

/* Icons of this feature only (same stroke as Icons.tsx). */
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const Svg = ({ size = 24, children }: { size?: number; children: React.ReactNode }) => (
  <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable="false">{children}</svg>
);
export const MicIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <rect x="8.5" y="2.8" width="7" height="12" rx="3.5" fill="currentColor" />
    <path d="M5.2 11.2a6.8 6.8 0 0 0 13.6 0M12 18v3.2M8.6 21.2h6.8" {...stroke} />
  </Svg>
);
const MicOffIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <rect x="8.5" y="2.8" width="7" height="12" rx="3.5" fill="currentColor" opacity=".45" />
    <path d="M5.2 11.2a6.8 6.8 0 0 0 13.6 0M12 18v3.2M8.6 21.2h6.8M4 3.5l16 17" {...stroke} />
  </Svg>
);
const StopGlyph = ({ size }: { size?: number }) => (
  <Svg size={size}><rect x="6" y="6" width="12" height="12" rx="2.4" fill="currentColor" /></Svg>
);
const SameIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <circle cx="12" cy="12" r="9.4" {...stroke} />
    <path d="M7.6 12.4l3 3 5.8-6.4" {...stroke} />
  </Svg>
);
/** "Zeg het samen": two people, side by side. */
const TogetherIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <circle cx="8" cy="8" r="3.2" {...stroke} />
    <circle cx="16.5" cy="8" r="3.2" {...stroke} />
    <path d="M2.8 20c.6-3.6 2.6-5.6 5.2-5.6s4.6 2 5.2 5.6M12.4 15c1-.4 2.2-.6 4.1-.6 2.6 0 4.6 2 5.2 5.6" {...stroke} />
  </Svg>
);
/** "Zeg het samen" while the voice speaks: bars that move (still with reduced motion). */
const Wave = () => (
  <span className="say-wave" aria-hidden>
    {[0, 1, 2, 3, 4].map((i) => <span key={i} className="say-wave-bar" />)}
  </span>
);
const AgainIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <path d="M4.6 12a7.4 7.4 0 1 0 2.2-5.3" {...stroke} />
    <path d="M6.4 2.8v4.4h4.4" {...stroke} />
  </Svg>
);

export type SpeakPhase = 'idle' | 'asking' | 'recording' | 'review' | 'off';
type Phase = SpeakPhase;

/** Screenshot harness only (src/dev/ShotHarness.tsx): show a fixed phase, without a microphone. */
let shotPhase: Phase | undefined;
export function setSpeakShotPhase(phase: Phase | undefined): void {
  shotPhase = phase;
}
/** Screenshot harness only: the browser refused the microphone ("Zet de microfoon aan"). */
let shotRefused = false;
export function setSpeakShotRefused(refused: boolean): void {
  shotRefused = refused;
}
/** Screenshot harness only: what the phone "heard" with "Laat de telefoon luisteren" (or 'wait'). */
let shotHeard: string | undefined;
export function setSpeakShotHeard(heard: string | undefined): void {
  shotHeard = heard;
}
/** Screenshot harness only: this sentence has a first recording of that time ("Toen en nu"; no sound). */
let shotThen: number | undefined;
export function setSpeakShotThen(at: number | undefined): void {
  shotThen = at;
}

/** "Zeg het samen" (src/lib/chorus.ts): its button ('due'), the 3-2-1 ('count'), the voice saying
 *  it while the learner says it along ('on'), then the microphone with "Nu alleen" ('done'). */
export type ChorusState = 'due' | 'count' | 'on' | 'done';
/** Screenshot harness only: "Zeg het samen" in this state ('count' shows the 2 of 3-2-1). */
let shotChorus: ChorusState | undefined;
export function setSpeakShotChorus(state: ChorusState | undefined): void {
  shotChorus = state;
}
/** Screenshot harness only: Bram's first line. */
let shotBrave: BraveLine | null = null;
export function setSpeakShotBrave(on: boolean): void {
  shotBrave = on ? BRAVE_LINES[0] : null;
}
/** Each number of the 3-2-1 before "Zeg het samen" this long (ms). */
const COUNT_MS = 750;

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;

/**
 * "Say it" (record and compare). Hear the Dutch with its picture and meaning, tap the big mic,
 * say it (at most 6 s; it stops by itself after a short silence, or with the stop button), hear
 * yourself and compare with the speaker side by side. Never graded. (Two check-yourself questions
 * after it, from 5 December 2026, were removed on 12 December 2026: too much of a good thing.)
 *
 * Privacy: the recording is a Blob behind an object URL held in a ref of this component. It is
 * never uploaded. It is revoked (with the microphone released) when the learner records again or
 * the exercise closes. Only two copies stay, on this phone only: "Wat ken je al?" keeps its own
 * (via onRecording, src/lib/toetsVoice.ts), and in the lessons (`thenNow`) the very first recording
 * of a sentence is kept for "Toen en nu" (src/lib/firstVoice.ts).
 *
 * `phaseForShot` fixes the phase for the screenshot harness (no microphone used).
 */
export function SpeakExercise({ ex, lang, onAnswer, onRating, onRecording, keepNote, phaseForShot = shotPhase, listen = false, heardForShot = shotHeard, thenNow = false, startHelp = false, thenForShot = shotThen, together = false, chorusForShot = shotChorus, brave = shotBrave, onSpeak }: {
  ex: Extract<Exercise, { kind: 'speak' }>;
  lang?: HelpLanguage;
  onAnswer: (a: { correct: boolean } | null) => void;
  /** Always false now (the self-rating "Sounds the same" is gone: after recording the example
   *  and the try play by themselves, and the player's own Continue goes on). */
  onRating?: (rating: boolean) => void;
  /** Each recording made ("Wat ken je al?" keeps it on the phone, src/lib/toetsVoice.ts). */
  onRecording?: (blob: Blob) => void;
  /** A line under the privacy line (where the recording is kept on the phone, it says so). */
  keepNote?: Bilingual;
  phaseForShot?: Phase;
  /** "Laat de telefoon luisteren (proef)" is on (the Dutch course's lessons only; src/lib/listen.ts).
   *  It only adds a line after recording ("Verstaan" / "Bijna: … nog eens" / "Nog niet verstaan")
   *  when the phone confirms Dutch on the device; otherwise this is plain record and compare. */
  listen?: boolean;
  /** Screenshot harness only: what the phone "heard" (judged as usual), or 'wait'. */
  heardForShot?: string;
  /** "Toen en nu" (the lessons; src/lib/firstVoice.ts): keep the first recording of this sentence on
   *  the phone, and once it is a week old, "Luister naar jezelf" becomes "Toen en nu" (that one, then
   *  this one). Off in "Wat ken je al?", which has its own "Jij toen / Jij nu". */
  thenNow?: boolean;
  /** The lessons: a long line to say from memory shows its first words (lib/speaking.ts lineStart).
   *  Off in "Wat ken je al?": a test gives nothing away. */
  startHelp?: boolean;
  /** Screenshot harness only: the time of a first recording to show "Toen en nu" with (no sound). */
  thenForShot?: number;
  /** "Zeg het samen" first (the lessons; src/lib/chorus.ts chorusDue): the voice says it slowly and
   *  the learner says it along, nothing recorded; then the microphone, "Nu alleen". Never in
   *  "Wat zeg je?" (the reply is said from memory there). */
  together?: boolean;
  /** Screenshot harness only: "Zeg het samen" in this state. */
  chorusForShot?: ChorusState;
  /** Bram's line, if any (src/lib/chorus.ts braveLine). Not in "Wat zeg je?". */
  brave?: BraveLine | null;
  /** The lessons: this "Zeg het" opened ('met', not "Wat zeg je?"), the learner chose "Zeg het
   *  liever hardop" while the microphone could record ('skipped'), or recorded ('recorded'). */
  onSpeak?: (what: SpeakEvent) => void;
}) {
  const { item, turn, work } = ex;
  /** "Wat zeg je?" (after a chat, or on the sentence of "Probeer het vandaag"): say it first, then see and hear it. */
  const asks = Boolean(turn || work);
  const picture = asks ? undefined : isWord(item) ? (hasPicture(item) ? item : undefined) : sentencePicture(item);
  // The speaker is the person in the picture when it shows one of the cast, so the face on the
  // card, the voice and the name on the compare button are the same character.
  // "Wat zeg je?" (`turn`): the reply is "your" line, in the voice "you" have in the chats (Amina's,
  // or Bram's for a man); the colleague who asks is the one of that chat (ChatExercise). On the
  // sentence of "Probeer het vandaag" (`work`) the person in the situation is the tip's (as in its
  // "What do you do?"), and the sentence is "yours" too (the card plays it in your voice).
  const who: CharacterId = asks ? learnerCharacter(lang?.gender) : (picture && pictureCast(picture.id)) || (isWord(item) ? 'bram' : sentenceCast(item));
  const voice = voiceFor(who);
  const them = turn ? castFor(turn.prompt.id, colleaguesOf(lang?.gender)) : work ? tipCast(work.tip, lang?.gender) : undefined;
  const themVoice = them ? voiceFor(them) : undefined;
  /** "Wat zeg je?" without recording ("say it out loud"): the reply shows after "Hear the answer". */
  const [shown, setShown] = useState(false);
  /** "Zeg het samen" (null: not offered here). Latched at the start: the lesson may stop offering
   *  it for the next exercise while this one is open. */
  const [chorus, setChorus] = useState<ChorusState | null>(() => (asks ? null : chorusForShot ?? (together ? 'due' : null)));
  /** The number of the 3-2-1 on its button. */
  const [counting, setCounting] = useState(chorusForShot === 'count' ? 2 : 3);
  /** Bram's "Fouten mogen", latched for this exercise (it is shown once, then never again). */
  const [braveHere] = useState(() => (asks ? null : brave));
  // No usable microphone (none, or it failed earlier in this lesson): "say it out loud" at once.
  /** "Zeg het nog eens": the second try and after are said from memory (the Dutch hidden until the
   *  try is done; the model stays one tap away). Saying the same turn again, with less support,
   *  builds fluency (de Jong & Perfetti 2011; reports/Leerwetenschap en tweede taal.md, voorstel 16). */
  const [tries, setTries] = useState(0);
  const [phase, setPhase] = useState<Phase>(phaseForShot ?? (speakMode() === 'record' ? 'idle' : 'off'));
  /** Retries left after the microphone failed here (one; see MIC_RETRIES). */
  const [retries, setRetries] = useState(MIC_RETRIES);
  /** The microphone failed in this exercise (so a retry makes sense). */
  const [failed, setFailed] = useState(false);
  /** The browser refused the microphone: "Zet de microfoon aan", then this phone's steps. */
  const [refused, setRefused] = useState(phaseForShot ? shotRefused : micRefusedNow());
  /** The panel that says the microphone did not work: brought into view when it comes after a
   *  try (at the largest text it opened below the screen, the fresh-eyes round, 19 December 2026). */
  const offRef = useRef<HTMLDivElement>(null);
  const offBefore = useRef(phase === 'off');
  useEffect(() => {
    const came = phase === 'off' && !offBefore.current;
    offBefore.current = phase === 'off';
    if (!came || !(failed || refused)) return;
    offRef.current?.scrollIntoView?.({ block: 'nearest', behavior: stillMotion() ? 'auto' : 'smooth' });
  }, [phase, failed, refused]);
  const [steps, setSteps] = useState(false);
  // Allowed again in the phone's settings (where the browser can tell): record as usual, at once.
  useEffect(() => {
    if (!refused || phaseForShot) return;
    return watchMicPermission(() => {
      setMicRefused(false);
      setMicBlocked(false);
      setRefused(false);
      setSteps(false);
      setFailed(false);
      setPhase('idle');
    });
  }, [refused, phaseForShot]);
  /** 0–1 of the 6 seconds used, for the ring around the stop button. */
  const [used, setUsed] = useState(phaseForShot === 'recording' ? 0.35 : 0);
  const [status, setStatus] = useState('');
  const [playing, setPlaying] = useState<'them' | 'me' | 'then' | null>(null);
  /** "Toen en nu": the first recording of this sentence, once a week old (its URL; none in a shot). */
  const [then, setThen] = useState<{ url?: string; at: number } | null>(thenNow && thenForShot !== undefined ? { at: thenForShot } : null);
  /** Your try is playing as the "nu" of "Toen en nu" (its label says "Jij nu", not "Ik"). */
  const [pair, setPair] = useState(false);
  /** The phone may listen here: the switch is on and Dutch is confirmed on this device. */
  const [canListen, setCanListen] = useState(heardForShot !== undefined);
  /** What the phone made of the last try: 'wait' while it decides; null = no listening (compare). */
  const [verdict, setVerdict] = useState<Verdict | 'wait' | null>(
    heardForShot === undefined ? null : heardForShot === 'wait' ? 'wait' : judge(item.nl, [heardForShot]),
  );
  const listenRef = useRef<Listening | null>(null);
  /** Bumped by each try, so a late answer of the phone is for the try on screen only. */
  const tryRef = useRef(0);
  useEffect(() => {
    if (!listen || phaseForShot) return;
    let on = true;
    localStatus().then((s) => { if (on) setCanListen(s === 'available'); }, () => {});
    return () => { on = false; };
  }, [listen, phaseForShot]);

  // Everything that holds the voice or the microphone, so it can all be let go at once.
  const alive = useRef(true);
  const urlRef = useRef<string | null>(null);
  const mineRef = useRef<HTMLAudioElement | null>(null);
  const recRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const tickRef = useRef<number | null>(null);

  // The microphone closes as soon as the recording is done, before anything plays: on an iPhone an
  // open microphone sends all sound to the quiet earpiece (src/lib/micStream.ts, 14 December 2026).
  const release = useCallback(() => {
    if (tickRef.current !== null) { window.clearInterval(tickRef.current); tickRef.current = null; }
    try { sourceRef.current?.disconnect(); } catch { /* already gone */ }
    sourceRef.current = null;
    if (streamRef.current) releaseMic();
    streamRef.current = null;
  }, []);

  /** "Toen en nu": the old recording's player (null when it is not playing, so its end does nothing). */
  const thenRef = useRef<HTMLAudioElement | null>(null);
  const stopThen = useCallback(() => {
    thenRef.current?.pause();
    thenRef.current = null;
  }, []);

  /** Throw the recording away: stop it playing and revoke its URL (the Blob goes with it). */
  const discard = useCallback(() => {
    stopThen();
    if (mineRef.current) {
      mineRef.current.pause();
      mineRef.current.removeAttribute('src');
      mineRef.current = null;
    }
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
  }, [stopThen]);

  const stop = useCallback(() => {
    if (tickRef.current !== null) { window.clearInterval(tickRef.current); tickRef.current = null; }
    const rec = recRef.current;
    if (rec && rec.state !== 'inactive') rec.stop();
    else release();
  }, [release]);

  const playMine = useCallback(() => {
    const url = urlRef.current;
    if (!url) return;
    stopSpeech();
    stopThen();
    mineRef.current?.pause();
    const audio = new Audio(url);
    mineRef.current = audio;
    setPlaying('me');
    audio.onended = audio.onerror = () => { if (alive.current) setPlaying((p) => (p === 'me' ? null : p)); };
    audio.play().catch(() => { if (alive.current) setPlaying(null); });
  }, [stopThen]);

  // (One timer: a second tap starts it again, so the first one does not end the second play early.)
  const themTimer = useRef(0);
  const playThem = useCallback(() => {
    stopThen();
    mineRef.current?.pause();
    setPair(false);
    setPlaying('them');
    speak(item.nl, false, 'nl', voice);
    window.clearTimeout(themTimer.current);
    themTimer.current = window.setTimeout(() => { if (alive.current) setPlaying((p) => (p === 'them' ? null : p)); }, 1600);
  }, [item.nl, voice, stopThen]);

  // "Zeg het samen" (src/lib/chorus.ts): a short 3-2-1 on its button, then the voice says it slowly
  // (the pace of the turtle) and the learner says it at the same time; the wave moves meanwhile.
  // Nothing is recorded and no microphone is asked for. When the voice is done (or a fallback
  // timer, for a voice that never reports its end) the microphone comes: "Nu alleen".
  const chorusTimer = useRef(0);
  const chorusOff = useRef<(() => void) | null>(null);
  const endChorus = useCallback(() => {
    window.clearTimeout(chorusTimer.current);
    chorusOff.current?.();
    chorusOff.current = null;
  }, []);
  useEffect(() => { return endChorus; }, [endChorus]);
  const sayTogether = () => {
    if (chorus !== 'due') return;
    stopSpeech();
    setChorus('count');
    setCounting(3);
    setStatus('3');
    const step = (n: number) => {
      chorusTimer.current = window.setTimeout(() => {
        if (!alive.current) return;
        if (n > 1) { setCounting(n - 1); setStatus(String(n - 1)); step(n - 1); return; }
        setChorus('on');
        setStatus(said(ui('sayTogether', lang)));
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          endChorus();
          if (alive.current) { setChorus('done'); setStatus(said(ui('chorusAlone', lang))); }
        };
        stopSpeech();
        chorusOff.current = onSpeech((text, on) => {
          if (on || text !== item.nl) return;
          window.clearTimeout(chorusTimer.current);
          chorusTimer.current = window.setTimeout(finish, 400);
        });
        speak(item.nl, true, 'nl', voice);
        chorusTimer.current = window.setTimeout(finish, Math.min(14000, 2500 + item.nl.length * 160));
      }, COUNT_MS);
    };
    step(3);
  };
  /** "Zeg het samen" is offered or running (its button is where the microphone goes). */
  const chorusOn = chorus === 'due' || chorus === 'count' || chorus === 'on';

  // "Toen en nu": the first recording of this sentence, then this try, one after the other (the
  // owner's request, 5 November 2026). Played once, it may make room when the shelf is full.
  const playThenNow = useCallback(() => {
    stopBoth.current?.();
    stopSpeech();
    stopThen();
    mineRef.current?.pause();
    setPair(true);
    const url = then?.url;
    if (!url) { playMine(); return; }
    const audio = new Audio(url);
    thenRef.current = audio;
    setPlaying('then');
    let gone = false;
    const next = () => {
      if (gone || thenRef.current !== audio) return;
      gone = true;
      window.setTimeout(() => { if (alive.current && thenRef.current === audio) playMine(); }, 300);
    };
    audio.onended = audio.onerror = next;
    audio.play().catch(next);
    void markThenPlayed(item.id);
  }, [then, item.id, playMine, stopThen]);

  // After recording: the example first, then the learner's own try, without a tap (the two side
  // by side are the comparison). The example's end is heard from onSpeech; a fallback timer goes
  // on when no end comes (a voice that never reports one).
  const bothTimer = useRef(0);
  const stopBoth = useRef<(() => void) | null>(null);
  const playBoth = useCallback(() => {
    stopBoth.current?.();
    let done = false;
    const next = () => {
      if (done) return;
      done = true;
      off();
      window.clearTimeout(bothTimer.current);
      if (alive.current) window.setTimeout(() => { if (alive.current) playMine(); }, 300);
    };
    const off = onSpeech((text, on) => { if (!on && text === item.nl) next(); });
    stopBoth.current = () => { done = true; off(); window.clearTimeout(bothTimer.current); };
    playThem();
    window.clearTimeout(bothTimer.current);
    bothTimer.current = window.setTimeout(next, Math.min(8000, 1200 + item.nl.length * 90));
  }, [item.nl, playThem, playMine]);
  useEffect(() => {
    return () => { stopBoth.current?.(); };
  }, []);

  // "Toen en nu": the first recording of this sentence, if it is a week old (none: as before).
  useEffect(() => {
    if (!thenNow || phaseForShot) return;
    let on = true;
    let url: string | undefined;
    thenVoice(item.id).then((v) => {
      if (!on || !v) return;
      try {
        url = URL.createObjectURL(v.blob);
        setThen({ url, at: v.at });
      } catch {
        // No object URL: no "Toen en nu".
      }
    }, () => {});
    return () => {
      on = false;
      stopThen();
      if (url) URL.revokeObjectURL(url);
    };
  }, [thenNow, phaseForShot, item.id, stopThen]);
  /** The first recording of this exercise was offered to the shelf (kept only when it is the sentence's first). */
  const offered = useRef(false);
  // The lessons: this "Zeg het" opened (src/lib/chorus.ts: the first one ever has Bram's line and
  // "Zeg het samen"). Once per exercise; not "Wat zeg je?", not in a screenshot.
  const met = useRef(false);
  useEffect(() => {
    if (met.current || asks || phaseForShot) return;
    met.current = true;
    onSpeak?.('met');
  }, [asks, phaseForShot, onSpeak]);

  // Say it once when the exercise opens (not in "Without sound"); let go of everything on leave.
  // "Wat zeg je?": the colleague's line, never the reply (the learner says that first); on the
  // sentence of "Probeer het vandaag" the Dutch quoted in its situation, if any.
  const opening = turn ? turn.prompt.nl : work ? work.said : item.nl;
  const openingVoice = asks ? themVoice : voice;
  // The colleague's mouth moves with their line; then it is the learner's turn (asksMood). Without
  // a line, or when its end is never told, after a short wait. Before the effect that says it.
  const askTalking = useTalking([asks && opening ? opening : ''], false);
  const [asked, setAsked] = useState(false);
  useEffect(() => {
    if (!asks) return undefined;
    const id = window.setTimeout(() => setAsked(true), opening ? 2000 + opening.length * 90 : 1000);
    const off = onSpeech((text, on) => { if (text === opening) setAsked(!on); });
    return () => { window.clearTimeout(id); off(); };
  }, [asks, opening]);
  useEffect(() => {
    alive.current = true;
    if (!phaseForShot && opening) autoSpeak(opening, false, 'nl', openingVoice);
    return () => {
      alive.current = false;
      const rec = recRef.current;
      if (rec && rec.state !== 'inactive') { rec.ondataavailable = null; rec.onstop = null; rec.stop(); }
      recRef.current = null;
      listenRef.current?.abort();
      listenRef.current = null;
      release();
      discard();
    };
  }, [opening, openingVoice, phaseForShot, release, discard]);

  // No microphone: Continue is open. After recording too: the example and the try play by
  // themselves, "Say it again" records once more, Continue goes on (nothing is scored).
  // A new try after the microphone failed: Continue goes until it is over (a tap on it would end the
  // recording halfway).
  // A try that ends without a recording (an empty one, the app hidden) after the microphone had
  // failed: Continue comes back, as before the try.
  const wasOff = useRef(false);
  useEffect(() => {
    if (phase === 'off') wasOff.current = true;
    if (phase === 'off' || phase === 'review' || (phase === 'idle' && wasOff.current)) onAnswer({ correct: true });
    if (phase === 'asking') onAnswer(null);
    // No self-rating any more: after recording the usual Continue goes on.
    onRating?.(false);
  }, [phase, onAnswer, onRating]);
  // The button that had the focus is gone (the microphone after recording, "Say it again"): the
  // first button of the new phase gets it, so a keyboard or screen-reader user keeps their place.
  const box = useRef<HTMLDivElement>(null);
  // A moment later: "Say it out loud instead" opens Continue in the footer one render after this
  // one (onAnswer above), and the microphone is disabled (not gone) while the phone asks for it.
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (!focusIsLost()) return;
      const to = box.current?.querySelector<HTMLButtonElement>('.say-compare button, button.say-chorus, button.say-mic:not([disabled]), .say-retry') ?? document.querySelector<HTMLButtonElement>('.player-foot .btn-go:not([disabled])');
      to?.focus({ preventScroll: true });
    }, 30);
    return () => window.clearTimeout(t);
  }, [phase, chorus]);

  // The app goes to the background mid-recording: stop, so the microphone is not left on.
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') stop(); };
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, [stop]);

  async function start() {
    if (phase === 'recording' || phase === 'asking') return;
    stopSpeech();
    discard();
    if (!canRecord()) { setPhase('off'); return; }
    setPhase('asking');
    let stream: MediaStream;
    try {
      stream = await askMic();
    } catch (e) {
      setMicBlocked(true);
      const no = micRefusedError(e);
      if (no) setMicRefused(true);
      if (alive.current) { setFailed(true); setRefused(no); setPhase('off'); }
      return;
    }
    if (!alive.current) { releaseMic(); return; }
    // The app went to the background while the microphone was asked for: no recording there.
    if (document.visibilityState === 'hidden') { releaseMic(); setPhase('idle'); return; }
    streamRef.current = stream;
    let rec: MediaRecorder;
    try {
      const mime = recordMime();
      rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    } catch {
      release();
      releaseMic();
      setMicBlocked(true);
      setFailed(true);
      setPhase('off');
      return;
    }
    recRef.current = rec;
    const attempt = ++tryRef.current;
    setVerdict(null);
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      release();
      recRef.current = null;
      const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
      chunks.length = 0;
      const heard = listenRef.current;
      listenRef.current = null;
      if (!alive.current) { heard?.abort(); return; }
      setUsed(0);
      if (!blob.size) { heard?.abort(); setPhase('idle'); return; }
      // The phone listened along: its answer comes a moment later (at most 3 s, else none).
      if (heard) {
        setVerdict('wait');
        heard.stop();
        const late = new Promise<Heard>((r) => window.setTimeout(() => r({ alternatives: [], error: 'timeout' }), 3000));
        Promise.race([heard.result, late]).then((h) => {
          if (h.error === 'timeout') heard.abort();
          if (alive.current && tryRef.current === attempt) setVerdict(verdictOf(item.nl, h));
        }, () => { if (alive.current && tryRef.current === attempt) setVerdict(null); });
      }
      urlRef.current = URL.createObjectURL(blob);
      onRecording?.(blob);
      onSpeak?.('recorded');
      // "Toen en nu": the first time this sentence is recorded, that recording stays on the phone
      // (keepFirstVoice keeps nothing when the sentence has one already).
      if (thenNow && !offered.current) {
        offered.current = true;
        void keepFirstVoice(item.id, blob);
      }
      setPhase('review');
      setStatus(said(ui('speakMe', lang)));
      // Hear the example and then yourself right away (not in the background: stopped because
      // the app was hidden).
      if (document.visibilityState !== 'hidden') playBoth();
    };
    rec.start();
    setPhase('recording');
    setStatus(said(ui('stopRecording', lang)));
    // On the device only: startListening confirms Dutch on this phone first, or starts nothing.
    if (listen && canListen) {
      startListening(stream.getAudioTracks?.()[0]).then((l) => {
        if (!l) return;
        if (!alive.current || tryRef.current !== attempt || recRef.current !== rec) { l.abort(); return; }
        listenRef.current = l;
      }, () => {});
    }

    // Stop after 6 s, or after a short silence once the learner has said something.
    const began = Date.now();
    let spoke = false;
    let lastLoud = began;
    let analyser: AnalyserNode | null = null;
    let buf: Float32Array<ArrayBuffer> | null = null;
    try {
      // The one AudioContext of the open microphone (src/lib/micStream.ts).
      const ctx = micAudio();
      if (!ctx) throw new Error('no Web Audio');
      analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);
      sourceRef.current = source;
      buf = new Float32Array(analyser.fftSize);
    } catch {
      analyser = null; // No Web Audio: the 6 s limit and the stop button still work.
    }
    tickRef.current = window.setInterval(() => {
      const now = Date.now();
      setUsed(Math.min(1, (now - began) / MAX_RECORD_MS));
      if (analyser && buf) {
        analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        if (rms > 0.03) { spoke = true; lastLoud = now; }
      }
      if (now - began >= MAX_RECORD_MS || (spoke && now - began > 800 && now - lastLoud > SILENCE_MS)) stop();
    }, 100);
  }

  function again() {
    setTries((n) => n + 1);
    stopBoth.current?.();
    tryRef.current++;
    listenRef.current?.abort();
    listenRef.current = null;
    setVerdict(null);
    discard();
    setPhase('idle');
    setStatus('');
    playThem();
  }

  const recording = phase === 'recording';
  const listenFirst = phase === 'idle' || phase === 'asking' || phase === 'recording';

  // One tap starts, one tap stops (the owner's request, 14 December 2026: simpler). The recording
  // starts on the press itself, so nothing said right after the tap is lost; letting go does
  // nothing (the "press and hold" of 2 November 2026 stopped a slow tap right after it began). It
  // also stops by itself after a short silence or 6 s. Keyboard (Enter, Space) and a screen
  // reader's activation come as a click without a press just before it.
  const lastPress = useRef(0);
  const onMicDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || phase === 'asking') return;
    lastPress.current = Date.now();
    if (recording) stop(); else void start();
  };
  const onMicClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (Date.now() - lastPress.current < 1000) { e.preventDefault(); return; }
    if (recording) stop(); else void start();
  };
  const meaning = gloss(item.id, item.en, lang);
  // "Wat zeg je?": the reply is shown once the learner has said it (recorded, or out loud and then
  // "Hear the answer").
  const revealed = phase === 'review' || shown;
  // The colleague who asks opens a hand to the learner ("nu jij", as Bram on a word card) once the
  // line has sounded, until the reply is said (Xavier, 23 December 2026).
  const asksMood = asked && !revealed ? 'yourTurn' : 'idle';
  // On the sentence of "Probeer het vandaag": its moment as on the card ("When: …", without the
  // closing question of the situation), or, with none, its meaning (then not again under the Dutch).
  const when = work?.when ? gloss(work.when.id, work.when.en, lang) : undefined;
  const moment = when && mapText(when, dropAsk);
  // A long line starts with its first words (not in the test "Wat ken je al?": startHelp is off there).
  const firstWords = startHelp ? lineStart(item.nl) : undefined;
  const yours = revealed ? (
    <>
      {/* Your line, to hear again (after recording, the example and your try played by themselves). */}
      <span className="chat-line" lang="nl"><SpokenWords text={item.nl} /></span>
      <SpeakButton glyph text={item.nl} help={lang} voice={voice} />
      {!(work && !moment) && <span className="chat-hint"><Bi text={meaning} /></span>}
    </>
  ) : firstWords ? <span className="chat-line chat-start" lang="nl" dir="ltr">{firstWords}</span> : <span className="chat-blank" aria-hidden />;

  return (
    <div className={`exercise say-ex say-is-${phase} ${asks ? 'say-turn' : ''} ${work ? 'say-work' : ''}`} ref={box}>
      <h2 className="prompt" tabIndex={-1}><Bi text={ui(asks ? 'speakSayInDutch' : 'speakPrompt', lang)} /></h2>
      {turn && them ? (
        <div className="chat say-turn-chat">
          <div className="chat-row chat-them">
            <span className="chat-char"><Character who={them} mood={asksMood} talking={askTalking && !recording} /></span>
            <div className="chat-bubble">
              {/* Hidden while recording (its sound would be recorded too), its place kept. */}
              <span className="chat-line" lang="nl"><SpokenWords text={turn.prompt.nl} /></span>
              <SpeakButton glyph text={turn.prompt.nl} help={lang} voice={themVoice} className={recording ? 'say-model-off' : undefined} />
              <span className="chat-hint"><Bi text={gloss(turn.prompt.id, turn.prompt.en, lang)} /></span>
            </div>
          </div>
          <div className="chat-row chat-me">
            <div className="chat-bubble chat-bubble-me" aria-live="polite">{yours}</div>
            <span className="chat-char"><MeAvatar /></span>
          </div>
        </div>
      ) : work ? (
        <div className="chat say-turn-chat say-work-chat">
          {moment && them ? (
            // The moment, as the tip's "What do you do?" showed it: the person in it, the situation
            // in the help language (read aloud where the phone can), its Dutch quote with a speaker.
            <div className="chat-row chat-them">
              <span className="chat-char"><Character who={them} mood={asksMood} talking={askTalking && !recording} /></span>
              <div className="chat-bubble situation-text say-work-when">
                <span className="say-work-kicker"><Bi text={ui('workTryWhen', lang)} /></span>
                {work.said ? <SituationText text={moment} said={work.said} who={them} lang={lang} /> : (
                  <span className="help-say-row">
                    <Bi text={moment} />
                    <HelpSay text={moment.help} en={moment.en} lang={lang} cut={cutDutch()} />
                  </span>
                )}
              </div>
            </div>
          ) : (
            // No moment (a tip that asks what a line means): what to say, in your own language.
            <div className="card say-work-meaning">
              <span className="help-say-row">
                <Bi text={meaning} />
                <HelpSay text={meaning.help} en={meaning.en} lang={lang} />
              </span>
            </div>
          )}
          <div className="chat-row chat-me">
            <div className="chat-bubble chat-bubble-me" aria-live="polite">{yours}</div>
            <span className="chat-char"><MeAvatar /></span>
          </div>
        </div>
      ) : (
      <div className={`card say-card ${picture ? '' : 'say-card-text'}`}>
        {picture && <WordPicture className="say-pic" id={picture.id} emoji={picture.emoji} size={76} />}
        <div className="say-words">
          {tries > 0 && phase !== 'review' ? (
            <>
              <p className="say-memory"><Bi text={ui('speakFromMemory', lang)} /></p>
              <Bi className="say-meaning" text={meaning} />
            </>
          ) : (
            <NlPair content nlFirst nl={<SpokenWords text={item.nl} />} nlClass="say-nl" dir="ltr" className="say-meaning" text={meaning} />
          )}
        </div>
        {/* The model is one tap away, also after recording. Hidden while recording (its sound
            would be recorded too), its place kept. */}
        <SpeakButton text={item.nl} voice={voice} help={lang} className={recording || chorus === 'count' || chorus === 'on' ? 'say-model-off' : undefined} />
      </div>
      )}

      {/* Bram (src/lib/chorus.ts braveLine): a line, no button. */}
      {braveHere && tries === 0 && (listenFirst || phase === 'off') && (
        <div className="say-brave">
          <span className="say-brave-face" aria-hidden><Character who="bram" mood="pleased" crop="head" size={56} /></span>
          <p className="say-brave-line"><Bi text={ui(braveHere, lang)} /></p>
        </div>
      )}

      {/* "Zeg het samen" in the place of the microphone (no microphone needed), until it is done. */}
      {listenFirst && phase === 'idle' && chorusOn ? (
        <div className="say-mic-area">
          <ChorusButton chorus={chorus} counting={counting} lang={lang} onSay={sayTogether} />
          <button type="button" className="say-aloud-instead" onClick={() => { onSpeak?.('skipped'); endChorus(); stopSpeech(); setChorus('due'); setPhase('off'); }}>
            <Bi text={ui('sayAloudInstead', lang)} />
          </button>
        </div>
      ) : listenFirst && (
        <div className="say-mic-area">
          {chorus === 'done' && tries === 0 && phase === 'idle' && <p className="say-alone"><Bi text={ui('chorusAlone', lang)} /></p>}
          <button
            type="button"
            className={`say-mic ${recording ? 'is-rec' : ''}`}
            onPointerDown={onMicDown}
            onClick={onMicClick}
            onContextMenu={(e) => e.preventDefault()}
            disabled={phase === 'asking'}
            aria-pressed={recording}
            aria-label={said(ui(recording ? 'stopRecording' : 'tapToSpeak', lang))}
            lang={saidLang(ui(recording ? 'stopRecording' : 'tapToSpeak', lang))}
          >
            {recording && (
              <svg className="say-ring" viewBox="0 0 120 120" aria-hidden focusable="false">
                <circle className="say-ring-track" cx="60" cy="60" r={RING_R} />
                <circle className="say-ring-used" cx="60" cy="60" r={RING_R} strokeDasharray={RING_C} strokeDashoffset={RING_C * (1 - used)} />
              </svg>
            )}
            <span className="say-mic-core">{recording ? <StopGlyph size={34} /> : <MicIcon size={40} />}</span>
          </button>
          {!recording && (
            <p className="say-privacy">
              <LockIcon size={18} />
              <Bi text={ui(listen && canListen ? 'listenPrivacy' : 'micPrivacy', lang)} />
            </p>
          )}
          {!recording && keepNote && <p className="say-privacy say-keep"><Bi text={keepNote} /></p>}
          {/* A way on without the microphone (shy, noisy floor, no permission wanted): the
              same self-paced "say it out loud" step as without a microphone. */}
          {phase === 'idle' && (
            <button type="button" className="say-aloud-instead" onClick={() => { onSpeak?.('skipped'); stopSpeech(); setPhase('off'); }}>
              <Bi text={ui('sayAloudInstead', lang)} />
            </button>
          )}
        </div>
      )}

      {phase === 'review' && (
        <>
          {/* The example and the learner's try play by themselves (playBoth); then a button to
              hear your own try again (the owner's request, 4 November 2026) and one to say it
              again. Continue (the footer) goes on. */}
          <p className="say-compare-note" aria-live="polite">
            {playing && <><SpeakerIcon size={22} /><Bi text={ui(playing === 'then' ? 'toetsYouThen' : playing === 'me' ? (pair ? 'toetsYouNow' : 'speakMe') : 'speakTurnExample', lang)} /></>}
          </p>
          {verdict && <Heard verdict={verdict} lang={lang} />}
          {/* "Toen en nu" (src/lib/firstVoice.ts): the day of the first try, over its button. */}
          {then && <p className="say-then-day"><Bi text={firstDayText(ui('thenNowFirst', lang), then.at)} /></p>}
          <div className="say-review-row">
            {then ? (
              // In the place of "Luister naar jezelf" (no extra button): the first try, then this one.
              <button type="button" className="btn say-again say-hear-mine say-then-now" onClick={playThenNow} aria-pressed={playing === 'then' || (pair && playing === 'me')}>
                <SpeakerIcon size={24} />
                <Bi text={ui('thenNow', lang)} />
              </button>
            ) : (
              <button type="button" className="btn say-again say-hear-mine" onClick={() => { stopBoth.current?.(); setPair(false); playMine(); }} aria-pressed={playing === 'me'}>
                <SpeakerIcon size={24} />
                <Bi text={ui('hearMine', lang)} />
              </button>
            )}
            <button type="button" className="btn say-again say-again-one" onClick={again}>
              <AgainIcon size={26} />
              <Bi text={ui('sayAgain', lang)} />
            </button>
          </div>
        </>
      )}

      {/* No usable microphone: still say it, out loud, at your own pace (nothing is recorded or
          graded); Continue goes on. After a failure here, one retry of the microphone. */}
      {/* No microphone (none, refused, or "Zeg het liever hardop"): "Zeg het samen" works without one.
          Not while this phone's steps to allow the microphone are open (the learner chose to turn
          it on; the retry records at once, and the long steps need the room). */}
      {phase === 'off' && chorusOn && !steps && (
        <div className="say-mic-area say-chorus-off">
          <ChorusButton chorus={chorus} counting={counting} lang={lang} onSay={sayTogether} />
        </div>
      )}
      {phase === 'off' && (
        <div className="say-off say-aloud" ref={offRef}>
          <MicOffIcon size={32} />
          {/* "No microphone needed" only where the phone cannot record at all; after a failure
              (here or earlier in the lesson) it says the microphone did not work; chosen by the
              learner ("Say it out loud instead"): the microphone is off, that's fine. */}
          {/* Refused by the browser: say so, then (one tap) this phone's steps to allow it. */}
          <Bi text={refused && steps && canRecord() ? micSteps(ui(MIC_STEPS[micPlatform()], lang)) : ui(!canRecord() ? 'sayAloud' : refused ? 'micRefused' : failed || micBlocked() ? 'micFailed' : 'micUnavailable', lang)} />
          {refused && canRecord() && !steps && (
            <button type="button" className="btn say-mic-on" onClick={() => setSteps(true)}>
              <MicIcon size={24} />
              <Bi text={ui('micTurnOn', lang)} />
            </button>
          )}
          {refused && canRecord() && steps && (
            <button
              type="button"
              className="btn say-retry"
              onClick={() => { setFailed(false); setMicBlocked(false); setMicRefused(false); setRefused(false); setSteps(false); start(); }}
            >
              <MicIcon size={24} />
              <Bi text={ui('micRetry', lang)} />
            </button>
          )}
          {/* "Wat zeg je?": first say the answer yourself (the chat before taught it), then hear it. */}
          {asks && !shown && !steps && (
            <button type="button" className="btn say-reveal" onClick={() => { setShown(true); playThem(); }}>
              <SpeakerIcon size={24} />
              <Bi text={ui('speakTurnReveal', lang)} />
            </button>
          )}
          {/* Said out loud (no recording): the same two questions, once there is something to
              hold it against (in "Wat zeg je?" after "Hear the answer"). */}
          {failed && !refused && retries > 0 && canRecord() && !phaseForShot && (
            <button
              type="button"
              className="btn say-retry"
              onClick={() => { setRetries((n) => n - 1); setFailed(false); setMicBlocked(false); start(); }}
            >
              <MicIcon size={24} />
              <Bi text={ui('micRetry', lang)} />
            </button>
          )}
        </div>
      )}
      <div className="sr-only" role="status" lang={saidLang(ui('speakMe', lang))}>{status}</div>
    </div>
  );
}

/**
 * "Zeg het samen": one big button, then on it the 3-2-1 and the wave while the voice says it (it
 * cannot be tapped meanwhile), with one line under it: say it at the same time, nothing recorded.
 */
function ChorusButton({ chorus, counting, lang, onSay }: { chorus: ChorusState | null; counting: number; lang?: HelpLanguage; onSay: () => void }) {
  const busy = chorus === 'count' || chorus === 'on';
  return (
    <>
      <button type="button" className={`btn btn-primary say-chorus ${busy ? `is-${chorus}` : ''}`} onClick={onSay} aria-disabled={busy || undefined}>
        <span className="say-chorus-mark" aria-hidden>
          {chorus === 'count' ? <span className="say-chorus-count">{counting}</span> : chorus === 'on' ? <Wave /> : <TogetherIcon size={30} />}
        </span>
        <Bi text={ui('sayTogether', lang)} />
      </button>
      <p className="say-privacy say-chorus-hint"><Bi text={ui('chorusHint', lang)} /></p>
    </>
  );
}

/** Three dots: the phone is still listening. */
const DotsIcon = ({ size }: { size?: number }) => (
  <Svg size={size}><circle cx="5.5" cy="12" r="2.2" fill="currentColor" /><circle cx="12" cy="12" r="2.2" fill="currentColor" /><circle cx="18.5" cy="12" r="2.2" fill="currentColor" /></Svg>
);

/**
 * What the phone made of it ("Laat de telefoon luisteren (proef)"): understood, almost (with the
 * Dutch word to say again, in Dutch) or not understood yet. Only about being understood: never
 * "wrong", never a number. Read out when it comes (aria-live).
 */
function Heard({ verdict, lang }: { verdict: Verdict | 'wait'; lang?: HelpLanguage }) {
  const kind = verdict === 'wait' ? 'wait' : verdict.kind;
  const icon = kind === 'ok' ? <SameIcon size={26} /> : kind === 'wait' ? <DotsIcon size={26} /> : <AgainIcon size={26} />;
  return (
    <p className={`say-heard say-heard-${kind}`} aria-live="polite">
      <span className="say-heard-icon" aria-hidden>{icon}</span>
      {verdict === 'wait' ? <Bi text={ui('heardWait', lang)} />
        : verdict.kind === 'ok' ? <Bi text={ui('heardOk', lang)} />
        : verdict.kind === 'almost' ? <WithWord text={ui('heardAlmost', lang)} word={verdict.word} />
        : <Bi text={ui('heardNotYet', lang)} />}
    </p>
  );
}

/** A text with {word} in it, the Dutch word marked as Dutch (and kept left-to-right), like Bi. */
function WithWord({ text, word }: { text: Bilingual; word: string }) {
  const fill = (s: string): React.ReactNode => {
    const [before, after = ''] = s.split('{word}');
    return <>{before}<bdi className="say-heard-word" lang="nl" dir="ltr">{word}</bdi>{after}</>;
  };
  if (text.lang?.code === 'nl') return <span className="bi"><span className="bi-en" lang="nl">{fill(text.help ?? text.en)}</span></span>;
  if (text.help && text.lang) {
    const rtl = text.lang.dir === 'rtl';
    return (
      <span className="bi bi-swap" dir={rtl ? 'rtl' : undefined}>
        <span className="bi-en" lang={langTag(text.lang.code)} dir={text.lang.dir}>{fill(text.help)}</span>
        <span className="bi-sep" aria-hidden>·</span>
        <span className="bi-help" lang="en" dir={rtl ? 'ltr' : undefined}>{fill(text.en)}</span>
      </span>
    );
  }
  return <span className="bi"><span className="bi-en" lang="en">{fill(text.en)}</span></span>;
}

