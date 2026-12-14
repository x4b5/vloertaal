/**
 * The microphone for a recording (src/components/Speaking.tsx, RecordYourself.tsx).
 *
 * 14 December 2026, in two steps. First (the owner: "eerst klikken, dan wachten, en soms lukt
 * opnemen helemaal niet") the microphone was kept open for the whole lesson, so a second tap would
 * record at once. The same evening (the owner: "woorden lichten op maar er wordt niets
 * uitgesproken") that turned out to silence the app on an iPhone: while the microphone is open,
 * iOS sends all sound to the quiet earpiece instead of the loudspeaker (WebKit bug 326286, iOS 26.2
 * and later, with echo cancellation; earlier the same in iOS 15, bug 230902). So the microphone
 * closes again as soon as a recording is done, before the example and the learner's own try play,
 * as before. What stayed from the first step: one tap starts, letting go does not stop
 * (Speaking.tsx), and one AudioContext for the silence check of every recording.
 *
 * Nothing is recorded without a tap, and nothing is ever sent (src/lib/speaking.ts).
 */

let stream: MediaStream | null = null;
let ctx: AudioContext | null = null;

const live = (s: MediaStream | null): s is MediaStream =>
  Boolean(s && s.getAudioTracks().length > 0 && s.getAudioTracks().every((t) => t.readyState === 'live'));

/** Ask the phone for the microphone, for one recording. Throws as getUserMedia does. */
export async function askMic(): Promise<MediaStream> {
  if (live(stream)) return stream;
  if (stream) releaseMic();
  const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  stream = s;
  return s;
}

/** Let go of the microphone (the recording is done, the exercise closes, the lesson ends). */
export function releaseMic(): void {
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  // Rest the silence check too, so nothing of the recording keeps the phone's sound in its call mode.
  if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
}

/** The one AudioContext for the silence check of a recording (null without Web Audio). Kept for the visit. */
export function micAudio(): AudioContext | null {
  if (ctx && ctx.state !== 'closed') {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  try {
    // iOS before 14.5 has only the prefixed webkitAudioContext.
    const Ctx = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    ctx = Ctx ? new Ctx() : null;
  } catch {
    ctx = null;
  }
  return ctx;
}
