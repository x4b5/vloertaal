import type { JSX } from 'react';
import { Arrow, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "kalmeren": to calm down — Amina, calm again with her eyes closed; in front of her the guard's two
  // hands, palms down, go slowly down ("easy, easy"); above her a red jagged line, an arrow and a flat
  // blue line: from angry to calm.
  // On the intro card the two hands go down: three rounds (the calming gesture is made again and again).
  'w.kalmeren': () => (
    <g strokeLinejoin="round">
      {/* From angry to calm: a red jagged line, an arrow, a flat blue line */}
      <path d="M12 22L18 14L24 28L30 14L36 28L40 22" fill="none" stroke={PAL.red} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <Arrow from={[48, 21]} to={[68, 21]} color={PAL.line} width={4.4} head={9} />
      <path d="M78 21H108" fill="none" stroke={PAL.sky} strokeWidth="4" strokeLinecap="round" />
      <Bust who="amina" x={94} y={122} scale={0.66} emotion="rest" flip bold />
      {/* Bram's flat hand, palm down, going down: easy now */}
      <Bust who="bram" x={28} y={122} scale={0.68} expr="neutral" talk bold reach={[{ side: 'r', pose: 'side', x: 58, y: 103, rotate: 84, scale: 0.5, elbow: [51, 119], move: { kind: 'slow', turn: -14 } }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
