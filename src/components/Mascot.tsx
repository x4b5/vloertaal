import { CastHead } from './Characters';
import { limb } from '../pictures/kit';

/**
 * The celebration mascots, built from a handful of flat geometric primitives:
 *
 *  - limbs taper (style B) and start inside the torso, so shoulders and hips attach cleanly with no
 *    seams;
 *  - hands are the word pictures' hands (src/pictures/kit.tsx), boots slim, squarish blocks;
 *  - the head is the cast's own flat, oval head (CastHead) with a calm closed smile.
 */

export type V = [number, number];
export const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * A limb of thickness `w` running from a to b, tapering to `w2` at b (style B: an upper arm thicker
 * than the forearm, a thigh than the shin), with round ends so the joints overlap cleanly.
 */
export function Capsule({ a, b, w, w2 = w, fill }: { a: V; b: V; w: number; w2?: number; fill: string }) {
  return <path d={limb(a, b, w, w2)} fill={fill} />;
}

export type MitKind = 'fist' | 'open' | 'thumb';

/**
 * A work boot, toes along +x, the ankle at (0, 0): a short shaft with a collar, an instep that
 * curves down into a round toe cap, and a darker sole. (The block boot of before
 * read as a brick under the leg: owner, 6 December 2026.)
 */
export function Boot({ w, fill }: { w: number; fill: string }) {
  const k = (n: number) => r1(n * w);
  return (
    <g>
      <path d={`M${k(-0.55)} ${k(-0.62)}H${k(0.4)}Q${k(0.5)} ${k(-0.2)} ${k(0.82)} ${k(-0.14)}Q${k(1.24)} ${k(-0.08)} ${k(1.26)} ${k(0.3)}V${k(0.5)}Q${k(1.26)} ${k(0.6)} ${k(1.16)} ${k(0.6)}H${k(-0.56)}Q${k(-0.6)} ${k(0.6)} ${k(-0.6)} ${k(0.54)}V${k(-0.5)}Q${k(-0.6)} ${k(-0.62)} ${k(-0.55)} ${k(-0.62)}Z`} fill={fill} />
      <rect x={k(-0.55)} y={k(-0.62)} width={k(0.95)} height={k(0.16)} fill="#000" opacity=".14" />
      <path d={`M${k(0.72)} ${k(-0.04)}Q${k(1.02)} ${k(-0.02)} ${k(1.1)} ${k(0.16)}`} fill="none" stroke="#fff" strokeWidth={k(0.09)} strokeLinecap="round" opacity=".22" />
      <path d={`M${k(-0.64)} ${k(0.34)}H${k(1.28)}V${k(0.5)}Q${k(1.28)} ${k(0.6)} ${k(1.18)} ${k(0.6)}H${k(-0.58)}Q${k(-0.64)} ${k(0.6)} ${k(-0.64)} ${k(0.54)}Z`} fill="#000" opacity=".3" />
    </g>
  );
}

export type HeadId = 'bram' | 'jada';

const SKIN: Record<HeadId, [string, string]> = {
  bram: ['#f0c19c', '#d8a079'],
  jada: ['#8a5739', '#6b4129'],
};

/**
 * A mascot head with the neck base at (0, 0), head centred near (0, -24): the cast's own head
 * (CastHead, so the celebrations show exactly the colleagues from the lessons), scaled down, with
 * a calm closed smile. `gaze` shifts the eyes a little (-1..1 each way); `shout` is kept for the
 * callers but shows the same calm smile (no open mouths).
 */
export function MascotHead({ who, gaze = [0, 0], blink }: {
  who: HeadId;
  gaze?: [number, number];
  blink?: number;
  /** Formerly a wide victory shout; the calm style keeps the mouth closed. */
  shout?: boolean;
}) {
  const [, shade] = SKIN[who];
  return (
    <g className="mascot-head">
      <rect x="-5.6" y="-14" width="11.2" height="16" fill={shade} />
      <g transform="translate(-49.8 -74.6) scale(.83)">
        <CastHead who={who} expr="pleased" blink={blink} bold gaze={gaze} neck={false} />
      </g>
    </g>
  );
}
