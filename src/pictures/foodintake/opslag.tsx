import type { JSX } from 'react';
import { Ground, PAL, Shade } from '../kit';

/** A sack of flour standing on a shelf, its foot at (x, y). */
const sack = (x: number, y: number) => (
  <g key={`s${x}`}>
    <path d={`M${x} ${y}Q${x - 1} ${y - 14} ${x + 2} ${y - 20}L${x + 1} ${y - 24}Q${x + 8} ${y - 21} ${x + 15} ${y - 24}L${x + 14} ${y - 20}Q${x + 17} ${y - 14} ${x + 16} ${y}Z`} fill={PAL.tape} />
    <path d={`M${x + 11} ${y - 20}Q${x + 14} ${y - 12} ${x + 13} ${y}H${x + 16}Q${x + 17} ${y - 14} ${x + 14} ${y - 20}Z`} fill={PAL.cardLight} />
    <rect x={x + 3} y={y - 13} width="10" height="6" rx="1" fill={PAL.yellow} />
  </g>
);
/** A white tub with a coloured lid, its foot at (x, y). */
const tub = (x: number, y: number, lid: string) => (
  <g key={`t${x}`}>
    <path d={`M${x} ${y - 14}H${x + 16}L${x + 15} ${y}H${x + 1}Z`} fill={PAL.paper} />
    <path d={`M${x + 11} ${y - 14}H${x + 16}L${x + 15} ${y}H${x + 11}Z`} fill={PAL.paperShade} />
    <rect x={x - 1} y={y - 18} width="18" height="5" rx="1" fill={lid} />
  </g>
);
/** A tin, its foot at (x, y). */
const tin = (x: number, y: number) => (
  <g key={`c${x}`}>
    <rect x={x} y={y - 16} width="12" height="16" rx="1" fill={PAL.steel} />
    <rect x={x} y={y - 12} width="12" height="8" fill={PAL.red} />
    <rect x={x + 8} y={y - 16} width="4" height="16" fill={PAL.steelDark} opacity=".35" />
  </g>
);

export default {
  // "de opslag": the storage (the place where the stock is kept) — the dry store: a steel rack of wire
  // shelves full of stock: sacks of flour at the top, tubs in the middle, tins at the bottom (food
  // stock, not the boxes of a warehouse rack).
  'w.opslag': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      {[36, 68, 100].map((sy) => (
        <g key={sy}>
          <rect x="12" y={sy} width="96" height="4" rx="1" fill={PAL.steel} />
          <path d={`M14 ${sy + 2}H106`} stroke={PAL.mist} strokeWidth="1.2" />
        </g>
      ))}
      {[18, 38, 58, 78].map((x) => sack(x, 36))}
      {[18, 38, 58, 80].map((x, i) => tub(x, 68, [PAL.blue, PAL.green, PAL.blue, PAL.red][i]))}
      {[18, 32, 46, 66, 80, 94].map((x) => tin(x, 100))}
      {/* The uprights */}
      <Shade color={PAL.steel} opacity={1} at={[14, 60, 2, 50]}>
        <rect x="8" y="10" width="6" height="96" rx="1.5" fill={PAL.mist} />
      </Shade>
      <rect x="106" y="10" width="6" height="96" rx="1.5" fill={PAL.steel} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
