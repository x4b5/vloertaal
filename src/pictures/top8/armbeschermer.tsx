import type { JSX } from 'react';
import { PAL, Shine, limb, type Pt } from '../kit';
import { Glove } from '../gear';

/** The elbow and the wrist of the forearm, coming in from the left, rising a little. */
const ELBOW: Pt = [14, 74];
const WRIST: Pt = [74, 58];
/** The turn of the forearm (degrees from straight up), for the glove and the rib lines. */
const TURN = (Math.atan2(WRIST[0] - ELBOW[0], ELBOW[1] - WRIST[1]) * 180) / Math.PI;

/** A point `t` of the way from the elbow to the wrist, moved `n` across the arm. */
const along = (t: number, n: number): Pt => {
  const dx = WRIST[0] - ELBOW[0];
  const dy = WRIST[1] - ELBOW[1];
  const len = Math.hypot(dx, dy);
  return [ELBOW[0] + dx * t + (-dy / len) * n, ELBOW[1] + dy * t + (dx / len) * n];
};
/** A straight band round the arm from `t0` to `t1`, `h0` / `h1` half wide at its ends. */
const band = (t0: number, t1: number, h0: number, h1: number) => {
  const p = [along(t0, -h0), along(t1, -h1), along(t1, h1), along(t0, h0)];
  return `M${p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
};
const seg = (t: number, half: number) => {
  const [a, b] = [along(t, -half), along(t, half)];
  return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
};

export default {
  // "de armbeschermer": the arm guard (a sleeve that protects your arm against cuts) — a forearm coming
  // in from the left, out of a blue shirt sleeve: from the wrist to the elbow it wears a long
  // grey knitted cut-resistant sleeve (ribbed, with darker bands at both ends), the hand in an orange
  // work glove; a small knife lies under it: what the sleeve protects against.
  'w.armbeschermer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The knife, small, lying at the bottom right */}
      <path d="M58 100.4L82 96.6V102.6Q69 103 58 100.4Z" fill={PAL.mist} stroke={PAL.steel} strokeWidth="1.4" />
      <rect x="81" y="95.4" width="21" height="8.4" rx="2" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.8" paintOrder="stroke" />
      {/* The upper arm in the shirt sleeve, going off the card at the left */}
      <path d={limb(ELBOW, [-14, 96], 30, 32)} fill={PAL.blue} />
      {/* The cut-resistant sleeve from the elbow to the wrist: grey knit, a shade side underneath, ribs */}
      <path d={limb(ELBOW, WRIST, 28, 20)} fill={PAL.mist} />
      <path d={limb(along(0, 7), along(1, 5), 13, 9.6)} fill={PAL.steel} opacity=".75" />
      <path className="pic-fine" d={[0.24, 0.36, 0.48, 0.6, 0.72].map((t) => seg(t, 11.6 - t * 3.6)).join('')} stroke={PAL.steel} strokeWidth="1.3" opacity=".8" />
      {/* Its darker knitted bands at the elbow and the wrist */}
      <path d={band(0.02, 0.13, 14, 13.4)} fill={PAL.coat} />
      <path d={band(0.86, 0.97, 10.6, 10.2)} fill={PAL.coat} />
      <Shine d={`M${along(0.22, -8.4)[0].toFixed(1)} ${along(0.22, -8.4)[1].toFixed(1)}L${along(0.72, -6.4)[0].toFixed(1)} ${along(0.72, -6.4)[1].toFixed(1)}`} width={2.6} opacity={0.9} />
      {/* The hand in the work glove */}
      <Glove x={WRIST[0] + 1} y={WRIST[1] - 1} rotate={TURN} s={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
