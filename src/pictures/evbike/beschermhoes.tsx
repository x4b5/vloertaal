import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** The seat of "de stoelhoes", seen from the side, facing left: cushion, backrest and headrest. */
const CUSHION = 'M22 72Q20 64 28 63H74Q84 63 84 72V78Q84 86 76 86H30Q22 86 22 80Z';
const BACK = 'M70 74L78 28Q79 22 85 23L92 24Q98 25 97 31L90 80Q89 86 82 86H76Q68 86 70 74Z';
const HEAD = 'M80 8Q81 4 86 5L95 6.5Q99 7.5 98 12L97 17Q96 21 91 20.5L83 19.5Q78 19 79 14Z';
/** The clear plastic cover over the whole seat: headrest, backrest and the cushion. */
const COVER = 'M76 3Q77 0 82 1L99 3Q103 4 102 10L93 82Q92 90 82 90H28Q18 90 18 80V72Q17 60 28 60H70L74 26Z';

export default {
  // "de beschermhoes": the protective cover — the dark car seat of "de stoelhoes" fully under a clear
  // light-blue plastic cover, and in front of it the steering wheel on its column with a plastic cover
  // pulled over its rim.
  'w.beschermhoes': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={105} rx={46} ry={4} />
      <g transform="translate(30 16) scale(0.8)">
        {/* The rail and its feet */}
        <rect x="30" y="86" width="50" height="6" rx="1.6" fill={PAL.steelDark} />
        <rect x="26" y="98" width="60" height="5" rx="1.6" fill={PAL.steel} />
        <rect x="38" y="90" width="5" height="9" fill={PAL.steelDark} />
        <rect x="68" y="90" width="5" height="9" fill={PAL.steelDark} />
        <g stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke">
          <path d={BACK} fill={PAL.slate} />
          <path d={HEAD} fill={PAL.slate} />
          <path d={CUSHION} fill={PAL.slateDark} />
        </g>
        <path d="M86 18V24" stroke={PAL.steel} strokeWidth="3" />
        {/* The cover over all of it */}
        <path d={COVER} fill={PAL.ice} opacity=".72" />
        <path d={COVER} fill="none" stroke={PAL.blueLight} strokeWidth="2.6" />
        <path d="M30 72H76M84 30L80 64" stroke={PAL.blueLight} strokeWidth="1.6" />
        <Shine d="M80 8L77 26" width={2.6} opacity={0.9} />
      </g>
      {/* The dashboard and the steering wheel on it, turned to us: rim, three spokes, hub; clear plastic over the rim */}
      <path d="M2 74H40Q44 74 44 78V104H2Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" />
      <path d="M28 76L30 66" stroke={PAL.steelDark} strokeWidth="8" />
      <g transform="rotate(-12 28 46)">
        <path d="M28 46V66M12 44H44" stroke={PAL.slate} strokeWidth="6" />
        <ellipse cx="28" cy="46" rx="8" ry="7" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" />
        <ellipse cx="28" cy="46" rx="18" ry="21" fill="none" stroke={PAL.slateDark} strokeWidth="6.4" />
        <ellipse cx="28" cy="46" rx="18" ry="21" fill="none" stroke={PAL.ice} strokeWidth="10" opacity=".45" />
        <ellipse cx="28" cy="46" rx="22.6" ry="25.6" fill="none" stroke={PAL.blueLight} strokeWidth="1.4" />
      </g>
      <Shine d="M12 38Q14 30 22 26" width={2.4} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
