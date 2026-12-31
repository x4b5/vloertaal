import { Photo } from '../gedeeld';
import { Telefoon } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, Shade, Shine } from '../kit';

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
      <Telefoon x={10} y={26} w={46} h={80}>
        <Photo x={17} y={46} w={32} h={30} />
      </Telefoon>
      <Globe cx={85} cy={36} r={23} />
      <CurveArrow from={[44, 74]} to={[86, 64]} bend={-24} color={PAL.sky} width={7} head={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
