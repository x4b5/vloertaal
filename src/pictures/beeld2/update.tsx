import type { JSX, ReactNode } from 'react';
import { PAL, Shine, r1 } from '../kit';

const SCREEN = '#e3f5ff';

/**
 * The smartphone of "het bericht" (group11); the screen is x+4..x+w-4, y+7..y+h-7. Its slate body has
 * a rim one step lighter (steelDark), so it reads on the dark card.
 */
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

/** The app of "de app" (group11): an orange tile with a white dot and its depth edge; (x, y) = top left. */
function AppTile({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g>
      <rect x={x} y={y + 3} width={s} height={s} rx="6" fill={PAL.orangeShade} />
      <rect x={x} y={y} width={s} height={s} rx="6" fill={PAL.orange} />
      <circle cx={x + s / 2} cy={y + s / 2} r={s * 0.2} fill={PAL.white} opacity=".85" />
      <Shine d={`M${x + 4} ${y + s * 0.4}Q${x + 4} ${y + 4} ${x + s * 0.4} ${y + 4}`} width={2.6} opacity={0.55} />
    </g>
  );
}

/** The progress bar under the app: a grey track, filled for `part`. */
function Progress({ x, y, w, part }: { x: number; y: number; w: number; part: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="7" rx="2" fill={PAL.mist} />
      <rect x={x} y={y} width={w * part} height="7" rx="2" fill={PAL.sky} />
    </g>
  );
}

/** Two curved arrows round (cx, cy): the sign of "update" (a new version comes over the old one). */
function RoundArrows({ cx, cy, r, color, width = 6, head = 9 }: { cx: number; cy: number; r: number; color: string; width?: number; head?: number }) {
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => [cx + Math.cos((a * Math.PI) / 180) * r, cy + Math.sin((a * Math.PI) / 180) * r];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    // The head at the end, pointing along the circle (clockwise).
    const t = ((a1 + 90) * Math.PI) / 180;
    const ux = Math.cos(t);
    const uy = Math.sin(t);
    const tip = [x1 + ux * head * 0.9, y1 + uy * head * 0.9];
    const l = [x1 - uy * head * 0.8, y1 + ux * head * 0.8];
    const rr = [x1 + uy * head * 0.8, y1 - ux * head * 0.8];
    return (
      <g key={a0}>
        <path d={`M${r1(x0)} ${r1(y0)}A${r} ${r} 0 0 1 ${r1(x1)} ${r1(y1)}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
        <polygon points={[tip, l, rr].map(([a, b]) => `${r1(a)},${r1(b)}`).join(' ')} fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />
      </g>
    );
  };
  return <g>{arc(-150, -20)}{arc(30, 160)}</g>;
}

export default {
  // "de update": the update (a new version of an app) — the phone with the orange app tile on its
  // screen, two green arrows going round it (the update sign: the app is renewed) and the bar under it
  // half full. A pair with "installeren": the same phone; there the tile is not there yet (dashed)
  // and an arrow comes down into it.
  'w.update': () => (
    <g strokeLinejoin="round">
      <Phone x={28} y={10} w={64} h={98}>
        <AppTile x={47} y={46} s={26} />
        <RoundArrows cx={60} cy={60} r={22} color={PAL.ok} />
        <Progress x={40} y={89} w={40} part={0.6} />
      </Phone>
    </g>
  ),
} as Record<string, () => JSX.Element>;
