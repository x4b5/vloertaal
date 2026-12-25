import type { JSX } from 'react';
import { Pose } from '../poses';
import { Ground } from '../kit';

export default {
  // "de lichaamstaal": body language — Bram from head to toe (the other words of the lesson are
  // close-ups of a face or of hands), his mouth closed; a speech bubble beside his chest has its
  // tail on his body, not at his mouth: the body itself is talking. A memory picture ('hook').
  'w.lichaamstaal': () => (
    <g>
      <Ground cx={34} cy={106} rx={24} ry={3.6} />
      <Ground cx={88} cy={106} rx={22} ry={3.6} />
      {/* The body talks: Bram open, his hands wide; Amina closed, her arms folded, half turned away */}
      <Pose who="bram" x={34} y={66} s={0.94} expr="joy" near={[[4, 21], [5, 40.500]]} far={[[-4, 21], [-6, 40.500]]} open nearArm={[[18, -15], [27, -27]]} farArm={[[-18, -15], [-27, -27]]} />
      <Pose who="amina" x={88} y={67} s={0.92} emotion="serious" gaze={[1, 0]} near={[[4, 21], [7, 40.500]]} far={[[-3, 21], [-4, 40.500]]} nearArm={[[13.400, -13], [-6, -16]]} farArm={[[-13.400, -13], [7, -12]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
