import { Blad, Voorkant } from '../zitten';
import { useId } from 'react';
export { Munt as Coin, Telefoon as Phone } from '../echt/vast';
import { Huis, WIT } from '../echt/huis';
import type { ReactNode } from 'react';
import { HangArms } from '../bustBody';
import { OmaKop } from '../echt/gezicht';
import { PAL, SKIN, Shade, limb, r1, type Pt } from '../kit';

/**
 * Small building blocks shared by the pictures of the eight daily-life units (23 December 2026,
 * docs/dagelijks-leven.md): a house, a phone, a letter, a sheet of paper, a coin.
 */

/** A house seen from the front, standing on y, x its middle, w wide: a tiled roof, a door and a window. */
export function House({ x, y, w = 56, wall, wallShade, roof, door = PAL.green, lit = false, children }: {
  x: number; y: number; w?: number; wall?: string; wallShade?: string; roof?: string; door?: string; lit?: boolean; children?: ReactNode;
}) {
  return (
    <Huis x={x} y={y} s={w / 53} muur={wall === PAL.paper ? WIT : wall && wallShade ? [wall, wallShade] : undefined} dak={roof ? [roof, '#11171b'] : undefined} deur={door} lit={lit}>
      {children}
    </Huis>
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

/** A heart, its dip at (x, y), w wide. */
export function Heart({ x, y, w, color = PAL.red }: { x: number; y: number; w: number; color?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${r1(w) / 20})`} d="M0 18C-4 14 -10 10 -10 3.6C-10 -1.6 -3.6 -3.4 0 1.4C3.6 -3.4 10 -1.6 10 3.6C10 10 4 14 0 18Z" fill={color} />;
}

/** A jagged red mark where something hurts. */
export function Hurt({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  const id = `hurt${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g>
      <radialGradient id={id}><stop stopColor={PAL.red} stopOpacity=".95" /><stop offset=".4" stopColor={PAL.red} stopOpacity=".72" /><stop offset="1" stopColor={PAL.red} stopOpacity="0" /></radialGradient>
      <ellipse cx={x} cy={y} rx={r1(r * 1.35)} ry={r1(r * 1.15)} fill={`url(#${id})`} />
    </g>
  );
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
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-60 -134)`} strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(-7.8 0) scale(1.13 1)">
        <path d="M26 134L27 112Q28 101 37.4 97.4L51 93.4H69L82.6 97.4Q92 101 93 112L94 134Z" fill={PAL.purple} />
        <g transform="translate(4.8 0) scale(.92 1)"><HangArms who="stranger" trui={[PAL.purple, PAL.purpleShade]} id="oma" left right slank /></g>
      </g>
      <path d="M50 94L60 116L70 94Z" fill={PAL.paper} />
      <path d="M60 116V134" stroke={PAL.purpleShade} strokeWidth="1.8" />
      <circle cx="56" cy="123" r="1.8" fill={PAL.yellowLight} />
      <OmaKop />
    </g>
  );
}

/** A table edge to sit behind. */
export function Desk({ y = 92, color = PAL.wood, shade = PAL.woodShade }: { y?: number; color?: string; shade?: string }) {
  return (
    <g>
      <Voorkant x0={12} x1={108} y={y + 7} floor={126} />
      <Blad x0={8} x1={112} y={y + 1} top={color === PAL.wood ? undefined : color} edge={color === PAL.wood ? undefined : shade} />
    </g>
  );
}

