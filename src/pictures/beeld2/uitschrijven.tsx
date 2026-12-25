import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL, Shade } from '../kit';

/** A small person icon (head and shoulders, flat), as on the forms of group10; (x, y) = bottom middle. */
function PersonIcon({ x, y, s = 1, color = PAL.navy }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <circle cx="0" cy="-22" r="9" />
      <path d="M-16 0C-16 -8 -9 -12 0 -12C9 -12 16 -8 16 0Z" />
    </g>
  );
}

/** One row of the list: a person and a line for the name; (x, y) = top left, 40 x 16. */
function Row({ x, y, color = PAL.navy }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <PersonIcon x={x + 8} y={y + 15} s={0.46} color={color} />
      <path d={`M${x + 19} ${y + 8}h20`} stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "uitschrijven": to deregister — a list of names (a person and a line on each row); one row slides
  // out of the list to the right (the arrow), and a dashed gap stays where it was: your name is off
  // the list. A memory picture ('hook').
  'w.uitschrijven': () => (
    <g>
      {/* The list */}
      <rect x="12" y="16" width="56" height="92" rx="3" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[72, 60, 12, 92]}>
        <rect x="12" y="12" width="56" height="92" rx="3" fill={PAL.paper} />
      </Shade>
      <Row x={18} y={20} />
      <Row x={18} y={62} />
      <Row x={18} y={84} />
      {/* The gap where the row was */}
      <rect x="17" y="40" width="46" height="19" rx="2" fill="none" stroke={PAL.line} strokeWidth="2.6" strokeDasharray="5 4" />
      {/* The row that goes out */}
      <g transform="rotate(4 86 52)">
        <rect x="60" y="43" width="50" height="22" rx="2" fill={PAL.skyShade} />
        <rect x="60" y="40" width="50" height="22" rx="2" fill={PAL.ice} />
        <Row x={64} y={43} />
      </g>
      <Arrow from={[72, 80]} to={[108, 80]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
