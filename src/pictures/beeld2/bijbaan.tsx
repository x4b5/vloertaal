import type { JSX } from 'react';
import { Box, PAL, Shine } from '../kit';
import { Bust } from '../bust';

/** A purple school backpack (the colour of the straps of "de leerling") hanging from one shoulder:
 *  the strap over the shoulder, the bag at her side with its zip and front pocket. */
function Backpack() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M27 86Q20 87 16 94" fill="none" stroke={PAL.purpleShade} strokeWidth="5" />
      <path d="M4 108V98Q4 90 16 90Q28 90 28 98V112H4Z" fill={PAL.purple} />
      <path d="M22.6 91.2Q28 93.6 28 98V112H23.4Q24.4 100 22.6 91.2Z" fill={PAL.purpleShade} />
      <path d="M7 98Q8 93.4 16 93.2Q24 93.4 25 98" fill="none" stroke={PAL.purpleShade} strokeWidth="1.6" />
      <rect x="7.6" y="101" width="15" height="11" rx="1.6" fill={PAL.purpleShade} />
      <Shine d="M7 97Q8 93 12.6 92" color={PAL.purpleLight} width={2.6} opacity={0.8} />
    </g>
  );
}

/** The learner badge of "de stage": a white mortarboard on green, on her chest. */
function LearnerBadge({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y + 1.5} width="15" height="11" rx="1.4" fill={PAL.okShade} />
      <rect x={x} y={y} width="15" height="11" rx="1.4" fill={PAL.ok} />
      <path d={`M${x + 2} ${y + 4.6}L${x + 7.5} ${y + 2}L${x + 13} ${y + 4.6}L${x + 7.5} ${y + 7.2}Z`} fill={PAL.white} />
      <path d={`M${x + 4.6} ${y + 6}V${y + 8.6}Q${x + 7.5} ${y + 10} ${x + 10.4} ${y + 8.6}V${y + 6}`} fill={PAL.white} />
    </g>
  );
}

export default {
  // "de bijbaan": the side job (a small job next to school) — Jada, the learner (the green badge with the
  // mortarboard of "de stage", her school backpack on one shoulder), carries a box at work: next to
  // school she works a few hours. A memory picture ('hook').
  'w.bijbaan': () => (
    <g>
      <Bust
        who="jada"
        x={44}
        y={120}
        scale={0.7}
        expr="pleased"
        bold
        reach={[{ side: 'r', pose: 'side', x: 78, y: 90, rotate: 74, mirror: true, scale: 0.56, elbow: [70, 113],
          hold: <Box x={72} y={56} w={32} h={26} depth={10} />, keep: true }]}
      />
      <g transform="translate(0 6)">
        <Backpack />
      </g>
      <LearnerBadge x={28} y={95} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
