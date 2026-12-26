import type { JSX } from 'react';
import { Box, PAL, Shine } from '../kit';
import { Bust } from '../bust';

/** A purple school backpack (the colour of the straps of "de leerling") on her back: the bag behind her shoulders, its top loop. */
function Backpack() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M28 120V88Q28 73 42 72H70Q84 73 84 88V120Z" fill={PAL.purple} />
      <path d="M31.500 104V88Q32 76 43 75.200H69Q80 76 80.500 88V104" fill="none" stroke={PAL.purpleShade} strokeWidth="1.600" />
      <Shine d="M33.500 85Q35 79 41 78" color={PAL.purpleLight} width={2.4} opacity={0.8} />
    </g>
  );
}
/** Its straps over both shoulders. */
const banden = <path d="M42 89.500Q40 95 40.500 106M69.500 89.500Q72 95 71.500 106" fill="none" stroke={PAL.purpleShade} strokeWidth="5" />;

export default {
  // "de bijbaan": the side job (a small job next to school) — Jada, the learner (the green badge with the
  // mortarboard of "de stage", her school backpack on her back), carries a box in both hands at work: next to
  // school she works a few hours. A memory picture ('hook').
  'w.bijbaan': () => (
    <g>
      <Backpack />
      <Bust who="jada" x={56} y={118} scale={0.74} expr="pleased" bold reach={[
        { side: 'l', pose: 'rand', mirror: true, x: 33, y: 120, rotate: 10, scale: 0.56, elbow: [25, 131], under: banden, hold: <Box x={34} y={99} w={36} h={20} depth={10} /> },
        { side: 'r', pose: 'rand', x: 80.500, y: 118, rotate: -10, scale: 0.56, elbow: [89, 131] },
      ]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
