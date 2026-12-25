import { WritingHand } from '../handwerk';
import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { Bubble, PAL, SKIN } from '../kit';
import { Bust } from '../bust';

export default {
  // "het intakegesprek": the intake interview (the first talk at the agency) — Amina of the agency
  // (left) and Bram (right) face each other across the desk; she asks (a speech bubble), and on the
  // desk between them lies the form she fills in, with a pen.
  'w.intakegesprek': () => (
    <g strokeLinejoin="round">
      <Bust who="amina" x={30} y={96} scale={0.67} expr="pleased" talk bold />
      <g transform="translate(9 0) scale(0.85)">
        <Bubble x={42} y={6} w={40} h={22} naar={[39.4, 65.1, 53.6]}>
          <Dots cx={62} cy={17} gap={10} r={3.4} />
        </Bubble>
      </g>
      {/* Bram fills in the form: his arm from the shoulder, the elbow on the desk */}
      <Bust who="bram" bare trui={[PAL.blue, PAL.blueShade]} x={90} y={96} scale={0.67} emotion="serious" gaze={[0.6, 1]} look="l" bold reach={[{ side: 'r', x: 90, y: 90.2, rotate: -70, scale: 0.5, elbow: [110, 85], keep: true, under: (
        <>
          <rect x="0" y="82" width="120" height="17" fill={PAL.card} />
          <rect x="0" y="98" width="120" height="7" rx="1" fill={PAL.cardShade} />
          <path d="M40 84H76L80 96H34Z" fill={PAL.woodShade} opacity=".4" transform="translate(1 1.6)" />
          <path d="M40 84H76L80 96H34Z" fill={PAL.white} />
          <path d="M46 87.6H58M44 91H66M43 94H58" stroke={PAL.line} strokeWidth="1.6" strokeLinecap="round" />
        </>
      ), ownHand: <WritingHand x={61} y={92.6} scale={0.46} rotate={-12} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={13} /> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
