import { meterslang } from '../echt/tiende';
import { autoband } from '../echt/allerlei';
import type { JSX } from 'react';
import { Move, PAL, Shade, Shine, r1 } from '../kit';

/** The darker side of the black parts. */
const INK = '#1b232a';

/** The dial: centre and radius, and the needle angle (degrees, 0 = right). */
const DCX = 76;
const DCY = 38;
const DR = 26;
const tick = (a: number, r0: number, r1v: number) => {
  const t = (a * Math.PI) / 180;
  return `M${r1(DCX + Math.cos(t) * r0)} ${r1(DCY + Math.sin(t) * r0)}L${r1(DCX + Math.cos(t) * r1v)} ${r1(DCY + Math.sin(t) * r1v)}`;
};
const TICKS = [150, 180, 210, 240, 270, 300, 330, 360, 390];
const NEEDLE = 300;

export default {
  // "de bandenspanningsmeter": the tyre pressure gauge — a tyre with a brass chuck pressed on its valve,
  // a short black hose, and a small dial gauge with a red needle.
  'w.bandenspanningsmeter': () => {
    const nt = (NEEDLE * Math.PI) / 180;
    return (
      <g strokeLinejoin="round">
        {autoband()}
        {meterslang()}
        <g transform="translate(30 4) scale(.72)">
        {/* The gauge: black rubber ring, white face, ticks, needle */}
        <Shade color={INK} opacity={1} at={[DCX + 22, DCY + 10, 16, 30]}>
          <circle cx={DCX} cy={DCY} r={DR} fill={PAL.slateDark} />
        </Shade>
        <circle cx={DCX} cy={DCY} r={DR - 6} fill={PAL.white} />
        {TICKS.map((a) => (
          <path key={a} d={tick(a, DR - 10, DR - 7)} stroke={PAL.line} strokeWidth="2" strokeLinecap="round" />
        ))}
        {/* On the intro card the needle swings up from the lowest tick to its value */}
        <Move kind="turn" turn={TICKS[0] - NEEDLE} at={[DCX, DCY]}>
          <path d={`M${DCX} ${DCY}L${r1(DCX + Math.cos(nt) * (DR - 9))} ${r1(DCY + Math.sin(nt) * (DR - 9))}`} stroke={PAL.red} strokeWidth="3" strokeLinecap="round" />
        </Move>
        <circle cx={DCX} cy={DCY} r="3.5" fill={PAL.slateDark} />
        <Shine d={`M${DCX - DR + 3} ${DCY - 4}A${DR - 3} ${DR - 3} 0 0 1 ${DCX - 6} ${DCY - DR + 3}`} color={PAL.steel} width={2.6} opacity={0.9} />
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
