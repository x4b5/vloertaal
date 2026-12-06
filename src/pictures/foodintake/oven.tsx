import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { DOUGH } from './parts';

/** One deck of the oven: a glass door with the warm light inside and loaves on the stone, and its handle bar. */
const deck = (y: number) => (
  <g>
    <rect x="18" y={y} width="84" height="32" rx="2" fill={PAL.steel} />
    <rect x="23" y={y + 4} width="74" height="20" rx="1.5" fill={PAL.orange} />
    <rect x="23" y={y + 4} width="74" height="7" rx="1.5" fill={PAL.yellowLight} opacity=".7" />
    {[34, 56, 78].map((lx) => (
      <g key={lx}>
        <path d={`M${lx - 9} ${y + 23}Q${lx - 9} ${y + 13} ${lx} ${y + 13}Q${lx + 9} ${y + 13} ${lx + 9} ${y + 23}Z`} fill={DOUGH.crust} />
        <path d={`M${lx - 4} ${y + 19}L${lx - 1} ${y + 16}M${lx + 2} ${y + 19}L${lx + 5} ${y + 16}`} stroke={DOUGH.crustLight} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    ))}
    <rect x="23" y={y + 22} width="74" height="2" fill={PAL.slate} />
    <rect x="26" y={y + 26} width="68" height="4" rx="1.5" fill={PAL.slateDark} />
  </g>
);

export default {
  // "de oven": the oven — a bakery deck oven in steel: two decks, each a glass door with the warm light
  // inside and loaves of bread on the stone, a handle bar under each, and the control panel on top.
  'w.oven': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <rect x="18" y="96" width="6" height="10" fill={PAL.slate} />
      <rect x="96" y="96" width="6" height="10" fill={PAL.slate} />
      <Shade color={PAL.steel} opacity={0.7} at={[112, 60, 12, 60]}>
        <rect x="12" y="12" width="96" height="86" rx="3" fill={PAL.mist} />
      </Shade>
      {/* The control panel */}
      <rect x="18" y="17" width="34" height="10" rx="1.5" fill={PAL.slateDark} />
      <path d="M22 22H32" stroke={PAL.orange} strokeWidth="3" strokeLinecap="round" />
      <circle cx="80" cy="22" r="4" fill={PAL.slate} />
      <circle cx="93" cy="22" r="4" fill={PAL.slate} />
      {deck(30)}
      {deck(64)}
      <Shine d="M16 18V90" width={2.4} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
