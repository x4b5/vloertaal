import type { Word } from '../content/types';
import IMAGES from '../content/wordImages.json';
import type { ElevenIndex } from './audio';
import { shortHash } from './plainPage';
import { minTake } from './sayAs';

/**
 * The pictures and the sound on the word lists for search engines (/pl/learn-dutch/health/ …,
 * src/lib/learnPages.ts), as files a page can name: no app code there.
 *  - A picture per word: public/woorden/huisarts.webp, named after the Dutch word so an image search
 *    can find it. The app draws its pictures itself (src/pictures); scripts/icons/make-woorden.cjs takes
 *    a photo of each and writes the list of what there is (src/content/wordImages.json). A word that is
 *    not in the list yet has no picture on its page.
 *  - The app's own recordings (public/audio-el), one voice.
 */

/** "de huisartsenpost" → "de-huisartsenpost", "één" → "een". */
export const wordSlug = (nl: string): string =>
  nl.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Raise after a new round of pictures, or a browser keeps the old ones. */
const V = 23;
const images = IMAGES as Readonly<Record<string, string>>;

/** The picture of a word, or undefined when there is none. */
export const wordImage = (w: Pick<Word, 'id'>): string | undefined => (images[w.id] ? `/woorden/${images[w.id]}.webp?v=${V}` : undefined);

/** Sandrine: she has every line. */
const VOICE = 'ariel';
let clips = new Map<string, string>();

/** The list of recordings (public/audio-el/voices.json), read by the build and by the tests. */
export function useRecordings(index: ElevenIndex): void {
  const voice = index.voices.find((v) => v.key === VOICE);
  clips = new Map();
  for (const [id, text] of Object.entries(voice?.said ?? {})) {
    const take = voice!.takes?.[id] ?? 1;
    // (A take known to be said wrong is not played in the app either.)
    if (take >= minTake(text)) clips.set(text.trim(), `/audio-el/${VOICE}/${id}.mp3?v=${take}`);
  }
}

/** The recording of a Dutch line, or undefined when there is none. */
export const recording = (nl: string): string | undefined => clips.get(nl.trim());

/** Plays the recording of the button that is tapped; one at a time. The only script on these pages. */
const SAY_JS = `(function () {
  var now;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-say]');
    if (!b) return;
    if (now) now.pause();
    now = new Audio(b.getAttribute('data-say'));
    now.play().catch(function () {});
  });
})();
`;

/** As one file for all pages, kept for a year (as SITE_CSS, src/lib/plainPage.ts); vite.config.ts emits it. */
export const SAY_JS_FILE = { fileName: `assets/say-${shortHash(SAY_JS)}.js`, source: SAY_JS } as const;
