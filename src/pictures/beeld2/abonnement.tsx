import type { JSX, ReactNode } from 'react';
import { PAL, r1 } from '../kit';
import { Coin } from './lening';

const SCREEN = '#e3f5ff';

/** The smartphone of "het bericht" (group11, as beeld2/update.tsx); the screen is x+4..x+w-4, y+7..y+h-7. */
function Phone({ x, y, w = 44, h = 80, children }: { x: number; y: number; w?: number; h?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx="8" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      <rect x={x} y={y} width={w} height={h} rx="8" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx="8" fill={PAL.slateDark} />
      <rect x={x} y={y} width={w} height={h} rx="8" fill={PAL.slate} />
      <rect x={x + 4} y={y + 7} width={w - 8} height={h - 14} rx="4" fill={SCREEN} />
      <rect x={x + w / 2 - 5} y={y + 2.4} width="10" height="2.4" rx="1.2" fill={PAL.slateDark} />
      {children}
    </g>
  );
}

/** A round "again and again" arrow: an arc of `sweep` degrees round (cx, cy), clockwise from `start`, with a head. */
function RepeatArrow({ cx, cy, r, start = -60, sweep = 290, color = PAL.sky, width = 6, head = 10 }: {
  cx: number; cy: number; r: number; start?: number; sweep?: number; color?: string; width?: number; head?: number;
}) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const at = (d: number) => [cx + Math.cos(rad(d)) * r, cy + Math.sin(rad(d)) * r];
  const end = start + sweep;
  const [x0, y0] = at(start);
  const shaftEnd = end - (head * 0.7 * 180) / (Math.PI * r);
  const [x1, y1] = at(shaftEnd);
  const [tx, ty] = at(end);
  // The head: its point at the arc's end, along the tangent (clockwise), its base across the arc
  const ux = -Math.sin(rad(end));
  const uy = Math.cos(rad(end));
  const bx = tx - ux * head;
  const by = ty - uy * head;
  const half = head * 0.85;
  return (
    <g>
      <path d={`M${r1(x0)} ${r1(y0)}A${r} ${r} 0 ${sweep > 180 ? 1 : 0} 1 ${r1(x1)} ${r1(y1)}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={`${r1(tx + ux * 2)} ${r1(ty + uy * 2)} ${r1(bx - uy * half)} ${r1(by + ux * half)} ${r1(bx + uy * half)} ${r1(by - ux * half)}`} fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

export default {
  // "het abonnement": the subscription — the phone of "het bericht", and beside it a coin inside a round
  // arrow that goes round and round: you pay for it again and again, every month. A memory picture
  // ('hook'); "per maand" is two month sheets with a coin, "de update" the round arrows on the screen.
  'w.abonnement': () => (
    <g strokeLinecap="round">
      <Phone x={12} y={18} w={44} h={82}>
        <rect x={20} y={32} width={28} height={20} rx="3" fill={PAL.sky} />
        <path d="M31 37V47L39 42Z" fill={PAL.white} strokeLinejoin="round" stroke={PAL.white} strokeWidth="2" />
        <path d="M21 62H46M21 70H40M21 78H44" stroke={PAL.mist} strokeWidth="3.4" />
      </Phone>
      <RepeatArrow cx={84} cy={58} r={25} />
      <Coin cx={84} cy={58} r={15} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
