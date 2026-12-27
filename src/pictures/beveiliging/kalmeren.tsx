import { Reikt } from '../reikt';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';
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
      <Bust who="amina" x={98} y={122} scale={0.6} emotion="rest" flip bold />
      {/* Bram's flat hand, palm down, going down: easy now */}
      <Reikt ms={3000} momenten={[[0, { zwenk: -26 }], [0.3, { zwenk: 2 }], [0.6, { zwenk: -22 }]]} who="bram" x={24} y={122} scale={0.66} expr="neutral" talk bold reach={[{ side: 'r', pose: 'open', x: 62, y: 97, rotate: 6, scale: 0.46, elbow: [57, 118] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
