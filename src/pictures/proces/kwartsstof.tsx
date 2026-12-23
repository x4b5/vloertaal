import type { JSX } from 'react';
import { ExclaimMark, Ground, Move, PAL } from '../kit';
import { Bust } from '../bust';

/** The dust: small grey dots rising from the heap and drifting to his face. */
const DOTS: [number, number, number][] = [
  [26, 70, 2.6], [35, 66, 2.2], [22, 60, 2], [31, 56, 2.8], [41, 59, 2.4], [37, 48, 2.2], [47, 51, 2.6],
  [29, 44, 1.8], [45, 40, 2], [55, 45, 2.4], [53, 57, 2], [61, 51, 2.2], [63, 62, 2], [57, 67, 2.2],
  [44, 67, 1.8], [52, 34, 1.6], [67, 72, 1.8], [62, 77, 2], [70, 81, 1.6],
];

export default {
  // "het kwartsstof": the quartz dust — a heap of light sand at the bottom left; a cloud of fine grey dust
  // rises from it and drifts to the face of Bram (the kit's Bust), who wears no mask; a red exclamation
  // mark: it is dangerous to breathe. On the intro card the dust keeps drifting from the heap to his
  // face (three rounds).
  'w.kwartsstof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={28} cy={105} rx={22} ry={3.4} />
      {/* The heap of sand */}
      <path d="M6 104Q11 84 27 80Q41 82 50 104Z" fill={PAL.card} />
      <path d="M33 81Q44 86 50 104H38Q40 90 33 81Z" fill={PAL.cardShade} />
      <circle cx="18" cy="96" r="1.6" fill={PAL.cardDark} />
      <circle cx="28" cy="90" r="1.6" fill={PAL.cardDark} />
      <circle cx="36" cy="98" r="1.6" fill={PAL.cardDark} />
      <Bust who="bram" x={79.5} y={124.5} scale={0.75} emotion="sick" bold />
      {/* The dust drifting to his face */}
      <Move kind="from" dx={-20} dy={22}>
        {/* The haze of the fine dust, and its grains */}
        <path d="M22 76Q13 66 21 56Q21 44 33 42Q40 31 52 37Q63 34 66 45Q76 51 74 62Q81 71 75 80Q70 87 63 83Q55 89 48 80Q38 86 31 79Q26 82 22 76Z" fill={PAL.mist} opacity=".6" />
        {DOTS.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={PAL.steel} />
        ))}
      </Move>
      <g transform="translate(6 -10)">
        <ExclaimMark x={101} y={30} size={26} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
