import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Box, Move, PAL, Shade } from '../kit';
import { Clock } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "doorwerken": to keep working (at the same place) — round 8, 5 December 2026: Bram goes on packing
  // a box in front of the same factory; above him a small clock, and from it a green arrow runs on past
  // the dashed line under a blue break sign (a white cup): he does not stop, he works on. Before,
  // without the clock and the sign it read as "going to work".
  // On the intro card the green arrow grows on past the break line, once.
  'w.doorwerken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The factory behind him */}
      <rect x="96" y="44" width="7" height="18" rx="1.6" fill={PAL.slate} />
      <Shade color={PAL.blueShade} opacity={1} at={[112, 86, 8, 40]}>
        <path d="M58 106V66L74 56V66L90 56V66L106 56V106Z" fill={PAL.blue} stroke={PAL.blue} strokeWidth="2" />
      </Shade>
      <rect x="84" y="82" width="16" height="24" rx="1.6" fill={PAL.slateDark} />
      <rect x="64" y="74" width="10" height="8" rx="1.6" fill={PAL.ice} />
      {/* Bram with a box */}
      <Bust who="bram" x={50} y={124} scale={0.6} expr="pleased" bold reach={[
        { side: 'l', pose: 'rand', mirror: true, x: 28.6, y: 121, rotate: 10, scale: 0.48, elbow: [23, 135], hold: <Box x={29} y={101} w={34} h={18} depth={9} /> },
        { side: 'r', pose: 'rand', x: 70, y: 119, rotate: -10, scale: 0.48, elbow: [79, 133] },
      ]} />
      {/* The clock, the break sign over the dashed line, and the arrow going on past it */}
      <Clock cx={16} cy={30} r={12} hour={10} minute={0} />
      <rect x="54" y="2" width="20" height="18" rx="2" fill={PAL.blue} />
      <path d="M58 8H68V14Q68 17 65 17H61Q58 17 58 14Z" fill={PAL.white} />
      <path d="M68 10Q72 10 71 13Q70 15 68 15" fill="none" stroke={PAL.white} strokeWidth="1.6" />
      <path d="M64 22V44" stroke={PAL.line} strokeWidth="3" strokeDasharray="4 5" />
      <Move kind="grow" grow={0.4} once>
        <Arrow from={[32, 32]} to={[110, 32]} color={PAL.ok} width={8} head={13} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
