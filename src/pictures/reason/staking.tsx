import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** A picket sign on a stick, no text: a white board with a red edge and grey lines; the stick's foot at (x, y). */
const sign = (x: number, y: number, tilt: number) => (
  <g transform={`rotate(${tilt} ${x} ${y})`}>
    <path d={`M${x} ${y}V${y - 34}`} stroke={PAL.woodShade} strokeWidth="3.4" strokeLinecap="round" />
    <rect x={x - 16} y={y - 52} width="32" height="20" rx="1.4" fill={PAL.red} />
    <rect x={x - 13} y={y - 49} width="26" height="14" rx="1" fill={PAL.white} />
    <path d={`M${x - 9} ${y - 44}H${x + 9}M${x - 9} ${y - 39}H${x + 4}`} stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
  </g>
);

export default {
  // "de staking": the strike (round 8, 5 December 2026) — the factory behind is shut: its steel gate is
  // closed and chained with a padlock; in front of it Henk, Amina and Jada stand together, each holding
  // up a picket sign (no text: red-edged boards with grey lines). Before, one figure beside a bus with a
  // red cross: it read as "no bus".
  'w.staking': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The factory and its closed gate */}
      <path d="M4 40L24 28V40L44 28V40L64 28V40H116V96H4Z" fill={PAL.steel} />
      <rect x="90" y="12" width="10" height="28" fill={PAL.slate} />
      <rect x="10" y="44" width="100" height="52" fill={PAL.slate} />
      <path d="M18 44V96M30 44V96M42 44V96M54 44V96M66 44V96M78 44V96M90 44V96M102 44V96" stroke={PAL.steel} strokeWidth="3" />
      <path d="M10 56H110" stroke={PAL.steel} strokeWidth="3" />
      {/* The chain and padlock in the middle */}
      <path d="M50 64Q60 72 70 64" fill="none" stroke={PAL.mist} strokeWidth="2.6" strokeDasharray="3 2" />
      <path d="M56 70V66Q56 62 60 62Q64 62 64 66V70" fill="none" stroke={PAL.mist} strokeWidth="2.4" />
      <rect x="54" y="69" width="12" height="10" rx="1.6" fill={PAL.yellow} />
      {/* The strikers with their signs */}
      {sign(39, 98, -4)}
      {sign(81, 98, 4)}
      <Bust who="jada" x={60} y={122} scale={0.5} expr="neutral" />
      {/* Henk and Amina each have a fist round the stick */}
      <Bust who="henk" x={17} y={124} scale={0.52} expr="neutral" reach={[{ side: 'r', pose: 'grip', x: 38.7, y: 92.3, rotate: -6, scale: 0.42, elbow: [43, 112] }]} />
      <Bust who="amina" x={103} y={124} scale={0.52} expr="neutral" flip reach={[{ side: 'l', pose: 'grip', x: 81.3, y: 92.3, rotate: 6, scale: 0.42, elbow: [77, 112], mirror: true }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
