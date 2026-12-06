import type { JSX } from 'react';
import { Ground, PAL, r1 } from '../kit';

/** The wheel's centre and the radii of the rim and the tyre. */
const C: [number, number] = [60, 76];
const RIM = 26;
const TYRE = 32;
const pt = (deg: number, r: number): [number, number] => [r1(C[0] + Math.cos((deg * Math.PI) / 180) * r), r1(C[1] + Math.sin((deg * Math.PI) / 180) * r)];
const P = (deg: number, r: number) => pt(deg, r).join(' ');

/** A tyre lever: a blue plastic bar, its hooked tip over the tyre's lifted edge at angle `deg`, pulled
 *  down along the spokes towards the hub. */
const Lever = ({ deg, to }: { deg: number; to: number }) => {
  const tip = pt(deg, TYRE + 3);
  const end = pt(to, 9);
  const hook = pt(deg + (to > deg ? -9 : 9), TYRE + 2);
  return (
    <g>
      <path d={`M${tip.join(' ')}L${end.join(' ')}`} stroke={PAL.blueShade} strokeWidth="10" />
      <path d={`M${tip.join(' ')}L${end.join(' ')}`} stroke={PAL.sky} strokeWidth="7" />
      <path d={`M${tip.join(' ')}L${hook.join(' ')}`} stroke={PAL.sky} strokeWidth="5.4" />
    </g>
  );
};

export default {
  // "de bandenlichter": the tyre lever — a bike wheel (spokes, silver rim, dark tyre) and two blue plastic
  // tyre levers hooked under the tyre's edge at the top, pulled down along the spokes; between them the
  // tyre's edge stands lifted off the rim.
  'w.bandenlichter': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={110} rx={30} ry={3.4} />
      {/* The spokes, the hub, the rim */}
      <path d={[0, 30, 60, 90, 120, 150].map((a) => `M${P(a, RIM)}L${P(a + 180, RIM)}`).join('')} stroke={PAL.mist} strokeWidth="1.4" />
      <circle cx={C[0]} cy={C[1]} r="4" fill={PAL.steel} />
      <circle cx={C[0]} cy={C[1]} r={RIM} fill="none" stroke={PAL.steel} strokeWidth="3.4" />
      {/* The tyre */}
      <circle cx={C[0]} cy={C[1]} r={TYRE} fill="none" stroke={PAL.slate} strokeWidth="8" />
      <Lever deg={-118} to={-150} />
      <Lever deg={-62} to={-30} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
