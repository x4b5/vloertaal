import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, Move, PAL, Shine } from '../kit';

/** The seat seen from the side, facing left: cushion, backrest and headrest. */
const CUSHION = 'M22 72Q20 64 28 63H74Q84 63 84 72V78Q84 86 76 86H30Q22 86 22 80Z';
const BACK = 'M70 74L78 28Q79 22 85 23L92 24Q98 25 97 31L90 80Q89 86 82 86H76Q68 86 70 74Z';
const HEAD = 'M80 8Q81 4 86 5L95 6.5Q99 7.5 98 12L97 17Q96 21 91 20.5L83 19.5Q78 19 79 14Z';
/** The light-blue plastic cover over the headrest and the top half of the backrest. */
const COVER = 'M76 3Q77 0 82 1L98 3Q103 4 102 10L97 46Q86 50 73 45L76 26Z';

export default {
  // "de stoelhoes": the seat cover — a dark car seat seen from the side (headrest, backrest, cushion on
  // its rail), with a light-blue plastic cover pulled down over the headrest and the backrest, halfway:
  // its hem sits across the backrest, and an arrow beside it points down the way it goes on.
  // On the intro card: the cover slides down over the seat, once and slowly (it is put on: it happens once).
  'w.stoelhoes': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={105} rx={42} ry={4} />
      {/* The rail and its feet */}
      <rect x="30" y="86" width="50" height="6" rx="1.6" fill={PAL.steelDark} />
      <rect x="26" y="98" width="60" height="5" rx="1.6" fill={PAL.steel} />
      <rect x="38" y="90" width="5" height="9" fill={PAL.steelDark} />
      <rect x="68" y="90" width="5" height="9" fill={PAL.steelDark} />
      {/* The seat: dark, with a lighter rim so it reads on the dark card */}
      <g stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke">
        <path d={BACK} fill={PAL.slate} />
        <path d={HEAD} fill={PAL.slate} />
        <path d={CUSHION} fill={PAL.slateDark} />
      </g>
      <path d="M86 18V24" stroke={PAL.steel} strokeWidth="3" />
      {/* The cover (slides down on the intro card) */}
      <Move kind="from" dx={4} dy={-24} once>
        <path d={COVER} fill={PAL.ice} opacity=".82" />
        <path d="M98 3Q103 4 102 10L97 46Q93 48 89 48L94 8Z" fill={PAL.blueLight} opacity=".9" />
        <path d="M73 45Q86 50 97 46" fill="none" stroke={PAL.blueLight} strokeWidth="3.4" />
        <path d="M82 12L79 38" stroke={PAL.blueLight} strokeWidth="1.6" />
        <Shine d="M79 8L77 22" width={2.6} opacity={0.9} />
      </Move>
      <Arrow from={[58, 18]} to={[58, 54]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
