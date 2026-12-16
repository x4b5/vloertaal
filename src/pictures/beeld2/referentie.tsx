import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { Bubble, Box, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de referentie": the reference (someone who can tell about your work) — Henk, Jada's old boss,
  // on the phone (the drawing of "bellen"), pleased; his bubble shows Jada and a box of her work:
  // he tells about her work.
  'w.referentie': () => (
    <g>
      <g transform="translate(30 21.8) scale(0.8)">
        <Bust who="henk" x={50} y={124} scale={0.8} expr="pleased" talk reach={[{ side: 'r', pose: 'hold', x: 81, y: 92, rotate: 2, scale: 0.72, mirror: true, elbow: [94, 121], hold: (
          <g transform="rotate(4 76 60)">
            <rect x="68" y="38" width="17" height="38" rx="3" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2.4" />
            <rect x="70.6" y="42" width="11.8" height="28" rx="1.4" fill={PAL.skyShade} />
          </g>
        ) }]} />
      </g>
      <Bubble x={10} y={8} w={60} h={42} tail="right">
        <g transform="translate(-1 -2) scale(0.5)">
          <CastHead who="jada" expr="pleased" bold />
        </g>
        <Box x={41} y={26} w={20} h={18} depth={7} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
