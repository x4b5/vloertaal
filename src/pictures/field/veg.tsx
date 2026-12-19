import type { JSX } from 'react';
import { GRIP, Ground, Hand, PAL, SKIN, Shade, Shine } from '../kit';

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

/** A tall green rubber boot seen from the side, toe to the left (as in "de laarzen"); 56 wide and 77 tall at scale 1. */
const boot = (x: number, y: number, s: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shade color={PAL.greenShade} opacity={1} at={[60, 40, 16, 60]}>
      <path d="M29 2H56V70Q56 77 49 77H10Q0 77 0 68Q0 59 12 56Q27 53 29 42Z" fill={PAL.green} />
    </Shade>
    <rect x="27" y="0" width="31" height="9" rx="3" fill="#62bd6f" />
    <Shine d="M35 18V40" width={3.4} opacity={0.4} />
  </g>
);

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
        {/* The ridge: soil, the cut face a step darker, the crest light */}
        <path d="M8 106L32 58Q34 54 38 54H82Q86 54 88 58L112 106Z" fill={PAL.cardDark} />
        <path d="M84 54Q86 54 88 58L112 106H96Z" fill={PAL.woodShade} />
        <path d="M32 58Q34 54 38 54H82Q86 54 88 58L86 61H34Z" fill={PAL.cardShade} />
        {/* Clods in the soil */}
        <path className="pic-fine" d="M30 90H36M74 84H80M88 98H94M24 100H30M70 70H74" stroke={PAL.woodShade} strokeWidth="2.4" />
        {/* The spear in its channel, its tip through the crest */}
        <rect x="42" y="56" width="18" height="48" rx="2" fill={PAL.brown} />
        {spear(51, 102, 56, 11)}
        <path d="M43 56L47 52M59 56L55 52" stroke={PAL.cardDark} strokeWidth="2.4" />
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
  'w.kool': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={104} rx={44} ry={4.5} />
      {/* The outer leaves, spread out and cupped */}
      <path d="M12 82Q8 60 26 52Q34 70 48 92Q26 96 12 82Z" fill={PAL.green} />
      <path d="M108 82Q112 60 94 52Q86 70 72 92Q94 96 108 82Z" fill={PAL.greenShade} />
      <path d="M26 98Q40 84 60 86Q80 84 94 98Q76 106 60 104Q44 106 26 98Z" fill={PAL.green} />
      <path d="M16 80Q26 72 32 64M104 80Q94 72 88 64M42 98Q52 94 60 95M78 98Q70 94 62 95" fill="none" stroke={PAL.lime} strokeWidth="1.8" opacity=".8" />
      {/* The head */}
      <Shade color={PAL.leaf} opacity={0.85} at={[96, 74, 22, 40]}>
        <circle cx="60" cy="62" r="32" fill={PAL.lime} />
      </Shade>
      {/* The wrapped leaves: their edges and veins */}
      <path d="M30 70Q28 42 54 32Q44 50 46 74Q48 88 56 94Q36 90 30 70Z" fill="#b6d47a" />
      <path d="M90 70Q92 46 70 32Q80 52 76 76Q74 88 66 94Q84 88 90 70Z" fill="#a9c96c" />
      <path d="M44 42Q40 56 42 70M38 56L44 58M37 68L42 68" fill="none" stroke={PAL.leaf} strokeWidth="1.6" />
      <path d="M80 44Q84 58 80 74M84 56L80 58M84 68L80 68" fill="none" stroke={PAL.leafShade} strokeWidth="1.6" />
      <path d="M60 31Q62 52 60 76" fill="none" stroke={PAL.leaf} strokeWidth="1.6" />
      <Shine d="M38 44Q44 34 54 31" color={PAL.white} width={3.2} opacity={0.55} />
    </g>
  ),

  // "de aardappel": the potato — a big knobbly tan potato with its eyes, and in front of it a half
  // potato showing its pale-yellow flesh.
  'w.aardappel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={104} rx={46} ry={4.5} />
      <Shade color={PAL.cardShade} opacity={1} at={[96, 78, 26, 36]}>
        <path d="M22 66Q16 46 34 38Q50 30 70 34Q92 34 98 52Q104 70 90 84Q76 98 52 94Q28 92 22 66Z" fill={PAL.card} />
      </Shade>
      {/* Eyes and dents */}
      <g fill="none" stroke={PAL.cardDark} strokeWidth="2">
        <path d="M38 50Q41 48 44 50" />
        <path d="M66 44Q69 42 72 44" />
        <path d="M54 66Q57 64 60 66" />
        <path d="M82 62Q85 60 88 62" />
        <path d="M34 76Q37 74 40 76" />
      </g>
      <g fill={PAL.cardShade}>
        <circle cx="48" cy="58" r="1.6" />
        <circle cx="76" cy="54" r="1.6" />
        <circle cx="64" cy="80" r="1.6" />
      </g>
      <Shine d="M28 60Q30 46 44 40" color={PAL.cardLight} width={4} opacity={0.9} />
      {/* The half potato: skin round the edge, the yellow flesh */}
      <ellipse cx="84" cy="90" rx="22" ry="14" fill={PAL.cardShade} />
      <ellipse cx="83" cy="89" rx="19" ry="11.5" fill={PAL.yellowShine} />
      <ellipse cx="83" cy="89" rx="12" ry="6.5" fill="none" stroke={PAL.yellowLight} strokeWidth="1.6" opacity=".8" />
    </g>
  ),

  // "de modder": the mud — a green rubber boot sunk to the ankle in a wide brown puddle of mud,
  // mud on the boot, thick brown splashes flying up.
  'w.modder': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The puddle: a lighter rim, the wet dark mud */}
      <path d="M8 92Q10 78 36 78Q60 72 86 78Q112 80 112 94Q110 108 80 106Q60 110 34 106Q6 104 8 92Z" fill={PAL.woodShade} />
      <path d="M12 92Q14 82 38 82Q60 77 86 82Q108 84 108 94Q106 104 80 103Q60 106 34 103Q12 101 12 92Z" fill={PAL.brown} />
      <path d="M20 92Q24 88 32 88M84 98Q94 98 98 94" fill="none" stroke={PAL.cardShade} strokeWidth="2.2" opacity=".55" />
      {boot(35, 12, 1.0)}
      {/* Mud on the boot and heaped round its foot */}
      <path d="M38 76Q44 70 50 76Q48 80 42 80Z" fill={PAL.brown} />
      <path d="M72 62Q78 58 82 64Q80 70 76 74Q72 70 72 62Z" fill={PAL.brown} />
      <path d="M26 88Q28 78 38 80Q48 74 60 80Q72 74 84 78Q94 80 94 88Q80 94 60 92Q40 94 26 88Z" fill={PAL.brown} />
      <path d="M38 80Q48 75 58 80" fill="none" stroke={PAL.woodShade} strokeWidth="2" />
      {/* Splashes */}
      <g fill={PAL.brown} stroke={PAL.woodShade} strokeWidth="1.4">
        <circle cx="18" cy="64" r="4" />
        <circle cx="26" cy="54" r="3" />
        <circle cx="102" cy="62" r="4" />
        <circle cx="96" cy="50" r="3" />
        <circle cx="14" cy="76" r="2.6" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
