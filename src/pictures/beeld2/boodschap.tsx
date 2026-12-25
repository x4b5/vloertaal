import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

/** The heights of the sound bars: one spoken message, loud and soft in turn. */
const BARS = [6, 12, 18, 10, 16, 20, 9, 14, 7];

export default {
  // "de boodschap": the message (what you say on someone's voicemail) — Amina speaks; her speech
  // bubble holds the voicemail sign of this lesson (two rings joined by a line, as on the phone of
  // "beluisteren") and the sound bars of what she says. A memory picture ('hook'): de piep is the
  // phone with one short tone, beluisteren is Bram with the phone at his ear.
  'w.boodschap': () => (
    <g strokeLinecap="round">
      <Bust who="amina" x={38} y={136} scale={0.86} expr="neutral" talk bold />
      <Bubble x={46} y={8} w={64} h={44} naar={[52.9, 84, 68.3]}>
        {/* The voicemail sign */}
        <circle cx="56" cy="21" r="5" fill="none" stroke={PAL.sky} strokeWidth="3.4" />
        <circle cx="69" cy="21" r="5" fill="none" stroke={PAL.sky} strokeWidth="3.4" />
        <path d="M56 26H69" stroke={PAL.sky} strokeWidth="3.4" />
        {/* What she says */}
        {BARS.map((h, i) => (
          <path key={i} d={`M${55.5 + i * 6.4} ${38 - h / 2}V${38 + h / 2}`} stroke={PAL.blue} strokeWidth="3.6" />
        ))}
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
