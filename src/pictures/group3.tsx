import type { JSX } from 'react';
import { Box, ExclaimMark, Ground, Hand, Motion, Move, PAL, Shade, Shine } from './kit';
import { Bust } from './bust';
import { Boot, Glove, HardHat, Vest } from './gear';

/** Word pictures, group 3 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

/** A flame (red outside, orange, yellow core), standing on (cx, base), `h` tall. */
function Flame({ cx = 60, base = 72, h = 64 }: { cx?: number; base?: number; h?: number }) {
  const k = h / 64;
  const outer = 'M0 -64C8 -48 26 -42 26 -20C32 -26 32 -34 30 -38C40 -28 44 -14 38 0H-38C-46 -14 -40 -28 -30 -36C-30 -28 -26 -22 -22 -20C-24 -38 -10 -48 0 -64Z';
  const mid = 'M2 -48C8 -36 22 -30 22 -14C26 -18 27 -22 26 -26C32 -18 32 -8 28 0H-28C-32 -10 -28 -20 -22 -26C-22 -20 -18 -14 -14 -12C-16 -28 -6 -36 2 -48Z';
  const core = 'M0 -30C6 -22 14 -16 14 -6C14 -2 13 0 12 0H-12C-14 -4 -14 -10 -10 -16C-8 -12 -6 -10 -4 -10C-6 -18 -2 -24 0 -30Z';
  return (
    <g transform={`translate(${cx} ${base}) scale(${k})`}>
      <Shade color={PAL.redShade} opacity={1} at={[34, -20, 14, 50]}>
        <path d={outer} fill={PAL.red} />
      </Shade>
      <path d={mid} fill={PAL.orange} />
      <path d={core} fill={PAL.yellow} />
    </g>
  );
}

export default {
  // "de helm": the helmet — a yellow hard hat with its chin strap; the ridge, ribs, vents, the
  // harness and the ratchet knob under the brim say "helmet", not "cap"
  'w.helm': () => (
    <g>
      <Ground cx={60} cy={103} rx={42} ry={4.5} />
      <HardHat x={60} y={81.1} s={1.06} strap />
    </g>
  ),

  // "de handschoenen": the gloves — a pair of orange knitted work gloves: the left one shows its
  // back (dipped fingertips, knuckle pads), the right one its palm with the grey grip coating
  'w.handschoenen': () => (
    <g>
      <Glove x={39} y={100} rotate={-12} s={1.2} />
      <Glove x={81} y={100} rotate={12} s={1.2} side="palm" mirror />
    </g>
  ),

  // "de veiligheidsschoenen": the safety shoes — a pair of boots with steel toe caps
  'w.veiligheidsschoenen': () => (
    <g>
      <Ground cx={60} cy={106} rx={48} ry={4.5} />
      <Boot x={22} y={-6} s={0.84} dark />
      <Boot x={-4} y={6} s={0.96} />
    </g>
  ),

  // "het hesje": the safety vest — an orange hi-vis vest with silver reflective bands, a zip and an
  // ID holder on the chest
  'w.hesje': () => (
    <g>
      <Vest x={60} y={12} s={1} />
    </g>
  ),

  // "de veiligheidsbril": safety glasses (style B, 2 December 2026) — one clear wraparound lens under a
  // yellow brow bar, the side shields with their vent slots at both ends, grey nose pads, and the
  // temples going back: the brow bar and the side shields say "safety glasses", not sunglasses or
  // swimming goggles.
  'w.bril': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The temples, going back from the hinges */}
      <path d="M15 44L25 22M105 44L95 22" stroke={PAL.slate} strokeWidth="5" />
      {/* The side shields */}
      <path d="M15 44L7 50V70L15 76Z" fill={PAL.ice} opacity=".85" />
      <path d="M105 44L113 50V70L105 76Z" fill={PAL.sky} opacity=".55" />
      <path d="M10.5 55V67M109.5 55V67" stroke={PAL.skyShade} strokeWidth="1.6" opacity=".8" />
      {/* The lens: one piece, a notch for the nose */}
      <Shade color={PAL.sky} opacity={0.4} at={[106, 64, 22, 34]}>
        <path d="M14 45H106V62Q106 82 88 82H73Q68 82 66 77L64 71Q60 64 56 71L54 77Q52 82 47 82H32Q14 82 14 62Z" fill={PAL.ice} opacity=".7" />
      </Shade>
      <path d="M14 62Q14 82 32 82H47Q52 82 54 77L56 71Q60 64 64 71L66 77Q68 82 73 82H88Q106 82 106 62" fill="none" stroke={PAL.skyShade} strokeWidth="1.6" opacity=".7" />
      {/* The nose pads */}
      <path d="M55.5 70L52.5 78M64.5 70L67.5 78" stroke={PAL.steel} strokeWidth="3" />
      {/* The brow bar */}
      <path d="M12 38H108Q110 38 110 40V46Q110 48 108 48H12Q10 48 10 46V40Q10 38 12 38Z" fill={PAL.yellow} />
      <path d="M84 38H108Q110 38 110 40V46Q110 48 108 48H84Z" fill={PAL.yellowShade} />
      <path d="M16 41.5H44" stroke={PAL.yellowShine} strokeWidth="2.2" opacity=".9" />
      {/* Glare on the lens */}
      <path d="M24 74L34 54M31 76L38 63M80 74L88 58" stroke={PAL.white} strokeWidth="3" opacity=".75" />
    </g>
  ),

  // "dragen": to wear (clothes, gear) — drawing review 20 December 2026: before, Amina simply had her gear
  // on, with a green tick: that read as "well dressed" or as "het hesje" (the same lesson), and "dragen"
  // also means "to carry". Now the act of putting it on: Amina, in her hi-vis vest, holds her hard hat by
  // its brim with both hands and lowers it onto her head (short lines above it: it comes down). No tick,
  // nothing carried.
  // On the intro card the hat comes down onto her head.
  'w.dragen': () => (
    <g>
      <Bust who="amina" x={56} y={118} scale={0.72} expr="pleased" wear={(
        <g>
          <path d="M24 134C24 114 30 104 40 100L50 112L54 134Z" fill={PAL.orange} />
          <path d="M96 134C96 114 90 104 80 100L70 112L66 134Z" fill={PAL.orange} />
          <path d="M96 134C96 116 92 108 86 103C88 114 88 124 86 134Z" fill={PAL.orangeShade} />
          <path d="M24 122H53M67 122H96" stroke={PAL.silver} strokeWidth="7" />
          <path d="M24 125H53M67 125H96" stroke={PAL.silverShade} strokeWidth="2" />
        </g>
      )} reach={[
        { side: 'l', pose: 'side', x: 32, y: 50, rotate: 6, scale: 0.5, elbow: [16, 82], keep: true, hold: (
          <Move kind="from" dy={-12}>
            <HardHat x={56} y={37} s={0.54} worn />
          </Move>
        ) },
        { side: 'r', pose: 'side', x: 80, y: 50, rotate: -6, scale: 0.5, mirror: true, elbow: [96, 82] },
      ]} />
      {/* Short lines beside the hat: it is coming down */}
      <path d="M18 10V22M94 10V22" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" opacity=".75" />
    </g>
  ),

  // "pas op": watch out — the general warning sign of ISO 7010 (W001): a yellow triangle, point up, with
  // a black edge and a black exclamation mark (a tapering bar over a dot). Drawn like "hoogspanning"
  // (src/pictures/veilig2), so all warning signs look alike apart from their symbol.
  'w.pasop': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The depth edge, a thin yellow rim (so the black edge also reads on the dark card), the black
          edge and the yellow field */}
      <path d="M60 17L105 97H15Z" fill={PAL.yellowDark} stroke={PAL.yellowDark} strokeWidth="16" transform="translate(0 3.5)" />
      <path d="M60 17L105 97H15Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="16" />
      <path d="M60 17L105 97H15Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="9" />
      <path d="M60 30L94 91H26Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="4" />
      <path d="M77 60L94 91H60Z" fill={PAL.yellowShade} opacity=".55" />
      {/* The exclamation mark */}
      <path d="M56 50H64L62 74H58Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="2" />
      <circle cx="60" cy="82" r="4.4" fill={PAL.ink} />
      <Shine d="M46 42L36 60" color={PAL.yellowShine} width={4} opacity={0.9} />
    </g>
  ),

  // "stop": a red octagon with a raised flat hand (the stop gesture)
  'w.stop': () => (
    <g>
      <path d="M43 12H77L106 41V75L77 104H43L14 75V41Z" fill={PAL.redShade} stroke={PAL.redShade} strokeWidth="6" strokeLinejoin="round" transform="translate(0 4)" />
      <Shade color={PAL.redShade} opacity={1} at={[112, 60, 22, 60]}>
        <path d="M43 12H77L106 41V75L77 104H43L14 75V41Z" fill={PAL.red} stroke={PAL.red} strokeWidth="6" strokeLinejoin="round" />
      </Shade>
      <path d="M45 18H75L100 43V73L75 98H45L20 73V43Z" fill="none" stroke={PAL.white} strokeWidth="3.4" strokeLinejoin="round" opacity=".9" />
      <Hand pose="open" x={60} y={90} scale={1.12} skin={[PAL.white, PAL.paperShade]} />
    </g>
  ),

  // "help": Jada calls for help — both arms up, waving her hands. Drawing review 20 December 2026: with a
  // calm face the raised arms read as "hooray"; now her face is afraid (brows pulled up), her mouth wide
  // open in a shout, and short red shout lines come out of her mouth on both sides.
  'w.help': () => (
    <g>
      {/* Arms raised high in a V, from her shoulders (6 December 2026): the kit's open hands, about
          as long as her face */}
      <Bust who="jada" x={60} y={124} scale={0.62} emotion="afraid" reach={[
        { side: 'l', mirror: true, x: 25, y: 60, rotate: -16, scale: 0.6, elbow: [30, 85] },
        { side: 'r', x: 95, y: 60, rotate: 16, scale: 0.6, elbow: [90, 85] },
      ]} />
      {/* The mouth wide open: a shout */}
      <g transform="translate(60 124) scale(0.62) translate(-60 -134)">
        <path d="M54.6 74.4Q60 72.6 65.4 74.4Q65.4 81.6 60 82.4Q54.6 81.6 54.6 74.4Z" fill="#5a2a24" />
        <path d="M56.6 80.2Q60 78.4 63.4 80.2Q62 82 60 82.2Q58 82 56.6 80.2Z" fill="#c0605a" />
      </g>
      {/* Shout lines out of her mouth, both sides */}
      <Motion x={60} y={87} dir={180} spread={40} n={3} len={4.6} gap={14.6} color={PAL.red} width={2.8} />
      <Motion x={60} y={87} dir={0} spread={40} n={3} len={4.6} gap={14.6} color={PAL.red} width={2.8} />
      {/* Waving lines by her hands */}
      <Motion x={14} y={26} dir={-150} spread={70} n={3} len={7} gap={5} color={PAL.red} width={3.4} />
      <Motion x={106} y={26} dir={-30} spread={70} n={3} len={7} gap={5} color={PAL.red} width={3.4} />
      <ExclaimMark x={60} y={22} size={26} color={PAL.red} />
    </g>
  ),

  // "de brand": the fire — big flames coming out of a cardboard box
  // On the intro card the flames flare up out of the box, three rounds.
  'w.brand': () => (
    <g>
      <Ground cx={58} cy={104} rx={40} ry={5} />
      <Move kind="sag" grow={0.5}>
        <Flame cx={58} base={74} h={64} />
      </Move>
      <Box x={24} y={68} w={56} h={34} depth={14} tape={false} />
    </g>
  ),

  // "de nooduitgang": the emergency exit — the green sign of ISO 7010 (E001/E002): a figure runs to a
  // door, an arrow points out. The same safety green as the other green signs (style B: PAL.ok, small
  // corners); "de pijl" (src/pictures/veilig2) is the arrow alone.
  'w.nooduitgang': () => (
    <g>
      <rect x="10" y="24" width="100" height="76" rx="4" fill={PAL.okShade} transform="translate(0 4)" />
      <rect x="10" y="24" width="100" height="76" rx="4" fill={PAL.ok} />
      {/* Door frame with the dark doorway */}
      <rect x="74" y="34" width="28" height="56" rx="1.5" fill={PAL.white} />
      <rect x="80" y="40" width="16" height="50" rx="1" fill={PAL.okShade} />
      {/* Running figure */}
      <g stroke={PAL.white} strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M56 50L48 68" />
        <path d="M54 54L62 60L70 54M54 54L44 52L38 58" />
        <path d="M48 68L58 74L58 86M48 68L40 78L30 78" />
      </g>
      <circle cx="61" cy="42" r="6" fill={PAL.white} />
      {/* Arrow */}
      <path d="M18 90H40" stroke={PAL.white} strokeWidth="5" strokeLinecap="round" />
      <path d="M38 84L46 90L38 96Z" fill={PAL.white} stroke={PAL.white} strokeWidth="3" strokeLinejoin="round" />
      <Shine d="M18 40Q18 32 26 32" width={3.5} opacity={0.5} />
    </g>
  ),

  // "het ongeluk": the accident — a box falls on Bram's head, he reels sideways
  // with his eyes squeezed shut in pain (style B: short red impact lines instead of a comic crash star)
  'w.ongeluk': () => (
    <g>
      {/* Bram knocked sideways */}
      <g transform="rotate(-20 46 124)">
        <Bust who="bram" x={48} y={128} scale={0.68} emotion="pain" bold />
      </g>
      {/* Where the box hits his helmet: short impact lines (style B: no comic crash star) */}
      <Motion x={58} y={44} dir={-150} spread={110} n={4} len={9} gap={8} color={PAL.red} width={3.6} />
      {/* The falling box, tilted, coming down from above */}
      <g transform="rotate(28 76 34)">
        <Box x={64} y={18} w={26} h={22} depth={8} />
      </g>
      <path d="M82 13V6M94 17V10" stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
