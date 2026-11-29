import { countRaw } from './count';

/**
 * Seeing where the app goes wrong, without seeing who (docs/privacy.md). When the app hits an
 * error (a crash of a screen, an error in a script, a promise that fails), it counts it once, on
 * the same counter and under the same switch as the lessons (src/lib/count.ts: "Anoniem
 * meetellen", Do Not Track, only on vloertaal.nl). What goes along:
 *  - the kind: "scherm" (a screen crashed), "script" or "belofte" (a failed promise);
 *  - a short code (8 characters) made from the error's message and the file it came from, so the
 *    same error is counted under the same code;
 *  - a title for the dashboard: the message, cleaned up. Only plain Latin letters, digits and a
 *    few signs stay; addresses, long numbers and anything from the first quote to the last go.
 *    Something thrown or rejected that is no error (a string, a number) goes only by its type.
 *    So a word the learner typed, or a text in their language, never goes along.
 * Not: the help language, the lesson, the screen, the address, the browser's details.
 * Not counted (NOISE): a connection or a file of the app that did not come, browser extensions,
 * a sound stopped or not allowed. At most 3 errors per visit, each once. Nothing is stored.
 */

export type ErrorKind = 'scherm' | 'script' | 'belofte';

const MAX_PER_VISIT = 3;
const seen = new Set<string>();

/**
 * A file of the app that did not load (no connection, nothing saved, or an older version's file
 * after an update), as each browser words it: Chrome "Failed to fetch dynamically imported module",
 * Firefox "error loading dynamically imported module", Safari "Importing a module script failed".
 * The app handles these itself (src/lazyScreens.tsx, src/lib/appUpdate.ts recoverFromLoadError).
 */
export const LOAD_ERROR = /dynamically imported module|Importing a module script failed|error loading dynamically imported|Failed to fetch|ChunkLoadError|Loading chunk/i;

/**
 * Noise that says nothing about Vloertaal: browser extensions, cross-origin scripts, resize loops,
 * a connection that failed (fetch: Chrome "Failed to fetch", Firefox "NetworkError", Safari "Load
 * failed"; a file of the app: LOAD_ERROR, in every browser, not only Chrome's), and what the phone
 * or the learner decided: a sound stopped before it played (AbortError: "The play() request was
 * interrupted by a call to pause()"), a sound or the microphone not allowed (NotAllowedError).
 */
const NOISE = [/ResizeObserver loop/i, /^Script error\.?$/i, /(chrome|moz|safari(-web)?)-extension:/i, /^(TypeError: )?Load failed$/i, /NetworkError/i, LOAD_ERROR, /^(AbortError|NotAllowedError):/];

/**
 * The name, message and stack of an error. Also an error from another window, or a DOMException
 * that is no `instanceof Error` (older browsers): anything with a string message. Any other value
 * (a string or number a promise was rejected with, or thrown) only by its type: it may be data,
 * e.g. what the learner typed, not a message of the code.
 */
const textOf = (e: unknown, plain = false): { message: string; stack: string } => {
  if (e && typeof e === 'object' && typeof (e as Error).message === 'string') {
    const { name, message, stack } = e as Partial<Error>;
    return { message: `${typeof name === 'string' && name ? name : 'Error'}: ${message}`, stack: typeof stack === 'string' ? stack : '' };
  }
  if (plain && typeof e === 'string') return { message: e, stack: '' };
  return { message: e === undefined || e === null ? 'Unknown error' : `Not an error (${typeof e})`, stack: '' };
};

/** The message, safe to send: no quotes' contents, no addresses, no long numbers, only plain signs. */
export function cleanMessage(message: string): string {
  return message
    .split('\n')[0]
    // An apostrophe inside a word ("Can't find variable") is no quote.
    .replace(/([A-Za-z])'([A-Za-z])/g, '$1$2')
    // From the first quote to the last, whatever is between: quotes inside quotes too (Chrome's
    // JSON error quotes the text it could not read: `Unexpected token 'x', "{"name":"…"`...).
    .replace(/["'`].*["'`]/, '…')
    // A quote that is never closed: the rest of the line.
    .replace(/["'`].*$/, '…')
    .replace(/\b[a-z]+:\/\/\S+/gi, '…')
    .replace(/\d{3,}/g, '#')
    .replace(/[^A-Za-z0-9 .,:;()_\-…#]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80) || 'Error';
}

/** The file an error came from, without the build's hash ("assets/Route-a1b2c3.js" → "Route"). */
export function fileOf(stack: string): string {
  const m = stack.match(/\/assets\/([A-Za-z]+)[-.][\w-]*\.js/) ?? stack.match(/\/([A-Za-z]+)\.(?:tsx?|js)/);
  return m ? m[1] : '';
}

/** A short, stable code for an error (FNV-1a, 8 hex characters). */
export function errorCode(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

/** The path and title an error is counted under, or null for noise. */
export function errorPath(kind: ErrorKind, e: unknown): { path: string; title: string } | null {
  // A plain string is the browser's own message only for an error in a script (ErrorEvent.message).
  const { message, stack } = textOf(e, kind === 'script');
  if (NOISE.some((n) => n.test(message) || n.test(stack))) return null;
  const clean = cleanMessage(message);
  const file = fileOf(stack);
  const code = errorCode(`${kind}|${clean}|${file}`);
  return { path: `/e/fout/${kind}/${code}`, title: `${file ? `${file}: ` : ''}${clean}`.slice(0, 100) };
}

/** Counts an error once per visit (at most 3). True when it was counted. */
export function reportError(kind: ErrorKind, e: unknown): boolean {
  const at = errorPath(kind, e);
  if (!at || seen.has(at.path) || seen.size >= MAX_PER_VISIT) return false;
  seen.add(at.path);
  return countRaw(at.path, at.title);
}

/** Tests only: forget what was counted this visit. */
export function resetErrors(): void {
  seen.clear();
}

/** Listens for errors in scripts and failed promises (once, from src/main.tsx). */
export function watchErrors(): void {
  if (typeof window === 'undefined') return;
  window.addEventListener('error', (ev) => {
    const thrown: unknown = ev.error;
    // The error object; without one (some browsers, "Script error."), the browser's own message.
    // A thrown string or number may be data (what the learner typed): only its type.
    reportError('script', thrown && typeof thrown === 'object' ? thrown : thrown === undefined || thrown === null ? ev.message : `Not an error (${typeof thrown})`);
  });
  window.addEventListener('unhandledrejection', (ev) => reportError('belofte', ev.reason));
}
