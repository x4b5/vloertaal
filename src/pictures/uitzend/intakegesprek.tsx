import { Leunmouw } from '../samen';
import { WritingHand } from '../handwerk';
import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { PAL, SKIN } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "het intakegesprek": the intake interview (the first talk at the agency) — Amina of the agency
  // (left) and Bram (right) face each other across the desk; she asks (a speech bubble), and on the
  // desk between them lies the form she fills in, with a pen.
  'w.intakegesprek': () => (
    <g strokeLinejoin="round">
      <Bust who="amina" x={30} y={96} scale={0.67} expr="pleased" talk bold />
      <g transform="translate(9 0) scale(0.85)">
        <Bubble x={42} y={6} w={40} h={22} naar={[39.4, 65.1, 53.6]} zak={26}>
          <Dots cx={62} cy={17} gap={10} r={3.4} />
        </Bubble>
      </g>
      {/* Bram fills in the form: his arm from the shoulder, the elbow on the desk */}
      <Bust who="bram" bare trui={[PAL.blue, PAL.blueShade]} x={90} y={96} scale={0.67} emotion="serious" gaze={[0.6, 1]} look="l" bold />
      <rect x="0" y="82" width="120" height="17" fill={PAL.card} />
      <rect x="0" y="98" width="120" height="7" rx="1" fill={PAL.cardShade} />
      <path d="M40 84H76L80 96H34Z" fill={PAL.woodShade} opacity=".4" transform="translate(1 1.6)" />
      <path d="M40 84H76L80 96H34Z" fill={PAL.white} />
      <path d="M46 87.6H58M44 91H66M43 94H58" stroke={PAL.line} strokeWidth="1.6" strokeLinecap="round" />
      <Leunmouw c={[PAL.blue, PAL.blueShade]} d="M97 76.4C106 76 113.6 81.4 114.8 88C115.4 93.8 110.4 96.8 104 96.4C98 96 92 95.4 88 94.8L87.6 84.6C91.6 85 96 85.2 99.4 84.2Z" plooi="M99.4 84.2Q103.6 84.4 107 82.2M101 87Q106 87.8 109.6 85" />
      <WritingHand x={61} y={92.6} scale={0.46} rotate={-12} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
