import type { JSX, ReactNode } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, Shade, Shine } from '../kit';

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

/** A globe (the internet): a sky-blue ball with its meridians and latitude lines. */
function Globe({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g fill="none" stroke={PAL.ice} strokeWidth="2.6" strokeLinecap="round">
      <Shade color={PAL.skyShade} opacity={1} at={[cx + r * 0.9, cy + r * 0.3, r * 0.55, r * 1.2]}>
        <circle cx={cx} cy={cy} r={r} fill={PAL.sky} stroke="none" />
      </Shade>
      <ellipse cx={cx} cy={cy} rx={r * 0.45} ry={r - 1} />
      <path d={`M${cx} ${cy - r + 1}V${cy + r - 1}M${cx - r + 1} ${cy}H${cx + r - 1}`} />
      <path d={`M${cx - r * 0.82} ${cy - r * 0.5}Q${cx} ${cy - r * 0.62} ${cx + r * 0.82} ${cy - r * 0.5}M${cx - r * 0.82} ${cy + r * 0.5}Q${cx} ${cy + r * 0.38} ${cx + r * 0.82} ${cy + r * 0.5}`} />
      <Shine d={`M${cx - r * 0.72} ${cy - r * 0.3}Q${cx - r * 0.6} ${cy - r * 0.72} ${cx - r * 0.22} ${cy - r * 0.84}`} width={3} opacity={0.55} />
    </g>
  );
}

export default {
  // "online zetten": to post online — the phone of "het bericht" with a photo on its screen, and a
  // curved arrow from the phone up to the globe (the internet). A pair with "wissen": the same phone,
  // but there the arrow goes down into the bin and the screen is empty.
  'w.onlinezetten': () => (
    <g strokeLinejoin="round">
      <Phone x={10} y={26} w={46} h={80}>
        <Photo x={17} y={46} w={32} h={30} />
      </Phone>
      <Globe cx={85} cy={36} r={23} />
      <CurveArrow from={[44, 74]} to={[86, 64]} bend={-24} color={PAL.sky} width={7} head={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
