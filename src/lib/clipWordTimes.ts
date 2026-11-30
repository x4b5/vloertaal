import type { MeasuredPairs } from './wordLight';

/**
 * The times measured in each recording (scripts/voices/word-times.py, 30 November 2026), so the
 * word by word light follows the real voice instead of a guess (src/lib/wordLight.ts measuredWordTimes).
 *
 * They live in one small file per voice, public/audio-el/<voice>/word-times.json:
 * { "<clip id>": [[startMs, endMs], ...] }. That file is fetched once, the first time one of the
 * voice's clips plays (`prepare`), never at the start of the app. Until it is there, or when a voice
 * has none (not measured yet), or when it cannot come (offline, never fetched before), `pairsFor`
 * knows nothing and the light guesses, as it always did. A file that did not come is asked again at
 * a later clip. The service worker (public/sw.js) fetches it from the network first, so a new
 * measurement arrives with the next play.
 */

const CLIP = /^\.\/audio-el\/([^/]+)\/(.+)\.mp3$/;
const FILE_NAME = 'word-times.json';

export interface ClipKey {
  readonly voice: string;
  readonly id: string;
}

/** Which voice and which clip a recording is, from the address it plays from (src/lib/audio.ts clipPath). */
export function clipKey(url: string): ClipKey | undefined {
  const m = CLIP.exec(url);
  return m ? { voice: m[1], id: m[2] } : undefined;
}

const isPairs = (v: unknown): v is MeasuredPairs =>
  Array.isArray(v) && v.length > 0
  && v.every((p) => Array.isArray(p) && p.length === 2 && p.every((ms) => typeof ms === 'number' && Number.isFinite(ms)));

/** Only the entries that look like times: a broken file never breaks the light. */
function readFile(data: unknown): ReadonlyMap<string, MeasuredPairs> {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return new Map();
  return new Map(Object.entries(data).filter((entry): entry is [string, MeasuredPairs] => isPairs(entry[1])));
}

export interface WordTimes {
  /** Fetch the times of this clip's voice, once (does nothing for an address that is no recording). */
  prepare: (url: string) => void;
  /** The measured times of this clip, if its voice's file came and has it. */
  pairsFor: (url: string) => MeasuredPairs | undefined;
}

export function createWordTimes(fetchJson: (url: string) => Promise<unknown>): WordTimes {
  const files = new Map<string, ReadonlyMap<string, MeasuredPairs>>();
  const asking = new Set<string>();
  return {
    prepare(url) {
      const key = clipKey(url);
      if (!key || files.has(key.voice) || asking.has(key.voice)) return;
      asking.add(key.voice);
      fetchJson(`./audio-el/${key.voice}/${FILE_NAME}`)
        .then((data) => { files.set(key.voice, readFile(data)); })
        // Not there (offline, or a voice not measured yet): the light guesses; asked again at a later clip.
        .catch(() => undefined)
        .finally(() => { asking.delete(key.voice); });
    },
    pairsFor(url) {
      const key = clipKey(url);
      return key ? files.get(key.voice)?.get(key.id) : undefined;
    },
  };
}

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
}

/** The app's own: fetches with the browser. */
export const wordTimes: WordTimes = createWordTimes(fetchJson);
