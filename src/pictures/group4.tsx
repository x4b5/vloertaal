import { Langs } from './film';
import { pose } from './gang';
import { Doet, type Stand } from './doet';
import { plukTomaat, tomatenkrat } from './echt/fabriek';
import { palletLeeg } from './echt/loods';
import type { JSX } from 'react';
import { fingerPath } from './handMeer';
import { Arrow } from './kitMeer';
import { Box, Ground, Move, PAL, SKIN, Shade, Shine, r1 } from './kit';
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

/** "tillen": `[moment, how low the box still is against the body, the body]`. He takes hold, the legs push first, then the back comes up; the weight of the box comes after. */
const TILT: [number, number, Partial<Stand>][] = [
  [0, 17, { x: 38, y: 88, lean: 46 }],
  [0.14, 17, { x: 37.6, y: 89, lean: 49, tilt: 5 }],
  [0.24, 17, { x: 38, y: 88, lean: 47, tilt: 4 }],
  [0.54, 11, { x: 41, y: 76, lean: 37, tilt: 0 }],
  [0.78, 2.6, { x: 44.6, y: 68.6, lean: 11, tilt: -3 }],
  [0.9, -0.6, { x: 44, y: 70.8, lean: 17.4, tilt: 1 }],
];
const inHanden = (laag: number): Pick<Stand, 'nearArm' | 'farArm'> => {
  const u = laag / 17;
  return { nearArm: [[12 + 5 * u, -15 + 11 * u], [22.9, -6.5 + laag]], farArm: [[18 + 6 * u, -16 + 12 * u], [28, -7 + laag]] };
};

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

  // "tillen": to lift — the safe way (the owner's request, 5 November 2026; redrawn in style B on
  // 2 December 2026): a worker in a blue shirt and a hi-vis vest, seen from the side, squats with the
  // knees bent and the back straight, the box close to the body, and lifts it with the legs: the up
  // arrow. On the intro card the arrow goes up beside him, once and slowly (it happens once).
  'w.tillen': () => (
    <g>
      <Ground cx={56} cy={106} rx={34} ry={3.6} />
      {/* Bram, the knees bent and the back straight, the box close to his body in both hands */}
      <Doet ms={3000} momenten={TILT.map(([t, laag, p]) => [t, { ...p, ...inHanden(laag) }])}
        who="bram" x={44} y={70} s={1} lean={16} expr="neutral" gaze={[1, 0]} thighFront
        near={[[19, 9], [10, 31]]} far={[[17, 8], [3, 31]]}
        nearArm={[[12, -15], [22.9, -6.5]]} farArm={[[18, -16], [28, -7]]}
      >
        {(t) => (
          <g transform={`translate(0 ${r1(pose(t, ...[...TILT, [1, 0] as const].map(([m, laag]) => [m, { laag }] as [number, { laag: number }])).laag)})`}>
            <rect x="14.4" y="-31" width="28" height="26" rx="1" fill={PAL.card} />
            <rect x="35.4" y="-31" width="7" height="26" fill={PAL.cardShade} />
            <rect x="23.4" y="-31" width="6" height="9" fill={PAL.tape} />
          </g>
        )}
      </Doet>
      {/* Up: lift with the legs */}
      <Move kind="from" dy={22} once>
        <Arrow from={[104, 74]} to={[104, 36]} color={PAL.sky} width={6.4} head={10} />
      </Move>
    </g>
  ),

  // "pakken": to take — a hand grabs one tomato and takes it out of a full crate
  // On the intro card: the hand lifts the tomato up out of the crate.
  // Once and slowly (one tomato is taken: it happens once).
  'w.pakken': () => (
    <g>
      {tomatenkrat()}
      {/* The tomato being taken, lifted out of the crate */}
      <Langs ms={2800} weg={[[0, 0, 30], [0.5, 0, 30]]}><g transform="translate(56 52) scale(0.88) translate(-56 -53)">{plukTomaat()}</g></Langs>
      <Langs ms={2800} weg={[[0, 0, -16], [0.42, 0, 30], [0.5, 0, 30]]}>
      <g transform="translate(56 52) scale(0.88) translate(-52 -58)">
      {/* Arm and hand coming in from the top right, fingers wrapped over the tomato. The kit has no
          pose for a hand round a ball from above, so it is drawn here with the kit's fingers
          (fingerPath: tapered, round tips) and the kit's sleeve shape (hands of 5 December 2026) */}
      <g transform="rotate(32 52 58)">
        <path d="M38.4 14L36 -16H68L65.6 14Z" fill={PAL.blue} />
        <path d="M60 14L60.6 -16H68L65.6 14Z" fill={PAL.blueShade} />
        <path d="M40.6 12V20H63.4V12Z" fill={SKIN.amina[1]} />
        <rect x={37.6} y={8} width={28.8} height={9} rx="3" fill={PAL.blueShade} />
        <Shade color={SKIN.amina[1]} opacity={1} at={[74, 40, 9, 30]}>
          <g fill={SKIN.amina[0]}>
            {/* The back of the hand */}
            <path d="M40.6 17H63.6Q67 17 67.4 20.4L68.4 37.6Q68 41.6 64 41.6H40Q36 41.6 35.8 37.6L37.2 20.4Q37.6 17 40.6 17Z" />
            {/* Thumb round the left side */}
            <path d={fingerPath(38.4, 27, 5, 9.6, 7.2)} transform="rotate(200 38.4 27)" />
            {/* Four curled fingers over the front of the tomato */}
            {([[41.8, 21, 7.8], [49.8, 24, 8.2], [57.8, 23, 8], [65.2, 18, 7.2]] as const).map(([fx, len, w]) => (
              <path key={fx} d={fingerPath(fx, 36, 36 - len, w, w - 1.4)} transform={`rotate(180 ${fx} 36)`} />
            ))}
          </g>
        </Shade>
        <path d="M45.8 40V54M53.8 40V56M61.6 40V52" stroke={SKIN.amina[1]} strokeWidth="1.4" strokeLinecap="round" />
        <path className="pic-fine" d="M42 30Q52 34 62 30" fill="none" stroke={SKIN.amina[1]} strokeWidth="1.3" strokeLinecap="round" opacity=".8" />
      </g>
      </g>
      </Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
