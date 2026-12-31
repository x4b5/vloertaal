import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Sparkle, PAL } from '../kit';
import { Bust } from '../bust';

/** The test paper of "het examen" (group11), held up: three questions, each with a ticked box. */
function ExamSheet() {
  return (
    <g transform="rotate(7 84 56)">
      <rect x="64" y="26" width="42" height="56" rx="3" fill={PAL.paperShade} transform="translate(2 3)" />
      <rect x="64" y="26" width="42" height="56" rx="3" fill={PAL.white} />
      {[36, 50, 64].map((y) => (
        <g key={y}>
          <rect x="69" y={y - 4} width="8" height="8" rx="1.6" fill="none" stroke={PAL.ok} strokeWidth="2" />
          <path d={`M70.6 ${y}L72.8 ${y + 2.4}L77.6 ${y - 4}`} fill="none" stroke={PAL.ok} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M82 ${y}H101`} stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

export default {
  // "slagen": to pass (an exam) — Amina of "het examen" holds up her test paper, overjoyed; a big
  // green tick on it: she passed. A memory picture ('hook'): het examen and het certificaat are
  // words of the same lesson.
  'w.slagen': () => (
    <g>
      <Sparkle x={18} y={26} r={7} />
      <Sparkle x={30} y={12} r={4.4} />
      <Bust who="amina" x={42} y={126} scale={0.72} expr="joy" squint bold reach={[{ side: 'r', pose: 'vel', x: 81, y: 96, rotate: 8, scale: 0.58, elbow: [94, 124], keep: true, hold: <ExamSheet /> }]} />
      <Tick x={100} y={28} r={16} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
