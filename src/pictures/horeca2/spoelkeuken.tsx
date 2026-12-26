import type { JSX } from 'react';
import { Move, PAL } from '../kit';
import { spoelruimte } from '../echt/zestiende';

export default {
  // "de spoelkeuken": the dish room (where the washing-up is done) — the big hood dishwasher alone, its hood
  // raised; a blue rack of plates slides in along the steel counter from the left, half inside already, and
  // steam rises from the machine.
  // On the intro card the steam rises from the machine: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.spoelkeuken': () => (
    <g>
      {spoelruimte()}
      {/* The steam */}
      <Move kind="rise" dy={14}>
        <path d="M66 17Q60 11 66 4M82 17Q76 11 82 4M98 17Q92 11 98 4" fill="none" stroke={PAL.mist} strokeWidth="3.6" strokeLinecap="round" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
