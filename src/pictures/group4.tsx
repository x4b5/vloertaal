import type { JSX } from 'react';
import { Arrow, Box, Ground, Move, PAL, SKIN, Shade, Shine, fingerPath, limb, r1, type Pt } from './kit';
import { Forklift } from './gear';

/** Word pictures, group 4 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

/*
 * "tillen" in style B: a worker seen from the side, facing right, in the safe lifting pose. The
 * torso is a straight slab leaning 20 degrees forward from the hip; `T(t, s)` is a point `t` units
 * up the spine from the hip and `s` units to the front of the body.
 */
const LIFT_HIP: Pt = [45, 70];
const LIFT_LEAN = (20 * Math.PI) / 180;
const LIFT_TORSO = 29;
const T = (t: number, s: number): Pt => [
  LIFT_HIP[0] + Math.sin(LIFT_LEAN) * t + Math.cos(LIFT_LEAN) * s,
  LIFT_HIP[1] - Math.cos(LIFT_LEAN) * t + Math.sin(LIFT_LEAN) * s,
];
const pt = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`;
/** The torso between t0 and t1 up the spine, from s0 (back) to s1 (front, a little narrower at the top). */
function Slab({ t0, t1, fill, s0 = -5.5, s1 = 6.5 }: { t0: number; t1: number; fill: string; s0?: number; s1?: number }) {
  const f = (t: number) => s1 - 0.5 * (t / LIFT_TORSO);
  const d = `M${[T(t0, s0), T(t1, s0), T(t1, f(t1)), T(t0, f(t0))].map(pt).join('L')}Z`;
  return <path d={d} fill={fill} stroke={fill} strokeWidth="1.6" strokeLinejoin="round" />;
}

/** A flat cardboard box seen from the front (for on a shelf): front, shade side, tape. */
function FlatBox({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.card} />
      <rect x={x + w * 0.72} y={y} width={w * 0.28} height={h} rx="2" fill={PAL.cardShade} />
      <rect x={x + w / 2 - 3} y={y} width="6" height={h * 0.4} fill="#f6dcae" />
      <path d={`M${x + 2.5} ${y + 2}H${x + w * 0.68}`} stroke="#f6d3a2" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/**
 * A warehouse shelving rack seen from the front: blue uprights, orange beams at three levels.
 * `boxes` lists which levels (0 = top, 2 = bottom) carry boxes.
 */
function Rack({ x0 = 16, x1 = 104, boxes = [0, 1, 2], full = true }: { x0?: number; x1?: number; boxes?: number[]; full?: boolean }) {
  const beams = [38, 70, 102];
  const inner = x1 - x0 - 16;
  return (
    <g>
      <Ground cx={(x0 + x1) / 2} cy={105} rx={(x1 - x0) / 2 + 6} ry={4} />
      {/* Boxes sit on the beams */}
      {beams.map((by, level) =>
        boxes.includes(level) ? (
          full ? (
            <g key={level}>
              <FlatBox x={x0 + 11} y={by - 22} w={inner * 0.5 - 4} h={22} />
              <FlatBox x={x0 + 11 + inner * 0.5 + 1} y={by - (level === 1 ? 16 : 20)} w={inner * 0.5 - 6} h={level === 1 ? 16 : 20} />
            </g>
          ) : (
            <FlatBox key={level} x={(x0 + x1) / 2 - 17} y={by - 24} w={34} h={24} />
          )
        ) : null,
      )}
      {/* Uprights */}
      {[x0, x1 - 8].map((ux) => (
        <g key={ux}>
          <rect x={ux} y="12" width="8" height="94" rx="2.5" fill={PAL.blue} />
          <rect x={ux + 5} y="12" width="3" height="94" rx="1.5" fill={PAL.blueShade} />
          <path d={`M${ux + 3} 18V100`} stroke={PAL.blueShade} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 5" />
        </g>
      ))}
      {/* Beams */}
      {beams.map((by) => (
        <g key={by}>
          <rect x={x0 + 4} y={by} width={x1 - x0 - 8} height="7" rx="2" fill={PAL.orange} />
          <rect x={x0 + 4} y={by + 4.5} width={x1 - x0 - 8} height="2.5" rx="1.2" fill={PAL.orangeShade} />
        </g>
      ))}
    </g>
  );
}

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
  'w.pallet': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={100} rx={50} ry={5} />
      {/* Right side face */}
      <path d="M94 60L110 46V76L94 90Z" fill={PAL.cardDark} stroke={PAL.cardDark} strokeWidth="2" />
      {/* Top deck boards (with gaps), receding to the back right */}
      <path d="M10 60L26 46H110L94 60Z" fill={PAL.cardDark} stroke={PAL.cardDark} strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = 10 + i * 17.6;
        const b = a + 12;
        return (
          <path key={i} d={`M${a} 60L${a + 16} 46H${b + 16}L${b} 60Z`} fill="#f0c48a" stroke="#f0c48a" strokeWidth="1.5" />
        );
      })}
      {/* Front: top board, three blocks with openings, bottom board */}
      <rect x="10" y="60" width="84" height="9" rx="2" fill={PAL.card} />
      <rect x="10" y="68" width="84" height="15" fill={PAL.brown} opacity=".85" />
      {[10, 46, 82].map((bx) => (
        <rect key={bx} x={bx} y="67" width="12" height="17" rx="1.5" fill={PAL.card} />
      ))}
      <rect x="10" y="82" width="84" height="9" rx="2" fill={PAL.card} />
      <path d="M14 62.5H90M14 84.5H90" stroke="#f6d3a2" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 75.5V77.5M54 75.5V77.5M90 75.5V77.5" stroke={PAL.cardShade} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),

  // "de heftruck": the forklift — a yellow counterbalance forklift with a box on a pallet on its
  // forks; the mast with its chain, the overhead guard with a beacon and the heavy counterweight say
  // "forklift", not "toy truck". On the intro card the forks come down the mast with the load.
  // Once and slowly: a load is lifted once (the owner's sunrise rule; lifting it three times looks odd).
  'w.heftruck': () => (
    <g>
      <Ground cx={62} cy={104} rx={52} ry={4} />
      <Forklift lift />
    </g>
  ),

  // "de kar": the cart — a flat warehouse trolley with a handle, two boxes on it
  // On the intro card the cart rolls in from the right (pushed by its handle) and stops. Once and slowly (it rolls in and stops: it happens once).
  'w.kar': () => (
    <g>
      <Ground cx={58} cy={104} rx={46} ry={4.5} />
      <Move kind="from" dx={36} once>
        {/* Handle */}
        <path d="M92 84V36Q92 28 100 28" fill="none" stroke={PAL.slate} strokeWidth="6" strokeLinecap="round" />
        <path d="M98 28H104" stroke={PAL.orange} strokeWidth="7" strokeLinecap="round" />
        {/* Boxes */}
        <Box x={18} y={48} w={36} h={32} depth={9} />
        <Box x={58} y={60} w={24} h={20} depth={7} tape={false} />
        {/* Platform */}
        <rect x="12" y="80" width="86" height="10" rx="3" fill={PAL.blue} />
        <rect x="12" y="86" width="86" height="4" rx="2" fill={PAL.blueShade} />
        <path d="M16 82.5H94" stroke={PAL.blueLight} strokeWidth="2" strokeLinecap="round" />
        {/* Caster wheels */}
        {[26, 84].map((wx) => (
          <g key={wx}>
            <rect x={wx - 3} y="89" width="6" height="6" fill={PAL.slate} />
            <circle cx={wx} cy="97" r="7" fill={PAL.slateDark} />
            <circle cx={wx} cy="97" r="2.6" fill={PAL.mist} />
          </g>
        ))}
      </Move>
    </g>
  ),

  // "de stelling": the shelving rack — blue uprights, orange beams, boxes on every level
  'w.stelling': () => (
    <g>
      <Rack />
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
      <Move kind="from" dy={16}>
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
      <Rack x0={12} x1={76} boxes={[0]} full={false} />
      <Arrow from={[96, 96]} to={[96, 16]} color={PAL.sky} width={10} head={15} />
    </g>
  ),

  // "beneden": at the bottom — a rack with one box on the bottom shelf, an arrow pointing down
  'w.beneden': () => (
    <g>
      <Rack x0={12} x1={76} boxes={[2]} full={false} />
      <Arrow from={[96, 16]} to={[96, 100]} color={PAL.sky} width={10} head={15} />
    </g>
  ),

  // "tillen": to lift — the safe way (the owner's request, 5 November 2026; redrawn in style B on
  // 2 December 2026): a worker in a blue shirt and a hi-vis vest, seen from the side, squats with the
  // knees bent and the back straight, the box close to the body, and lifts it with the legs: the up
  // arrow. On the intro card the arrow goes up beside him, once and slowly (it happens once).
  'w.tillen': () => {
    const [skin, shade] = SKIN.bram;
    const shoulder = T(LIFT_TORSO - 3, 0.5);
    const elbow: Pt = [59.5, 58.5];
    const hand: Pt = [65.5, 70.5];
    return (
      <g>
        <Ground cx={64} cy={105} rx={34} ry={3.5} />
        <g transform="translate(64 105) scale(1.1) translate(-64 -105)">
          {/* The far leg and shoe */}
          <path d={limb([49.5, 99], [62.5, 81.6], 6.2, 6.6)} fill={PAL.navyShade} />
          <path d={limb([43, 70.5], [62.5, 81.6], 8.6, 6.6)} fill={PAL.navyShade} />
          <path d="M46 98.6H57.6Q62 98.6 62.6 102.4V105H46Z" fill={PAL.slateDark} />
          {/* The torso: blue shirt, hi-vis vest with a silver band, the back straight */}
          <Slab t0={0} t1={LIFT_TORSO + 1.5} fill={PAL.blue} s0={-5} s1={6.2} />
          <Slab t0={0} t1={LIFT_TORSO - 5} fill={PAL.orange} />
          <Slab t0={0} t1={LIFT_TORSO - 5} fill={PAL.orangeShade} s0={2.8} s1={6.5} />
          <Slab t0={8} t1={11.4} fill={PAL.silver} />
          <Slab t0={8} t1={9.2} fill={PAL.silverShade} />
          {/* Neck and head (about 1 : 6.5), looking ahead */}
          <path d={limb(T(LIFT_TORSO - 1, 1.5), [58.6, 39], 4.6, 4.6)} fill={shade} />
          <g transform="translate(-2 6.4)">
            <path d="M55.4 27.6Q55 21 61.4 20.8Q67.2 21 67.6 26.4L68.2 29.2L69 30.8L67.8 31.4Q67.6 35.4 64.2 35.8L60.4 36Q56 35.2 55.6 31Z" fill={skin} />
            <path d="M55.2 28.6Q54.6 20 61.6 20Q67.6 20.2 67.8 25.2Q64.2 23.8 61.2 24.6L60.4 28.6Q58.6 27.2 57.4 31Z" fill={PAL.brown} />
            <ellipse cx="59.2" cy="29.6" rx="1.3" ry="1.9" fill={shade} />
            <ellipse cx="64.8" cy="28.4" rx=".85" ry="1" fill={PAL.ink} />
            <path d="M63.4 26.4L66.2 26.2" stroke={PAL.brown} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M65.2 33H66.8" stroke={shade} strokeWidth="1.2" strokeLinecap="round" />
          </g>
          {/* The box, close to the body */}
          <rect x="58" y="53" width="27" height="22" rx="1" fill={PAL.card} />
          <rect x="77" y="53" width="8" height="22" fill={PAL.cardShade} />
          <rect x="67.5" y="53" width="5" height="8" fill={PAL.tape} />
          {/* The near leg: work trousers with a knee-pad pocket and a thigh pocket */}
          <path d={limb([52.5, 99], [66, 81], 6.6, 7.2)} fill={PAL.navy} />
          <path d={limb(LIFT_HIP, [66, 81], 9.4, 7.4)} fill={PAL.navy} />
          <rect x="62" y="78" width="7.4" height="9.4" rx="1.4" fill={PAL.navyShade} transform="rotate(-36 65.7 82.7)" />
          <path d="M49.6 74.4L57.6 78.6" stroke={PAL.navyShade} strokeWidth="1.3" strokeLinecap="round" />
          {/* Safety shoe: toe cap and thick sole */}
          <path d="M48.6 98.4H60.2Q66.8 98.4 67.4 102.2V103.4H48.6Z" fill={PAL.slate} />
          <rect x="48" y="102.6" width="20" height="2.8" rx="1" fill={PAL.slateDark} />
          {/* The near arm: sleeve with a seam, a gloved hand at the box */}
          <path d={limb(shoulder, elbow, 5.6, 5.2)} fill={PAL.blue} />
          <path d={limb(elbow, hand, 5.2, 4.8)} fill={PAL.blue} />
          <path d={`M${pt(T(LIFT_TORSO - 6, 4))}L58.8 55`} stroke={PAL.blueShade} strokeWidth="1.3" strokeLinecap="round" />
          <rect x="63" y="69" width="7.4" height="6.2" rx="2" fill={PAL.coat} transform="rotate(-14 66.7 72.1)" />
          {/* Up: lift with the legs */}
          <Move kind="from" dy={22} once>
            <path d="M97 80V56" stroke={PAL.sky} strokeWidth="4.6" strokeLinecap="round" />
            <path d="M90.6 61L97 52.6L103.4 61Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="2.6" strokeLinejoin="round" />
          </Move>
        </g>
      </g>
    );
  },

  // "pakken": to take — a hand grabs one tomato and takes it out of a full crate
  // On the intro card: the hand lifts the tomato up out of the crate.
  // Once and slowly (one tomato is taken: it happens once).
  'w.pakken': () => (
    <g>
      <Ground cx={60} cy={107} rx={46} ry={3.5} />
      {/* Tomatoes still in the crate */}
      {[28, 47, 66, 85].map((x) => (
        <circle key={x} cx={x} cy={88} r={9} fill={x === 85 ? PAL.redShade : PAL.red} />
      ))}
      {/* Green plastic crate */}
      <rect x={14} y={88} width={92} height={17} rx="4" fill={PAL.green} />
      <rect x={86} y={88} width={20} height={17} rx="4" fill={PAL.greenShade} />
      <rect x={14} y={88} width={92} height={4.5} rx="2.25" fill={PAL.leaf} />
      {[26, 42, 58, 74, 92].map((x) => (
        <rect key={x} x={x - 4} y={95} width={8} height={6} rx="3" fill={PAL.greenShade} />
      ))}
      {/* The tomato being taken, lifted out of the crate */}
      <Move kind="from" dy={30} once>
      <g transform="translate(56 52) scale(0.88) translate(-52 -58)">
      <circle cx={52} cy={58} r={20} fill={PAL.red} />
      <path d="M68 48A20 20 0 0 1 54 77.8" fill="none" stroke={PAL.redShade} strokeWidth="6" strokeLinecap="round" />
      <Shine d="M36 62Q36 70 41 74" width={3.5} opacity={0.5} />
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
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
