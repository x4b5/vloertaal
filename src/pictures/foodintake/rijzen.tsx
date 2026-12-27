import { deeg, deegkom } from '../echt/ambacht';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL, Move } from '../kit';

export default {
  // "rijzen": to rise (the dough gets bigger) — dough in a bowl has risen high over its rim, the dashed
  // outline of how small it was before, and a sky-blue arrow going up.
  // On the intro card the dough rises out of the bowl.
  'w.rijzen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Move kind="sag" grow={0.35} once>{deeg()}</Move>
      {deegkom()}
      {/* How small it was: a dashed outline */}
      <path d="M20 60Q26 46 50 45Q74 46 80 60" fill="none" stroke={PAL.woodShade} strokeWidth="2" strokeDasharray="4 4" />
      <Arrow from={[104, 70]} to={[104, 16]} color={PAL.sky} width={8} head={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
