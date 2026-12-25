import type { JSX } from 'react';
import { Move, PAL } from '../kit';
import { Bust } from '../bust';

/** A cupcake: paper case, pink icing, a cherry. (x, y) is the bottom middle. */
function Cupcake({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 8} ${y - 12}H${x + 8}L${x + 6} ${y}H${x - 6}Z`} fill={PAL.sky} />
      <path d={`M${x - 3} ${y - 12}V${y}M${x + 2} ${y - 12}V${y}`} stroke={PAL.skyShade} strokeWidth="1.3" />
      <path d={`M${x - 10} ${y - 12}Q${x - 10} ${y - 24} ${x} ${y - 24}Q${x + 10} ${y - 24} ${x + 10} ${y - 12}Z`} fill={PAL.redLight} />
      <circle cx={x} cy={y - 26} r="3.4" fill={PAL.red} />
    </g>
  );
}

export default {
  // "trakteren": to treat (bring something nice for everyone) — Bram, smiling, holds out a tray with four
  // cupcakes to his colleagues. On the intro card he brings the tray forward (once).
  'w.trakteren': () => (
    <Move kind="from" dy={20} once>
      {/* His arms from his shoulders, the elbows down, a fist round each end of the tray */}
      <Bust who="bram" x={60} y={115} scale={0.68} expr="joy" squint reach={[
        { side: 'r', pose: 'pinch', samen: true, mirror: true, x: 109, y: 111, rotate: -66, scale: 0.52, elbow: [112, 128] },
        { side: 'l', pose: 'pinch', samen: true, x: 11, y: 111, rotate: 66, scale: 0.52, elbow: [8, 128], keep: true, hold: (
          <g transform="translate(0 3)">
            <rect x="16" y="98" width="88" height="10" rx="4" fill={PAL.steel} />
            <rect x="16" y="96" width="88" height="7" rx="3.5" fill={PAL.mist} />
            {[34, 60, 86].map((x) => <g key={x} transform={`translate(${x} 98) scale(.74)`}><Cupcake x={0} y={0} /></g>)}
          </g>
        ) },
      ]} />
    </Move>
  ),
} as Record<string, () => JSX.Element>;
