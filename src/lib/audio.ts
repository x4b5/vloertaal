import { guessMs, type MeasuredPairs } from './wordLight';
import { wordTimes } from './clipWordTimes';
import { BRAM_HELLO, BRAM_VOICE, DEVICE, type VoiceRef } from './voices';
import { minTake, sayAs } from './sayAs';
import { sentences } from './dutch';
import { deviceRateFor, paceOf, recordedRateFor, type Pace, type Tempo } from './tempo';
import { helpClipUrl } from './helpAudio';
import type { HelpPart } from './helpParts';
import { unpackVoices, type PackedVoices } from './voicesIndex';

/** Dutch text-to-speech through the browser, plus small feedback sounds. */

export function speechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/** null = automatic: the first recorded voice, else the phone's best Dutch voice. */
let preferredVoice: VoiceRef = null;

/** Remember the learner's chosen voice: "piper:<key>" (any recorded voice), a device voiceURI, or null. */
export function setPreferredVoice(ref: VoiceRef): void {
  preferredVoice = ref;
}

export function preferredVoiceRef(): VoiceRef {
  return preferredVoice;
}

let voiceCountry: 'nl' | 'be' = 'nl';

/** The country the learner works in (set with the cast, setCastCountry in voices.ts). */
export function setVoiceCountry(country: 'nl' | 'be'): void {
  voiceCountry = country;
}

/**
 * The voice for lines without a character (words, tiles, the test): the learner's choice, but in
 * Belgium the Flemish voice whose Dutch twin that choice is (Thijmen → Philip, Sandrine → Evie),
 * so the words sound Flemish too, not only the chats (the owner's report, 9 November 2026).
 */
function ownVoice(): VoiceRef {
  if (voiceCountry !== 'be') return preferredVoice;
  const dutch = recordedFor(preferredVoice);
  const flemish = dutch && recorded.find((r) => r.voice.country === 'be' && r.voice.twin === dutch.voice.key);
  return flemish ? `piper:${flemish.voice.key}` : preferredVoice;
}

/**
 * "Without sound" (the learner's setting): nothing plays by itself and there are no effect
 * sounds. A speaker button the learner taps still plays (they may wear earphones).
 */
let quietAudio = false;

export function setQuietAudio(quiet: boolean): void {
  if (quiet && !quietAudio) stopAll();
  quietAudio = quiet;
}

/**
 * Speech that starts by itself (a new word on screen, the right answer after Check, a tile or
 * card that says its word when picked). Silent in "Without sound"; buttons use speak().
 */
export function autoSpeak(text: string, slow = false, lang: 'nl' | 'en' = 'nl', voice?: VoiceRef, speed = 1): void {
  if (!quietAudio) speak(text, slow, lang, voice, speed);
}

/**
 * Says once more what was just said, by itself and without a tap (the echo of "Zeg het hardop"):
 * on the player that said it, so an iPhone lets it sound (see lastClip). Silent in "Without sound".
 */
export function autoSpeakAgain(text: string): void {
  if (quietAudio) return;
  // In the voice (and at the slider's speed) that just said it: the colleague on a tip's "Zeg het
  // zo" page, not the learner's own voice; that is also the same recording, so the same player.
  const was = lastSaid?.text === text ? lastSaid : undefined;
  again = true;
  try {
    speak(text, false, 'nl', was?.voice, was?.speed ?? 1);
  } finally {
    again = false;
  }
}

/**
 * Dutch that starts by itself at a set pace, whatever the learner's tempo: "Snap je het?" in
 * today's review says its sentence at the real pace, as a colleague would (the owner's request,
 * 5 November 2026; src/components/Exercises.tsx SnapExercise). Silent in "Without sound".
 */
export function autoSpeakAt(text: string, pace: Pace, voice?: VoiceRef): void {
  if (!quietAudio) speak(text, pace === 'slow', 'nl', voice, 1, pace);
}

/** speakLong() that starts by itself (a story on screen): silent in "Without sound". */
/** Says a longer text unless sound is off; true when something is being said. */
export function autoSpeakLong(text: string, opts: LongSpeech = {}): boolean {
  return quietAudio ? false : speakLong(text, opts);
}

export interface RecordedVoice {
  key: string;
  label: string;
  gender?: string;
  license?: string;
  dataset?: string;
  modelCard?: string;
  /** Set when loading: who made the recordings. */
  engine?: 'ElevenLabs' | 'Piper';
  /** A voice for one country only (the Flemish voices: 'be'); none = the Dutch cast. */
  country?: 'be';
  /** The Dutch voice of the same character, played where this voice has no recording yet. */
  twin?: string;
}

export interface RecordedIndex {
  voices: RecordedVoice[];
  /** Dutch text → clip id; files live at audio/<voice key>/<id>.mp3. */
  clips: Record<string, string>;
}

/** ElevenLabs recordings, committed to public/audio-el (see scripts/voices/elevenlabs.mjs). */
export interface ElevenIndex {
  voices: (RecordedVoice & { said: Record<string, string>; takes?: Record<string, number> })[];
}

/** One recorded voice with where its files live and which texts it has. */
interface Recorded {
  voice: RecordedVoice;
  base: string;
  /** Dutch text → clip id. */
  clips: Record<string, string>;
  /** Same, keyed without capitals or closing punctuation ("Hallo" finds "hallo"). */
  plain: Record<string, string>;
}

const plainText = (t: string) => t.trim().toLowerCase().replace(/[.!?…,]+$/, '');
/** `memo`: the plain form of each text worked out once for every voice (they share most texts). */
const withPlain = (r: Omit<Recorded, 'plain'>, memo = new Map<string, string>()): Recorded => {
  const plain: Record<string, string> = {};
  for (const text in r.clips) {
    let p = memo.get(text);
    if (p === undefined) memo.set(text, (p = plainText(text)));
    plain[p] = r.clips[text];
  }
  return { ...r, plain };
};

let recorded: Recorded[] = [];

/**
 * A recording keeps its file name when it is made again (a new take, or a changed text:
 * scripts/voices/elevenlabs.mjs writes the same <voice>/<id>.mp3), so the address a clip is played
 * from carries its version: ?v=<take>.<text>. A new recording then has a new address, and the
 * service worker (public/sw.js) and the browser may keep a played clip as it is (public/_headers).
 * File path (as clipPath writes it) → version.
 */
const versions = new Map<string, string>();
/**
 * The recorded voices' texts and takes as each index gave them, newest last, per voice key: the
 * version of a clip is worked out when it is first asked for (clipSrc), not for all 19 000 clips
 * while the app starts (29 November 2026: that was a third of the index's time on the main thread).
 */
const recordedSaid = new Map<string, { said: Record<string, string>; takes?: Record<string, number> }[]>();
const CLIP_PATH = /^\.\/audio-el\/([^/]+)\/(.+)\.mp3$/;

/** A short, stable code for a text (FNV-1a, base 36). */
function textCode(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}

/** The address a clip plays from: its file with its version (src/lib/audio.ts versions). */
export function clipSrc(path: string): string {
  unpackIndex();
  let v = versions.get(path);
  if (v === undefined) {
    const m = CLIP_PATH.exec(path);
    const layers = m ? recordedSaid.get(m[1]) : undefined;
    v = '';
    for (let i = (layers?.length ?? 0) - 1; i >= 0; i--) {
      const text = layers![i].said[m![2]];
      if (typeof text === 'string' && Object.prototype.hasOwnProperty.call(layers![i].said, m![2])) {
        v = `${layers![i].takes?.[m![2]] ?? 1}.${textCode(text)}`;
        break;
      }
    }
    versions.set(path, v);
  }
  return v ? `${path}?v=${v}` : path;
}
const recordedListeners = new Set<() => void>();

/** Voices recorded ahead of time: ElevenLabs first, then Piper (built in CI). Empty when none. */
export function recordedVoices(): RecordedVoice[] {
  // The Flemish voices come with the country (src/lib/voices.ts), not as a choice in Settings.
  // Not unpacked yet: the voices it will give, no need to unpack (packedIndex).
  if (packedIndex?.voices.length) return packedIndex.voices.filter((v) => !v.country).map(voiceOf);
  return recorded.filter((r) => !r.voice.country).map((r) => r.voice);
}

export function onRecordedVoices(fn: () => void): () => void {
  recordedListeners.add(fn);
  return () => recordedListeners.delete(fn);
}

async function loadJson<T>(url: string): Promise<T | null> {
  try {
    const r = await fetch(url);
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}

/** The fields of an index's voice that are about its clips (src/lib/voicesIndex.ts), not the voice. */
const CLIP_FIELDS = new Set(['said', 'takes', 'without', 'only', 'withoutRuns', 'onlyRuns', 'differs', 'ownTakes', 'last', 'full']);
/** A recorded voice as recordedVoices gives it: an index's voice without its clips, by ElevenLabs. */
function voiceOf(v: RecordedVoice | PackedVoices['voices'][number]): RecordedVoice {
  const voice: Record<string, unknown> = {};
  for (const [k, x] of Object.entries(v)) if (!CLIP_FIELDS.has(k)) voice[k] = x;
  return { ...(voice as unknown as RecordedVoice), engine: 'ElevenLabs' };
}

/**
 * Puts the recorded voices in place (ElevenLabs first, then Piper). Also used by tests. `tell`:
 * let the screens know (not for an index unpacked later: they were told when it came).
 */
export function setRecordedIndex(eleven: ElevenIndex | null, piper: RecordedIndex | null, tell = true): void {
  // An index that came before this one goes first (newest last).
  unpackIndex();
  // (Plain loops, and each text's minTake and plain form once for all voices: the index has some
  // 19 000 clips, and this ran in one go on the main thread while the app starts.)
  for (const v of eleven?.voices ?? []) {
    const layers = recordedSaid.get(v.key) ?? [];
    layers.push({ said: v.said, takes: v.takes });
    recordedSaid.set(v.key, layers);
  }
  // A version worked out before (clipSrc) is worked out again from the newest index.
  if (eleven?.voices.length) versions.clear();
  const minTakes = new Map<string, number>();
  const plains = new Map<string, string>();
  const list: Recorded[] = [
    ...(eleven?.voices ?? []).map((v) => {
      const { said, takes } = v;
      const clips: Record<string, string> = {};
      for (const id in said) {
        const text = said[id];
        let min = minTakes.get(text);
        if (min === undefined) minTakes.set(text, (min = minTake(text)));
        // A take known to be said wrong ("cao" as one word, sayAs.ts minTake) is not played.
        if ((takes?.[id] ?? 1) >= min) clips[text.trim()] = id;
      }
      return withPlain({ voice: voiceOf(v), base: './audio-el', clips }, plains);
    }),
    ...(piper?.voices ?? []).map((voice) =>
      withPlain({ voice: { ...voice, engine: 'Piper' as const }, base: './audio', clips: piper!.clips }, plains),
    ),
  ];
  if (list.length) {
    recorded = list;
    if (tell) recordedListeners.forEach((fn) => fn());
  }
}

/** Settles once the recorded-voice index has loaded (or failed to load). */
let indexLoaded: Promise<void> = Promise.resolve();
/**
 * The index as it came, not unpacked yet. Unpacking it (some 19 000 clips) takes ~140 ms on the
 * main thread of a cheap phone (5x CPU throttle), and it ran while the first screen was being made:
 * that screen came ~130 ms later (29 November 2026). Now it is unpacked when anything first asks
 * for a clip (every reader of `recorded` here calls unpackIndex first), or when the phone is idle
 * after the first screen (unpackIndexSoon, from App.tsx), whichever comes first: the same index,
 * the same answers. Which voices there are (recordedVoices, hasRecordedVoice) it says as it is.
 * The file itself still comes at the start, as before (offline: the service worker keeps it).
 */
let packedIndex: PackedVoices | ElevenIndex | null = null;
/** Unpacks the index that came, if it has not been yet (see packedIndex). */
function unpackIndex(): void {
  const data = packedIndex;
  if (!data) return;
  packedIndex = null;
  setRecordedIndex(unpackVoices(data), null, false);
}
/** The index came (null: it did not), kept as it came (packedIndex). Also used by tests. */
export function indexCame(data: PackedVoices | ElevenIndex | null): void {
  // One that came before and was not unpacked yet goes first (newest last: clipSrc).
  unpackIndex();
  indexArrived = Boolean(data);
  packedIndex = data;
}
/** After the first screen, when the phone is idle: the index unpacked before anything asks for it. */
export function unpackIndexSoon(): void {
  void indexLoaded.then(unpackIndex);
}
/** The index came (so a line without a clip really has none). */
let indexArrived = false;

/**
 * Where the recorded-voice index is: the build's short file with a version in its name, which
 * index.html names (vite.config.ts voicesIndexFile, src/lib/voicesIndex.ts); else (development)
 * the long one, public/audio-el/voices.json.
 */
export function voicesIndexUrl(): string {
  let link: HTMLLinkElement | null = null;
  try {
    link = document.querySelector<HTMLLinkElement>('link[rel="vloertaal-voices"]');
  } catch {
    // No page (a test, a script): the long one.
  }
  return link?.href || './audio-el/voices.json';
}

if (typeof window !== 'undefined' && typeof fetch === 'function') {
  // Only the ElevenLabs index: the old Piper voices (./audio/voices.json, built in CI) are no
  // longer made, so asking for that file only failed, on every load and offline.
  indexLoaded = loadJson<PackedVoices | ElevenIndex>(voicesIndexUrl()).then(indexCame).finally(() => {
    indexSettled = true;
    // Also when it failed: a screen waiting for it (Settings › Voice) can say there is none.
    recordedListeners.forEach((fn) => fn());
  });
}

export function recordedIndexReady(): Promise<void> {
  return indexLoaded;
}

/** The recorded-voice index came or failed: until then, "no voice on this phone" is not known yet. */
let indexSettled = typeof window === 'undefined' || typeof fetch !== 'function';
export function recordedIndexSettled(): boolean {
  return indexSettled;
}

/** No connection at all (the phone says so: airplane mode, no data, no Wi-Fi). */
export function isOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

/**
 * The recorded clips (file paths as clipUrl gives them) known to be on this phone or not: the
 * caches looked into (src/lib/lessonClips.ts, for the lesson that opens) and the clips fetched
 * ahead. Offline only those can play (public/sw.js answers sound from its caches then).
 */
const onPhone = new Map<string, boolean>();

/** Notes whether a clip's file is on this phone (src/lib/lessonClips.ts). */
export function markOnPhone(path: string, here: boolean): void {
  onPhone.set(path, here);
}

/** Whether a clip's file is known to be on this phone. */
export function clipOnPhone(path: string): boolean {
  return onPhone.get(path) === true;
}

/**
 * Is this line surely silent on this phone, in this voice (undefined: the learner's choice)? No
 * recording and no Dutch phone voice; or offline, a recording that is not on the phone (not saved,
 * not played or fetched before) and no Dutch phone voice to say it instead. Not while the
 * recorded-voice index has not come yet: then it may well have a clip, and a listening step is
 * better kept than skipped for a whole lesson. (Offline the lesson then leaves such a step out,
 * as it does a line nothing can say: src/components/LessonPlayer.tsx; phase 3, 4 November 2026.)
 */
export function surelySilent(text: string, voice?: VoiceRef): boolean {
  if (indexArrived && !canSay(text, voice)) return true;
  if (!isOffline() || (speechAvailable() && hasDutchVoice())) return false;
  const path = clipUrl(text, voice);
  // No clip to look for: silent once the index is known not to come (offline without it).
  return path ? !clipOnPhone(path) : indexSettled;
}

/**
 * Sound that did not play for want of a connection (offline, or a clip that did not start in
 * time) while nothing on the phone could say it instead: src/components/LessonPlayer.tsx shows one
 * line, "Geen internet: het geluid werkt nu niet." (phase 3, 4 November 2026).
 */
const noNetListeners = new Set<() => void>();

export function onSoundNeedsInternet(fn: () => void): () => void {
  noNetListeners.add(fn);
  return () => noNetListeners.delete(fn);
}

function soundNeedsInternet(): void {
  noNetListeners.forEach((fn) => fn());
}

/** Whether a recorded voice with this key has been loaded. */
export function hasRecordedVoice(key: string): boolean {
  // Not unpacked yet: its voices are the ones there will be (setRecordedIndex), no need to unpack.
  if (packedIndex?.voices.length) return packedIndex.voices.some((v) => v.key === key);
  return recorded.some((r) => r.voice.key === key);
}

/** Which recorded voice (if any) a reference resolves to. */
function recordedFor(ref: VoiceRef): Recorded | undefined {
  unpackIndex();
  if (!recorded.length) return undefined;
  if (ref === null) return recorded[0];
  if (ref.startsWith('piper:')) {
    const key = ref.slice(6);
    return recorded.find((r) => r.voice.key === key) ?? recorded[0];
  }
  return undefined;
}

const clipPath = (rec: Recorded, id: string) => `${rec.base}/${rec.voice.key}/${id}.mp3`;

/**
 * The recorded file speak() would play for this Dutch text with this voice (undefined: the
 * learner's choice), relative to the app; undefined when the phone's own voice would say it.
 * Used to save a unit's sound for offline use.
 */
export function clipUrl(text: string, voice?: VoiceRef): string | undefined {
  const chosen = recordedFor(voice === undefined ? ownVoice() : voice);
  const found = chosen && clipFor(chosen, text);
  return found ? clipPath(found.rec, found.id) : undefined;
}

const clipIn = (r: Recorded, text: string) => r.clips[text.trim()] ?? r.plain[plainText(text)];

/**
 * The recording to play for this text: the chosen voice if it has the line, else (a Flemish
 * voice) another Flemish voice of the same gender, then the same character's Dutch twin, else
 * another recorded voice of the same gender (ElevenLabs before Piper; a voice of the same country
 * first), so a man never suddenly sounds like a woman or the other way round. New lines may exist
 * in only some voices. Flemish before the twin: the owner chose a Flemish sound over two different
 * men while only Philip is fully recorded (8 November 2026), so for now he speaks for Henk too.
 */
function clipFor(rec: Recorded, text: string): { rec: Recorded; id: string } | undefined {
  const own = clipIn(rec, text);
  if (own) return { rec, id: own };
  const gender = rec.voice.gender;
  const others = recorded.filter((o) => o !== rec && (!gender || o.voice.gender === gender));
  if (rec.voice.country) {
    for (const other of others.filter((o) => o.voice.country === rec.voice.country)) {
      const id = clipIn(other, text);
      if (id) return { rec: other, id };
    }
  }
  const twin = rec.voice.twin ? recorded.find((r) => r.voice.key === rec.voice.twin) : undefined;
  const twinId = twin && clipIn(twin, text);
  if (twin && twinId) return { rec: twin, id: twinId };
  for (const other of [...others.filter((o) => o.voice.country === rec.voice.country), ...others.filter((o) => o.voice.country !== rec.voice.country)]) {
    const id = clipIn(other, text);
    if (id) return { rec: other, id };
  }
  return undefined;
}

/** All Dutch voices on this device, Netherlands voices first, then Belgian (nl-BE). */
export function dutchVoices(): SpeechSynthesisVoice[] {
  if (!speechAvailable()) return [];
  const rank = (v: SpeechSynthesisVoice) => (v.lang.toLowerCase().replace('_', '-') === 'nl-nl' ? 0 : 1);
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith('nl'))
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

function dutchVoice(uri?: string | null): SpeechSynthesisVoice | undefined {
  const voices = dutchVoices();
  return voices.find((v) => v.voiceURI === uri) ?? voices[0];
}

/**
 * `speed`: the factor this sound was given (1 as it is, 0.25 a quarter as fast); the word light stretches its guess by it.
 * `loading`: a recording that still has to load: its sound starts later, when onSpeechLength tells (the
 * word light waits for that, so no word lights before anything is heard; the owner, 14 December 2026).
 */
type SpeechListener = (text: string, speaking: boolean, slow: boolean, speed?: number, loading?: boolean) => void;
const speechListeners = new Set<SpeechListener>();

/** Follow what is being spoken (characters move their mouth along). Returns an unsubscribe. */
export function onSpeech(fn: SpeechListener): () => void {
  speechListeners.add(fn);
  return () => speechListeners.delete(fn);
}

/**
 * A recording's length, once it starts to play (the sound really starts then): its duration in
 * seconds and the rate it plays at. "Hoe zeg je het?" (src/components/Mouth.tsx) times the mouth
 * of a whole word by it. The phone's own voice has no length up front: it reports nothing.
 */
/**
 * `measured`: the times measured in this recording, per word (src/lib/clipWordTimes.ts), when its voice's file came.
 * `position`: where the recording is now, in ms as played (its own clock, not the page's: the word
 * light follows it, so a sound that starts or stutters a moment late takes the light along).
 */
type SpeechLengthListener = (text: string, clipSeconds: number, rate: number, measured?: MeasuredPairs, position?: () => number) => void;
const lengthListeners = new Set<SpeechLengthListener>();

export function onSpeechLength(fn: SpeechLengthListener): () => void {
  lengthListeners.add(fn);
  return () => lengthListeners.delete(fn);
}

let speechTurn = 0;

/**
 * A line being said now, for a listener that comes after it started (sayingNow): the reply of "Zeg
 * het in het Nederlands" appears in the same tap that plays it, so its word light subscribes a
 * moment after the start (the owner, 16 December 2026: "de reactie wordt niet belicht").
 * `at`: when it started to sound (performance.now); `clip`: once a recording plays, its length report.
 */
export interface SayingNow {
  slow: boolean;
  speed: number;
  loading: boolean;
  at: number;
  clip?: { at: number; seconds: number; rate: number; measured?: MeasuredPairs; position?: () => number };
}
const saying = new Map<string, SayingNow>();

/** The line `text` as it sounds now (started, not ended), or undefined. */
export function sayingNow(text: string): SayingNow | undefined {
  return saying.get(text);
}

/** The line that started last and still sounds (the cast's mouths follow it: src/lib/mouthBeats.ts). */
export const lastSaying = (): [string, SayingNow] | undefined => [...saying].pop();

/** The lines that started and did not end yet: a stop ends them (a talking mouth, a speaker button). */
const sounding = new Map<string, boolean>();
function emitSpeech(text: string, speaking: boolean, slow: boolean, speed = 1, loading = false): void {
  if (speaking) {
    sounding.set(text, slow);
    saying.set(text, { slow, speed, loading, at: performance.now() });
  } else {
    sounding.delete(text);
    saying.delete(text);
  }
  speechListeners.forEach((fn) => fn(text, speaking, slow, speed, loading));
}

/**
 * Learners need calm Dutch: recordings play a bit slower than recorded (0.75x, same pitch), and
 * the turtle button slower still. "Tempo" in Settings (src/lib/tempo.ts) can set the real pace
 * (1.0x, the phone's voice about 0.95); in the later themes a line played a second time in a
 * lesson plays at the real pace too. The rates live in src/lib/tempo.ts.
 */
/** Some recorded voices speak slower by nature; this evens them out. The 'noa' slot (Jada) is
 *  Iris since November 2026: on Eleven v4 she is only a little slower than the others (about 5%),
 *  where Noa needed 1.2. */
const VOICE_PACE: Record<string, number> = { noa: 1.05 };
/** The work-rules track: the phone's voice at an easy but normal pace there (about 0.9), and
 *  no tempo setting or faster replay. The turtle tap stays slow in both tracks. */
let rulesTrack = false;

/** The phone voice's pace for a track ('regels': about 0.9; 'taal': 0.75, as before). */
export function setDeviceRate(track: 'taal' | 'regels'): void {
  rulesTrack = track === 'regels';
}

/** The learner's "Tempo" (Settings): 'calm' (default) or 'normal'. */
let tempo: Tempo = 'calm';
export function setTempo(t: Tempo): void {
  tempo = t;
}

/**
 * The lesson on screen (src/components/LessonPlayer.tsx): whether a line played a second time
 * plays at the real pace (src/lib/tempo.ts realPaceReplay), and the lines played in it so far.
 * Null outside a lesson.
 */
let lessonPace: { key: string; replay: boolean; heard: Set<string> } | null = null;

/** A lesson opens (idempotent for the same key: React may run it twice). */
export function startLessonPace(key: string, replay: boolean): void {
  if (lessonPace?.key === key) return;
  lessonPace = { key, replay, heard: new Set() };
}

/** The lesson is left: nothing counts as heard any more. */
export function endLessonPace(key: string): void {
  if (lessonPace?.key === key) lessonPace = null;
}

/** What the next play of `text` would be: its pace (the turtle, calm or the real pace). */
export function nextPace(text: string, slow = false): Pace {
  return paceOf({ slow, tempo, rules: rulesTrack, replay: Boolean(lessonPace?.replay), heardBefore: Boolean(lessonPace?.heard.has(plainText(text))) });
}

/** The pace of this play of `text`; marks it as heard in the lesson. */
function paceFor(text: string, slow: boolean): Pace {
  const pace = nextPace(text, slow);
  lessonPace?.heard.add(plainText(text));
  return pace;
}

/** The phone voice's rate now (normal or slow), at the learner's tempo. */
export function deviceRate(slow = false): number {
  return deviceRateFor(slow ? 'slow' : tempo === 'normal' && !rulesTrack ? 'real' : 'calm', rulesTrack);
}

let playing: HTMLAudioElement | null = null;

/** Stop whatever is being said (before the microphone records: the clip must not be recorded too). */
export function stopSpeech(): void {
  stopAll();
}

/** True while `text` is being said (started and not ended or stopped yet). */
export function isSaying(text: string): boolean {
  return sounding.has(text);
}

/** Stops `text` if it is still being said (a long text's speaker that leaves the screen). */
export function stopSaying(text: string): void {
  if (sounding.has(text)) stopAll();
}

function stopAll(): void {
  playing?.pause();
  playing = null;
  clearTimeout(clipGuard);
  // The cut-off line's own end events no longer count (cancel fires them late, or not at all).
  speechTurn++;
  if (speechAvailable()) window.speechSynthesis.cancel();
  for (const [text, slow] of [...sounding]) emitSpeech(text, false, slow);
}

/**
 * Speak Dutch (or English) text aloud. `voice` overrides the learner's choice:
 * "piper:<key>" for a recorded voice, "device" for the phone's voice, or a device voiceURI.
 * Recorded clips are used when one exists for this exact text; otherwise the phone speaks.
 */
/**
 * `speed`: a factor on top of the pace (1 as it is, 0.25 a quarter as fast). Only "Hoe zeg je
 * het?" sets it, with its speed slider (src/components/KlankCard.tsx).
 */
export function speak(text: string, slow = false, lang: 'nl' | 'en' = 'nl', voice?: VoiceRef, speed = 1, at?: Pace): void {
  if (lang === 'nl') lastSaid = { text, voice, speed };
  const ref = voice === undefined ? ownVoice() : voice;
  const chosen = lang === 'nl' ? recordedFor(ref) : undefined;
  const found = chosen && clipFor(chosen, text);
  // `at`: a pace set by the exercise (autoSpeakAt); the line still counts as heard in the lesson.
  const paced: Pace = lang === 'nl' ? paceFor(text, slow) : slow ? 'slow' : 'calm';
  const pace: Pace = at ?? paced;
  if (found) {
    const { rec, id } = found;
    playClip(clipPath(rec, id), text, slow, lang, (VOICE_PACE[rec.voice.key] ?? 1) * speed, speed === 1 ? undefined : (noNet) => speakDevice(text, slow, lang, undefined, pace, noNet, speed), pace);
    return;
  }
  speakDevice(text, slow, lang, deviceUriFor(ref), pace, false, speed);
}

/** The phone voice a reference asks for: a device voiceURI, or for "device" (female characters)
 *  still a phone voice the learner picked. */
function deviceUriFor(ref: VoiceRef): string | undefined {
  const isDeviceUri = (r: VoiceRef) => !!r && r !== DEVICE && !r.startsWith('piper:');
  return isDeviceUri(ref) ? ref! : ref === DEVICE && isDeviceUri(preferredVoice) ? preferredVoice! : undefined;
}

/** The phone has a Dutch voice (the list loads late in some browsers: ask again on voiceschanged). */
export function hasDutchVoice(): boolean {
  return dutchVoices().length > 0;
}

/** A recording exists for this whole Dutch text (in this voice, or one of the same gender). */
export function hasClip(text: string, voice?: VoiceRef): boolean {
  return clipUrl(text, voice) !== undefined;
}

/**
 * Can this Dutch text be said: a recording of the whole text, or a Dutch phone voice. Without
 * either a speaker is hidden (never Dutch read by an English voice).
 */
export function canSay(text: string, voice?: VoiceRef): boolean {
  return hasClip(text, voice) || (speechAvailable() && hasDutchVoice());
}

export interface LongSpeech {
  /** Who says it (a character's voice); default: the learner's chosen voice. */
  voice?: VoiceRef;
  slow?: boolean;
  /** The speed the learner chose (src/lib/speakSpeed.ts): 1 as it is, down to a quarter. */
  speed?: number;
}

/**
 * Read a longer Dutch text aloud (a story, a rule, a why). One recorded clip when the WHOLE text
 * has one; otherwise the phone's Dutch voice, one utterance per sentence (Chrome on Android cuts
 * long utterances off), queued. Never a clip for one sentence and the phone for the next: one
 * block, one voice. Each sentence reports itself to onSpeech (and the whole text at its start and
 * end), so a character talks along. Anything that speaks next (another tap) cancels the rest.
 * Returns false when nothing can say it (no clip, no Dutch phone voice): then nothing plays.
 */
export function speakLong(text: string, opts: LongSpeech = {}): boolean {
  const ref = opts.voice === undefined ? ownVoice() : opts.voice;
  const slow = Boolean(opts.slow);
  const speed = opts.speed ?? 1;
  const chosen = recordedFor(ref);
  const found = chosen && clipFor(chosen, text);
  const pace = paceFor(text, slow);
  if (found) {
    const { rec, id } = found;
    // A broken file: the phone reads the whole block instead (still one voice for the block).
    playClip(clipPath(rec, id), text, slow, 'nl', (VOICE_PACE[rec.voice.key] ?? 1) * speed, (noNet) => {
      if (!speakSentences(text, slow, deviceUriFor(ref), pace, speed) && noNet) soundNeedsInternet();
    }, pace);
    return true;
  }
  return speakSentences(text, slow, deviceUriFor(ref), pace, speed);
}

/** The phone's Dutch voice, one queued utterance per sentence (see speakLong). */
function speakSentences(text: string, slow: boolean, voiceURI: string | undefined, pace: Pace = slow ? 'slow' : 'calm', speed = 1): boolean {
  stopAll();
  if (!speechAvailable() || !hasDutchVoice()) return false;
  const synth = window.speechSynthesis;
  const parts = sentences(text).map((p) => p.trim()).filter(Boolean);
  if (!parts.length) return false;
  const voice = dutchVoice(voiceURI);
  const turn = ++speechTurn;
  const mine = () => turn === speechTurn;
  parts.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(sayAs(part));
    u.lang = 'nl-NL';
    if (voice) u.voice = voice;
    u.rate = Math.max(0.1, deviceRateFor(pace, rulesTrack) * speed);
    // The first sentence is reported right away (some phones never fire onstart).
    if (i > 0) u.onstart = () => { if (mine()) emitSpeech(part, true, slow, speed); };
    u.onend = u.onerror = () => {
      if (!mine()) return;
      emitSpeech(part, false, slow);
      if (i === parts.length - 1) emitSpeech(text, false, slow);
    };
    synth.speak(u);
  });
  emitSpeech(text, true, slow, speed);
  emitSpeech(parts[0], true, slow, speed);
  return true;
}

/**
 * How long a clip may take to start (a bad connection, a file that hangs): then the phone says the
 * line instead, so a speaker button and a talking mouth never keep "talking" without sound.
 */
export const CLIP_START_MS = 6000;
/** Once it plays: its length, plus this much, at most; then it counts as ended. */
const CLIP_END_SLACK_MS = 3000;
/** The longest a clip without a known length may count as playing. */
const CLIP_LONGEST_MS = 30000;
let clipGuard: ReturnType<typeof setTimeout> | undefined;

/**
 * The clip said last, and its player. A clip said AGAIN by the app itself (autoSpeakAgain: the echo
 * of "Zeg het hardop", src/lib/sayAloud.ts) plays on the same player (the owner, 15 December 2026:
 * on his iPhone the word on a word card was not said a second time). An iPhone lets a page start
 * sound by itself only shortly after a tap; a player that has played after a tap may play again at
 * any time, a new player may not. The echo comes seconds after the tap that opened the card, and
 * since the Dutch word comes a second after its meaning, too late for a new player.
 */
let lastClip: { src: string; audio: HTMLAudioElement } | null = null;
/** The Dutch said last, with the voice and speed asked for (autoSpeakAgain says it the same way). */
let lastSaid: { text: string; voice: VoiceRef | undefined; speed: number } | null = null;
/** The next clip is said again by the app itself (autoSpeakAgain): on its own player, when it has one. */
let again = false;

/** The player for a clip: for a clip said again, the one that just played it (rewound); else a new one. */
function clipElement(src: string): HTMLAudioElement {
  if (again && lastClip && lastClip.src === src && !lastClip.audio.error) {
    const audio = lastClip.audio;
    try {
      audio.currentTime = 0;
    } catch {
      // Not seekable yet (still loading): it starts at the beginning anyway.
    }
    return audio;
  }
  const audio = new Audio(src);
  lastClip = { src, audio };
  return audio;
}

/**
 * Plays one recorded clip; a missing or broken file lets the phone say the text instead, and so
 * does a clip that does not start within CLIP_START_MS. One that stalls while it plays ends after
 * its length (plus a little), so the line never stays "speaking". `onFail` gets whether the
 * connection is the reason (offline, or the clip did not start in time).
 */
function playClip(url: string, text: string, slow: boolean, lang: 'nl' | 'en', voicePace = 1, onFail?: (noNet: boolean) => void, pace: Pace = slow ? 'slow' : 'calm'): void {
  stopAll();
  const audio = clipElement(clipSrc(url));
  // The word light's measured times: fetched once per voice, mostly there before the clip is.
  wordTimes.prepare(url);
  const rate = recordedRateFor(pace) * voicePace;
  // Both: some WebKit versions reset playbackRate to the default while the clip loads.
  audio.defaultPlaybackRate = audio.playbackRate = rate;
  audio.preservesPitch = true;
  (audio as HTMLAudioElement & { webkitPreservesPitch?: boolean }).webkitPreservesPitch = true;
  playing = audio;
  const turn = ++speechTurn;
  const end = () => {
    if (turn === speechTurn) emitSpeech(text, false, slow);
  };
  audio.onended = () => {
    if (turn === speechTurn) clearTimeout(clipGuard);
    end();
  };
  // A missing or broken clip: let the phone say it instead. Offline (or a clip that hangs: the
  // line is too poor), the connection is the reason: said when the phone can't take over.
  const fail = (stalled: boolean) => {
    if (turn !== speechTurn) return;
    clearTimeout(clipGuard);
    const noNet = stalled || isOffline();
    if (onFail) onFail(noNet);
    else speakDevice(text, slow, lang, undefined, pace, noNet);
  };
  audio.onerror = () => fail(false);
  // Not started in time: this clip stops, the phone says it.
  clipGuard = setTimeout(() => {
    if (turn !== speechTurn) return;
    audio.pause();
    fail(true);
  }, CLIP_START_MS);
  audio.play().then(() => {
    // It plays (play() settles when the sound starts): it ends by itself, or after its length at most.
    if (turn !== speechTurn) return;
    clearTimeout(clipGuard);
    const length = Number.isFinite(audio.duration) && audio.duration > 0 ? (audio.duration / (rate || 1)) * 1000 + CLIP_END_SLACK_MS : CLIP_LONGEST_MS;
    clipGuard = setTimeout(end, length);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      const measured = wordTimes.pairsFor(url);
      const position = () => (audio.currentTime * 1000) / (rate || 1);
      const now = saying.get(text);
      if (now) saying.set(text, { ...now, loading: false, clip: { at: performance.now(), seconds: audio.duration, rate: rate || 1, measured, position } });
      lengthListeners.forEach((fn) => fn(text, audio.duration, rate || 1, measured, position));
    }
  }, () => {
    if (turn === speechTurn) clearTimeout(clipGuard);
    end();
  });
  // With the speed it plays at (the slider), so a talking mouth lasts as long as the clip. Still
  // loading: the word light waits for the sound to really start (the length above).
  emitSpeech(text, true, slow, voicePace, true);
}

/** The default recorded voice and its "hallo" (committed in public/audio-el, like every clip). */
const FIRST_WORD = { text: 'hallo', url: './audio-el/thijmen/w.hallo.mp3' };

/**
 * Bram's own "Hallo, ik ben Bram." (clip x.bram), when Thijmen has recorded it: the file, relative
 * to the app. Undefined until the recording exists (or before the voice index has loaded); only
 * Bram's own voice says it, never another recorded voice.
 */
export function bramHelloUrl(): string | undefined {
  unpackIndex();
  const bram = recorded.find((r) => r.voice.key === BRAM_VOICE);
  const id = bram && clipIn(bram, BRAM_HELLO);
  return bram && id ? clipPath(bram, id) : undefined;
}

/**
 * The first Dutch words of the first run, on its first tap (Yes, or a language from the list):
 * Bram introduces himself, "Hallo, ik ben Bram.", in his own recorded voice (Thijmen) once that
 * line is recorded; until then "hallo" in the chosen or default recorded voice. On a slow first
 * visit the voice index may not be here yet: then the default voice's own "hallo" file plays (the
 * phone's voice if that fails too). Always started right here, inside the tap (the first user
 * gesture, which lets the phone play sound). Silent in "Without sound".
 */
export function sayFirstWord(): void {
  if (quietAudio) return;
  const intro = bramHelloUrl();
  if (intro) playClip(intro, BRAM_HELLO, false, 'nl', VOICE_PACE[BRAM_VOICE] ?? 1);
  else if (recorded.length) speak(FIRST_WORD.text);
  else playClip(FIRST_WORD.url, FIRST_WORD.text, false, 'nl');
}

/**
 * The phone's own voice says it. `noNet`: it stands in for a clip that did not come for want of a
 * connection; when the phone can't say it either (no voice for the language, or its voice needs
 * the network too), the learner is told why it is silent (onSoundNeedsInternet).
 */
function speakDevice(text: string, slow: boolean, lang: 'nl' | 'en', voiceURI: string | undefined, pace: Pace = slow ? 'slow' : 'calm', noNet = false, speed = 1): void {
  if (noNet && (!speechAvailable() || (lang === 'nl' && !hasDutchVoice()))) soundNeedsInternet();
  // (Also without a speech engine: a clip's line that failed is no longer "being said".)
  stopAll();
  if (!speechAvailable()) return;
  const synth = window.speechSynthesis;
  const u = new SpeechSynthesisUtterance(lang === 'en' ? text : sayAs(text));
  u.lang = lang === 'en' ? 'en-GB' : 'nl-NL';
  const voice = lang === 'en' ? undefined : dutchVoice(voiceURI);
  if (voice) u.voice = voice;
  u.rate = Math.max(0.1, deviceRateFor(pace, rulesTrack) * speed);
  // cancel() ends the previous utterance asynchronously; only the latest one reports its end.
  const turn = ++speechTurn;
  // Some phone voices report the end almost at once while the line still sounds (seen with the new
  // lessons, which have no recording yet: the word light went out at once). An end long before the
  // line can be over counts from when it could be: the light goes on until then. A stop (stopAll,
  // another line) still ends it at once.
  const started = Date.now();
  const soonest = (guessMs(text, slow) / Math.max(0.5, speed)) * 0.6;
  u.onend = () => {
    if (turn !== speechTurn) return;
    const left = soonest - (Date.now() - started);
    if (left > 0) setTimeout(() => { if (turn === speechTurn) emitSpeech(text, false, slow); }, left);
    else emitSpeech(text, false, slow);
  };
  u.onerror = (e?: { error?: string }) => {
    if (turn !== speechTurn) return;
    emitSpeech(text, false, slow);
    // A phone voice that needs the network (Chrome's "Google" voices) fails offline too.
    if ((noNet || isOffline()) && e?.error !== 'interrupted' && e?.error !== 'canceled') soundNeedsInternet();
  };
  synth.speak(u);
  emitSpeech(text, true, slow, speed);
}

// Voices load asynchronously in some browsers; touching the list early warms it up.
if (speechAvailable()) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => window.speechSynthesis.getVoices());
}

let ctx: AudioContext | undefined;

/** A short note with a soft attack and decay (no click at either end). */
function note(c: AudioContext, freq: number, at: number, dur: number, peak: number, type: OscillatorType = 'sine'): void {
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak, at + Math.min(0.012, dur / 3));
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  // Two calls: the old prefixed Web Audio of iOS (before 14.5) returns nothing from connect().
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(at);
  osc.stop(at + dur + 0.02);
}

function audioCtx(): AudioContext | undefined {
  try {
    // iOS before 14.5 has only the prefixed webkitAudioContext.
    const Ctx = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return undefined;
    ctx ??= new Ctx();
    return ctx;
  } catch {
    return undefined; // No Web Audio: silently skip the effect.
  }
}

/** A tap readies the effects: an iPhone lets a sound without a tap of its own (the hand's blob) play only then. */
if (typeof window !== 'undefined') {
  window.addEventListener?.('click', () => {
    if (quietAudio) return;
    const c = audioCtx();
    if (c && c.state !== 'running') void c.resume?.()?.catch(() => {});
  }, true);
}

/**
 * Effect sounds; all silent in "Without sound".
 *  - tap: a tiny 1800 Hz click when an option is picked.
 *  - blob: the pointing hand pops up (src/components/ShowHow.tsx): a round, short "blob". Not over a
 *    voice, and not kept for later when the phone does not let it sound yet.
 *  - correct: two soft notes, 660 then 880 Hz, 80 ms apart, always the same (a run is shown by
 *    the run label, not by a rising pitch).
 *  - wrong: a low sine sliding 196 → 165 Hz through a lowpass, so it sounds like "hmm", not a buzzer.
 */
export const sounds = {
  tap: () => {
    if (quietAudio) return;
    const c = audioCtx();
    if (c) note(c, 1800, c.currentTime, 0.03, 0.04, 'triangle');
  },
  blob: () => {
    if (quietAudio || sounding.size > 0) return;
    const c = audioCtx();
    if (!c || c.state !== 'running') return;
    const t = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.frequency.setValueAtTime(190, t);
    osc.frequency.exponentialRampToValueAtTime(620, t + 0.11);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.19);
  },
  correct: () => {
    if (quietAudio) return;
    const c = audioCtx();
    if (!c) return;
    const t = c.currentTime;
    note(c, 660, t, 0.14, 0.09);
    note(c, 880, t + 0.08, 0.18, 0.08);
  },
  wrong: () => {
    if (quietAudio) return;
    const c = audioCtx();
    if (!c) return;
    try {
      const t = c.currentTime;
      const osc = c.createOscillator();
      const filter = c.createBiquadFilter();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(196, t);
      osc.frequency.exponentialRampToValueAtTime(165, t + 0.26);
      filter.type = 'lowpass';
      filter.frequency.value = 900;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.08, t + 0.03);
      gain.gain.setValueAtTime(0.08, t + 0.16);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.28);
    } catch {
      // Ignore: the visual feedback says it all.
    }
  },
  /** Lesson done: a short, soft two-note confirmation (G4 then C5), no fanfare. */
  done: () => {
    if (quietAudio) return;
    const c = audioCtx();
    if (!c) return;
    const t = c.currentTime;
    note(c, 392, t, 0.18, 0.09);
    note(c, 523, t + 0.12, 0.26, 0.08);
  },
};

/**
 * A context that may sound before anyone touched the page (an installed app on Android or a
 * computer, a site the browser knows well), else undefined. A context of its own, closed again: one
 * made before a tap would stay silent on an iPhone, and the effect sounds with it.
 */
export async function soundBeforeTap(): Promise<AudioContext | undefined> {
  try {
    const c = new AudioContext();
    // Blocked: resume() waits for a tap, so it gets a moment only.
    if (c.state !== 'running') await Promise.race([c.resume(), new Promise((done) => window.setTimeout(done, 300))]);
    if (c.state === 'running') {
      window.setTimeout(() => { void c.close(); }, 5000);
      return c;
    }
    void c.close();
  } catch {
    // No Web Audio: the first tap tries again.
  }
  return undefined;
}

/** The welcome that sounds now: its volume, to let it fade when a voice starts. */
let welcomeOut: { c: AudioContext; gain: GainNode } | null = null;

/**
 * The welcome (src/lib/welcome.ts): a warm chord that opens up, C G C E G, each note a round
 * sine with a little of its octave through a lowpass, over in about 2.5 s. No recording: it costs no
 * download and no voice credits. A voice that starts takes over: the chord fades at once.
 * `own`: the context to use, when the browser already lets it sound before any tap.
 */
export function playWelcome(own?: AudioContext): void {
  if (quietAudio || sounding.size > 0) return;
  const c = own ?? audioCtx();
  if (!c) return;
  try {
    // Two calls per connection: the old prefixed Web Audio returns nothing from connect().
    const gain = c.createGain();
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1500;
    filter.connect(gain);
    gain.connect(c.destination);
    const t = c.currentTime + 0.03;
    const tone = (freq: number, at: number, dur: number, peak: number) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(peak, at + 0.035);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      osc.connect(g);
      g.connect(filter);
      osc.start(at);
      osc.stop(at + dur + 0.02);
    };
    [130.81, 196, 261.63, 329.63, 392].forEach((freq, i) => {
      const at = t + i * 0.13;
      const dur = 2.4 - i * 0.13;
      tone(freq, at, dur, i === 0 ? 0.08 : 0.065);
      tone(freq * 2, at, dur * 0.45, 0.018);
    });
    const now = { c, gain };
    welcomeOut = now;
    window.setTimeout(() => { if (welcomeOut === now) welcomeOut = null; }, 2700);
  } catch {
    // No sound: the screen says welcome too.
  }
}

/** A voice starts: the welcome makes room (0.15 s). */
onSpeech((_text, speaking) => {
  if (!speaking || !welcomeOut) return;
  const { c, gain } = welcomeOut;
  welcomeOut = null;
  gain.gain.setTargetAtTime(0, c.currentTime, 0.05);
});

/** A major scale from C5, for the game mode's chime that climbs with the run. */
const PLAY_STEPS = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];

/**
 * The game mode's sounds ("Spelmodus", src/lib/play.ts): brighter than `sounds`, still short and
 * soft (no sound over 0.7 s, peaks below the voice). "Without sound" stops them, as every effect.
 */
export const playSounds = {
  /** A right answer: two notes, one step higher with every answer in the run (from the run's start). */
  correct: (run: number) => {
    if (quietAudio) return;
    const c = audioCtx();
    if (!c) return;
    const t = c.currentTime;
    const i = Math.min(PLAY_STEPS.length - 2, Math.max(0, run - 1));
    note(c, PLAY_STEPS[i], t, 0.12, 0.08, 'triangle');
    note(c, PLAY_STEPS[i + 1] * 1.5, t + 0.07, 0.2, 0.07, 'triangle');
  },
  /** 3, 5 or 8 in a row: a short rising fanfare (three notes, the last held). */
  combo: () => {
    if (quietAudio) return;
    const c = audioCtx();
    if (!c) return;
    const t = c.currentTime + 0.18;
    note(c, 659.25, t, 0.12, 0.07, 'triangle');
    note(c, 783.99, t + 0.1, 0.12, 0.07, 'triangle');
    note(c, 1046.5, t + 0.2, 0.36, 0.08, 'triangle');
  },
  /** A new level or the day's goal: a bigger fanfare, after the lesson's own (G C E G, the last one long). */
  levelUp: () => {
    if (quietAudio) return;
    const c = audioCtx();
    if (!c) return;
    const t = c.currentTime + 0.95;
    note(c, 783.99, t, 0.12, 0.07, 'triangle');
    note(c, 1046.5, t + 0.11, 0.12, 0.07, 'triangle');
    note(c, 1318.5, t + 0.22, 0.12, 0.07, 'triangle');
    note(c, 1568, t + 0.33, 0.55, 0.08, 'triangle');
  },
  /** The lesson is done: a little fanfare (C E G C, the last one long). */
  done: () => {
    if (quietAudio) return;
    const c = audioCtx();
    if (!c) return;
    const t = c.currentTime;
    note(c, 523.25, t, 0.14, 0.08, 'triangle');
    note(c, 659.25, t + 0.12, 0.14, 0.08, 'triangle');
    note(c, 783.99, t + 0.24, 0.14, 0.08, 'triangle');
    note(c, 1046.5, t + 0.36, 0.5, 0.09, 'triangle');
  },
};

/** The three-letter codes Firefox on Android gives its voices ("pol-POL-f000"), per help language. */
const VOICE_CODES: Record<string, readonly string[]> = {
  en: ['eng'], ar: ['ara'], ti: ['tir'], fa: ['fas', 'per'], so: ['som'], uk: ['ukr'], tr: ['tur'], pl: ['pol'],
  ro: ['ron', 'rum'], bg: ['bul'], es: ['spa'], pt: ['por'], fr: ['fra', 'fre'], de: ['deu', 'ger'],
};
/** The region whose accent the app's texts are written in, where a phone has more than one. */
const VOICE_REGION: Record<string, RegExp> = { en: /gb/, es: /es/, pt: /pt|prt/, fr: /fr/, de: /de/ };
/** Apple's joke and robot voices, which an iPhone lists between the real ones (Readium's lists of
 *  voices to leave out): only when there is no other. */
const ODD_VOICE = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Eddy|Flo|Fred|Grandma|Grandpa|Jacques|Junior|Kathy|Ralph|Reed|Rocko|Sandy|Shelley|eSpeak)\b/i;

/**
 * The device's own voice for a help language (Tigrinya, Arabic, ...) or English ('en'), or null
 * when the phone has none: then no "read aloud" button is shown. Dari may use a Persian voice.
 * No recordings needed.
 */
export function helpVoice(code: string): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const want = code === 'prs' ? ['prs', 'fa', ...VOICE_CODES.fa] : [code, ...(VOICE_CODES[code] ?? [])];
  const parts = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace(/_/g, '-').split('-');
  const rank = (v: SpeechSynthesisVoice) => (ODD_VOICE.test(v.name) ? 2 : 0) + (VOICE_REGION[code] && !VOICE_REGION[code].test(parts(v)[1] ?? '') ? 1 : 0);
  let best: SpeechSynthesisVoice | null = null;
  for (const v of window.speechSynthesis.getVoices()) {
    if (want.includes(parts(v)[0]) && (!best || rank(v) < rank(best))) best = v;
  }
  return best;
}

/** Cuts a help-language text at the Dutch in it (src/lib/tips.ts cutDutch); undefined: not known yet. */
export type HelpCut = (text: string) => HelpPart[] | undefined;

/**
 * Reads a help-language text aloud (a tap; plays even when quiet): its recording when there is one
 * (src/lib/helpAudio.ts, at its own speed), else the device's voice for that language. A recording
 * that does not play lets the device's voice say it, when the phone has one. `cut`: finds the
 * Dutch in it, which the phone's Dutch voice says.
 */
export function speakHelp(text: string, code: string, cut?: HelpCut): void {
  const url = helpClipUrl(code, text);
  if (url) {
    playClip(url, text, false, 'en', 1, (noNet) => {
      if (noNet && !helpVoice(code)) soundNeedsInternet();
      speakHelpDevice(text, code, cut);
    }, 'real');
    return;
  }
  speakHelpDevice(text, code, cut);
}

function speakHelpDevice(text: string, code: string, cut?: HelpCut): void {
  const voice = helpVoice(code);
  // Also without a voice: a recording that failed is no longer "being said".
  stopAll();
  if (!voice) return;
  const dutch = cut ? dutchVoice(deviceUriFor(ownVoice())) : undefined;
  // No Dutch voice on the phone: the whole text in the one voice, as before.
  for (const part of (dutch && cut?.(text)) || [{ text, nl: false }]) {
    const u = new SpeechSynthesisUtterance(part.nl ? sayAs(part.text) : part.text);
    u.voice = part.nl ? dutch! : voice;
    u.lang = part.nl ? 'nl-NL' : voice.lang;
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }
}

/** Nothing of ours is being said right now (no line started and not yet ended). */
export function nothingSaying(): boolean {
  return sounding.size === 0;
}

/**
 * "Voorlezen" (src/lib/readAloud.ts): a help-language text said by itself (a lesson's question the
 * first time its kind comes, the first-run question "Lees je makkelijk in je eigen taal?"), after
 * the Dutch that starts with the same screen has ended, so the two never cut each other off.
 * Silent in "Without sound". `onStart`: called when it really starts. Returns a cancel (the
 * screen was left before it started).
 */
export function autoSpeakHelp(text: string, code: string, onStart?: () => void): () => void {
  if (quietAudio || typeof window === 'undefined') return () => {};
  let done = false;
  let t = 0;
  const started = Date.now();
  const tryNow = () => {
    if (done) return;
    // A Dutch line still playing: its end tries again; one that never reports an end is waited
    // for at most a few seconds, then the question is left to its button.
    if (!nothingSaying()) {
      if (Date.now() - started > 6000) stop();
      else t = window.setTimeout(tryNow, 400);
      return;
    }
    stop();
    // Nothing to say it with (no recording, no voice for the language): no sound, and nothing cut off.
    if (!helpClipUrl(code, text) && !helpVoice(code)) return;
    onStart?.();
    speakHelp(text, code);
  };
  const off = onSpeech((_, speaking) => {
    if (speaking || done) return;
    window.clearTimeout(t);
    t = window.setTimeout(tryNow, 350);
  });
  const stop = () => { done = true; off(); window.clearTimeout(t); };
  // A moment for the screen's own Dutch to start first.
  t = window.setTimeout(tryNow, 600);
  return stop;
}
