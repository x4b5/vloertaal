import { createElement, isValidElement, useSyncExternalStore, type CSSProperties, type JSX } from 'react';
import type { CharacterId } from '../components/Characters';
import { CAST_SIZE } from './bustBody';
import units from './units';
import icons from './icons';
import { pictureIdOf } from '../content/taalBe/ids';
import { emojiIconId } from '../content/tipIcons';
import { SIGNS } from './borden';
import { lightDrawing, turned } from './licht';
import type { Plaat } from './platenEerste';

/**
 * Original word pictures (flat vector, in the cast's style; see docs/tekenstijl.md).
 * Each picture is a function returning the inside of a 120 x 120 <svg>; WordPicture wraps it.
 *
 * They are about a third of the app's code, so they come in files of their own, loaded right after
 * the start (src/main.tsx) while the learner picks a language: first the small file of the first
 * topics (./wordsFirst.ts), then all the others (./wordsRest.ts). The app waits for the first file
 * before any screen with pictures, and for all of them where others are needed (App.tsx). A picture
 * drawn before its file is here is an empty square of its size, never a different picture.
 */
export let pictures: Record<string, () => JSX.Element> = {};
/** What is here: nothing, the first topics' pictures, or all of them. */
export type PicturesHere = 'none' | 'first' | 'all';
let here: PicturesHere = 'none';
let platen: ReadonlyMap<string, Plaat> = new Map();
const urls = new Set<string>();
let loadingFirst: Promise<void> | undefined;
let loading: Promise<void> | undefined;
const waiting = new Set<() => void>();

function arrived(m: { default: typeof pictures; url: string }, now: PicturesHere): void {
  urls.add(m.url);
  pictures = { ...pictures, ...m.default };
  here = now;
  waiting.forEach((fn) => fn());
}

export const picturesHere = (): PicturesHere => here;

/** Loads the pictures of the first topics (once; again after a failure). */
export function loadFirstPictures(): Promise<void> {
  loadingFirst ??= import('./wordsFirst').then(
    (m) => {
      platen = m.platen;
      arrived(m, 'first');
    },
    (e) => {
      loadingFirst = undefined;
      throw e;
    },
  );
  return loadingFirst;
}

/** Loads every word picture (once; again after a failure). */
export function loadPictures(): Promise<void> {
  loading ??= Promise.all([import('./wordsRest'), loadFirstPictures()]).then(
    ([m]) => {
      platen = m.platen;
      arrived(m, 'all');
    },
    (e) => {
      loading = undefined;
      throw e;
    },
  );
  return loading;
}

/** The pictures' files loaded on this visit (saved with the app for offline use). */
export function loadedPictureUrls(): string[] {
  return [...urls].filter((u) => /^https?:/.test(u));
}

const subscribe = (fn: () => void) => {
  waiting.add(fn);
  return () => { waiting.delete(fn); };
};

/** Re-renders when pictures arrive. */
export function usePicturesHere(): PicturesHere {
  return useSyncExternalStore(subscribe, picturesHere, picturesHere);
}

/** Own unit icons for abstract topics (i.*), next to the word pictures in WordPicture. */
export const iconPictures: Record<string, () => JSX.Element> = icons;

/** Pictures for the coloured unit banners, keyed by unit id. */
export const unitPictures: Record<string, () => JSX.Element> = units;

/**
 * The picture for a word, a topic or a rule: always an SVG, never an emoji (the owner's rule, 31
 * October 2026: "alleen SVG"). By `id`; else the drawing for `emoji` (src/content/tipIcons.ts
 * emojiIconId, which also reads the work rules' table and src/content/emojiArt). With no drawing
 * at all: an empty square of the same size (tests/svgOnly.test.ts makes sure that never happens
 * for the app's own content). `size` is the width and height in px.
 */
export function WordPicture({ id, emoji, size = 96, className }: {
  id: string;
  emoji: string;
  size?: number;
  className?: string;
}): JSX.Element {
  const ready = usePicturesHere() === 'all';
  const art = emoji ? emojiIconId(emoji) : '';
  const key = id && pictures[pictureIdOf(id)] ? pictureIdOf(id) : id && iconPictures[id] ? id : art;
  // "Echt licht" (docs/tekenstijl.md): soft light on the drawing, and depth for a flat thing.
  const licht = !SIGNS.has(key);
  const slab = platen.get(key);
  // A Belgian word that keeps its Dutch twin's drawing ("de refter": src/content/taalBe/ids.ts).
  const draw = (id ? pictures[pictureIdOf(id)] ?? iconPictures[id] : undefined) ?? (art ? pictures[art] ?? iconPictures[art] : undefined);
  if (!draw && !ready) {
    // Not here yet: an empty square of the same size (no emoji that would then change).
    return createElement('span', { className: `word-pic word-pic-wait ${className ?? ''}`, 'aria-hidden': true, style: { display: 'inline-block', width: size, height: size } });
  }
  if (!draw) {
    // No drawing: an empty square, never the emoji.
    const style: CSSProperties = { display: 'inline-block', width: size, height: size };
    return createElement('span', { className: `word-pic word-pic-none ${className ?? ''}`, 'aria-hidden': true, style, 'data-emoji': emoji || undefined });
  }
  return createElement(
    'svg',
    {
      // Another picture is another drawing: nothing of the last one stays (light, pencil: ./potlood.ts)
      key,
      // Fine detail (class pic-fine: knuckle creases, nails ...) is hidden at icon size (styles.css).
      className: `word-pic${size <= 64 ? ' word-pic-small' : ''}${licht ? ' word-pic-licht' : ''} ${className ?? ''}`,
      viewBox: '0 0 120 120',
      width: size,
      height: size,
      'aria-hidden': true,
      focusable: 'false',
    },
    licht ? createElement('g', { ref: (g: SVGGElement | null) => lightDrawing(g, slab), transform: slab && turned(slab) }, createElement(draw)) : createElement(draw),
  );
}

/**
 * The cast member a picture shows (the biggest bust or whole figure in it), or undefined when it
 * shows none.
 * Used so a speaker matches the face in the picture (the speaking exercise's model voice).
 * Reads the picture's element tree only; nothing is rendered.
 */
export function pictureCast(id: string): CharacterId | undefined {
  const draw = pictures[id];
  if (!draw) return undefined;
  let best: { who: CharacterId; scale: number } | undefined;
  const walk = (node: unknown): void => {
    if (Array.isArray(node)) { node.forEach(walk); return; }
    if (!isValidElement(node)) return;
    const props = node.props as { who?: CharacterId | 'stranger'; scale?: number; s?: number; children?: unknown };
    const scale = CAST_SIZE.get(node.type)?.(props) ?? 0;
    if (scale && props.who && props.who !== 'stranger' && (!best || scale > best.scale)) best = { who: props.who, scale };
    // A film (./film.tsx): its last moment
    const { draw: film } = node.props as { draw?: unknown };
    if (typeof film === 'function') walk(film(1));
    walk(props.children);
  };
  try {
    walk(draw());
  } catch {
    return undefined; // A picture that needs to render (hooks) to show its people: no match.
  }
  return best?.who;
}
