import type { ReactNode } from 'react';
import { PAL, Shade, Shine, r1 } from '../kit';

/**
 * Shared parts of the pictures of "Voorraad, retouren en de koelcel" (u.stock, 6 December 2026), so the
 * handheld scanner, the screen, the returned kettle, the jerrycan and the hazard diamond are the same
 * drawing in every picture of the unit. The scanner is the yellow handheld terminal of "de scanner"
 * (group4), the screen the monitor of "de computer" (group23); the hazard diamond follows the GHS
 * diamonds of "giftig" and "bijtend" (veilig2): red on white, a black symbol, no text.
 */

/**
 * The yellow handheld terminal of "de scanner": the scan window on top, a screen and a keypad.
 * (x, y) is the top-left corner, `s` its size (48 × 64 at 1); `screen` is drawn on the screen (in the
 * terminal's own units: the screen is x 7–41, y 10–34).
 */
export function Terminal({ x, y, s = 1, screen }: { x: number; y: number; s?: number; screen?: ReactNode }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s})`} strokeLinejoin="round">
      <rect x="14" y="-4" width="20" height="6" rx="1.5" fill={PAL.slate} />
      <rect x="16" y="-4" width="16" height="3" rx="1" fill={PAL.red} />
      <Shade color={PAL.yellowShade} opacity={1} at={[54, 34, 12, 40]}>
        <rect x="0" y="0" width="48" height="64" rx="5" fill={PAL.yellow} />
      </Shade>
      <rect x="4" y="6" width="40" height="54" rx="3" fill={PAL.slate} />
      <rect x="7" y="10" width="34" height="24" rx="1.5" fill={PAL.ice} />
      {screen}
      {[0, 1, 2].map((row) => [0, 1, 2].map((c) => (
        <rect key={`${row}${c}`} x={9 + c * 11} y={38 + row * 7} width="8" height="4.4" rx="1" fill={row === 0 && c === 1 ? PAL.yellow : PAL.steel} />
      )))}
      <Shine d="M3 10V50" color={PAL.yellowShine} width={2.4} opacity={0.8} />
    </g>
  );
}

/**
 * The monitor of "de computer", on its foot: the screen x 16–104, y 18–70; `children` drawn on it.
 */
export function Monitor({ children }: { children?: ReactNode }) {
  return (
    <g strokeLinejoin="round">
      <path d="M52 76H68L72 94H48Z" fill={PAL.steel} />
      <rect x="38" y="92" width="44" height="7" rx="2" fill={PAL.slate} />
      <Shade color={PAL.slateDark} opacity={1} at={[112, 46, 10, 40]}>
        <rect x="10" y="12" width="100" height="66" rx="4" fill={PAL.slate} />
      </Shade>
      <rect x="16" y="18" width="88" height="52" rx="2" fill={PAL.white} />
      {children}
    </g>
  );
}

/**
 * The returned product of the returns lesson: a white electric kettle on its base, seen from the front
 * a little turned. Its foot is at (x, y); `s` its size (about 46 × 52 at 1).
 */
export function Kettle({ x, y, s = 1, light = true }: { x: number; y: number; s?: number; light?: boolean }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s}) translate(-23 -52)`} strokeLinejoin="round" strokeLinecap="round">
      {/* The handle */}
      <path d="M34 12H42Q46 12 46 16V36Q46 40 42 40H38" fill="none" stroke={PAL.slate} strokeWidth="5" />
      {/* The body */}
      <Shade color={PAL.paperShade} opacity={1} at={[40, 30, 6, 26]}>
        <path d="M8 46L12 10Q12 6 16 6H32Q36 6 36 10L38 46Z" fill={PAL.paper} />
      </Shade>
      {/* The spout and the lid */}
      <path d="M12 12L2 8L4 14L11 18Z" fill={PAL.paperShade} />
      <rect x="14" y="3" width="18" height="5" rx="1.5" fill={PAL.slate} />
      {/* The water window and the power light */}
      <rect x="27" y="16" width="5" height="22" rx="1.5" fill={PAL.ice} opacity=".9" />
      <circle cx="20" cy="40" r="2.4" fill={light ? PAL.sky : PAL.steel} />
      {/* The base */}
      <rect x="4" y="45" width="38" height="7" rx="2" fill={PAL.slate} />
      <Shine d="M15 14L13 38" width={2.4} opacity={0.9} />
    </g>
  );
}

/** A blue plastic jerrycan with a black cap, its foot at (x, y), `s` its size (about 40 × 52 at 1); `label` drawn on its front. */
export function Jerrycan({ x, y, s = 1, children }: { x: number; y: number; s?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s}) translate(-20 -52)`} strokeLinejoin="round">
      <rect x="22" y="0" width="10" height="6" rx="1.5" fill={PAL.slateDark} />
      <path d="M2 50V14Q2 6 10 6H30L38 14V50Q38 52 36 52H4Q2 52 2 50Z" fill={PAL.blue} />
      <path d="M30 6L38 14V50Q38 52 36 52H31Z" fill={PAL.blueShade} />
      {/* The handle hole */}
      <rect x="7" y="10" width="14" height="5" rx="2" fill={PAL.blueShade} />
      {children}
      <Shine d="M5 20V44" width={2.4} opacity={0.5} />
    </g>
  );
}

/**
 * A GHS hazard diamond (red border on white, a black symbol, no text) centred on (cx, cy), `r` from the
 * centre to a corner. `kind` 'flame' (it burns) or 'excl' (it is harmful: the exclamation mark).
 */
export function Diamond({ cx, cy, r, kind = 'flame' }: { cx: number; cy: number; r: number; kind?: 'flame' | 'excl' }) {
  const k = r / 20;
  return (
    <g transform={`translate(${r1(cx)} ${r1(cy)}) scale(${r1(k)})`} strokeLinejoin="round">
      <path d="M0 -20L20 0L0 20L-20 0Z" fill={PAL.white} stroke={PAL.red} strokeWidth="3.6" />
      {kind === 'flame' ? (
        <g fill={PAL.ink}>
          <path d="M0 -11Q8 -3 6 4Q5 8 0 8Q-6 8 -7 3Q-8 -3 -2 -7Q-2 -2 0 -1Q2 -5 0 -11Z" />
          <rect x="-8" y="9" width="16" height="2.6" rx="1" />
        </g>
      ) : (
        <g fill={PAL.ink}>
          <path d="M-2.2 -11H2.2L1.4 4H-1.4Z" />
          <circle cx="0" cy="8.4" r="2.2" />
        </g>
      )}
    </g>
  );
}

/** A flat-fronted box on a shelf (front face and a lid strip), top-left (x, y). */
export function ShelfBox({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="1" fill={PAL.card} />
      <rect x={x} y={y} width={w} height="3" rx="1" fill={PAL.cardLight} />
      <rect x={x + w - 4} y={y} width="4" height={h} fill={PAL.cardShade} />
      <rect x={x + w / 2 - 3} y={y} width="6" height={r1(h * 0.34)} fill={PAL.tape} />
    </g>
  );
}

/**
 * The warehouse rack of "de stelling" (group4), in a box from x0 to x1: blue uprights, orange beams on
 * the levels `beams` (y of each beam), two boxes on each.
 */
export function Rack({ x0, x1, beams, top = 12 }: { x0: number; x1: number; beams: number[]; top?: number }) {
  const inner = x1 - x0 - 12;
  return (
    <g>
      {beams.map((by) => (
        <g key={`b${by}`}>
          <ShelfBox x={x0 + 8} y={by - 18} w={inner * 0.5 - 2} h={18} />
          <ShelfBox x={x0 + 8 + inner * 0.5} y={by - 14} w={inner * 0.5 - 4} h={14} />
        </g>
      ))}
      {[x0, x1 - 6].map((ux) => (
        <g key={`u${ux}`}>
          <rect x={ux} y={top} width="6" height={106 - top} rx="1.5" fill={PAL.blue} />
          <rect x={ux + 4} y={top} width="2" height={106 - top} rx="1" fill={PAL.blueShade} />
        </g>
      ))}
      {beams.map((by) => (
        <g key={`o${by}`}>
          <rect x={x0 + 3} y={by} width={x1 - x0 - 6} height="5" rx="1.5" fill={PAL.orange} />
          <rect x={x0 + 3} y={by + 3} width={x1 - x0 - 6} height="2" rx="1" fill={PAL.orangeShade} />
        </g>
      ))}
    </g>
  );
}

/** A clipboard with a list of `rows` lines, each with a tick box; `ticked` of them ticked. Top-left (x, y), `w` × `h`. */
export function Clipboard({ x, y, w, h, rows = 4, ticked = 3 }: { x: number; y: number; w: number; h: number; rows?: number; ticked?: number }) {
  const gap = (h - 18) / rows;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x={x + 2} y={y + 3} width={w} height={h} rx="3" fill={PAL.woodShade} />
      <rect x={x} y={y} width={w} height={h} rx="3" fill={PAL.wood} />
      <rect x={x + 4} y={y + 8} width={w - 8} height={h - 12} rx="1" fill={PAL.white} />
      <rect x={x + w / 2 - 9} y={y - 3} width="18" height="8" rx="2" fill={PAL.steel} />
      {Array.from({ length: rows }, (_, i) => {
        const ry = y + 16 + gap * i + gap / 2 - 3;
        return (
          <g key={i}>
            <rect x={x + 8} y={ry - 3.5} width="7" height="7" rx="1" fill="none" stroke={PAL.slate} strokeWidth="1.6" />
            {i < ticked && <path d={`M${x + 9} ${ry}L${x + 11.5} ${ry + 2.5}L${x + 16} ${ry - 3.5}`} fill="none" stroke={PAL.blue} strokeWidth="2.4" />}
            <path d={`M${x + 19} ${ry}H${x + w - 9 - (i % 2) * 5}`} stroke={PAL.line} strokeWidth="2.4" />
          </g>
        );
      })}
    </g>
  );
}
