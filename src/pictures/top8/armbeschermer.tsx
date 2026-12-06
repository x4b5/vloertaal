import type { JSX } from 'react';
import { PAL, Sparkle, limb, type Pt } from '../kit';
import { Glove } from '../gear';

/** The elbow and the wrist of the forearm, rising a little to the right; the upper arm comes in from the left edge. */
const ELBOW: Pt = [26, 84];
const WRIST: Pt = [90, 56];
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
  // "de armbeschermer": the arm guard (a sleeve that protects your arm against cuts) — round 8, 5 December
  // 2026: a whole forearm: the blue work-shirt sleeve comes in from the left edge to the elbow; from the
  // elbow to the wrist it wears a long grey knitted cut-resistant sleeve (ribbed, darker bands at both
  // ends), the hand in an orange work glove; a knife's edge presses on the sleeve and is stopped there
  // (a small spark). Before, the sleeve alone with a loose knife: it read as a syringe or a torch.
  'w.armbeschermer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The shirt sleeve: the upper arm up to the elbow */}
      <path d={limb([-10, 96], ELBOW, 30, 28)} fill={PAL.blue} />
      <path d={limb([-10, 102], [ELBOW[0], ELBOW[1] + 6], 12, 12)} fill={PAL.blueShade} />
      {/* The cut-resistant sleeve from the elbow to the wrist: grey knit, a shade side underneath, ribs */}
      <path d={limb(ELBOW, WRIST, 26, 19)} fill={PAL.mist} />
      <path d={limb(along(0, 7), along(1, 5), 12, 9)} fill={PAL.steel} opacity=".75" />
      <path className="pic-fine" d={[0.24, 0.36, 0.48, 0.6, 0.72].map((t) => seg(t, 11 - t * 3.6)).join('')} stroke={PAL.steel} strokeWidth="1.3" opacity=".8" />
      {/* Its darker knitted bands at the elbow and the wrist */}
      <path d={band(0.04, 0.14, 13, 12.6)} fill={PAL.coat} />
      <path d={band(0.86, 0.97, 10, 9.6)} fill={PAL.coat} />
      {/* The hand in the work glove */}
      <Glove x={WRIST[0] + 1} y={WRIST[1] - 1} rotate={TURN} s={0.56} />
      {/* The knife, its edge pressing on the sleeve and stopped there */}
      <g transform="rotate(-24 56 58)">
        <path d="M24 60H62V46Q40 46 24 60Z" fill={PAL.mist} stroke={PAL.slate} strokeWidth="1.8" />
        <path d="M30 56H60" stroke={PAL.white} strokeWidth="2" />
        <rect x="62" y="46" width="28" height="11" rx="2" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.8" paintOrder="stroke" />
      </g>
      <Sparkle x={42} y={70} r={7} color={PAL.yellow} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
