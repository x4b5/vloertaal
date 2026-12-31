import { palletLeeg } from './echt/loods';
import type { JSX } from 'react';
import { Arrow } from './kitMeer';
import { Box, Ground, Move, PAL, Shade, Shine } from './kit';
import { Forklift } from './gear';
import { kar } from './echt/kamer';
import { Rek } from './echt/magazijn';

/** A thick bent "turn" arrow: up from the floor, then off to the left (mirror it for right). */
function TurnArrow({ mirror = false }: { mirror?: boolean }) {
  const d = 'M74 100V66Q74 48 56 48H38';
  const head = 'M14 48L40 26V70Z';
  const draw = (color: string, dy: number) => (
    <g transform={`translate(0 ${dy})`}>
      <path d={d} fill="none" stroke={color} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
      <path d={head} fill={color} stroke={color} strokeWidth="5" strokeLinejoin="round" />
    </g>
  );
  return (
    <g transform={mirror ? 'translate(120 0) scale(-1 1)' : undefined}>
      <Ground cx={74} cy={106} rx={20} ry={4} />
      {draw(PAL.skyShade, 4)}
      {draw(PAL.sky, 0)}
      <Shine d="M70 92V68Q70 54 58 52" width={3.5} opacity={0.45} />
    </g>
  );
}

export default {
  // "de doos": the box — a big taped cardboard box with a shipping label
  'w.doos': () => (
    <g>
      <Ground cx={62} cy={104} rx={44} ry={5} />
      <Box x={18} y={46} w={64} h={56} depth={20} label />
    </g>
  ),

  // "de pallet": the pallet — a wooden pallet seen from the front and a little from above
  'w.pallet': palletLeeg,

  // "de heftruck": the forklift — a yellow counterbalance forklift with a box on a pallet on its
  // forks; the mast with its chain, the overhead guard with a beacon and the heavy counterweight say
  // "forklift", not "toy truck". On the intro card the forks come down the mast with the load.
  // Once and slowly: a load is lifted once (the owner's sunrise rule; lifting it three times looks odd).
  'w.heftruck': () => (
    <g>
      <Forklift lift rechts />
    </g>
  ),

  // "de kar": the cart — a flat warehouse trolley with a handle, two boxes on it
  // On the intro card the cart rolls in from the right (pushed by its handle) and stops. Once and slowly (it rolls in and stops: it happens once).
  'w.kar': kar,

  // "de stelling": the shelving rack — blue uprights, orange beams, boxes on every level
  'w.stelling': () => (
    <g>
      <Rek />
    </g>
  ),

  // "de scanner": the scanner — a handheld terminal shining its red beam on a barcode label
  'w.scanner': () => (
    <g>
      {/* Barcode label */}
      <rect x="22" y="15" width="76" height="28" rx="4" fill={PAL.paperShade} />
      <rect x="22" y="11" width="76" height="28" rx="4" fill={PAL.white} />
      <path d="M31 17V33M36 17V33M43 17V33M47 17V33M54 17V33M61 17V33M65 17V33M72 17V33M78 17V33M83 17V33M89 17V33" stroke={PAL.ink} strokeWidth="3" />
      <path d="M33.5 17V33M51 17V33M68.5 17V33M86 17V33" stroke={PAL.ink} strokeWidth="1.6" />
      {/* Beam: on the intro card it lights up once the terminal is at the label */}
      <Move kind="show">
        <path d="M53 58L67 58L94 42H26Z" fill={PAL.red} opacity=".28" />
        <path d="M24 25H96" stroke={PAL.red} strokeWidth="3" strokeLinecap="round" />
      </Move>
      {/* Handheld terminal (on the intro card it comes up to the label) */}
      <Move kind="from" dy={13}>
      <Shade color={PAL.yellowShade} opacity={1} at={[90, 86, 12, 40]}>
        <rect x="36" y="52" width="48" height="64" rx="12" fill={PAL.yellow} />
      </Shade>
      <Shade color={PAL.slateDark} opacity={1} at={[86, 86, 10, 34]}>
        <rect x="40" y="56" width="40" height="58" rx="9" fill={PAL.slate} />
      </Shade>
      <rect x="50" y="50" width="20" height="7" rx="3" fill={PAL.red} />
      <rect x="45" y="62" width="30" height="22" rx="3" fill={PAL.ice} />
      <path d="M50 70H66M50 76H62" stroke={PAL.sky} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="54" y="90" width="12" height="7" rx="3.5" fill={PAL.yellow} />
      {[46, 70].map((kx) => (
        <rect key={kx} x={kx - 2} y="90" width="8" height="7" rx="3" fill={PAL.steel} />
      ))}
      {[46, 58, 70].map((kx) => (
        <rect key={kx} x={kx - 2} y="101" width="8" height="6" rx="3" fill={PAL.steel} />
      ))}
      <Shine d="M44 66V96" width={3} opacity={0.35} />
      </Move>
    </g>
  ),

  // "links": left — a big sky-blue arrow that turns to the left
  'w.links': () => (
    <g>
      <TurnArrow />
    </g>
  ),

  // "rechts": right — the same arrow, turning to the right
  'w.rechts': () => (
    <g>
      <TurnArrow mirror />
    </g>
  ),

  // "boven": at the top — a rack with one box on the top shelf, an arrow pointing up
  'w.boven': () => (
    <g>
      <g transform="translate(-10 4) scale(.96)"><Rek dozen={[0]} vol={false} lang={230} /></g>
      <Arrow from={[96, 96]} to={[96, 16]} color={PAL.sky} width={10} head={15} />
    </g>
  ),

  // "beneden": at the bottom — a rack with one box on the bottom shelf, an arrow pointing down
  'w.beneden': () => (
    <g>
      <g transform="translate(-10 4) scale(.96)"><Rek dozen={[2]} vol={false} lang={230} /></g>
      <Arrow from={[96, 16]} to={[96, 100]} color={PAL.sky} width={10} head={15} />
    </g>
  ),

} as Record<string, () => JSX.Element>;
