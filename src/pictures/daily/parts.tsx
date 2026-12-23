import type { ReactNode } from 'react';
import { PAL, SKIN, Shade, limb, r1, type Pt } from '../kit';

/**
 * Small building blocks shared by the pictures of the eight daily-life units (23 December 2026,
 * docs/dagelijks-leven.md): a house, a phone, a letter, a sheet of paper, a coin.
 */

/** A house seen from the front, standing on y, x its middle, w wide: a tiled roof, a door and a window. */
export function House({ x, y, w = 56, wall = PAL.clayLight, wallShade = PAL.clay, roof = PAL.slate, door = PAL.green, lit = false, children }: {
  x: number; y: number; w?: number; wall?: string; wallShade?: string; roof?: string; door?: string; lit?: boolean; children?: ReactNode;
}) {
  const k = w / 56;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(k * 100) / 100})`} strokeLinejoin="round">
      <rect x="10" y="-66" width="8" height="16" fill={PAL.clayShade} />
      <rect x="-24" y="-40" width="48" height="40" fill={wall} />
      <path d="M14 -40H24V0H14Z" fill={wallShade} />
      <path d="M-30 -38L0 -64L30 -38Z" fill={roof} stroke={PAL.steelDark} strokeWidth="1.6" />
      <rect x="-19" y="-26" width="13" height="26" rx="1" fill={door} />
      <circle cx="-8.6" cy="-13" r="1.5" fill={PAL.yellowLight} />
      <rect x="0" y="-30" width="17" height="15" rx="1" fill={PAL.white} />
      <rect x="2" y="-28" width="13" height="11" fill={lit ? PAL.yellowLight : PAL.ice} />
      <path d="M8.5 -28V-17" stroke={PAL.white} strokeWidth="1.8" />
      {children}
    </g>
  );
}

/** A phone, upright, its screen showing `children` (in card units). */
export function Phone({ x, y, w = 44, h = 80, screen = '#e3f5ff', children }: { x: number; y: number; w?: number; h?: number; screen?: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" />
      <rect x={x + 3.6} y={y + 7} width={w - 7.2} height={h - 14} rx="2" fill={screen} />
      <path d={`M${x + w / 2 - 4} ${y + 3.6}H${x + w / 2 + 4}`} stroke={PAL.steel} strokeWidth="1.6" strokeLinecap="round" />
      {children}
    </g>
  );
}

/** A closed envelope. */
export function Envelope({ x, y, w = 40, h = 27, fill = PAL.white, shade = PAL.paperShade }: { x: number; y: number; w?: number; h?: number; fill?: string; shade?: string }) {
  return (
    <g strokeLinejoin="round">
      <rect x={x} y={y + 2.4} width={w} height={h} rx="2" fill={PAL.steel} opacity=".55" />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={fill} />
      <path d={`M${x} ${y + h}L${x + w * 0.4} ${y + h * 0.46}H${x + w * 0.6}L${x + w} ${y + h}Z`} fill={shade} />
      <path d={`M${x + 1} ${y + 1.4}L${x + w / 2} ${y + h * 0.6}L${x + w - 1} ${y + 1.4}`} fill="none" stroke={PAL.line} strokeWidth="1.8" />
    </g>
  );
}

/** A sheet of paper with a depth edge; `lines` grey text lines from `top` down. */
export function Sheet({ x, y, w, h, lines = 0, top = 10, children }: { x: number; y: number; w: number; h: number; lines?: number; top?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y + 2.6} width={w} height={h} rx="2" fill={PAL.steel} opacity=".5" />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.6" />
      <path d={`M${x + w - 5} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + h - 2}A2 2 0 0 1 ${x + w - 2} ${y + h}H${x + w - 5}Z`} fill={PAL.paperShade} />
      {lines > 0 && <path d={Array.from({ length: lines }, (_, i) => `M${x + 7} ${y + top + i * 8}H${x + w - (i % 3 === 2 ? 18 : 10)}`).join('')} stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />}
      {children}
    </g>
  );
}

/** A euro coin: a brass rim, a silver heart and the euro sign. */
export function Coin({ x, y, r = 10 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y + r * 0.14} r={r} fill={PAL.yellowDark} />
      <circle cx={x} cy={y} r={r} fill={PAL.yellow} />
      <circle cx={x} cy={y} r={r * 0.72} fill={PAL.yellowLight} />
      <path d={`M${r1(x + r * 0.36)} ${r1(y - r * 0.36)}A${r1(r * 0.46)} ${r1(r * 0.46)} 0 1 0 ${r1(x + r * 0.36)} ${r1(y + r * 0.36)}M${r1(x - r * 0.52)} ${r1(y - r * 0.1)}H${r1(x + r * 0.18)}M${r1(x - r * 0.52)} ${r1(y + r * 0.14)}H${r1(x + r * 0.12)}`} fill="none" stroke={PAL.yellowDark} strokeWidth={r1(r * 0.17)} strokeLinecap="round" />
    </g>
  );
}

/** A heart, its dip at (x, y), w wide. */
export function Heart({ x, y, w, color = PAL.red }: { x: number; y: number; w: number; color?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${r1(w) / 20})`} d="M0 18C-4 14 -10 10 -10 3.6C-10 -1.6 -3.6 -3.4 0 1.4C3.6 -3.4 10 -1.6 10 3.6C10 10 4 14 0 18Z" fill={color} />;
}

/** A jagged red mark where something hurts. */
export function Hurt({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  const n = 8;
  const p = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const q = i % 2 ? r * 0.55 : r;
    return `${r1(x + Math.cos(a) * q)} ${r1(y + Math.sin(a) * q)}`;
  });
  return <path d={`M${p.join('L')}Z`} fill={PAL.red} opacity=".9" />;
}

/** The green hospital-style cross in a white disc. */
export function CareCross({ x, y, r = 10, color = PAL.red }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={PAL.white} />
      <path d={`M${x} ${y - r * 0.58}V${y + r * 0.58}M${x - r * 0.58} ${y}H${x + r * 0.58}`} stroke={color} strokeWidth={r * 0.42} />
    </g>
  );
}

/** A key: the bow at (x, y), the bit away from it along `rot` degrees (0 = right). */
export function Key({ x, y, s = 1, rot = 0, color = PAL.brass }: { x: number; y: number; s?: number; rot?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" stroke={color} strokeLinecap="round">
      <circle cx="0" cy="0" r="6" strokeWidth="4.4" />
      <path d="M7 0H28M20 1V7M27 1V8" strokeWidth="4.4" />
    </g>
  );
}

/** A bare forearm lying across the card, from p to q, the hand's side open for more detail. */
export function Forearm({ from, to, skin = SKIN.amina, sleeve }: { from: Pt; to: Pt; skin?: [string, string]; sleeve?: [string, string] }) {
  return (
    <g>
      <Shade color={skin[1]} opacity={0.8} at={[60, 92, 60, 12]}>
        <path d={limb(from, to, 27, 19)} fill={skin[0]} />
      </Shade>
      {sleeve && <path d={limb([from[0] - 12, from[1]], [from[0] + 12, from[1] + (to[1] - from[1]) * 0.12], 34, 32)} fill={sleeve[0]} />}
    </g>
  );
}

/** An older woman, head and shoulders (no cast member is that old): grey hair in a bun, glasses, a cardigan. */
export function Grandma({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const [sk, sh] = SKIN.henk;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-60 -134)`} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="60" cy="20" r="11" fill="#9aa2a9" />
      <path d="M18 134L20 114Q22 103 34 99.6L51 93.6H69L86 99.6Q98 103 100 114L102 134Z" fill={PAL.purple} />
      <path d="M69 93.6L86 99.6Q98 103 100 114L102 134H88Q88 112 76 97Z" fill={PAL.purpleShade} />
      <path d="M50 94L60 116L70 94Z" fill={PAL.paper} />
      <path d="M60 116V134" stroke={PAL.purpleShade} strokeWidth="1.8" />
      <circle cx="56" cy="123" r="1.8" fill={PAL.yellowLight} />
      <path d="M51 74H69V95Q60 103 51 95Z" fill={sk} />
      <path d="M51 80Q60 90 69 80V88Q60 94 51 88Z" fill={sh} />
      <path d="M38 58C36 34 48 26 60 26S84 34 82 58L80 66H40Z" fill="#b9c0c6" />
      <path d="M42.6 55C42.6 40 50.4 33 60 33S77.4 40 77.4 55L76.6 65C75.6 75 68 84 60 84S44.4 75 43.4 65Z" fill={sk} />
      <path d="M70 36C75 40 77.4 47 77.4 55L76.6 65C75.8 73 71 79.4 65.6 82.6Q71 72 71.4 60Z" fill={sh} opacity=".6" />
      <path d="M41.6 57C41 41 50 31 60 31S79 41 78.4 57C76 47 70 42 60 40.6C50 42 44 47 41.6 57Z" fill="#b9c0c6" />
      <path d="M48 36Q54 31.6 61 32" fill="none" stroke="#d6dbdf" strokeWidth="1.6" />
      <g fill="none" stroke={PAL.purpleShade} strokeWidth="1.8">
        <circle cx="52" cy="59.6" r="6.6" />
        <circle cx="68" cy="59.6" r="6.6" />
        <path d="M58.6 59H61.4" />
      </g>
      <path d="M49.4 60.4Q52 57.6 54.6 60.4M65.4 60.4Q68 57.6 70.6 60.4" fill="none" stroke={PAL.ink} strokeWidth="2" />
      <path d="M60.6 62L62 69Q60.6 70.4 58.6 70" fill="none" stroke={sh} strokeWidth="1.5" />
      <path d="M46 68Q47.6 71 47 74M74 68Q72.4 71 73 74" fill="none" stroke={sh} strokeWidth="1.3" />
      <path d="M53.4 74.4Q60 80 66.6 74.4" fill="none" stroke="#9a5a48" strokeWidth="2" />
      <circle cx="42.4" cy="67" r="1.8" fill={PAL.yellowLight} />
      <circle cx="77.6" cy="67" r="1.8" fill={PAL.yellowLight} />
    </g>
  );
}

/** A table edge to sit behind. */
export function Desk({ y = 92, color = PAL.wood, shade = PAL.woodShade }: { y?: number; color?: string; shade?: string }) {
  return (
    <g>
      <rect x="8" y={y} width="104" height="8" rx="2" fill={color} />
      <rect x="12" y={y + 8} width="96" height={r1(110 - y - 8)} fill={shade} />
    </g>
  );
}

