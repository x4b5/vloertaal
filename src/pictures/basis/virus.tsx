import { viruskiem } from '../echt/vijfentwintigste';
import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { Ground, PAL, Shade } from '../kit';

export default {
  // "het virus": the virus (a program that harms your computer) — an open laptop; on its dark screen a
  // red, spiky virus with mean little eyes, and a yellow warning sign in the corner of the screen.
  'w.virus': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={104} rx={50} ry={4} />
        {/* The laptop: lid and screen */}
        <Shade color={PAL.slateDark} opacity={1} at={[110, 50, 10, 40]}>
          <rect x="16" y="14" width="88" height="66" rx="6" fill={PAL.slate} />
        </Shade>
        <rect x="22" y="20" width="76" height="54" rx="3" fill={PAL.navyShade} />
        {/* The virus */}
        {viruskiem()}
        <path d="M88 24L97 40H79Z" fill={PAL.yellow} />
        <ExclaimMark x={88} y={34} size={10} color={PAL.ink} />
        {/* The keyboard base */}
        <path d="M10 82H110L104 96H16Z" fill={PAL.mist} />
        <path d="M16 96H104L103 99H17Z" fill={PAL.steel} />
        <path d="M22 86H98M26 91H94" stroke={PAL.steel} strokeWidth="2.2" strokeDasharray="4 3" />
        <rect x="16" y="78" width="88" height="5" rx="2" fill={PAL.slateDark} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
