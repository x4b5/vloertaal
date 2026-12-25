import { laarzen } from '../echt/spullen';
import { wasser } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de laarzenwasser": the boot washer (brushes that clean your boots) — a steel trough with round blue
  // brush rollers (one under the boot, one upright on each side) and a rail to hold; a green rubber boot
  // is scrubbed between them, big water drops splashing up (round 8, 5 December 2026: the white boot
  // did not show on the white card).
  // On the intro card the boot moves along over the brushes: three rounds (back and forth, as you scrub).
  'w.laarzenwasser': () => (
    <g>
      {wasser()}
      <Move kind="from" dx={-14}>
        <g transform="translate(36 24) scale(.52)">{laarzen()}</g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
