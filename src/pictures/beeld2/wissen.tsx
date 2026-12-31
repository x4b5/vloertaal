import { Photo } from '../gedeeld';
import { Telefoon } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, Shade } from '../kit';
import { Langs } from '../film';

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
      <Telefoon x={10} y={26} w={46} h={80}>
        <rect x={17} y={46} width={32} height={30} rx="2" fill="none" stroke={PAL.line} strokeWidth="2.4" strokeDasharray="5 4" />
      </Telefoon>
      {/* Off the phone, along the arrow, into the bin */}
      <Langs ms={2800} at={[85, 66]} weg={[[0, -52, -5, -10], [0.18, -52, -5, -10], [0.46, -26, -36, 0], [0.62, -8, -34, 6], [0.84, 0, 0]]}><Photo x={72} y={54} w={26} h={24} rot={10} /></Langs>
      <Bin x={66} y={72} w={36} h={34} />
      <CurveArrow from={[36, 42]} to={[79, 53]} bend={22} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
