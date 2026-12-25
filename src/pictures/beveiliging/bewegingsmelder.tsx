import { beweeglens, beweeglicht } from '../echt/figspul2';
import type { JSX } from 'react';
import { TRUI } from '../leven/vreemde';
import { Ground, Move, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "de bewegingsmelder": the motion sensor (it sees when something moves) — a white sensor high on the
  // wall at the top left, with its faceted round lens and a red light; blue waves fan out from it down to
  // a person who walks past at the bottom right (a stranger).
  // Twice (two steps): the person walks in, then the sensor's waves and its red light come on.
  'w.bewegingsmelder': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {beweeglens()}
      {/* The waves and the red light: it sees the person */}
      <Move kind="show">
        {beweeglicht()}
        <path d="M46 52Q54 48 52 40M54 62Q68 54 64 38M62 72Q82 60 76 36" fill="none" stroke={PAL.sky} strokeWidth="4" />
      </Move>
      {/* The person walking past: a stranger (nobody we know), the kit's Figure */}
      <Move kind="from" dx={-30}>
        <Ground cx={90} cy={105} rx={16} ry={2.6} />
        <Figure who="stranger" x={90} y={103} s={0.76} step={1} trui={TRUI} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;

