import { kraan, last, lopendeband, productie } from './echt/werkvloer';
import { boor } from './echt/gereedschap';
import { type JSX } from 'react';
import { ExclaimMark } from './kitMeer';
import { Box, Motion, Sparkle, Ground, Hand, Move, PAL, SKIN, Shade, Shine } from './kit';
import { Forklift, Glove, HardHat } from './gear';
import { Bust } from './bust';
import { Pose } from './poses';
import { Betonmixer } from './echt/voertuigen';
import { steiger } from './echt/magazijn';

/** Word pictures, group 7 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

/** A gear wheel centred on (cx, cy): `n` square teeth, a hub hole. */
function Gear({ cx, cy, r, n = 8, color = PAL.yellow, shade = PAL.yellowShade, hole = PAL.slate }: {
  cx: number; cy: number; r: number; n?: number; color?: string; shade?: string; hole?: string;
}) {
  const tw = r * 0.5;
  return (
    <g>
      <Shade color={shade} opacity={1} at={[cx + r * 1.2, cy + r * 0.3, r * 0.7, r * 1.6]}>
        <g>
          {Array.from({ length: n }, (_, i) => (
            <rect key={i} x={cx - tw / 2} y={cy - r * 1.28} width={tw} height={r * 0.6} rx={tw * 0.25} fill={color} transform={`rotate(${(360 / n) * i} ${cx} ${cy})`} />
          ))}
          <circle cx={cx} cy={cy} r={r} fill={color} />
        </g>
      </Shade>
      <circle cx={cx} cy={cy} r={r * 0.36} fill={hole} />
    </g>
  );
}

/** An industrial machine: blue cabinet, a window with a gear, a control panel and a beacon. */
export function Machine({ fault = false, run = false }: { fault?: boolean; run?: boolean }) {
  return (
    <g>
      <Ground cx={60} cy={105} rx={48} ry={4.5} />
      {/* Feet */}
      <rect x="22" y="94" width="12" height="10" rx="2" fill={PAL.slateDark} />
      <rect x="84" y="94" width="12" height="10" rx="2" fill={PAL.slateDark} />
      {/* Beacon on top */}
      <rect x="76" y="26" width="16" height="8" rx="2" fill={PAL.slate} />
      <path d="M78 27V20A6 6 0 0 1 90 20V27Z" fill={fault ? PAL.red : PAL.leaf} />
      <path d="M81 19A3 3 0 0 1 84 16" fill="none" stroke={PAL.white} strokeWidth="2" strokeLinecap="round" opacity=".7" />
      {fault && <Motion x={84} y={20} dir={-90} spread={150} n={5} len={6} gap={10} color={PAL.red} width={3.4} />}
      {/* Cabinet */}
      {/* Blue when it runs; grey (switched off) when it has broken down */}
      <Shade color={fault ? PAL.slate : PAL.blueShade} opacity={fault ? 0.5 : 1} at={[110, 64, 14, 50]}>
        <rect x="14" y="32" width="92" height="66" rx="7" fill={fault ? PAL.steel : PAL.blue} />
      </Shade>
      <path d="M20 37H76" stroke={fault ? PAL.mist : PAL.blueLight} strokeWidth="2.6" strokeLinecap="round" opacity=".8" />
      {/* Window with the gear inside */}
      <rect x="22" y="44" width="44" height="44" rx="5" fill={PAL.slateDark} />
      {run ? (
        <Move kind="turn" turn={-100} at={[44, 66]}>
          <Gear cx={44} cy={66} r={12} n={8} color={PAL.yellow} shade={PAL.yellowShade} hole={PAL.slateDark} />
        </Move>
      ) : (
        <Gear cx={44} cy={66} r={12} n={8} color={fault ? PAL.steel : PAL.yellow} shade={fault ? PAL.slate : PAL.yellowShade} hole={PAL.slateDark} />
      )}
      {/* Control panel */}
      <rect x="72" y="44" width="26" height="44" rx="4" fill={PAL.paper} />
      <rect x="72" y="84" width="26" height="4" rx="2" fill={PAL.paperShade} />
      <circle cx="85" cy="56" r="6" fill={PAL.leaf} />
      <circle cx="85" cy="74" r="6" fill={PAL.red} />
    </g>
  );
}

export default {
  // "de steiger": the scaffold — blue frames, wooden plank decks on two levels, a ladder
  'w.steiger': steiger,

  // "de boor": the drill — a yellow cordless drill with a black grip and battery, drill bit to the left.
  // On the intro card the bit turns: its spiral grooves run along it (two grooves), clipped to the bit.
  'w.boor': boor,

  // "het beton": concrete — a concrete mixer truck (striped drum) pouring grey concrete onto a heap.
  // On the intro card the heap of concrete grows up under the chute.
  // On the intro card it plays once and slowly (it happens once: the heap grows).
  'w.beton': () => (
    <g>
      <Ground cx={56} cy={104} rx={50} ry={4} />
      {/* Grey concrete stream and heap */}
      <path d="M98 66Q104 70 104 80V96" stroke={PAL.line} strokeWidth="6" strokeLinecap="round" fill="none" />
      <Move kind="sag" grow={0.3} once>
        <path d="M88 104Q90 92 102 90Q114 92 116 104Z" fill={PAL.line} />
        <path d="M104 92Q112 94 114 102H106Z" fill={PAL.steel} />
      </Move>
      <Betonmixer x={52} y={105} s={0.88} spiegel />
    </g>
  ),

  // "de kraan": the crane — a yellow tower crane: lattice mast, long jib, counterweight, hook
  // Once and slowly: a load is lifted once (the owner's sunrise rule; lifting it three times looks odd).
  'w.kraan': kraan,

  // "de valbeveiliging": fall protection — Bram in a dark harness, his red lanyard clipped to a
  // steel lifeline above him
  'w.valbeveiliging': () => (
    <g>
      {/* Lifeline with anchors */}
      <rect x="10" y="10" width="7" height="14" rx="2" fill={PAL.slate} />
      <rect x="103" y="10" width="7" height="14" rx="2" fill={PAL.slate} />
      <path d="M14 15H106" stroke={PAL.steel} strokeWidth="3.4" strokeLinecap="round" />
      {/* Lanyard from the back of the harness up to the line */}
      <path d="M78 96Q90 70 88 18" fill="none" stroke={PAL.red} strokeWidth="4.5" strokeLinecap="round" />
      <rect x="84" y="50" width="10" height="16" rx="3" fill={PAL.redShade} transform="rotate(4 89 58)" />
      <ellipse cx="88" cy="19" rx="4.5" ry="7" fill="none" stroke={PAL.slate} strokeWidth="3" />
      <Bust who="bram" x={54} y={122} scale={0.7} expr="neutral" />
      {/* Harness straps over the vest (in the bust's own coordinates) */}
      <g transform="translate(54 122) scale(0.7) translate(-60 -134)">
        <path d="M44 96L48 134M76 96L72 134" stroke={PAL.slateDark} strokeWidth="7" strokeLinecap="round" />
        <path d="M45 114H75" stroke={PAL.slateDark} strokeWidth="6" strokeLinecap="round" />
        <rect x="55" y="109" width="10" height="10" rx="2" fill={PAL.yellow} />
        <path d="M76 96Q86 94 90 100" fill="none" stroke={PAL.slateDark} strokeWidth="6" strokeLinecap="round" />
        <circle cx="90" cy="100" r="5" fill="none" stroke={PAL.steel} strokeWidth="3" />
      </g>
    </g>
  ),

  // "de last": the load — a heavy wooden crate hanging on two orange slings from a crane hook
  'w.last': last,

  // "vallen": to fall — Bram tumbles backwards through the air, arms and legs flung up; motion
  // lines above him, his shadow on the floor below. On the intro card (docs/tekenstijl.md
  // "Beweging", second round, 5 November 2026) he drops in from above, still nearly upright, and
  // tips over backwards as he falls (drop and tip: one fall, speeding up); then the lines come.
  // On the intro card it plays once and slowly (it happens once: one fall).
  'w.vallen': () => (
    <g>
      <Ground cx={58} cy={106} rx={30} ry={4} />
      <Move kind="show" once>
        <path d="M78 16V28M90 12V26M102 16V28" stroke={PAL.line} strokeWidth="3.4" strokeLinecap="round" opacity=".75" />
      </Move>
      <Move kind="drop" dy={-20}>
        <Move kind="tip" turn={50} at={[62, 62]}>
          {/* Bram tipped over backwards, legs kicked up, arms flung up (the posed figure of ./poses.tsx) */}
          <Pose who="bram" x={62} y={62} s={1.12} lean={-58} emotion="afraid" open gaze={[0, -1]}
            near={[[16, -10], [30, -6.4]]} far={[[14, 5], [23.4, 18]]}
            nearFoot={-66} farFoot={-40}
            nearArm={[[-6, -34], [5.4, -39.4]]} farArm={[[-37, 1], [-47, -8]]}
          />
        </Move>
      </Move>
    </g>
  ),

  // "de lopende band": the conveyor belt — a long dark belt on rollers and legs, boxes riding
  // on it, motion lines behind them
  'w.lopendeband': lopendeband,

  // "beschadigd": damaged — a cardboard box with a crushed, torn corner and a big rip in front
  'w.beschadigd': () => (
    <g strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={44} ry={5} />
      {/* Side and top faces, the top caved in on the right */}
      <path d="M82 46L100 34L100 90L82 102Z" fill={PAL.cardShade} stroke={PAL.cardShade} strokeWidth="2" />
      <path d="M18 46L36 34H70L78 42L92 38L100 34L82 46Z" fill="#f0c48a" stroke="#f0c48a" strokeWidth="2" />
      <path d="M70 34L76 44L90 38" fill="none" stroke={PAL.cardDark} strokeWidth="2.4" strokeLinecap="round" />
      {/* Front face with a dented top-right corner */}
      <path d="M18 48Q18 46 20 46H66L74 54L82 50V100Q82 102 80 102H20Q18 102 18 100Z" fill={PAL.card} />
      <path d="M66 46L74 54L82 50" fill="none" stroke={PAL.cardShade} strokeWidth="3" strokeLinecap="round" />
      {/* Rip with a torn flap */}
      <path d="M30 66L38 60L44 68L52 62L58 72L54 84L46 80L38 88L32 80Z" fill={PAL.brown} />
      <path d="M52 62L64 58L58 72Z" fill="#f0c48a" />
      {/* Crease lines */}
      <path d="M24 92L34 86M62 88L74 94M70 64L78 70" stroke={PAL.cardDark} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M21 50H60" stroke="#f6d3a2" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),

  // "de machine": the machine — a blue factory machine with a gear behind glass, a control
  // panel with green and red buttons, and a green light on top.
  // On the intro card the gear turns: the machine runs.
  'w.machine': () => <Machine run />,

  // "de storing": the breakdown — the same machine stopped: grey (off), a red flashing light, a
  // grey gear, smoke, and a big yellow warning sign in front
  // On the intro card the smoke rises from the broken machine: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.storing': () => (
    <g>
      <Machine fault />
      <Move kind="rise" dy={12}>
        {/* Smoke */}
        <g fill={PAL.mist}>
          <circle cx="30" cy="24" r="9" />
          <circle cx="42" cy="18" r="10" />
          <circle cx="52" cy="26" r="8" />
        </g>
        <circle cx="26" cy="22" r="3" fill={PAL.white} opacity=".6" />
      </Move>
      {/* Warning sign, big, in front of the machine */}
      <path d="M50 52L76 98H24Z" fill={PAL.yellowShade} stroke={PAL.yellowShade} strokeWidth="9" strokeLinejoin="round" transform="translate(0 3)" />
      <path d="M50 52L76 98H24Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="9" strokeLinejoin="round" />
      <ExclaimMark x={50} y={81} size={28} color={PAL.ink} />
    </g>
  ),

  // "de noodstop": the emergency stop — a big red mushroom button on a yellow box.
  // On the intro card the red cap is pushed down into place.
  // On the intro card it plays once and slowly (it happens once: the button is pushed in once).
  'w.noodstop': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={44} ry={4.5} />
      {/* Box: top face and front */}
      <path d="M22 66L32 54H88L98 66Z" fill={PAL.yellowLight} stroke={PAL.yellowLight} strokeWidth="3" />
      <Shade color={PAL.yellowShade} opacity={1} at={[104, 86, 14, 30]}>
        <rect x="20" y="64" width="80" height="38" rx="5" fill={PAL.yellow} />
      </Shade>
      <path d="M26 69H80" stroke={PAL.yellowShine} strokeWidth="2.4" strokeLinecap="round" opacity=".9" />
      {/* Collar and stem */}
      <ellipse cx="60" cy="60" rx="22" ry="6" fill={PAL.slate} />
      <Move kind="fast" dy={-15} once>
        <rect x="49" y="44" width="22" height="16" fill={PAL.redShade} />
        {/* Mushroom cap */}
        <Shade color={PAL.redShade} opacity={1} at={[96, 36, 16, 24]}>
          <path d="M24 44Q24 16 60 16Q96 16 96 44Q96 50 60 50Q24 50 24 44Z" fill={PAL.red} />
        </Shade>
        <Shine d="M34 34Q38 24 52 21" width={4.5} opacity={0.55} />
      </Move>
    </g>
  ),

  // "inpakken": to pack — two hands lower a blue product into an open cardboard box. On the
  // intro card (docs/tekenstijl.md "Beweging", the last round, 5 November 2026) the hands lower it in from above.
  'w.inpakken': () => {
    const x = 24;
    const y = 66;
    const w = 58;
    return (
      <g strokeLinejoin="round">
        <Ground cx={62} cy={108} rx={44} ry={4.5} />
        <Box x={x} y={y} w={w} h={38} depth={16} open />
        {/* The product going in */}
        <Move kind="from" dy={-26}>
          <Shade color={PAL.blueShade} opacity={1} at={[76, 46, 6, 30]}>
            <rect x="38" y="30" width="34" height="38" rx="3" fill={PAL.blue} />
          </Shade>
          <rect x="44" y="40" width="18" height="12" rx="2" fill={PAL.paper} />
        </Move>
        {/* Hands holding its sides, flat against them, fingers down (the side pose of 5 December 2026), in the box behind its front flap */}
        <Move kind="from" dy={-26}>
          <Hand pose="side" x={34} y={26} rotate={180} scale={0.66} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} mirror />
          <Hand pose="side" x={76} y={26} rotate={180} scale={0.66} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
        </Move>
        {/* Front flap over it */}
        <polygon points={`${x} ${y} ${x + w} ${y} ${x + w - 5} ${y - 13} ${x - 5} ${y - 13}`} fill="#f0c48a" stroke="#f0c48a" strokeWidth="2" />
        <path d={`M${x + 3} ${y + 2.2}H${x + w - 3}`} stroke="#f6d3a2" strokeWidth="2" strokeLinecap="round" />
      </g>
    );
  },

  // "de productie": production — a machine on a line turns out a row of identical yellow products.
  // On the intro card the products come out of the machine and run along the belt to the right.
  'w.productie': productie,

  // "het product": the product — a finished, packed item: a blue retail box with a label and barcode
  'w.product': () => (
    <g strokeLinejoin="round">
      <Ground cx={62} cy={105} rx={36} ry={4.5} />
      <path d="M86 26L98 18V94L86 102Z" fill={PAL.blueShade} stroke={PAL.blueShade} strokeWidth="2" />
      <path d="M34 26L46 18H98L86 26Z" fill={PAL.blueLight} stroke={PAL.blueLight} strokeWidth="2" />
      <rect x="34" y="26" width="52" height="76" rx="3" fill={PAL.blue} />
      <circle cx="60" cy="48" r="13" fill={PAL.yellow} />
      <circle cx="60" cy="48" r="6" fill={PAL.orange} />
      {/* Label with barcode */}
      <rect x="40" y="70" width="40" height="24" rx="3" fill={PAL.white} />
      <path d="M46 75V89M49.5 75V89M54 75V89M58 75V89M61 75V89M65.5 75V89M70 75V89M74 75V89" stroke={PAL.ink} strokeWidth="2" />
      <path d="M48 75V89M63 75V89M72 75V89" stroke={PAL.ink} strokeWidth="1" />
      <Shine d="M38 34V58" width={3.5} opacity={0.45} />
      <Sparkle x={22} y={30} r={8} />
    </g>
  ),

  // "weigeren": to refuse — Jada holds up a flat hand: no, I won't do that dangerous job.
  // On the intro card her flat hand comes up.
  // On the intro card it plays once and slowly (it happens once: one refusal).
  'w.weigeren': () => (
    <g>
      {/* Her hand up: no. The arm from the shoulder (6 December 2026) */}
      <Bust who="jada" x={44} y={124} scale={0.7} expr="disappointed" reach={[{ side: 'r', x: 90, y: 84, rotate: 4, scale: 0.68, elbow: [88, 112], move: { kind: 'turn', turn: 40, once: true } }]} />
      {/* The danger she refuses */}
      <path d="M96 12L110 36H82Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="6" strokeLinejoin="round" />
      <ExclaimMark x={96} y={28} size={15} color={PAL.ink} />
    </g>
  ),

  // "de beschermingsmiddelen": the protective gear — a set: hard hat, ear muffs, safety goggles and a glove
  'w.beschermingsmiddelen': () => (
    <g>
      {/* Hard hat */}
      <HardHat x={36} y={40} s={0.5} />
      {/* Ear muffs */}
      <g transform="translate(86 34)">
        <path d="M-17 6A17 18 0 0 1 17 6" fill="none" stroke={PAL.slate} strokeWidth="5" strokeLinecap="round" />
        <rect x="-24" y="2" width="13" height="22" rx="6.5" fill={PAL.red} />
        <rect x="11" y="2" width="13" height="22" rx="6.5" fill={PAL.redShade} />
        <rect x="-20" y="6" width="4" height="12" rx="2" fill={PAL.white} opacity=".45" />
      </g>
      {/* Goggles */}
      <g transform="translate(36 86)">
        <path d="M-24 0H24" stroke={PAL.slate} strokeWidth="4" strokeLinecap="round" />
        <rect x="-20" y="-10" width="40" height="20" rx="9" fill={PAL.yellow} />
        <rect x="-16" y="-6" width="14" height="12" rx="5" fill={PAL.ice} />
        <rect x="2" y="-6" width="14" height="12" rx="5" fill={PAL.ice} />
        <path d="M-13 3L-8 -3M5 3L10 -3" stroke={PAL.white} strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Glove */}
      <Glove x={86} y={104} rotate={12} s={0.6} />
    </g>
  ),

  // "het heftruckcertificaat": the forklift certificate — a certificate with a forklift on it and a red seal
  'w.heftruckcertificaat': () => (
    <g>
      <rect x="18" y="14" width="84" height="96" rx="6" fill={PAL.paperShade} />
      <rect x="18" y="10" width="84" height="96" rx="6" fill={PAL.white} />
      <rect x="18" y="10" width="84" height="96" rx="6" fill="none" stroke={PAL.mist} strokeWidth="2" />
      <g transform="translate(30 16) scale(0.5)">
        <Forklift load={false} />
      </g>
      <path d="M28 74H92M28 84H70M28 94H60" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      {/* Seal with ribbons */}
      <path d="M80 96L76 112L83 108L88 113L89 98Z" fill={PAL.redShade} />
      <circle cx="84" cy="92" r="11" fill={PAL.red} />
      <circle cx="84" cy="92" r="6" fill="none" stroke={PAL.redLight} strokeWidth="2" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
