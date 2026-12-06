import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** A car key on its hook: the ring, the dark fob with its button and the coloured tag beside it. */
const Key = ({ x, y, tag }: { x: number; y: number; tag: string }) => (
  <g>
    <path d={`M${x} ${y - 3}V${y}`} stroke={PAL.steelDark} strokeWidth="2.4" />
    <circle cx={x} cy={y + 3.4} r="3.4" fill="none" stroke={PAL.steel} strokeWidth="1.8" />
    <rect x={x - 5} y={y + 6} width="10" height="15" rx="2.4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.2" />
    <circle cx={x} cy={y + 11} r="1.8" fill={PAL.steel} />
    <path d={`M${x + 3} ${y + 5}L${x + 7} ${y + 8}`} stroke={PAL.line} strokeWidth="1.2" />
    <rect x={x + 5} y={y + 7} width="7" height="11" rx="1.2" fill={tag} transform={`rotate(-12 ${x + 8} ${y + 7})`} />
  </g>
);

export default {
  // "de sleutelkast": the key cabinet — a grey steel cabinet on the wall with its door open on the left:
  // inside, two rows of hooks with car keys, each with a coloured tag.
  'w.sleutelkast': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The cabinet: its body, its shade side and the light inside */}
      <rect x="34" y="14" width="70" height="90" rx="2" fill={PAL.steelDark} transform="translate(2 2.4)" />
      <rect x="34" y="14" width="70" height="90" rx="2" fill={PAL.steel} />
      <rect x="39" y="19" width="60" height="80" rx="1" fill={PAL.paper} />
      <rect x="39" y="19" width="60" height="6" fill={PAL.paperShade} />
      {/* The two hook rails and the keys */}
      <rect x="42" y="30" width="54" height="3" rx="1" fill={PAL.steelDark} />
      <rect x="42" y="64" width="54" height="3" rx="1" fill={PAL.steelDark} />
      <Key x={50} y={33} tag={PAL.yellow} />
      <Key x={68} y={33} tag={PAL.red} />
      <Key x={86} y={33} tag={PAL.sky} />
      <Key x={50} y={67} tag={PAL.leaf} />
      <Key x={68} y={67} tag={PAL.yellow} />
      {/* The open door, seen at an angle, with its little lock */}
      <path d="M34 15L14 22V100L34 103Z" fill={PAL.mist} />
      <path d="M34 15L14 22V100L34 103Z" fill="none" stroke={PAL.steel} strokeWidth="1.6" />
      <rect x="18" y="56" width="4" height="8" rx="1" fill={PAL.steelDark} />
      <Shine d="M18 30V48" width={2.4} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
