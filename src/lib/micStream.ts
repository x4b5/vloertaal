/**
 * The microphone, kept open during a lesson (the owner's request, 14 December 2026: "eerst klikken,
 * dan wachten tot je kunt opnemen, en soms lukt opnemen helemaal niet"). Before, every tap on the
 * microphone asked the phone for it anew (getUserMedia): on an iPhone that takes a moment each
 * time and can ask permission again, so the first words were lost or nothing was recorded. Now the
 * first tap asks once; after that the same open microphone is used, so a tap records at once.
 *
 * It is let go of (the phone's microphone sign goes off):
 *  - when the lesson ends (releaseMic, src/components/LessonPlayer.tsx);
 *  - when the app goes to the background;
 *  - after MIC_KEEP_MS without a recording (a lesson left open on the table).
 * Nothing is recorded while it is open: a recording runs only after a tap (MediaRecorder in
 * src/components/Speaking.tsx), and nothing is ever sent (src/lib/speaking.ts).
 *
 * One AudioContext goes with it, for the silence check of every recording (phones allow only a
 * few at once; one made per recording could run out).
 */

/** How long the open microphone waits for the next recording. */
export const MIC_KEEP_MS = 90_000;

let stream: MediaStream | null = null;
let ctx: AudioContext | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let watching = false;

const live = (s: MediaStream | null): s is MediaStream =>
  Boolean(s && s.getAudioTracks().length > 0 && s.getAudioTracks().every((t) => t.readyState === 'live'));

/** The open microphone, or null when it has to be asked for (the first tap, or after it was let go). */
export function openMic(): MediaStream | null {
  if (live(stream)) return stream;
  if (stream) releaseMic();
  return null;
}

/** Ask the phone for the microphone (the first tap), and keep it open. Throws as getUserMedia does. */
export async function askMic(): Promise<MediaStream> {
  const open = openMic();
  if (open) return open;
  const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  if (stream && stream !== s) releaseMic();
  stream = s;
  watchHidden();
  keepMic();
  return s;
}

/** A recording used it: keep it open for MIC_KEEP_MS more. */
export function keepMic(): void {
  clearTimeout(timer);
  timer = setTimeout(releaseMic, MIC_KEEP_MS);
}

/** Let go of the microphone (and its AudioContext). */
export function releaseMic(): void {
  clearTimeout(timer);
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  ctx?.close().catch(() => {});
  ctx = null;
}

/** The one AudioContext of the open microphone (null without Web Audio). */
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

/** The app goes to the background: the microphone closes (once registered). */
function watchHidden(): void {
  if (watching || typeof document === 'undefined') return;
  watching = true;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') releaseMic();
  });
}
