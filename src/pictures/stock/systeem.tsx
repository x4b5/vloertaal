import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Monitor } from './parts';

export default {
  // "het systeem": the system (the computer program that knows all the stock) — the computer screen
  // with the stock list open: a rack sign in its title bar, and rows, each a box with a bar for how
  // many there are.
  'w.systeem': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={106} rx={44} ry={4} />
      <Monitor>
        <rect x="16" y="18" width="88" height="10" rx="2" fill={PAL.sky} />
        {/* The rack sign */}
        <path d="M21 20.5V26M29 20.5V26M21 22H29M21 25H29" stroke={PAL.white} strokeWidth="1.6" />
        <path d="M34 23H56" stroke={PAL.white} strokeWidth="2.4" opacity=".8" />
        {[36, 47, 58].map((ry, i) => (
          <g key={ry}>
            <rect x="22" y={ry - 4} width="9" height="8" rx="1" fill={PAL.card} />
            <rect x="22" y={ry - 4} width="9" height="2.4" fill={PAL.cardLight} />
            <path d={`M36 ${ry}H60`} stroke={PAL.line} strokeWidth="2.4" />
            <rect x="66" y={ry - 3} width={[30, 18, 24][i]} height="6" rx="1" fill={[PAL.green, PAL.orange, PAL.green][i]} />
          </g>
        ))}
      </Monitor>
    </g>
  ),
} as Record<string, () => JSX.Element>;
