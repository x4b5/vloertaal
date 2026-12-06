import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { Diamond, Jerrycan } from './parts';

export default {
  // "de gevaarlijke stoffen": the dangerous goods (things that can burn, poison or hurt your skin) — a
  // steel drum and a jerrycan, each with a red-and-white hazard diamond: the flame (it burns) on the
  // drum, the exclamation mark (it is harmful) on the can. No text.
  'w.gevaarlijkestoffen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The drum */}
      <Shade color={PAL.steelDark} opacity={1} at={[70, 60, 10, 50]}>
        <rect x="10" y="22" width="56" height="82" rx="4" fill={PAL.steel} />
      </Shade>
      <ellipse cx="38" cy="22" rx="28" ry="6" fill={PAL.mist} />
      <circle cx="50" cy="21" r="3" fill={PAL.steelDark} />
      <path d="M10 46H66M10 80H66" stroke={PAL.steelDark} strokeWidth="2.6" />
      <Shine d="M15 30V98" width={2.8} opacity={0.6} />
      <Diamond cx={36} cy={63} r={16} kind="flame" />
      {/* The jerrycan */}
      <Jerrycan x={88} y={104} s={1.06}>
        <Diamond cx={20} cy={32} r={13} kind="excl" />
      </Jerrycan>
    </g>
  ),
} as Record<string, () => JSX.Element>;
