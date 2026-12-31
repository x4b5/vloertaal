import type { JSX } from 'react';
import { Ground, Move, PAL } from '../kit';
import { Figure } from '../bust';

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
  // "trakteren": to treat (bring something nice for everyone) — Bram brings a tray with cupcakes to his
  // colleagues; Amina has one in her hand already. On the intro card he walks up to them with the tray (once).
  'w.trakteren': () => (
    <g>
      <Ground cx={60} cy={108} rx={52} ry={4} />
      <Move kind="from" dx={-14} once>
        <Figure who="bram" x={20} y={108} s={0.98} step={0.35} expr="pleased" near={[[1, -58.5], [13, -54]]} far={[[13, -60], [21, -56]]}>
          <g transform="translate(27 -56)">
            <path d="M-15 2L-11 -2.500H15L19 2Z" fill={PAL.mist} /><path d="M-15 2H19L18 4.600H-14Z" fill={PAL.steel} />
            {[-6, 3.500, 13].map((x) => <g key={x} transform={`translate(${x} .6) scale(.44)`}><Cupcake x={0} y={0} /></g>)}
          </g>
        </Figure>
      </Move>
      {/* His colleagues: Amina has one already, Henk is next */}
      <Figure who="henk" x={101} y={105} s={0.95} step={0.2} left expr="pleased" />
      <Figure who="amina" x={81} y={109} s={0.96} step={0.2} left expr="pleased" near={[[1, -58.500], [11, -64]]}>
        <g transform="translate(12 -65) scale(.44)"><Cupcake x={0} y={0} /></g>
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
