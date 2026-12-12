import { useCallback, useEffect, useRef, useState } from 'react';
import { ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { stopSpeech } from '../lib/audio';
import { finishFirstTimes, firstTimes, RECORD_YOURSELF_TIMES } from '../lib/firstTimes';
import { micRefusedError } from '../lib/micHelp';
import { canRecord, MAX_RECORD_MS, micBlocked, recordMime, setMicBlocked, setMicRefused } from '../lib/speaking';
import { Bi } from './Bi';
import { LockIcon, SpeakerIcon } from './Icons';
import { MicIcon } from './Speaking';

type Step = 'idle' | 'asking' | 'recording' | 'done' | 'gone';

/**
 * "Neem jezelf op" under "Zeg het hardop." (the owner, 9 December 2026): the learner records the
 * line and hears it back right away. Only on a tip's "Zeg het zo" page (a whole sentence): no
 * longer under a word card since 12 December 2026 (too busy there; the word said once more after
 * the bar lets the learner compare, src/lib/sayAloud.ts); "Luister naar jezelf" plays it again, the
 * microphone records it again. Nothing is judged or kept: the recording is a Blob behind an object
 * URL in this component, never uploaded, and let go (with the microphone) when the card closes.
 *
 * The first times on this phone a line says how it works (and that nothing is sent), until the
 * learner has recorded once (src/lib/firstTimes.ts). Not there where the phone cannot record, or
 * where the microphone failed or was refused in this visit (the speaking exercise helps there).
 */
export function RecordYourself({ lang, hidden = false }: { lang?: HelpLanguage; /** Keeps its place, unseen (before "Zeg het hardop." shows). */ hidden?: boolean }) {
  const [step, setStep] = useState<Step>(() => (canRecord() && !micBlocked() ? 'idle' : 'gone'));
  const [explain, setExplain] = useState(() => step !== 'gone' && firstTimes('record-yourself', RECORD_YOURSELF_TIMES));
  const [playing, setPlaying] = useState(false);
  const alive = useRef(true);
  const url = useRef<string | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef(0);

  const release = useCallback(() => {
    window.clearTimeout(timer.current);
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  }, []);
  const stopPlaying = useCallback(() => {
    audio.current?.pause();
    audio.current = null;
    setPlaying(false);
  }, []);
  const discard = useCallback(() => {
    stopPlaying();
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = null;
  }, [stopPlaying]);
  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    const r = rec.current;
    if (r && r.state !== 'inactive') r.stop();
    else release();
  }, [release]);

  const play = useCallback(() => {
    if (!url.current) return;
    stopSpeech();
    stopPlaying();
    const a = new Audio(url.current);
    audio.current = a;
    setPlaying(true);
    a.onended = a.onerror = () => { if (alive.current && audio.current === a) setPlaying(false); };
    a.play().catch(() => { if (alive.current) setPlaying(false); });
  }, [stopPlaying]);

  // The card closes: stop recording and playing, let the microphone and the recording go.
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      const r = rec.current;
      if (r && r.state !== 'inactive') { r.ondataavailable = null; r.onstop = null; r.stop(); }
      rec.current = null;
      release();
      discard();
    };
  }, [release, discard]);

  // The app goes to the background mid-recording: stop, so the microphone is not left on.
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') stop(); };
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, [stop]);

  async function start() {
    if (step === 'asking' || step === 'recording') return;
    stopSpeech();
    discard();
    setStep('asking');
    let s: MediaStream;
    try {
      s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (e) {
      setMicBlocked(true);
      if (micRefusedError(e)) setMicRefused(true);
      if (alive.current) setStep('gone');
      return;
    }
    if (!alive.current || document.visibilityState === 'hidden') {
      s.getTracks().forEach((t) => t.stop());
      if (alive.current) setStep('idle');
      return;
    }
    stream.current = s;
    let r: MediaRecorder;
    try {
      const mime = recordMime();
      r = mime ? new MediaRecorder(s, { mimeType: mime }) : new MediaRecorder(s);
    } catch {
      release();
      setMicBlocked(true);
      setStep('gone');
      return;
    }
    rec.current = r;
    const chunks: Blob[] = [];
    r.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    r.onstop = () => {
      release();
      rec.current = null;
      if (!alive.current) return;
      const blob = new Blob(chunks, { type: r.mimeType || 'audio/webm' });
      if (!blob.size) { setStep('idle'); return; }
      url.current = URL.createObjectURL(blob);
      // Recorded once: the "how it works" line is not needed any more.
      finishFirstTimes('record-yourself', RECORD_YOURSELF_TIMES);
      setExplain(false);
      setStep('done');
      play();
    };
    r.start();
    setStep('recording');
    timer.current = window.setTimeout(stop, MAX_RECORD_MS);
  }

  if (step === 'gone') return null;
  const recording = step === 'recording';
  return (
    <div className={`record-self ${hidden ? 'is-waiting' : ''}`} aria-hidden={hidden || undefined}>
      <div className="record-self-row">
        {step === 'done' && (
          <button type="button" className="btn say-again record-self-hear" onClick={play} aria-pressed={playing} tabIndex={hidden ? -1 : undefined}>
            <SpeakerIcon size={22} />
            <Bi text={ui('hearMine', lang)} />
          </button>
        )}
        <button
          type="button"
          className={`btn say-again record-self-mic ${recording ? 'is-rec' : ''} ${step === 'done' ? 'is-again' : ''}`}
          onClick={() => (recording ? stop() : void start())}
          disabled={step === 'asking'}
          aria-pressed={recording}
          tabIndex={hidden ? -1 : undefined}
          style={recording ? ({ '--rec-ms': `${MAX_RECORD_MS}ms` } as React.CSSProperties) : undefined}
        >
          {recording ? <span className="record-self-stop" aria-hidden /> : <MicIcon size={22} />}
          {/* After a recording: only the microphone (record again), so the row stays short. */}
          {step !== 'done' && <Bi text={ui(recording ? 'stopRecording' : 'recordYourself', lang)} />}
          {step === 'done' && <span className="sr-only"><Bi text={ui('recordYourself', lang)} /></span>}
          {recording && <span className="record-self-time" aria-hidden />}
        </button>
      </div>
      {/* Under the button, so the button itself is in view on a small phone. */}
      {explain && !recording && (
        <p className="record-self-how">
          <LockIcon size={18} />
          <Bi text={ui('recordYourselfHow', lang)} />
        </p>
      )}
    </div>
  );
}
