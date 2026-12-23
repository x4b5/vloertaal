import type { JSX } from 'react';
import { Box, Clock, CurveArrow, ExclaimMark, Ground, Hand, Motion, Move, PAL, SKIN, Shade, Shine, Sparkle, Tick } from './kit';
import { HardHat } from './gear';
import { Bust } from './bust';

/** Word pictures, group 5 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

/** A wooden pallet seen from the front, top-left corner of the deck at (x, y). */
function Pallet({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="6" rx="2" fill={PAL.card} />
      <rect x={x + 2} y={y + 6} width="12" height="8" rx="1.5" fill={PAL.cardDark} />
      <rect x={x + w / 2 - 6} y={y + 6} width="12" height="8" rx="1.5" fill={PAL.cardDark} />
      <rect x={x + w - 14} y={y + 6} width="12" height="8" rx="1.5" fill={PAL.cardDark} />
      <rect x={x} y={y + 13} width={w} height="5" rx="2" fill={PAL.cardShade} />
    </g>
  );
}

/** A thermometer stick, bulb at (x, y), pointing towards `angle` degrees. */
function Thermometer({ x, y, angle = 0, len = 34 }: { x: number; y: number; angle?: number; len?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="-4" y={-4.5} width={len} height="9" rx="4.5" fill={PAL.white} />
      <rect x="-4" y={0.5} width={len} height="4" rx="2" fill={PAL.paperShade} />
      <rect x="0" y={-1.6} width={len * 0.72} height="3.2" rx="1.6" fill={PAL.red} />
      <circle cx="0" cy="0" r="6.5" fill={PAL.red} />
      <circle cx="-1.6" cy="-1.8" r="1.8" fill={PAL.white} opacity=".6" />
    </g>
  );
}

export default {
  // "de pauze": the break — a hot mug of coffee, the hard hat put down beside it.
  // Moves: the steam rises out of the coffee: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.pauze': () => (
    <g>
      <Ground cx={58} cy={104} rx={44} ry={5} />
      <HardHat x={30} y={90.7} s={0.3} />
      {/* Steam: drawn before the mug, so the mug hides it as it rises out of the coffee */}
      <Move kind="rise" dy={14}>
        <path d="M58 40Q52 32 58 24Q64 16 58 8M74 40Q68 32 74 24Q80 16 74 10" fill="none" stroke={PAL.mist} strokeWidth="4.5" strokeLinecap="round" />
      </Move>
      {/* Handle */}
      <path d="M90 58Q106 58 106 72Q106 86 88 88" fill="none" stroke={PAL.paperShade} strokeWidth="8" strokeLinecap="round" />
      <Shade color={PAL.paperShade} opacity={1} at={[96, 76, 12, 40]}>
        <path d="M42 46H94V92Q94 104 82 104H54Q42 104 42 92Z" fill={PAL.white} />
      </Shade>
      <ellipse cx="68" cy="46" rx="26" ry="6" fill={PAL.paperShade} />
      <ellipse cx="68" cy="47" rx="22" ry="4.2" fill={PAL.brown} />
      <rect x="42" y="64" width="52" height="9" fill={PAL.sky} />
      <rect x="82" y="64" width="12" height="9" fill={PAL.skyShade} />
      <Shine d="M48 56V88" opacity={0.9} color={PAL.paperShade} width={3} />
    </g>
  ),

  // "beginnen": to start — a finger presses the big green start button on a machine.
  // On the intro card the finger comes to the button, then the green lines appear (it starts).
  // On the intro card it plays once and slowly (it happens once: it starts).
  'w.beginnen': () => (
    <g>
      <rect x="12" y="14" width="70" height="66" rx="10" fill={PAL.slateDark} transform="translate(0 4)" />
      <rect x="12" y="14" width="70" height="66" rx="10" fill={PAL.slate} />
      <circle cx="44" cy="50" r="23" fill={PAL.okShade} />
      <circle cx="44" cy="47" r="23" fill={PAL.ok} />
      <path d="M37 35L57 47L37 59Z" fill={PAL.white} stroke={PAL.white} strokeWidth="4" strokeLinejoin="round" />
      <Shine d="M27 41A18 18 0 0 1 36 30" opacity={0.5} />
      <Move kind="show" once>
        <Motion x={44} y={47} dir={-90} spread={100} n={3} len={7} gap={30} color={PAL.ok} width={3.6} />
      </Move>
      <Move kind="from" dx={18} dy={18}>
        {/* The kit's pressing hand (5 December 2026): the fingertip on the button */}
        <Hand pose="press" x={85.7} y={94.7} rotate={-45} scale={0.95} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} mirror />
      </Move>
    </g>
  ),

  // "klaar": finished — the pallet is fully stacked, with a big green tick.
  'w.klaar': () => (
    <g>
      <Ground cx={52} cy={106} rx={42} ry={4.5} />
      <Pallet x={12} y={86} w={80} />
      <Box x={14} y={56} w={34} h={30} depth={8} />
      <Box x={50} y={56} w={34} h={30} depth={8} />
      <Box x={30} y={28} w={34} h={28} depth={8} />
      <Tick x={88} y={30} r={20} />
    </g>
  ),

  // "te laat": too late — the red alarm clock rings at 8:25, Bram comes in worried; the time past
  // the start (8:00, as on "op tijd") is a red wedge on the dial. Bram since 5 November 2026 (was
  // Jada), so "op tijd" and "te laat" are one scene with another time. On the intro card
  // (docs/tekenstijl.md "Beweging") the hands run on from 8:00 while Bram comes in, and the wedge
  // and the "!" come when they stop.
  // On the intro card it plays once and slowly (it happens once: time passes and he arrives).
  'w.telaat': () => (
    <g>
      <g transform="translate(-8.5 -24.25) scale(1.25)">
        <Move kind="from" dx={-34} once>
          <Bust who="bram" x={36} y={118} scale={0.56} expr="disappointed" />
        </Move>
      </g>
      <g transform="translate(11 1.6) scale(0.9)">
        <Clock
          cx={80} cy={44} r={26} hour={8} minute={25} rim={PAL.red} rimShade={PAL.redShade} bells ran={25}
          face={<Move kind="show"><path d="M80 44V25A19 19 0 0 1 89.5 60.5Z" fill={PAL.redLight} /></Move>}
        />
        <Motion x={80} y={44} dir={-90} spread={150} n={4} len={6} gap={36} color={PAL.red} width={3.4} />
      </g>
      <Move kind="show">
        <ExclaimMark x={104} y={88} size={26} />
      </Move>
    </g>
  ),

  // "ziek": sick — Amina with a hand on her hot forehead, heavy eyes, a thermometer in her mouth.
  'w.ziek': () => (
    <g>
      <Bust who="amina" x={58} y={120} scale={0.78} emotion="sick" arms="forehead" bold />
      <Thermometer x={64} y={80} angle={18} len={38} />
      {/* Sweat drop */}
      <path d="M98 34Q104 44 104 48A6 6 0 0 1 92 48Q92 44 98 34Z" fill={PAL.ice} />
      <Motion x={58} y={20} dir={-90} spread={80} n={3} len={6} gap={10} color={PAL.red} width={3.4} />
    </g>
  ),

  // "bellen": to call — Henk holds his phone to his ear (round 7, 5 December 2026: a person calling;
  // before, a phone held up from the front, the fingers lying across it like bars, no thumb), his
  // mouth open mid-word, sound lines at the phone.
  // On the intro card the hand brings the phone up to his ear, then the lines appear (once, no blinking).
  // On the intro card it plays once and slowly (it happens once: one call).
  'w.bellen': () => (
    <g>
      {/* The phone along his cheek, the hand round it (pose "hold": the thumb up its near edge); his
          arm from the shoulder brings it up, the elbow down and out (6 December 2026) */}
      <Bust who="henk" look="l" x={50} y={124} scale={0.8} expr="pleased" talk reach={[{ side: 'r', pose: 'hold', x: 81, y: 92, rotate: 2, scale: 0.72, elbow: [94, 121], move: { kind: 'turn', turn: 30, once: true }, hold: (
        <g transform="rotate(4 76 60)">
          <rect x="68" y="38" width="17" height="38" rx="3" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2.4" />
          <rect x="70.6" y="42" width="11.8" height="28" rx="1.4" fill={PAL.skyShade} />
        </g>
      ) }]} />
      <Move kind="show">
        <Motion x={88} y={44} dir={-40} spread={70} n={3} len={8} gap={8} color={PAL.sky} width={3.8} />
      </Move>
    </g>
  ),


  // "de dokter": the doctor — a stethoscope and a medical cross.
  'w.dokter': () => (
    <g>
      {/* Ear tubes */}
      <path d="M30 18Q24 48 44 58M58 18Q64 48 44 58" fill="none" stroke={PAL.steel} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="30" cy="16" r="4.5" fill={PAL.slate} />
      <circle cx="58" cy="16" r="4.5" fill={PAL.slate} />
      {/* Tube down and round to the chest piece */}
      <path d="M44 58Q40 98 64 98Q86 98 86 80" fill="none" stroke={PAL.blue} strokeWidth="7" strokeLinecap="round" />
      <Shade color={PAL.steel} opacity={1} at={[100, 72, 8, 20]}>
        <circle cx="86" cy="72" r="14" fill={PAL.mist} />
      </Shade>
      <circle cx="86" cy="72" r="8" fill={PAL.steel} />
      <Shine d="M76 68A10 10 0 0 1 82 61" opacity={0.8} width={3} />
      {/* Medical cross badge */}
      <circle cx="88" cy="32" r="18" fill={PAL.paperShade} />
      <circle cx="88" cy="29" r="18" fill={PAL.white} />
      <path d="M88 19V39M78 29H98" stroke={PAL.red} strokeWidth="7" strokeLinecap="round" />
    </g>
  ),

  // "de pijn": the pain — Bram squeezes his eyes shut, grimaces and grips his sore upper arm;
  // short red throb marks where it hurts.
  'w.pijn': () => (
    <g>
      <Bust who="bram" x={50} y={124} scale={0.8} emotion="pain" arms="clutch" tilt={-6} bold />
      <Motion x={88} y={98} dir={-40} spread={110} n={3} len={8} gap={10} color={PAL.red} width={4} />
    </g>
  ),

  // "beter": better — Bram feels well again: big smile, a green arrow going up. On the intro card
  // (docs/tekenstijl.md "Beweging", the last round, 5 November 2026) the arrow rises (from his low, sick days up to well again), then the
  // sparkles come.
  // On the intro card it plays once and slowly (it happens once: he gets better).
  'w.beter': () => (
    <g>
      <Bust who="bram" x={46} y={118} scale={0.72} expr="joy" />
      <Move kind="sag" grow={0.25} once>
        <CurveArrow from={[84, 92]} to={[100, 22]} bend={10} color={PAL.ok} width={8} head={13} />
      </Move>
      <Move kind="show">
        <Sparkle x={20} y={24} r={8} />
        <Sparkle x={78} y={18} r={5} color={PAL.yellowShade} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
