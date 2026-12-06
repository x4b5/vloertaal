import type { JSX } from 'react';
import { Box, CurveArrow, Ground, PAL, Shade, Shine } from '../kit';
import { Pallet } from './parts';

export default {
  // "de levering": the delivery (the goods that come in) — a pallet loaded with what came in: a big
  // box, a sack of flour and a crate of tomatoes, with a sky-blue arrow curving in from the left: the
  // goods arriving.
  'w.levering': () => (
    <g strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={50} ry={4} />
      {/* The flour sack */}
      <Shade color={PAL.cardShade} opacity={1} at={[54, 76, 9, 30]}>
        <path d="M17 92Q15 70 20 54L18 44Q26 48 36 47Q46 48 54 44L52 54Q57 70 55 92Z" fill={PAL.tape} />
      </Shade>
      <path d="M22 52Q36 55 50 52" fill="none" stroke={PAL.cardShade} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="24" y="66" width="24" height="12" rx="1" fill={PAL.yellow} />
      <path d="M30 72H42" stroke={PAL.yellowDark} strokeWidth="2" strokeLinecap="round" />
      {/* The box */}
      <Box x={56} y={50} w={30} h={42} depth={10} label />
      <Pallet x0={14} y0={94} />
      <Shine d="M21 62Q20 70 21 80" opacity={0.8} width={2.4} />
      <CurveArrow from={[12, 30]} to={[56, 22]} bend={-12} color={PAL.sky} width={7} head={12} />
      {/* The crate of tomatoes on the box */}
      {[66, 75, 84, 92].map((tx, i) => <circle key={tx} cx={tx} cy={i % 2 ? 27 : 28} r="5" fill={PAL.red} />)}
      <rect x="60" y="30" width="38" height="16" rx="1.5" fill={PAL.green} />
      <rect x="90" y="30" width="8" height="16" rx="1.5" fill={PAL.greenShade} />
      <path d="M64 36H94M64 41H94" stroke={PAL.greenShade} strokeWidth="2.2" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
