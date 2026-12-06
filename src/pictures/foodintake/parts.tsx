import type { ReactNode } from 'react';
import { PAL, Shade, Shine, r1 } from '../kit';

/**
 * Shared parts of the pictures of "Ontvangst, bakken en vlees" (u.foodintake, 6 December 2026), so the
 * refrigerated lorry, the pallet, the paper slip, the knife, the meat, the dough and the date label are
 * the same drawing in every picture of the unit. They follow their neighbours: the knife is the knife of
 * "het mes" (group36), the pallet the pallet of "de pallet" (group4), the lorry the cooled lorry of
 * "de koelketen" (voeding), the meat the steak of "het vlees" (group36).
 */

/** A snowflake centred on (x, y), radius r: three crossing bars (as on "de koelcel" and "de koelketen"). */
export function Flake({ x, y, r, color = PAL.sky, width = 3 }: { x: number; y: number; r: number; color?: string; width?: number }) {
  const d = [0, 60, 120].map((deg) => {
    const a = (deg * Math.PI) / 180;
    const dx = Math.sin(a) * r;
    const dy = Math.cos(a) * r;
    return `M${r1(x - dx)} ${r1(y - dy)}L${r1(x + dx)} ${r1(y + dy)}`;
  });
  return <path d={d.join('')} stroke={color} strokeWidth={width} strokeLinecap="round" />;
}

/**
 * The refrigerated lorry of "de koelketen", larger: a blue cab on the left, a white cooled box with a
 * blue snowflake and the cooling unit on the front top of the box (what tells it from a plain lorry).
 * Drawn in a 120 box with the wheels on y 96; place it with a transform.
 */
export function ReeferTruck({ unit = true }: { unit?: boolean }) {
  return (
    <g strokeLinejoin="round">
      <rect x="10" y="86" width="100" height="7" rx="2" fill={PAL.slateDark} />
      {/* The cab */}
      <Shade color={PAL.blueShade} opacity={1} at={[34, 76, 6, 24]}>
        <path d="M8 90V64Q8 52 18 52H32V90Z" fill={PAL.blue} />
      </Shade>
      <path d="M12 66Q12 57 19 57H28V68H12Z" fill={PAL.ice} />
      <rect x="10" y="80" width="6" height="5" rx="1" fill={PAL.yellow} />
      {/* The cooled box: depth edge, body, shade side, the cooling unit on its front top */}
      {unit && (
        <g>
          <rect x="32" y="20" width="16" height="14" rx="2" fill={PAL.steel} />
          <path d="M35 24H45M35 28H45" stroke={PAL.steelDark} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}
      <Shade color={PAL.paperShade} opacity={1} at={[118, 60, 12, 40]}>
        <rect x="31" y="30" width="80" height="58" rx="3" fill={PAL.paper} />
      </Shade>
      <path d="M31 80H111" stroke={PAL.sky} strokeWidth="4" />
      <Flake x={71} y={55} r={13} color={PAL.sky} width={4} />
      <Shine d="M36 36H60" opacity={0.9} width={2.6} />
      {/* Wheels */}
      {[22, 78, 96].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="96" r="8.5" fill={PAL.tyre} />
          <circle cx={cx} cy="96" r="3.2" fill={PAL.steel} />
        </g>
      ))}
    </g>
  );
}

/**
 * The pallet of "de pallet" (group4) with its front at y0 and x0..x0+84 (its deck recedes 16 to the
 * right and 14 up). Things on it stand on the deck at y0 + 2.
 */
export function Pallet({ x0 = 10, y0 = 80 }: { x0?: number; y0?: number }) {
  const y = (n: number) => y0 + n - 60;
  return (
    <g strokeLinejoin="round">
      <path d={`M${x0 + 84} ${y(60)}L${x0 + 100} ${y(46)}V${y(62)}L${x0 + 84} ${y(76)}Z`} fill={PAL.cardDark} />
      <rect x={x0} y={y(60)} width="84" height="7" rx="1.5" fill={PAL.card} />
      <rect x={x0} y={y(66)} width="84" height="9" fill={PAL.brown} opacity=".85" />
      {[0, 36, 72].map((bx) => (
        <rect key={bx} x={x0 + bx} y={y(65)} width="12" height="11" rx="1.5" fill={PAL.card} />
      ))}
      <rect x={x0} y={y(74)} width="84" height="5" rx="1.5" fill={PAL.card} />
      <path d={`M${x0 + 3} ${y(62)}H${x0 + 81}`} stroke="#f6d3a2" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

/** A sheet of paper with a depth edge (for a slip or a list): top-left (x, y), `w` × `h`, turned `rot` degrees. */
export function Paper({ x, y, w, h, rot = 0, children }: { x: number; y: number; w: number; h: number; rot?: number; children?: ReactNode }) {
  return (
    <g transform={rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : undefined}>
      <rect x={x + 2} y={y + 3} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      {children}
    </g>
  );
}

/** The knife of "het mes" (group36): blade to the left, the blue handle to the right; (x, y) the bolster, `s` its size (106 long at 1). */
export function Knife({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${rot}) scale(${s}) translate(-65 -60)`}>
      <path d="M8 66H64V54L60 52Q30 52 8 66Z" fill={PAL.mist} />
      <path d="M8 66Q30 58 64 58V66Z" fill={PAL.steel} opacity=".55" />
      <Shine d="M24 58Q40 53 56 54" opacity={0.9} width={2.6} />
      <rect x="62" y="50" width="7" height="20" rx="2" fill={PAL.slate} />
      <Shade color={PAL.blueShade} opacity={1} at={[100, 70, 40, 6]}>
        <rect x="68" y="53" width="44" height="14" rx="4" fill={PAL.blue} />
      </Shade>
      <circle cx="80" cy="60" r="2" fill={PAL.paper} />
      <circle cx="98" cy="60" r="2" fill={PAL.paper} />
    </g>
  );
}

/** A piece of red meat with a strip of fat (the steak of "het vlees"), centred on (cx, cy), `s` its size (about 76 × 52 at 1). */
export function Meat({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${r1(cx)} ${r1(cy)}) scale(${s}) translate(-60 -52)`}>
      <path d="M22 52Q20 30 46 26Q74 22 92 34Q104 44 96 60Q88 76 62 78Q32 80 22 52Z" fill={PAL.redLight} />
      <Shade color={PAL.redShade} opacity={1} at={[92, 60, 16, 26]}>
        <path d="M28 52Q28 34 48 31Q72 28 87 38Q96 46 90 58Q82 71 61 72Q36 73 28 52Z" fill={PAL.red} />
      </Shade>
      <path d="M50 36Q56 52 50 68" fill="none" stroke={PAL.paper} strokeWidth="6" strokeLinecap="round" />
      <Shine d="M32 46Q34 38 42 35" opacity={0.5} width={3} />
    </g>
  );
}

/** Dough colours: a warm cream with a light-brown shade. */
export const DOUGH = { base: '#f1dcb4', shade: '#d9b98a', light: '#faf0dc', crust: '#c98a45', crustShade: '#a86d33', crustLight: '#e0aa66' } as const;

/** A ball of dough, its foot at (cx, foot), `w` wide and `h` high, with a fold line on top. */
export function DoughBall({ cx, foot, w, h }: { cx: number; foot: number; w: number; h: number }) {
  const l = cx - w / 2;
  const r = cx + w / 2;
  return (
    <g>
      <Shade color={DOUGH.shade} opacity={0.75} at={[r + w * 0.06, foot, w * 0.34, h * 1.1]}>
        <path d={`M${r1(l + 4)} ${foot}C${r1(l - 4)} ${foot} ${r1(l - 2)} ${r1(foot - h * 0.55)} ${r1(l + w * 0.18)} ${r1(foot - h * 0.82)}C${r1(l + w * 0.32)} ${r1(foot - h * 1.02)} ${r1(r - w * 0.3)} ${r1(foot - h * 1.02)} ${r1(r - w * 0.16)} ${r1(foot - h * 0.8)}C${r1(r + 2)} ${r1(foot - h * 0.55)} ${r1(r + 4)} ${foot} ${r1(r - 4)} ${foot}Z`} fill={DOUGH.base} />
      </Shade>
      <Shine d={`M${r1(l + w * 0.1)} ${r1(foot - h * 0.45)}Q${r1(l + w * 0.16)} ${r1(foot - h * 0.78)} ${r1(cx - w * 0.12)} ${r1(foot - h * 0.9)}`} color={DOUGH.light} width={3.6} opacity={0.9} />
    </g>
  );
}

/** A bread roll seen a little from above, centred on (cx, cy), `r` its half width, with a score across it. */
export function Roll({ cx, cy, r = 9 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + r * 0.2} rx={r} ry={r * 0.72} fill={DOUGH.crustShade} />
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.68} fill={DOUGH.crust} />
      <path d={`M${r1(cx - r * 0.5)} ${r1(cy + r * 0.12)}Q${cx} ${r1(cy - r * 0.34)} ${r1(cx + r * 0.5)} ${r1(cy - r * 0.06)}`} fill="none" stroke={DOUGH.crustLight} strokeWidth={r1(Math.max(1.4, r * 0.2))} strokeLinecap="round" />
    </g>
  );
}

/**
 * A date label (no digits): a white label with a red top band, a small calendar sign with a marked day
 * and a grey line for the date. Top-left (x, y), `w` wide, `h` high; `band` the colour of the top band.
 */
export function DateLabel({ x, y, w = 40, h = 28, band = PAL.red }: { x: number; y: number; w?: number; h?: number; band?: string }) {
  const cs = h * 0.5;
  return (
    <g>
      <rect x={x + 1.4} y={y + 2} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <path d={`M${x} ${y + 2}Q${x} ${y} ${x + 2} ${y}H${x + w - 2}Q${x + w} ${y} ${x + w} ${y + 2}V${r1(y + h * 0.26)}H${x}Z`} fill={band} />
      {/* The calendar sign */}
      <rect x={r1(x + w * 0.1)} y={r1(y + h * 0.38)} width={r1(cs)} height={r1(cs)} rx="1" fill={PAL.mist} />
      <rect x={r1(x + w * 0.1)} y={r1(y + h * 0.38)} width={r1(cs)} height={r1(cs * 0.28)} fill={band} />
      <circle cx={r1(x + w * 0.1 + cs * 0.5)} cy={r1(y + h * 0.38 + cs * 0.64)} r={r1(cs * 0.2)} fill={band} />
      {/* The date: a dark line */}
      <path d={`M${r1(x + w * 0.1 + cs + 4)} ${r1(y + h * 0.5)}H${r1(x + w * 0.9)}M${r1(x + w * 0.1 + cs + 4)} ${r1(y + h * 0.76)}H${r1(x + w * 0.78)}`} stroke={PAL.slate} strokeWidth={r1(Math.max(2, h * 0.1))} strokeLinecap="round" />
    </g>
  );
}
