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

/** A work boot: a low block with a straight sole, toes along +x. */
export function Boot({ w, fill }: { w: number; fill: string }) {
  return (
    <g>
      <path d={`M${r1(-w * 0.55)} ${r1(-w * 0.5)}H${r1(w * 0.45)}L${r1(w * 1.15)} ${r1(-w * 0.05)}V${r1(w * 0.5)}H${r1(-w * 0.55)}Z`} fill={fill} />
      <rect x={r1(-w * 0.6)} y={r1(w * 0.3)} width={r1(w * 1.8)} height={r1(w * 0.22)} rx={r1(w * 0.05)} fill="#000" opacity=".25" />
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
