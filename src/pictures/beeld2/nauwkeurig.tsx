import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN, Shade, Shine } from '../kit';

/** A strip of measuring tape from x0 to x1 (top at y), short and long marks (as "de rolmaat"). */
function Tape({ x0, x1, y, h, step }: { x0: number; x1: number; y: number; h: number; step: number }) {
  const marks: string[] = [];
  for (let x = x0 + step, i = 0; x < x1 - 2; x += step, i += 1) marks.push(`M${x} ${y}V${y + (i % 2 ? h * 0.4 : h * 0.7)}`);
  return (
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={h} fill={PAL.yellowShine} />
      <rect x={x0} y={y + h - 2.4} width={x1 - x0} height="2.4" fill={PAL.yellowLight} />
      <path d={marks.join('')} stroke={PAL.ink} strokeWidth="2" />
    </g>
  );
}

export default {
  // "nauwkeurig": careful and exact — a tape measure laid on a plank; a hand puts a fine pencil line
  // on the plank exactly in line with one mark of the tape, not a little beside it. A memory picture
  // ('hook').
  'w.nauwkeurig': () => (
    <g strokeLinecap="round">
      <Ground cx={60} cy={104} rx={54} ry={4} />
      {/* The plank */}
      <rect x="6" y="70" width="108" height="32" rx="1.6" fill={PAL.wood} />
      <rect x="6" y="94" width="108" height="8" rx="1.6" fill={PAL.woodShade} />
      <path d="M40 82Q60 79 80 83T112 81" fill="none" stroke={PAL.woodShade} strokeWidth="1.4" />
      {/* The tape measure: the yellow case at the left, the tape along the plank */}
      <Tape x0={34} x1={114} y={58} h={16} step={10} />
      <Shade color={PAL.yellowShade} opacity={1} at={[44, 62, 9, 34]}>
        <rect x="6" y="44" width="34" height="34" rx="7" fill={PAL.yellow} />
      </Shade>
      <circle cx="23" cy="61" r="9" fill={PAL.yellowShade} />
      <circle cx="23" cy="61" r="3.8" fill={PAL.slate} />
      <Shine d="M12 52Q14 48 20 47.6" color={PAL.yellowShine} width={3} opacity={0.85} />
      {/* The pencil line on the plank, exactly under one long mark of the tape */}
      <path d="M84 76V90" stroke={PAL.ink} strokeWidth="2.4" />
      {/* The pencil, its tip at the end of the line, held from the top right */}
      <g transform="translate(84 76) rotate(-66)">
        <path d="M0 0L9 -4V4Z" fill={PAL.cardLight} />
        <path d="M0 0L3 -1.4V1.4Z" fill={PAL.ink} />
        <rect x={9} y={-4} width={44} height={8} rx="1.5" fill={PAL.red} />
        <rect x={9} y={1} width={44} height={3} fill={PAL.redShade} />
      </g>
      <Hand pose="pinch" x={114} y={22} rotate={-146} scale={0.72} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={30} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
