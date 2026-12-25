import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL } from '../kit';

/** One flat step between the rails, seen a little from above: the ribbed top and the front edge. */
function Step({ y, top, front, rib }: { y: number; top: string; front: string; rib: string }) {
  return (
    <g>
      <path d={`M43 ${y - 6}H81L83 ${y}H41Z`} fill={top} />
      <rect x="41" y={y} width="42" height="4.4" rx="1" fill={front} />
      <path d={`M45.6 ${y - 3.6}H78.4`} stroke={rib} strokeWidth="1.3" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "de trede": the step (of a ladder) — the lower part of a ladder seen from the front, up close:
  // two orange rails on rubber feet and flat, ribbed steps; one step is yellow and a blue arrow
  // points at it.
  'w.trede': () => (
    <g>
      <Ground cx={62} cy={105} rx={34} ry={3} />
      {/* The rails, running on out of the picture at the top */}
      <rect x="34" y="10" width="8" height="92" rx="1" fill={PAL.orange} />
      <rect x="38.6" y="10" width="3.4" height="92" fill={PAL.orangeShade} />
      <rect x="82" y="10" width="8" height="92" rx="1" fill={PAL.orange} />
      <rect x="86.6" y="10" width="3.4" height="92" fill={PAL.orangeShade} />
      <rect x="32" y="99" width="12" height="6" rx="1.2" fill={PAL.slate} />
      <rect x="80" y="99" width="12" height="6" rx="1.2" fill={PAL.slate} />
      {/* The steps: grey aluminium, one in yellow */}
      <Step y={25} top={PAL.mist} front={PAL.steel} rib={PAL.line} />
      <Step y={49} top={PAL.yellow} front={PAL.yellowShade} rib={PAL.yellowDark} />
      <Step y={73} top={PAL.mist} front={PAL.steel} rib={PAL.line} />
      <Step y={97} top={PAL.mist} front={PAL.steel} rib={PAL.line} />
      {/* This one */}
      <Arrow from={[10, 47]} to={[29, 47]} color={PAL.sky} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
