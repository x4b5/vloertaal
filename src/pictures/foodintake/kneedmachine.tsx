import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { DOUGH } from './parts';

export default {
  // "de kneedmachine": the dough mixer (a machine that kneads the dough) — a spiral mixer seen from
  // the side: the steel bowl full of dough on the base, the column with its start and stop buttons,
  // the head over the bowl with the spiral hook turning down into the dough, and the wire safety guard
  // closed over the bowl.
  'w.kneedmachine': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {/* Base and column */}
      <Shade color={PAL.paperShade} opacity={1} at={[110, 70, 10, 50]}>
        <path d="M12 104V90Q12 86 16 86H82V24Q82 18 88 18H102Q108 18 108 24V104Z" fill={PAL.paper} />
      </Shade>
      <rect x="12" y="98" width="96" height="6" fill={PAL.steel} />
      {/* The head over the bowl */}
      <path d="M30 22Q30 16 36 16H90V34H36Q30 34 30 28Z" fill={PAL.mist} />
      <path d="M30 30H90V34H36Q30 34 30 30Z" fill={PAL.steel} />
      {/* Buttons */}
      <circle cx="95" cy="44" r="5" fill={PAL.green} />
      <circle cx="95" cy="58" r="5" fill={PAL.red} />
      {/* The dough heaped in the bowl, the spiral hook from the head down into it */}
      <path d="M22 56Q24 44 40 42Q50 38 60 42Q76 44 78 56Z" fill={DOUGH.base} />
      <path d="M62 43Q76 45 78 56H66Z" fill={DOUGH.shade} />
      <path d="M50 34V38Q58 40 50 44Q42 47 50 50Q56 52 50 55" fill="none" stroke={PAL.steelDark} strokeWidth="3.4" />
      {/* The bowl */}
      <Shade color={PAL.steel} opacity={1} at={[80, 70, 10, 20]}>
        <path d="M20 54H80L74 86H26Z" fill={PAL.mist} />
      </Shade>
      <path d="M20 54H80" stroke={PAL.steel} strokeWidth="3" />
      <Shine d="M28 60L31 80" width={3} opacity={0.8} />
      {/* The safety guard: a wire hood closed over the bowl */}
      <path d="M19 54Q19 36 34 34M34 54V34M66 54V34" fill="none" stroke={PAL.slate} strokeWidth="2.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
