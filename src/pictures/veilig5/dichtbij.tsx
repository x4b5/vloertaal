import type { JSX } from 'react';
import { Arrow, Box, Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "dichtbij": close (near you) — Amina holds a box tight against her belly, her arms round it;
  // two short arrows, one behind her back and one at the box's front, point towards each other:
  // keep the box close to the body.
  'w.dichtbij': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={105} rx={30} ry={3.5} />
      <Figure who="amina" x={50} y={104} s={0.92} step={0.3} expr="pleased" near={[[14, -55], [29, -51]]} far={[[0, -57], [14, -59]]}>
        <Box x={3} y={-67} w={28} h={24} depth={7} />
      </Figure>
      {/* Close: towards each other, body and box */}
      <Arrow from={[19, 57]} to={[35, 57]} color={PAL.sky} width={5.4} head={9} />
      <Arrow from={[105, 57]} to={[89, 57]} color={PAL.sky} width={5.4} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
