import type { JSX } from 'react';
import { PAL, SKIN, Shine } from '../kit';

export default {
  // "de splinter": the splinter — a fingertip seen from the pad side, a thin dark sliver of wood stuck in it
  // at a slant with a small red rim round where it went in; the steel tweezers come from the top right and
  // take hold of its end to pull it out.
  'w.splinter': () => {
    const [skin, shade] = SKIN.bram;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The finger, up from the bottom, its tip at the top */}
        <g transform="translate(48 106) rotate(-18)">
          <path d="M-17 4V-62Q-17 -82 0 -82Q17 -82 17 -62V4Z" fill={skin} />
          <path d="M9 4V-62Q9 -76 2 -80Q17 -80 17 -62V4Z" fill={shade} opacity=".6" />
          <path d="M-10 -36Q0 -32 10 -36M-9 -30Q0 -26 9 -30" fill="none" stroke={shade} strokeWidth="1.6" />
          {/* The splinter: the part under the skin, the red rim, the part sticking out */}
          <path d="M2 -60L-8 -55" stroke={shade} strokeWidth="3.4" />
          <circle cx="2" cy="-60" r="4.6" fill={PAL.red} opacity=".45" />
          <path d="M2 -60L30 -70" stroke={PAL.brown} strokeWidth="4.4" />
          <path d="M3 -61.4L30 -71" stroke={PAL.card} strokeWidth="1.4" />
        </g>
        {/* The tweezers: two steel arms coming down to the splinter's end */}
        <path d="M108 12L57 26" stroke={PAL.mist} strokeWidth="6" />
        <path d="M108 12L60 35" stroke={PAL.steel} strokeWidth="6" />
        <circle cx="108" cy="12" r="5" fill={PAL.steel} />
        <Shine d="M98 16L80 21" width={2} opacity={0.9} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
