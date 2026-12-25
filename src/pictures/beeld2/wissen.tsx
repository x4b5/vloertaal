import type { JSX, ReactNode } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, Shade } from '../kit';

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

/** The landscape photo of "de foto" (sun, hills) in a white print; (x, y) = top left. */
function Photo({ x, y, w, h, rot = 0 }: { x: number; y: number; w: number; h: number; rot?: number }) {
  const b = 3;
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x + 1.5} y={y + 2.5} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <rect x={x + b} y={y + b} width={w - 2 * b} height={h - 2 * b} rx="1" fill={PAL.ice} />
      <circle cx={x + w * 0.68} cy={y + h * 0.32} r={h * 0.13} fill={PAL.yellow} />
      <path d={`M${x + b} ${y + h * 0.72}Q${x + w * 0.3} ${y + h * 0.42} ${x + w * 0.55} ${y + h * 0.66}Q${x + w * 0.75} ${y + h * 0.52} ${x + w - b} ${y + h * 0.64}V${y + h - b}H${x + b}Z`} fill={PAL.green} />
    </g>
  );
}

/** A grey waste bin (the delete sign of a phone): a tapered body with grooves, and its lid lifted open. */
function Bin({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const inset = w * 0.08;
  const body = `M${x} ${y}H${x + w}L${x + w - inset} ${y + h - 2}Q${x + w - inset} ${y + h} ${x + w - inset - 2} ${y + h}H${x + inset + 2}Q${x + inset} ${y + h} ${x + inset} ${y + h - 2}Z`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Shade color={PAL.steelDark} opacity={1} at={[x + w * 1.02, y + h * 0.5, w * 0.3, h]}>
        <path d={body} fill={PAL.steel} />
      </Shade>
      <path d={`M${x + w * 0.3} ${y + 6}V${y + h - 6}M${x + w * 0.5} ${y + 6}V${y + h - 6}M${x + w * 0.7} ${y + 6}V${y + h - 6}`} stroke={PAL.steelDark} strokeWidth="3" />
      {/* The lid, lifted on its right side */}
      <g transform={`rotate(62 ${x + w + 1} ${y - 2})`}>
        <rect x={x + w * 0.34} y={y - 11} width={w * 0.32} height="6" rx="1.5" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
        <rect x={x - 3} y={y - 7} width={w + 6} height="6" rx="1.5" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
        <rect x={x + w * 0.34} y={y - 9} width={w * 0.32} height="4" fill={PAL.slate} />
      </g>
    </g>
  );
}

export default {
  // "wissen": to delete — the phone and the photo of "online zetten"; here the photo has left the screen
  // (a dashed outline where it was) and drops into the bin (the delete sign of a phone), along the
  // arrow. The pair differs only in where the arrow goes: up to the globe, or down into the bin.
  'w.wissen': () => (
    <g strokeLinejoin="round">
      <Phone x={10} y={26} w={46} h={80}>
        <rect x={17} y={46} width={32} height={30} rx="2" fill="none" stroke={PAL.line} strokeWidth="2.4" strokeDasharray="5 4" />
      </Phone>
      <Photo x={72} y={54} w={26} h={24} rot={10} />
      <Bin x={66} y={72} w={36} h={34} />
      <CurveArrow from={[36, 42]} to={[79, 53]} bend={22} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
