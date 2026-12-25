import { gaar } from '../echt/hapje';
import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Ground, Move, PAL } from '../kit';

export default {
  // "gaar": cooked, done (ready to eat) — the same steak as "rauw", now browned with dark grill marks and a
  // golden fat rim, steam rising from it, and a green tick: it is done.
  // On the intro card the steam rises from the meat: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.gaar': () => (
    <g className="pic-glad" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={5} />
      {gaar()}
      {/* The steam */}
      <Move kind="rise" dy={14}>
        <path d="M44 38Q38 32 44 26Q50 20 44 14M62 36Q56 30 62 24Q68 18 62 12M80 38Q74 32 80 26" fill="none" stroke={PAL.mist} strokeWidth="4" strokeLinecap="round" />
      </Move>
      <Tick x={96} y={30} r={14} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
