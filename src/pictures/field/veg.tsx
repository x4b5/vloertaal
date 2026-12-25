import { kool } from '../echt/hapje';
import { aspergebed } from '../echt/stoffen';
import { modder } from '../echt/stoffen';
import type { JSX } from 'react';
import { GRIP, Ground, Hand, PAL, SKIN, Shine } from '../kit';
import { aardappel } from '../echt/eten';

/**
 * Word pictures of "Vegetables from the field" (u.field, l.veg). Shown side by side as answer
 * choices, so each has its own main shape and colour: the asparagus (a bundle of white spears tied
 * with a blue band), to cut asparagus (a long asparagus knife pushed down into a cut-open ridge of
 * soil beside a white spear), the leek (one long leek, white below and fanning dark-green leaves
 * above, roots at the foot), the cabbage (one round pale-green head in its outer leaves), the potato
 * (a tan potato with its eyes, and a half one with yellow flesh) and the mud (a green rubber boot
 * sunk in a brown puddle, splashes flying).
 */

/** White asparagus: a lighter step of the packing-tape cream (`PAL.tape`), and its shade. */
const IVORY = '#f5eedc';
const IVORY_SHADE = '#dccba6';

/** A white asparagus spear standing on its cut end at (x, yb), `len` long and `w` wide: a closed bud tip with scales. */
const spear = (x: number, yb: number, len: number, w: number, back = false) => {
  const yt = yb - len;
  const h = w / 2;
  const [c, sh] = back ? [IVORY_SHADE, '#c7b48b'] : [IVORY, IVORY_SHADE];
  return (
    <g>
      <path d={`M${x - h} ${yb}V${yt + w * 1.3}Q${x - h} ${yt} ${x} ${yt - 1}Q${x + h} ${yt} ${x + h} ${yt + w * 1.3}V${yb}Z`} fill={c} />
      <path d={`M${x + h * 0.25} ${yb}V${yt + w * 1.2}Q${x + h * 0.4} ${yt + w * 0.3} ${x} ${yt - 1}Q${x + h} ${yt} ${x + h} ${yt + w * 1.3}V${yb}Z`} fill={sh} />
      {/* Scales on the bud and further down the spear */}
      <path d={`M${x - h} ${yt + w * 1.5}Q${x} ${yt + w * 0.9} ${x + h} ${yt + w * 1.5}M${x - h * 0.7} ${yt + w * 2.6}L${x - h * 0.1} ${yt + w * 2.1}M${x + h * 0.7} ${yt + w * 4}L${x + h * 0.1} ${yt + w * 3.5}`} fill="none" stroke={back ? '#b29d72' : IVORY_SHADE} strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
};

export default {
  // "de asperge": the asparagus — a bundle of white asparagus spears with closed bud tips and cut
  // ends, fanning out a little above and below a blue band round the middle.
  'w.asperge': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={106} rx={30} ry={4} />
      {[[-9, 44], [-3, 52], [3, 68], [9, 76]].map(([a, x]) => (
        <g key={x} transform={`rotate(${a} 60 76)`}>{spear(x, 104, 90, 11, true)}</g>
      ))}
      {[[-7, 39], [-1, 51], [3, 62], [8, 73], [12, 84]].map(([a, x], i) => (
        <g key={x} transform={`rotate(${a} 60 76)`}>{spear(x, 105 - (i % 2) * 2, 88 - (i % 2) * 4, 11)}</g>
      ))}
      {/* The band */}
      <path d="M33 72Q60 66 89 72V82Q60 76 33 82Z" fill={PAL.blue} />
      <path d="M70 69.4Q80 70 89 72V82Q80 80 70 79.4Z" fill={PAL.blueShade} />
      <Shine d="M42 30V60" width={2.6} opacity={0.7} />
    </g>
  ),

  // "steken": to cut out asparagus with the long asparagus knife — a ridge of soil, cut open to show
  // a white spear in it whose tip just breaks the top; a hand pushes the long, narrow knife with its
  // notched blade down through the soil to the foot of the spear.
  'w.steken': () => {
    // The knife runs from the end of its handle at (96, 18) down to its blade at about (57, 96)
    const ang = 26.6;
    const rad = (ang * Math.PI) / 180;
    const along = (d: number): [number, number] => [96 - Math.sin(rad) * d, 18 + Math.cos(rad) * d];
    const grip = along(10);
    const s = 0.8;
    const t = -(90 - ang);
    const tr = (t * Math.PI) / 180;
    // the wrist, so that the hand's grip (GRIP in its own box) lands on the handle
    const wrist: [number, number] = [grip[0] + Math.sin(tr) * GRIP[1] * s, grip[1] - Math.cos(tr) * GRIP[1] * s];
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The ridge, cut open: soil, the spear in it */}
        {aspergebed()}
        {/* The knife: wooden handle, steel ferrule, a long shank, a notched blade */}
        <g transform={`translate(96 18) rotate(${ang})`}>
          <rect x="-4.5" y="0" width="9" height="22" rx="2" fill={PAL.wood} />
          <rect x="1.5" y="0" width="3" height="22" rx="1.5" fill={PAL.woodShade} />
          <rect x="-3.5" y="21" width="7" height="4" rx="1" fill={PAL.steelDark} />
          <rect x="-1.8" y="24" width="3.6" height="50" fill={PAL.steel} />
          <path d="M-1.8 72L-4 76V88L-1.5 86L0 89L1.5 86L4 88V76L1.8 72Z" fill={PAL.steel} />
          <path d="M0.8 24V72L4 76V88L1.5 86Z" fill={PAL.steelDark} opacity=".6" />
        </g>
        <Hand pose="grip" x={wrist[0]} y={wrist[1]} rotate={t} scale={s} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={64} />
      </g>
    );
  },

  // "de prei": the leek — one long leek, slanting: a thick white shaft with its roots at the foot,
  // turning light green, then a fan of flat dark-green leaves.
  'w.prei': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(60 61) scale(.9) rotate(32) translate(-60 -59)">
        {/* The leaves: flat blades fanning out, each with its fold */}
        <path d="M54 46Q42 28 30 8Q33 4 38 6Q50 24 60 44Z" fill={PAL.greenShade} />
        <path d="M62 44Q70 24 86 8Q91 9 92 14Q78 30 68 48Z" fill={PAL.green} />
        <path d="M54 48Q56 24 56 2Q60 -1 64 2Q66 24 66 48Z" fill={PAL.green} />
        <path d="M60 46V4" stroke={PAL.greenShade} strokeWidth="1.6" />
        <path d="M65 44Q74 28 88 12" fill="none" stroke={PAL.greenShade} strokeWidth="1.6" />
        {/* Where white turns into green */}
        <path d="M49 60V50Q49 44 54 44H66Q71 44 71 50V60Z" fill={PAL.leaf} />
        <path d="M49 66V58Q49 54 52 54H68Q71 54 71 58V66Z" fill={PAL.lime} />
        {/* The white shaft and the root plate */}
        <path d="M49 64H71V100Q71 104 67 104H53Q49 104 49 100Z" fill={IVORY} />
        <path d="M63 64H71V100Q71 104 67 104H63Z" fill={IVORY_SHADE} />
        <path d="M54 72V96" stroke={PAL.white} strokeWidth="2.6" opacity=".8" />
        <path d="M50 104H70V107H50Z" fill={IVORY_SHADE} />
        <path d="M52 107L48 116M56 107L55 117M60 107V118M64 107L65 117M68 107L72 116" stroke={PAL.cardShade} strokeWidth="1.8" />
      </g>
    </g>
  ),

  // "de kool": the cabbage — one round pale-green head with the edges of its wrapped leaves,
  // sitting in its spread darker outer leaves with their pale veins.
  'w.kool': () => kool(),
  'w.aardappel': aardappel,

  // "de modder": the mud — a green rubber boot sunk to the ankle in a wide brown puddle of mud,
  // mud on the boot, thick brown splashes flying up.
  'w.modder': modder,
} as Record<string, () => JSX.Element>;
