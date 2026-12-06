import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "gebruikt": used (someone has used it) — a returned trainer that has clearly been worn: creases
  // across the toe, mud on the sole and splashed up its side, a worn heel.
  'w.gebruikt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={100} rx={52} ry={4} />
      {/* The upper */}
      <path d="M10 84Q8 62 14 50Q18 44 26 46L40 50Q48 52 54 60Q60 66 76 68Q100 70 108 80Q112 88 106 92H12Z" fill={PAL.white} />
      <path d="M10 84Q8 62 14 50Q18 44 26 46L40 50Q48 52 54 60Q60 66 76 68Q100 70 108 80Q112 88 106 92H12Z" fill="none" stroke={PAL.paperShade} strokeWidth="2" />
      <path d="M14 50Q20 44 30 48L28 58Q20 56 16 60Z" fill={PAL.sky} />
      <path d="M34 72Q52 62 66 74Q78 84 92 76" fill="none" stroke={PAL.sky} strokeWidth="5" />
      {/* Laces */}
      <path d="M44 56L52 52M50 62L58 58M56 66L64 62" stroke={PAL.slate} strokeWidth="2.6" />
      {/* Creases across the toe */}
      <path d="M78 72Q82 76 80 80M86 72Q90 76 88 80" fill="none" stroke={PAL.line} strokeWidth="1.8" />
      {/* The sole, muddy */}
      <path d="M8 86H108Q112 88 110 94Q108 98 102 98H14Q8 98 8 92Z" fill={PAL.mist} />
      <path d="M8 90Q20 86 30 92Q42 86 54 94Q66 88 80 94Q92 88 110 92V94Q108 98 102 98H14Q8 98 8 92Z" fill={PAL.brown} />
      {/* Mud splashed up its side */}
      <g fill={PAL.brown}>
        <circle cx="22" cy="80" r="2.6" /><circle cx="30" cy="84" r="1.8" /><circle cx="62" cy="84" r="2.4" /><circle cx="94" cy="84" r="2" /><circle cx="44" cy="80" r="1.6" />
      </g>
      <Shine d="M16 62Q16 54 20 51" width={2.4} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
