import { veiligheidsbril } from './echt/tiende';
import { veiligheidsschoenen } from './echt/zesde';
import { stopbord } from './echt/borden';
import { vluchtman } from './echt/borden';
import { vuur, vuurdoos } from './echt/werkspul';
import type { JSX } from 'react';
import { ExclaimMark } from './kitMeer';
import { Box, Ground, Motion, Move, PAL, r1, Shine } from './kit';
import { Bust, HelmOp } from './bust';
import { Glove, HardHat, Vest } from './gear';
import { Film } from './film';
import { recht, zacht } from './gang';
import { Brandt } from './stroomt';

/** Word pictures, group 3 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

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
      <Glove x={36} y={95} rotate={-4} s={1.06} />
      <Glove x={84} y={95} rotate={4} s={1.06} side="palm" mirror />
    </g>
  ),

  // "de veiligheidsschoenen": the safety shoes — a pair of boots with steel toe caps
  'w.veiligheidsschoenen': veiligheidsschoenen,

  // "het hesje": the safety vest — an orange hi-vis vest with silver reflective bands, a zip and an
  // ID holder on the chest
  'w.hesje': () => (
    <g>
      <Vest x={60} y={12} s={1} />
    </g>
  ),

  // "de veiligheidsbril": safety glasses — one clear wraparound lens under a yellow brow bar, seen a
  // little from the side, with a side shield and both arms going back: safety glasses, not sunglasses or
  // swimming goggles.
  'w.bril': () => veiligheidsbril(),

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
      )} />
      {/* The hat goes on her head */}
      <Move kind="from" dy={-12}>
        <HelmOp x={56} y={118} scale={0.72} ruim />
      </Move>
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
  'w.stop': stopbord,

  // "help": Jada calls for help — both arms up, waving her hands. Drawing review 20 December 2026: with a
  // calm face the raised arms read as "hooray"; now her face is afraid (brows pulled up), her mouth wide
  // open in a shout, and short red shout lines come out of her mouth on both sides.
  'w.help': () => (
    <g>
      {/* Arms raised high in a V, from her shoulders (6 December 2026): the kit's open hands, about
          as long as her face */}
      <Film ms={3600} draw={(t) => {
        // Both arms wave wide, from the elbows, in and out
        const z = -Math.sin(t * Math.PI * 8);
        const [dx, dy, h] = [r1(6 * z), r1(Math.abs(z)), r1(15 * z)];
        return <Bust who="jada" x={60} y={124} scale={0.68} emotion="afraid" talk bold reach={[
        { side: 'l', mirror: true, x: 23 - dx, y: 65 + dy, rotate: -14 - h, scale: 0.6, elbow: [25, 90] },
        { side: 'r', x: 97 + dx, y: 65 + dy, rotate: 14 + h, scale: 0.6, elbow: [95, 90] },
      ]} />;
      }} />
      {/* Shout lines out of her mouth, both sides */}
      <Motion x={60} y={83} dir={180} spread={40} n={3} len={4.6} gap={19} color={PAL.red} width={2.8} />
      <Motion x={60} y={83} dir={0} spread={40} n={3} len={4.6} gap={19} color={PAL.red} width={2.8} />
      {/* Waving lines by her hands */}
      <Motion x={13} y={31} dir={-150} spread={70} n={3} len={7} gap={5} color={PAL.red} width={3.4} />
      <Motion x={107} y={31} dir={-30} spread={70} n={3} len={7} gap={5} color={PAL.red} width={3.4} />
      <ExclaimMark x={60} y={22} size={26} color={PAL.red} />
    </g>
  ),

  // "de brand": the fire — big flames coming out of a cardboard box
  // On the intro card the flames flare up out of the box, three rounds.
  'w.brand': () => (
    <g>
      <Brandt at={[60, 78]} van={0.35}>{vuur()}</Brandt>
      {vuurdoos()}
    </g>
  ),
  'w.nooduitgang': () => (
    <g>
      <rect x="6" y="25" width="110" height="74" rx="2.5" fill={PAL.okShade} />
      <rect x="5" y="22" width="110" height="74" rx="2.5" fill={PAL.ok} />
      {vluchtman(8.5, 23.5, 0.455)}
      <path d="M83 59H105M95 47L107 59L95 71" fill="none" stroke={PAL.white} strokeWidth="6.4" />
    </g>
  ),

  // "het ongeluk": the accident — a box falls on Bram's head, he reels sideways
  // with his eyes squeezed shut in pain (style B: short red impact lines instead of a comic crash star)
  'w.ongeluk': () => (
    <Film ms={2400} draw={(t) => {
      // The box comes down on the helmet and jumps off it; the head goes with the blow
      const [x, y, h] = t < 0.46 ? [-15, 14 - 74 * (1 - recht(t, 0.14, 0.46) ** 2), -30] : [-15 + 15 * zacht(t, 0.46, 0.8), 14 - 14 * zacht(t, 0.46, 0.8), -30 + 30 * zacht(t, 0.46, 0.8)];
      const klap = zacht(t, 0.44, 0.6);
      return (
        <g>
          {/* Bram knocked sideways */}
          <g transform={`rotate(${r1(-20 * klap)} 46 124)`}>
            <Bust who="bram" x={48} y={128} scale={0.68} expr="neutral" emotion={klap > 0.2 ? 'pain' : undefined} bold />
          </g>
          {/* Where the box hits his helmet: short impact lines (style B: no comic crash star) */}
          {klap >= 1 && <Motion x={58} y={44} dir={-150} spread={110} n={4} len={9} gap={8} color={PAL.red} width={3.6} />}
          {/* The falling box, tilted, coming down from above */}
          <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(28 + h)} 76 34)`}>
            <Box x={64} y={18} w={26} h={22} depth={8} />
          </g>
          <path d="M82 13V6M94 17V10" opacity={t < 0.8 ? 0 : 1} stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
