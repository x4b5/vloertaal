import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN, Shade, Shine } from '../kit';

/**
 * Word pictures of "Picking fruit" (u.field, l.fruit). The six are shown side by side as answer
 * choices, so each has its own main shape: the strawberry (one big red berry, wide at the top and
 * pointed at the bottom, yellow seeds and a green crown), the apple (one big shiny red apple with
 * its stalk and leaf), the orchard (two rows of small apple trees on a strip of grass), to pick (a
 * hand round an apple that still hangs on its leafy branch), the box (a wooden fruit box of
 * slats, full of apples; "de krat" is the green plastic crate) and rotten (a brown, sunken apple
 * with grey mould and a fly).
 */

/** The outline of an apple centred on (x, y), r its half width: two lobes, a dimple top and bottom. */
const appleD = (x: number, y: number, r: number) => {
  const p = (dx: number, dy: number) => `${Math.round((x + dx * r) * 10) / 10} ${Math.round((y + dy * r) * 10) / 10}`;
  return (
    `M${p(0, -0.66)}C${p(0.3, -1.02)} ${p(1, -1)} ${p(1, -0.2)}` +
    `C${p(1, 0.55)} ${p(0.58, 1)} ${p(0.26, 0.96)}Q${p(0, 0.88)} ${p(-0.26, 0.96)}` +
    `C${p(-0.58, 1)} ${p(-1, 0.55)} ${p(-1, -0.2)}C${p(-1, -1)} ${p(-0.3, -1.02)} ${p(0, -0.66)}Z`
  );
};

/** A leaf from its stalk at (x, y), `len` long, pointing `deg` degrees (0 = right), with its midrib. */
const leaf = (x: number, y: number, len: number, deg: number, c: string = PAL.leaf, rib: string = PAL.leafShade) => (
  <g transform={`translate(${x} ${y}) rotate(${deg})`}>
    <path d={`M0 0Q${len * 0.45} ${-len * 0.38} ${len} 0Q${len * 0.45} ${len * 0.38} 0 0Z`} fill={c} />
    <path d={`M2 0H${len * 0.78}`} stroke={rib} strokeWidth={Math.max(1.2, len * 0.06)} strokeLinecap="round" />
  </g>
);

/** A red apple centred on (x, y), r its half width; `stalk` and `leafy` add its stalk and a leaf. */
function Apple({ x, y, r, stalk = true, leafy = false }: { x: number; y: number; r: number; stalk?: boolean; leafy?: boolean }) {
  return (
    <g>
      {stalk && <path d={`M${x} ${y - r * 0.6}Q${x} ${y - r * 0.95} ${x + r * 0.22} ${y - r * 1.18}`} fill="none" stroke={PAL.brown} strokeWidth={Math.max(1.6, r * 0.13)} strokeLinecap="round" />}
      {leafy && leaf(x + r * 0.08, y - r * 0.92, r * 0.78, -28, PAL.leaf, PAL.leafShade)}
      <Shade color={PAL.redShade} opacity={1} at={[x + r * 0.95, y + r * 0.25, r * 0.55, r * 1.3]}>
        <path d={appleD(x, y, r)} fill={PAL.red} />
      </Shade>
      <Shine d={`M${x - r * 0.72} ${y - r * 0.02}Q${x - r * 0.7} ${y - r * 0.5} ${x - r * 0.36} ${y - r * 0.66}`} width={Math.max(1.8, r * 0.12)} opacity={0.6} />
    </g>
  );
}

/** A small fruit tree on the ground at (x, y): a trunk under a round crown with apples in it. */
const tree = (x: number, y: number, s: number, far = false) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="0" rx="13" ry="2.6" fill="#000" opacity=".14" />
    <path d="M-2.6 0L-2.2 -16H2.2L2.6 0Z" fill={far ? PAL.woodShade : PAL.wood} />
    <path d="M0 -14L-6 -22M0 -15L6 -23" stroke={far ? PAL.woodShade : PAL.wood} strokeWidth="2.6" strokeLinecap="round" />
    <Shade color={far ? PAL.okShade : PAL.greenShade} opacity={1} at={[14, -26, 9, 18]}>
      <circle cx="0" cy="-32" r="15" fill={far ? PAL.greenShade : PAL.green} />
      <circle cx="-9" cy="-24" r="9" fill={far ? PAL.greenShade : PAL.green} />
      <circle cx="9" cy="-24" r="9" fill={far ? PAL.greenShade : PAL.green} />
    </Shade>
    {[[-7, -36], [5, -40], [8, -27], [-6, -24], [0, -30]].map(([ax, ay]) => (
      <circle key={`${ax}${ay}`} cx={ax} cy={ay} r="3.3" fill={PAL.red} />
    ))}
  </g>
);

export default {
  // "de aardbei": the strawberry — one big red berry, wide at the top and pointed at the bottom,
  // dotted with yellow seeds, under its green crown of pointed leaves and a short stalk.
  'w.aardbei': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={105} rx={26} ry={4} />
      <Shade color={PAL.redShade} opacity={1} at={[94, 64, 22, 46]}>
        <path d="M60 104C44 98 22 76 22 54C22 38 38 32 60 36C82 32 98 38 98 54C98 76 76 98 60 104Z" fill={PAL.red} />
      </Shade>
      {/* The seeds, in rows that follow the berry */}
      {[
        [38, 52], [52, 50], [68, 50], [82, 52],
        [32, 64], [46, 63], [60, 62], [74, 63], [88, 64],
        [40, 76], [54, 75], [68, 75], [80, 76],
        [48, 87], [60, 87], [72, 87], [60, 97],
      ].map(([sx, sy]) => (
        <ellipse key={`${sx}-${sy}`} cx={sx} cy={sy} rx="1.7" ry="2.7" fill={PAL.yellowLight} transform={`rotate(${(sx - 60) * 0.5} ${sx} ${sy})`} />
      ))}
      <Shine d="M30 56Q30 46 38 43" width={4} opacity={0.55} />
      {/* The crown: pointed leaves spread over the top, and the stalk */}
      <g fill={PAL.green}>
        <path d="M60 40L30 38Q40 30 54 33Z" />
        <path d="M60 40L90 38Q80 30 66 33Z" fill={PAL.greenShade} />
        <path d="M60 41L40 52Q44 40 56 37Z" />
        <path d="M60 41L80 52Q76 40 64 37Z" fill={PAL.greenShade} />
        <path d="M60 42L56 30Q60 26 64 30Z" />
        <path d="M60 42L50 28Q48 34 54 39Z" fill={PAL.leaf} />
      </g>
      <path d="M60 34Q60 22 66 14" fill="none" stroke={PAL.greenShade} strokeWidth="4.4" />
    </g>
  ),

  // "de appel": the apple — one big shiny red apple with its brown stalk and a green leaf.
  'w.appel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={104} rx={30} ry={4.5} />
      <Apple x={60} y={66} r={38} leafy />
    </g>
  ),

  // "de boomgaard": the orchard — two rows of small apple trees, red apples in every crown, on a
  // strip of grass: the back row smaller and darker (further away), the front row large.
  'w.boomgaard': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M22 48H98Q101 48 102 51L113 101Q114 106 109 106H11Q6 106 7 101L18 51Q19 48 22 48Z" fill={PAL.lime} />
      {tree(26, 58, 0.68, true)}
      {tree(50, 58, 0.68, true)}
      {tree(74, 58, 0.68, true)}
      {tree(98, 58, 0.68, true)}
      {tree(24, 100, 1.08)}
      {tree(60, 100, 1.08)}
      {tree(96, 100, 1.08)}
    </g>
  ),

  // "plukken": to pick (fruit, by hand) — a hand closes round a red apple that still hangs by its
  // stalk on a leafy branch, to take it off.
  'w.plukken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The branch across the top, with its leaves */}
      <path d="M6 30Q40 22 70 26Q92 28 114 18" fill="none" stroke={PAL.wood} strokeWidth="6" />
      <path d="M8 33Q40 25 70 29Q92 31 114 21" fill="none" stroke={PAL.woodShade} strokeWidth="2" opacity=".8" />
      {leaf(24, 26, 22, -120, PAL.green, PAL.greenShade)}
      {leaf(30, 27, 20, 160, PAL.leaf, PAL.leafShade)}
      {leaf(90, 26, 22, -60, PAL.leaf, PAL.leafShade)}
      {leaf(98, 24, 20, 30, PAL.green, PAL.greenShade)}
      {leaf(48, 25, 18, -70, PAL.leaf, PAL.leafShade)}
      {/* The apple on its stalk, and the hand round it */}
      <path d="M62 27Q61 34 60 42" fill="none" stroke={PAL.brown} strokeWidth="2.6" />
      {leaf(66, 27, 18, 40, PAL.green, PAL.greenShade)}
      <Apple x={60} y={62} r={23} stalk={false} />
      <Hand pose="hold" x={64} y={96} rotate={4} scale={0.95} skin={SKIN.jada} sleeve={[PAL.blue, PAL.blueShade]} arm={36} />
    </g>
  ),

  // "de kist": the box (for fruit) — a wooden fruit box of light slats with dark gaps between them
  // and a hand-hold cut in its end, heaped with red apples. Clearly not "de krat" (a green plastic
  // crate with a handle slot).
  'w.kist': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={106} rx={50} ry={4} />
      {/* The inside (back wall), and the apples heaped in it */}
      <path d="M12 52L26 40H110L96 52Z" fill={PAL.woodShade} />
      <Apple x={26} y={44} r={9} stalk={false} />
      <Apple x={44} y={40} r={10} />
      <Apple x={63} y={41} r={10} stalk={false} />
      <Apple x={82} y={40} r={10} />
      <Apple x={97} y={44} r={8.5} stalk={false} />
      <Apple x={36} y={50} r={9} stalk={false} />
      <Apple x={55} y={50} r={9.5} />
      <Apple x={74} y={50} r={9.5} stalk={false} />
      <Apple x={90} y={51} r={8} stalk={false} />
      {/* The end: slats in shade, with a hand-hold */}
      <path d="M96 52L110 40V90L96 102Z" fill={PAL.cardDark} />
      <path d="M96 54L110 42V50L96 62Z M96 66L110 54V64L96 76Z M96 80L110 68V78L96 90Z M96 94L110 82V90L96 102Z" fill={PAL.woodShade} />
      <path d="M100 60L106 55" stroke={PAL.brown} strokeWidth="3.4" />
      {/* The front: three wide slats with dark gaps, the corner posts behind them */}
      <rect x="12" y="52" width="84" height="50" rx="1.5" fill={PAL.cardDark} />
      <rect x="14" y="52" width="6" height="50" fill={PAL.woodShade} />
      <rect x="88" y="52" width="6" height="50" fill={PAL.woodShade} />
      {[52, 69, 86].map((sy) => (
        <g key={sy}>
          <rect x="12" y={sy} width="84" height="14" rx="1.5" fill={PAL.card} />
          <rect x="12" y={sy + 10.5} width="84" height="3.5" rx="1.5" fill={PAL.cardShade} />
          <circle className="pic-fine" cx="17" cy={sy + 6} r="1.2" fill={PAL.cardDark} />
          <circle className="pic-fine" cx="91" cy={sy + 6} r="1.2" fill={PAL.cardDark} />
        </g>
      ))}
      <Shine d="M18 56H52" width={2.6} opacity={0.5} />
    </g>
  ),

  // "rot": rotten (bad, you cannot eat it) — a sunken, dull apple with a big brown rotten patch,
  // grey-white mould on it, a wilted brown leaf, and a fly circling over it.
  'w.rot': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={105} rx={32} ry={4.2} />
      {/* The stalk and a wilted leaf */}
      <path d="M54 48Q53 38 58 32" fill="none" stroke={PAL.brown} strokeWidth="3.4" />
      <path d="M57 35Q70 30 76 40Q66 42 57 35Z" fill={PAL.cardShade} />
      {/* The apple, low and a little slumped, dull red */}
      <Shade color={PAL.redShade} opacity={1} at={[96, 84, 18, 34]}>
        <path d="M54 52C40 44 18 48 18 72C18 92 34 104 52 102Q58 100 64 102C84 104 100 92 100 74C100 50 74 44 60 52Z" fill={PAL.clayShade} />
      </Shade>
      {/* The rotten patch: dark brown, wavy, with a lighter edge and rings of grey mould */}
      <path d="M44 64Q50 56 60 60Q70 54 80 62Q92 64 90 76Q96 86 84 92Q78 100 66 96Q56 102 48 94Q36 90 40 80Q34 70 44 64Z" fill={PAL.cardDark} />
      <path d="M50 68Q56 62 62 65Q70 60 78 67Q86 69 84 77Q88 85 80 88Q75 94 66 91Q58 95 52 89Q44 86 46 79Q42 72 50 68Z" fill={PAL.brown} />
      {[[66, 77, 3.4], [58, 72, 2.4], [74, 71, 2.4], [80, 79, 2.4], [75, 87, 2.4], [64, 88, 2.4], [53, 82, 2.4]].map(([mx, my, mr]) => (
        <circle key={`${mx}-${my}`} cx={mx} cy={my} r={mr} fill={PAL.mist} />
      ))}
      <path d="M28 66Q32 62 36 64M24 80Q28 78 32 80" fill="none" stroke={PAL.redShade} strokeWidth="2" />
      <Shine d="M26 66Q30 56 40 54" width={3} opacity={0.35} />
      {/* The fly, and its loop over the apple */}
      <path d="M58 42Q66 22 84 28" fill="none" stroke={PAL.line} strokeWidth="2.2" strokeDasharray="1 5.5" />
      <g transform="translate(96 24) scale(1.45) rotate(-20) translate(-96 -24)">
        <ellipse cx="92" cy="19" rx="6.5" ry="4" fill={PAL.ice} opacity=".9" transform="rotate(-30 92 19)" />
        <ellipse cx="101" cy="19" rx="6.5" ry="4" fill={PAL.ice} opacity=".9" transform="rotate(30 101 19)" />
        <ellipse cx="96.5" cy="27" rx="4.6" ry="6.4" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.2" />
        <circle cx="96.5" cy="20" r="3.4" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="1.2" />
        <circle cx="95.3" cy="19.5" r="1.1" fill={PAL.red} />
        <circle cx="97.7" cy="19.5" r="1.1" fill={PAL.red} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
