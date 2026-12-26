import type { JSX } from 'react';
import { Ground, PAL, Shine, limb, type Pt } from '../kit';
import { Boot } from '../echt/werkschoen';

const NEAR: [Pt, Pt, Pt] = [[56, 26], [82, 52], [72, 82]];
const FAR: [Pt, Pt, Pt] = [[40, 26], [50, 58], [34, 82]];

/** A leg in work trousers: thigh and shin (tapered), from hip over knee to ankle. */
const leg = ([hip, knee, ankle]: [Pt, Pt, Pt]) => (
  <>
    <path d={limb(hip, knee, 22, 15.4)} />
    <path d={limb(knee, ankle, 15.4, 12)} />
  </>
);

export default {
  // "de knieën": the knees — a close-up of two legs in navy work trousers, seen from the side and
  // a little bent, in safety boots; a yellow ring round each knee, on its grey knee pad.
  'w.knieen': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={38} ry={3.5} />
      {/* The trousers' lighter rim, so the navy reads on the dark card */}
      <g fill={PAL.navyRim} stroke={PAL.navyRim} strokeWidth="3.6">
        {leg(FAR)}
        {leg(NEAR)}
        <path d="M30 13H66Q68 13 68 15V32H30V15Q30 13 32 13Z" />
      </g>
      {/* The far leg and boot */}
      <Boot x={21.4} y={72} s={0.36} dark />
      <g fill={PAL.navyShade}>{leg(FAR)}</g>
      <rect x="44.4" y="51" width="11" height="14" rx="1.6" fill={PAL.coatShade} transform="rotate(-14 49.9 58)" />
      {/* The seat and the belt */}
      <path d="M30 13H66Q68 13 68 15V32H30V15Q30 13 32 13Z" fill={PAL.navy} />
      <rect x="30" y="13" width="38" height="5.4" rx="1" fill={PAL.slateDark} />
      <rect x="44" y="12.4" width="7" height="6.6" rx="1" fill={PAL.steel} />
      {/* The near leg and boot */}
      <Boot x={59.4} y={72} s={0.36} />
      <g fill={PAL.navy}>{leg(NEAR)}</g>
      <path d="M52 30L72 48" stroke={PAL.navyShade} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="75.6" y="44.6" width="12" height="15" rx="1.6" fill={PAL.coat} transform="rotate(-40 81.6 52.1)" />
      <Shine d="M50 34Q58 42 66 46" color={PAL.navyRim} width={3} opacity={0.9} />
      {/* The knees, ringed */}
      <circle cx="50" cy="58" r="12" fill="none" stroke={PAL.yellow} strokeWidth="3.6" />
      <circle cx="82" cy="52" r="13" fill="none" stroke={PAL.yellow} strokeWidth="3.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
