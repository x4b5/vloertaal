import { Film, Strijkt } from './film';
import { schaarhelft, schaarschroef, takBoven, takOnder } from './echt/tuin';
import { akker } from './echt/slotronde';
import { plantblad } from './echt/groei';
import { rijpeTomaat } from './echt/voedsel';
import { Wolk, Zon } from './echt/vast';
import { stengel } from './echt/allerlei';
import { bloem } from './echt/markt';
import { type JSX } from 'react';
import { Tick } from './kitMeer';
import { Motion, Move, PAL } from './kit';
import { tomaat } from './echt/eten';
import { laarzen } from './echt/spullen';
import { regenpak } from './echt/textiel';
import { Valt } from './stroomt';

/**
 * Word pictures, group 47 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The sector lessons of 14 November 2026: Tuinbouw (u.kas: l.plantcare, l.outdoors).
 *  - "Caring for the plant" (l.plantcare): the leaf (one big bright-green leaf, slanted, with its
 *    midrib), the stem (one thick dark-green upright stem with nodes on a growing block; its
 *    leaves are small and pale), the flower (a yellow star with an orange heart), to cut (red
 *    scissors, open, round a leaf stalk; the leaf drops off), the tomato (one big red ball with a
 *    green crown) and ripe (two tomatoes: the big red one has a tick, the small one is still
 *    green). Leaf, stem and flower differ in shape and colour; the tomato is one ball, "ripe" is
 *    a pair with a blue badge.
 *  - "Working outside" (l.outdoors): the field (a framed view: green crop rows over brown soil
 *    running to a horizon under a blue sky), the rain (a light grey cloud, many blue drops), the
 *    sun (one big yellow disc with rays, nothing else: "de hitte" has a thermometer, "het weer" a
 *    cloud), the boots (a pair of tall green rubber boots; the safety shoes are low and brown),
 *    the rain suit (a yellow hooded jacket over yellow trousers, drops around it) and the
 *    thunderstorm (a dark cloud with a big yellow bolt, no drops).
 */

/** A rain drop, its point up, centred on (x, y). */
function Drop({ x, y, s = 1, slant = 18 }: { x: number; y: number; s?: number; slant?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${slant}) scale(${s})`}>
      <path d="M0 -9Q6 -1 6 3A6 6 0 0 1 -6 3Q-6 -1 0 -9Z" fill={PAL.sky} />
      <path d="M0 -9Q6 -1 6 3A6 6 0 0 1 0 9Z" fill={PAL.skyShade} opacity=".55" />
    </g>
  );
}

export default {
  // "het blad": the leaf — one big bright-green leaf, slanted, with a midrib, veins and a stalk
  'w.plantblad': () => plantblad(),

  // "de stengel": the stem — one thick dark-green stem with nodes, upright on a growing block; the
  // leaves on its side shoots are small and pale
  'w.stengel': () => (
    <g>
      {stengel()}
    </g>
  ),

  // "de bloem": the flower — a yellow star of five petals with an orange heart on a short stalk
  'w.bloem': bloem,

  // "knippen": to cut with scissors — open red scissors round a leaf stalk; the cut leaf drops off.
  // On the intro card the blades close in from wide open (a snip), and the cut leaf drops.
  'w.knippen': () => (
    <g>
      {takBoven()}
      <Move kind="drop" dy={-16}>{takOnder()}</Move>
      <Motion x={98} y={62} dir={0} spread={50} n={3} len={7} gap={4} />
      <g transform="translate(-8 2)">
        <Strijkt zaag n={2} ms={1300} turn={25} at={[60, 60]}><g transform="translate(60 60) rotate(14) scale(1 -1) translate(-60 -60)">{schaarhelft()}</g></Strijkt>
        <Strijkt zaag n={2} ms={1300} turn={-25} at={[60, 60]}><g transform="rotate(-14 60 60)">{schaarhelft()}</g></Strijkt>
        {schaarschroef()}
      </g>
    </g>
  ),

  // "de tomaat": the tomato — one big red tomato with its green crown
  'w.tomaat': tomaat,

  // "rijp": ripe — a big red tomato with a tick; the small one next to it is still green
  'w.rijp': () => (
    <g>
      {rijpeTomaat()}
      <Tick x={94} y={24} r={15} />
    </g>
  ),
  'w.land': () => akker(),

  // "de regen": the rain — a light grey cloud with many blue drops falling from it.
  // On the intro card the drops fall out of the cloud.
  'w.regen': () => (
    <g>
      <Valt h={38} vak={[0, 62, 120, 54]}>
        <Drop x={30} y={82} />
        <Drop x={54} y={82} />
        <Drop x={78} y={82} />
        <Drop x={40} y={101} />
        <Drop x={64} y={101} />
        <Drop x={88} y={101} />
      </Valt>
      <Wolk x={12} y={18} w={96} h={58} fill={PAL.white} shade="#aebac3" />
    </g>
  ),

  // "de zon": the sun — one big yellow sun with rays, nothing else
  'w.zon': () => <Zon cx={60} cy={60} r={27} />,

  // "de laarzen": the boots — a pair of tall green rubber boots
  'w.laarzen': laarzen,

  // "het regenpak": the rain suit — a yellow jacket with a hood over yellow trousers, drops around
  // On the intro card: the rain drops fall past the suit, three rounds (it keeps raining).
  'w.regenpak': () => (
    <g>
      {regenpak()}
      <Valt h={130} n={3} ms={3900} vak={[0, 0, 120, 120]}>
        <Drop x={20} y={24} s={0.8} />
        <Drop x={98} y={22} s={0.8} />
        <Drop x={104} y={88} s={0.8} />
        <Drop x={18} y={92} s={0.8} />
      </Valt>
    </g>
  ),

  // "het onweer": the thunderstorm — a dark cloud with a big yellow lightning bolt
  'w.onweer': () => (
    <Film ms={3000} draw={(t) => {
      // The lightning flashes twice, then it stays
      const flits = (t > 0.14 && t < 0.24) || (t > 0.5 && t < 0.6) || t > 0.78;
      return (
        <g>
          <Wolk x={12} y={18} w={96} h={58} fill="#6c7a86" shade={PAL.slate} />
          {flits && <>
          <path d="M60 56L40 86H54L46 110L80 76H65L76 56Z" fill={PAL.yellowShade} transform="translate(2 1.5)" />
          <path d="M60 56L40 86H54L46 110L80 76H65L76 56Z" fill={PAL.yellow} strokeLinejoin="round" stroke={PAL.yellow} strokeWidth="1.5" />
          </>}
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
