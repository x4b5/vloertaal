import type { Klank, MouthPose } from './klankMond';

/**
 * The four things to look at on a card of "Hoe zeg je het?" (the owner's request of 5 December
 * 2026: make it clearer how to say a sound): the mouth (how far open), the lips (round, wide or
 * relaxed), the tongue (high or low, front or back) and the length (short or long). Each is a
 * small tile with a pictogram under the mouths (src/components/KlankCues.tsx), like the
 * ingredients on a recipe card. They come from the position's numbers (MouthPose), so they always
 * agree with the drawings; a moving sound (ui, ij, ou) shows where it starts and where it ends.
 */

export type JawCue = 'closed' | 'half' | 'open';
export type LipsCue = 'forward' | 'round' | 'wideTight' | 'wide' | 'relaxed';
export type HeightCue = 'high' | 'mid' | 'low';
export type PlaceCue = 'front' | 'central' | 'back';

export interface PoseCues {
  jaw: JawCue;
  lips: LipsCue;
  height: HeightCue;
  place: PlaceCue;
}

export interface KlankCues {
  start: PoseCues;
  /** A moving sound (glide 'full'): where it ends. */
  end?: PoseCues;
  length: 'short' | 'long';
}

export function poseCues(p: MouthPose): PoseCues {
  const jaw: JawCue = p.open >= 0.7 ? 'open' : p.open >= 0.38 ? 'half' : 'closed';
  const lips: LipsCue =
    p.round >= 0.6 ? (p.forward >= 0.4 ? 'forward' : 'round')
    : p.wide >= 0.75 && p.round < 0.2 ? (p.tense >= 0.5 ? 'wideTight' : 'wide')
    : 'relaxed';
  const height: HeightCue = p.height >= 0.7 ? 'high' : p.height <= 0.3 ? 'low' : 'mid';
  const place: PlaceCue = p.front >= 0.7 ? 'front' : p.front <= 0.3 ? 'back' : 'central';
  return { jaw, lips, height, place };
}

export function klankCues(k: Klank): KlankCues {
  return {
    start: poseCues(k.start),
    end: k.glide === 'full' && k.end ? poseCues(k.end) : undefined,
    length: k.short ? 'short' : 'long',
  };
}
