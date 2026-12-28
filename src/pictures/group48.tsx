import { brandplek } from './echt/zesentwintigste';
import { afzuigkap, werkbank } from './echt/werktuig';
import { bout } from './echt/metaal';
import { schuifmaat } from './echt/werkplaats';
import { passenVoor } from './echt/werkplaats';
import { passenStuk } from './echt/werkplaats';
import { passenBlok } from './echt/werkplaats';
import { meetlintHoog } from './echt/werkplaats';
import { staalblok } from './echt/werkplaats';
import { Rook } from './echt/rook';
import { afkoelen } from './echt/leiding';
import type { JSX } from 'react';
import { Arrow, CurveArrow, Tick } from './kitMeer';
import { Motion, Ground, Hand, Move, PAL, SKIN, Shade, Shine, r1, type Pt } from './kit';
import { Film } from './film';

/**
 * Word pictures, group 48 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The sector lessons of 14 November 2026: Techniek (u.tech: l.drawing, l.weld).
 *
 *  - "De tekening en de maat" (l.drawing): the drawing is a light-blue SHEET (the outline of a
 *    part, thin grey dimension lines); the measure is a solid steel part with ONE bold blue
 *    dimension line over it (the line is the subject, no sheet); the caliper is a steel tool with
 *    two jaws round a small blue disc; to fit is a yellow block going down into the slot of a grey
 *    one, with a tick; the bolt is one steel thing lying slanted: a six-sided head, thread, a
 *    blunt end. "de millimeter" has no picture.
 *  - "Lassen en heet werk" (l.weld): to weld is a red torch on the seam of two plates
 *    and a blue-white star of light (the spark of "de vonk" is yellow and has no plates); the
 *    welding helmet is a navy shield with a small dark-green window (not the yellow hard hat); the
 *    smoke is grey clouds growing upwards from a glowing lump (the vapour of "de damp" is green
 *    lines over a bucket); the extraction is a yellow hose with a hood over a workbench, an arrow
 *    going in; to cool down is a bar that goes from glowing to grey, heat waves that fade and a
 *    blue arrow down; the burn is an open hand with a red patch on the palm.
 */

/** A dimension line: a straight line with an arrow head at both ends. */
function Dim({ from, to, color, width, head }: { from: Pt; to: Pt; color: string; width: number; head: number }) {
  const ang = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const ux = Math.cos(ang);
  const uy = Math.sin(ang);
  const half = head * 0.62;
  const tip = (p: Pt, s: number) => {
    const bx = p[0] - s * ux * head;
    const by = p[1] - s * uy * head;
    return `${r1(p[0])},${r1(p[1])} ${r1(bx - uy * half)},${r1(by + ux * half)} ${r1(bx + uy * half)},${r1(by - ux * half)}`;
  };
  const k = head * 0.8;
  return (
    <g>
      <path d={`M${r1(from[0] + ux * k)} ${r1(from[1] + uy * k)}L${r1(to[0] - ux * k)} ${r1(to[1] - uy * k)}`} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={tip(to, 1)} fill={color} stroke={color} strokeWidth={width * 0.4} strokeLinejoin="round" />
      <polygon points={tip(from, -1)} fill={color} stroke={color} strokeWidth={width * 0.4} strokeLinejoin="round" />
    </g>
  );
}

export default {
  // "de tekening": the technical drawing — a light-blue sheet with the outline of a part and thin
  // grey dimension lines with arrow ends above it and beside it (no digits).
  'w.tekening': () => (
    <g>
      <rect x="14" y="18" width="92" height="88" rx="5" fill={PAL.ice} />
      <rect x="14" y="14" width="92" height="88" rx="5" fill="#e3f5ff" />
      <path d="M28 46H64V64H49V88H28Z" fill={PAL.white} stroke={PAL.navy} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="38.5" cy="56" r="4" fill={PAL.navy} />
      <path d="M28 40V26M64 40V26M70 46H88M55 88H88" stroke={PAL.steel} strokeWidth="1.8" strokeLinecap="round" />
      <Dim from={[28, 31]} to={[64, 31]} color={PAL.steel} width={2.2} head={7} />
      <Dim from={[83, 46]} to={[83, 88]} color={PAL.steel} width={2.2} head={7} />
      <path d="M76 24H98M84 31H98" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),

  // "de maat": the measure — a steel tape measure laid along a steel part: the yellow case at the left,
  // the tape with its marks running to the part's far end, where a red line marks the measure; the blue
  // dimension line above gives the whole length.
  'w.maat': () => (
    <g>
      {staalblok()}
      {meetlintHoog()}
      <Dim from={[32, 34]} to={[111, 50]} color={PAL.sky} width={6} head={12} />
    </g>
  ),

  // "de schuifmaat": the caliper — a steel beam with marks, a fixed jaw and a sliding dark-blue jaw;
  // a small blue disc sits between the jaws.
  'w.schuifmaat': () => (
    <g>
      {schuifmaat()}
    </g>
  ),

  // "passen": to fit — a yellow block goes down into the slot of a grey block: the same width;
  // an arrow down and a tick. On the intro card the block goes down into the slot, then the tick.
  // Once and slowly (it fits in: it happens once).
  'w.passen': () => (
    <g>
      {passenBlok()}
      <Move kind="from" dy={-26} once>
        {passenStuk()}
      </Move>
      {passenVoor()}
      <Arrow from={[60, 6]} to={[60, 26]} color={PAL.sky} width={7} head={11} />
      <Move kind="show">
        <Tick x={99} y={24} r={14} />
      </Move>
    </g>
  ),

  // "de bout": the bolt — a steel bolt lying slanted: a six-sided head, a smooth neck, thread and
  // a blunt end (not a point).
  'w.bout': bout,

  // "de laskap": the welding helmet — a dark-blue shield for the whole face, with a small dark
  // green window to look through and a knob at each side. The navy rim for the dark card
  // (docs/tekenstijl.md, 5 December 2026).
  'w.laskap': () => (
    <g>
      <Ground cx={60} cy={107} rx={28} ry={4} />
      <circle cx="25" cy="50" r="7" fill={PAL.yellowShade} />
      <circle cx="95" cy="50" r="7" fill={PAL.yellowShade} />
      <path d="M60 12C82 12 94 26 94 46V76L80 106H40L26 76V46C26 26 38 12 60 12Z" fill="none" stroke={PAL.navyRim} strokeWidth="2.6" strokeLinejoin="round" />
      <Shade color={PAL.navyShade} opacity={1} at={[98, 62, 24, 60]}>
        <path d="M60 12C82 12 94 26 94 46V76L80 106H40L26 76V46C26 26 38 12 60 12Z" fill={PAL.navy} />
      </Shade>
      <rect x="35" y="42" width="50" height="30" rx="5" fill={PAL.mist} />
      <rect x="40" y="47" width="40" height="20" rx="2.5" fill={PAL.okShade} />
      <path d="M46 62L56 52" stroke={PAL.leaf} strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <path d="M48 84H72M52 93H68" stroke={PAL.navyShade} strokeWidth="3" strokeLinecap="round" />
      <Shine d="M35 34Q39 22 52 19" width={4} opacity={0.4} />
    </g>
  ),

  // "de rook": the smoke — grey clouds that rise from a glowing lump and grow bigger on the way up.
  // Moves: the clouds rise from the lump: it dissolves as it rises, then comes again (the owner, 30 November 2026). The lump is drawn after
  // the smoke, so it hides the clouds at the start; the still picture is the same.
  'w.rook': () => (
    <g>
      <Ground cx={60} cy={106} rx={24} ry={3.5} />
      <Move kind="rise" dy={14}>
        <Rook x={60} y={102} h={98} recht />
      </Move>
      <ellipse cx="60" cy="101" rx="17" ry="6" fill={PAL.slateDark} />
      <ellipse cx="56" cy="99" rx="8" ry="3" fill={PAL.orange} />
    </g>
  ),

  // "de afzuiging": the extraction — a yellow hose with a hood above a workbench; the smoke of
  // the work goes up into the hood, an arrow shows the way in.
  'w.afzuiging': () => (
    <g>
      {afzuigkap()}
      {/* The smoke of the work: on the intro card it rises out of the work up to the hood (it is
          drawn first, so the bench and the work hide it at the start) */}
      <Film ms={4200} draw={(t) => (
        <>
          {[0, 0.5].map((f) => {
            const q = (((t - 1) * 3 + f + 0.5) % 1 + 1) % 1;
            return (t < 1 || f === 0) && <g key={f} opacity={t >= 1 ? 1 : r1(Math.min(1, q * 4, (1 - q) * 4) * 10) / 10} transform={`translate(0 ${r1(t >= 1 ? 0 : 16 - 32 * q)})`}><Rook x={71} y={92} h={38} recht /></g>;
          })}
        </>
      )} />
      {werkbank()}
      <CurveArrow from={[26, 90]} to={[50, 66]} bend={-9} color={PAL.sky} width={7} head={12} />
    </g>
  ),

  // "afkoelen": to cool down — a hot mug with the last thin wisps of steam, and beside it a thermometer
  // whose column has gone down from the red top to the blue bottom, a blue arrow down beside it.
  'w.afkoelen': afkoelen,

  // "de brandwond": the burn, a wound from heat — an open hand with a red patch on the palm and
  // short red lines next to it (it hurts). No blood, no blister.
  'w.brandwond': () => (
    <g>
      <Hand pose="open" x={52} y={100} scale={1.6} skin={SKIN.henk} sleeve={[PAL.blue, PAL.blueShade]} />
      {/* Smaller and paler: a burn you recognise, not a raw wound (28 December 2026) */}
      <g transform="translate(53 72) scale(.78) translate(-53 -72)" opacity=".8">{brandplek()}</g>
      <Motion x={53} y={76} dir={-25} spread={56} n={3} len={10} gap={30} color={PAL.red} width={4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
