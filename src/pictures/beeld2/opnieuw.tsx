import { Telefoon } from '../echt/vast';
import type { JSX } from 'react';
import { PAL, r1 } from '../kit';

/** The green call button with a white handset, centred on (cx, cy) (group11). */
function CallButton({ cx, cy, r = 11, color = PAL.ok }: { cx: number; cy: number; r?: number; color?: string }) {
  const s = r / 11;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={color} />
      <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(-45)`}>
        <path d="M-6 -3Q0 3 6 -3" fill="none" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" />
        <rect x="-9" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(30 -6 -3)" />
        <rect x="3.6" y="-6" width="5.4" height="6" rx="2" fill={PAL.white} transform="rotate(-30 6 -3)" />
      </g>
    </g>
  );
}

/** The round "again" arrow of "overdoen" (beeld2/overdoen.tsx): most of a circle, clockwise. */
function Again({ cx, cy, r, width = 4.4 }: { cx: number; cy: number; r: number; width?: number }) {
  const pt = (deg: number): [number, number] => [r1(cx + r * Math.cos((deg * Math.PI) / 180)), r1(cy + r * Math.sin((deg * Math.PI) / 180))];
  const [ax, ay] = pt(-70);
  const [bx, by] = pt(200);
  const h = width * 1.9;
  const t = ((200 + 90) * Math.PI) / 180;
  const n = (200 * Math.PI) / 180;
  const tip: [number, number] = [r1(bx + Math.cos(t) * h * 1.1), r1(by + Math.sin(t) * h * 1.1)];
  const l: [number, number] = [r1(bx + Math.cos(n) * h * 0.85), r1(by + Math.sin(n) * h * 0.85)];
  const q: [number, number] = [r1(bx - Math.cos(n) * h * 0.85), r1(by - Math.sin(n) * h * 0.85)];
  return (
    <g>
      <path d={`M${ax} ${ay}A${r} ${r} 0 1 1 ${bx} ${by}`} fill="none" stroke={PAL.sky} strokeWidth={width} strokeLinecap="round" />
      <path d={`M${tip.join(' ')}L${l.join(' ')}L${q.join(' ')}Z`} fill={PAL.sky} stroke={PAL.sky} strokeWidth="2" strokeLinejoin="round" />
    </g>
  );
}

export default {
  // "opnieuw": again, one more time — the phone of "terugbellen": behind it, faded, the first try
  // (the same phone, its call button grey); in front the phone again, the green call button inside
  // the round "again" arrow of "overdoen": one more time. A memory picture ('hook').
  'w.opnieuw': () => (
    <g>
      <g opacity=".35">
        <Telefoon x={10} y={14} w={40} h={74}>
          <CallButton cx={30} cy={52} r={11} color={PAL.steel} />
        </Telefoon>
      </g>
      <Telefoon x={46} y={22} w={56} h={88}>
        <CallButton cx={74} cy={66} r={13} />
        <Again cx={74} cy={66} r={22} width={5.5} />
      </Telefoon>
    </g>
  ),
} as Record<string, () => JSX.Element>;
