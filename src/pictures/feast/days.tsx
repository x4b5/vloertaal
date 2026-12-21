import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/** A white dove flying to the right (the body at x, y): a grey shade under the body and on the far
 *  wing, so the white bird also reads on the white card. `twig` puts a green olive twig in its beak. */
function Dove({ x, y, s = 1, flip = false, twig = false }: { x: number; y: number; s?: number; flip?: boolean; twig?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* The far wing, in shade */}
      <path d="M-2 -2C-2 -16 6 -26 20 -30C16 -20 14 -10 10 -2Z" fill={PAL.mist} />
      {/* Tail fan */}
      <path d="M-14 2L-29 -4L-28 4L-29 10L-13 9Z" fill={PAL.paperShade} />
      {/* Body and head */}
      <Shade color={PAL.paperShade} opacity={1} at={[0, 14, 22, 8]}>
        <g fill={PAL.white}>
          <ellipse cx="0" cy="4" rx="17" ry="8.5" />
          <circle cx="15" cy="-3" r="6.5" />
        </g>
      </Shade>
      <path d="M20.5 -4.5L27 -2.5L20.5 -0.5Z" fill={PAL.clay} />
      <circle cx="16.5" cy="-4.5" r="1.4" fill={PAL.ink} />
      {twig && (
        <g>
          <path d="M24 -2Q30 4 36 4" fill="none" stroke={PAL.greenShade} strokeWidth="1.6" />
          <ellipse cx="30" cy="0" rx="4" ry="1.8" transform="rotate(-30 30 0)" fill={PAL.green} />
          <ellipse cx="33" cy="7" rx="4" ry="1.8" transform="rotate(30 33 7)" fill={PAL.green} />
        </g>
      )}
      {/* The near wing, raised */}
      <path d="M-8 3C-12 -12 -4 -26 10 -32C8 -20 8 -8 6 4Z" fill={PAL.white} />
      <path d="M-6 -6Q0 -8 4 -6M-6 -14Q0 -17 5 -15" fill="none" stroke={PAL.mist} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

/** A calendar block without numbers: a red header with two rings, white below with a depth edge. */
function CalBlock({ x, y, w, h, head = 10 }: { x: number; y: number; w: number; h: number; head?: number }) {
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <path d={`M${x} ${y + 2}A2 2 0 0 1 ${x + 2} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + head}H${x}Z`} fill={PAL.red} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + head}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={x + w * 0.24} y={y - 5} width="4.5" height="11" rx="1.5" fill={PAL.slate} />
      <rect x={x + w * 0.76 - 4.5} y={y - 5} width="4.5" height="11" rx="1.5" fill={PAL.slate} />
    </g>
  );
}

/** A firework burst: rays from the centre with a dot at each end. */
function Burst({ cx, cy, r, n = 12, color, tip }: { cx: number; cy: number; r: number; n?: number; color: string; tip: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        return (
          <g key={i}>
            <path d={`M${cx + c * r * 0.3} ${cy + s * r * 0.3}L${cx + c * r * 0.78} ${cy + s * r * 0.78}`} stroke={color} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx={cx + c * r} cy={cy + s * r} r="2" fill={tip} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="2.4" fill={tip} />
    </g>
  );
}

export default {
  // "Koningsdag": King's Day — a big orange crown with three balls on its points and red, white and blue
  // jewels on its band, under the Dutch flag on a pole with the long orange pennant above it.
  'w.koningsdag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={70} cy={104} rx={36} ry={4} />
      {/* Flag pole with the flag and the orange pennant */}
      <rect x="16" y="12" width="4" height="92" rx="1" fill={PAL.steelDark} />
      <circle cx="18" cy="11" r="3.4" fill={PAL.brass} />
      <path d="M20 14H62V22H20Z" fill={PAL.red} />
      <path d="M20 22H62V30H20Z" fill={PAL.paper} />
      <path d="M20 30H62V38H20Z" fill={PAL.blue} />
      <path d="M20 39H78L20 46Z" fill={PAL.orange} />
      {/* The crown */}
      <Shade color={PAL.orangeShade} opacity={1} at={[108, 78, 16, 40]}>
        <path d="M38 94L32 60L52 76L70 52L88 76L108 60L102 94Z" fill={PAL.orange} />
      </Shade>
      <circle cx="32" cy="58" r="5" fill={PAL.orangeLight} />
      <circle cx="70" cy="50" r="5.5" fill={PAL.orangeLight} />
      <circle cx="108" cy="58" r="5" fill={PAL.orangeShade} />
      <rect x="36" y="89" width="68" height="14" rx="2" fill={PAL.orangeShade} />
      <circle cx="52" cy="96" r="3.6" fill={PAL.red} />
      <circle cx="70" cy="96" r="3.6" fill={PAL.paper} />
      <circle cx="88" cy="96" r="3.6" fill={PAL.blue} />
      <Shine d="M40 85L37 69" color={PAL.yellowShine} width={3} opacity={0.6} />
    </g>
  ),

  // "Pasen": Easter — a woven basket with a handle, full of painted eggs (red, blue, yellow, purple, with a
  // light band on each), and a yellow daffodil standing up out of it.
  'w.pasen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={40} ry={4} />
      {/* Handle */}
      <path d="M30 72Q32 26 60 26Q88 26 90 72" fill="none" stroke={PAL.woodShade} strokeWidth="6" />
      {/* Daffodil: stem, leaf, petals, trumpet */}
      <path d="M36 74Q34 52 30 38" fill="none" stroke={PAL.green} strokeWidth="3.4" />
      <path d="M38 74Q26 62 24 50Q34 58 40 72Z" fill={PAL.leaf} />
      <g transform="translate(29 34)">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="0" cy="-8" rx="5" ry="8" transform={`rotate(${a})`} fill={PAL.yellowLight} />
        ))}
        <circle cx="0" cy="0" r="6.4" fill={PAL.orange} />
        <circle cx="0" cy="0" r="3.4" fill={PAL.orangeShade} />
      </g>
      {/* Eggs */}
      {([
        [44, 66, PAL.red, PAL.redLight, -12],
        [60, 62, PAL.sky, PAL.ice, 0],
        [76, 64, PAL.yellow, PAL.yellowShine, 10],
        [90, 70, PAL.purple, PAL.purpleLight, 18],
      ] as const).map(([x, y, c, band, rot]) => (
        <g key={x} transform={`rotate(${rot} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="9" ry="12" fill={c} />
          <path d={`M${x - 8.6} ${y - 1}L${x - 4} ${y + 3}L${x} ${y - 1}L${x + 4} ${y + 3}L${x + 8.6} ${y - 1}`} fill="none" stroke={band} strokeWidth="2.6" />
        </g>
      ))}
      {/* Basket */}
      <Shade color={PAL.cardShade} opacity={1} at={[100, 90, 18, 20]}>
        <path d="M22 72H98L92 102H28Z" fill={PAL.card} />
      </Shade>
      <rect x="20" y="70" width="80" height="7" rx="2" fill={PAL.cardDark} />
      <path d="M25 86H95M27 94H93" stroke={PAL.cardShade} strokeWidth="1.8" />
      <path d="M40 77V102M56 77V102M72 77V102M88 77V100" stroke={PAL.cardShade} strokeWidth="1.4" opacity=".7" />
    </g>
  ),

  // "Pinksteren": Whitsun (memory picture) — a calendar page without numbers, a white dove coming down
  // over it in a light-blue sky, and a young green tree beside it: a calm spring feast.
  'w.pinksteren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={46} ry={4} />
      {/* Tree */}
      <rect x="86" y="66" width="6" height="38" rx="1" fill={PAL.woodShade} />
      <Shade color={PAL.leafShade} opacity={1} at={[108, 60, 14, 30]}>
        <g fill={PAL.leaf}>
          <circle cx="89" cy="46" r="17" />
          <circle cx="78" cy="58" r="11" />
          <circle cx="100" cy="60" r="10" />
        </g>
      </Shade>
      <Shine d="M78 40Q81 34 87 32" color={PAL.lime} width={3} opacity={0.9} />
      {/* Calendar */}
      <CalBlock x={14} y={58} w={60} h={44} head={11} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={20 + (i % 4) * 13} y={74 + Math.floor(i / 4) * 12} width="9" height="7" rx="1" fill={PAL.mist} />
      ))}
      {/* Sky and dove */}
      <circle cx="44" cy="30" r="20" fill={PAL.ice} opacity=".8" />
      <Dove x={42} y={32} s={0.85} />
    </g>
  ),

  // "Hemelvaartsdag": Ascension Day (memory picture) — a blue sky with a cloud and rays of light rising
  // from it, over one calendar week of seven boxes with the fourth one (Thursday) marked.
  'w.hemelvaartsdag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="12" y="10" width="96" height="58" rx="4" fill={PAL.sky} />
      {/* Rays going up */}
      {[-50, -25, 0, 25, 50].map((a) => (
        <path key={a} d="M60 48L56 18H64Z" transform={`rotate(${a} 60 50)`} fill={PAL.yellowLight} opacity=".9" />
      ))}
      {/* Cloud */}
      <g fill={PAL.paperShade}>
        <ellipse cx="60" cy="58" rx="30" ry="7" />
      </g>
      <g fill={PAL.white}>
        <circle cx="46" cy="52" r="9" />
        <circle cx="60" cy="46" r="12" />
        <circle cx="75" cy="52" r="9" />
        <rect x="34" y="50" width="52" height="7" rx="3.5" />
      </g>
      {/* One week */}
      <CalBlock x={12} y={78} w={96} h={24} head={8} />
      {Array.from({ length: 7 }, (_, i) => {
        const x = 16 + i * 13.2;
        return i === 3 ? (
          <rect key={i} x={x - 1} y={88} width={12} height={11} rx="2" fill={PAL.red} />
        ) : (
          <rect key={i} x={x} y={89} width={10} height={9} rx="1" fill={PAL.mist} />
        );
      })}
    </g>
  ),

  // "Bevrijdingsdag": Liberation Day (memory picture) — the Dutch flag waving on its pole, a white dove with
  // a green twig flying over it, and a broken chain below it.
  'w.bevrijdingsdag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={44} ry={4} />
      <rect x="14" y="14" width="4" height="90" rx="1" fill={PAL.steelDark} />
      <circle cx="16" cy="13" r="3.4" fill={PAL.brass} />
      <Shade opacity={0.12} at={[104, 52, 22, 30]}>
        <path d="M18 34Q38 26 58 34T98 34V46Q78 54 58 46T18 46Z" fill={PAL.red} />
        <path d="M18 46Q38 38 58 46T98 46V58Q78 66 58 58T18 58Z" fill={PAL.paper} />
        <path d="M18 58Q38 50 58 58T98 58V70Q78 78 58 70T18 70Z" fill={PAL.blue} />
      </Shade>
      <Dove x={74} y={20} s={0.62} twig />
      {/* Broken chain */}
      <g fill="none" strokeWidth="4.4">
        <ellipse cx="34" cy="92" rx="8" ry="5" stroke={PAL.steel} />
        <ellipse cx="47" cy="92" rx="8" ry="5" stroke={PAL.steelDark} />
        <path d="M54 88Q60 86 60 92Q60 97 55 96" stroke={PAL.steel} />
        <path d="M74 88Q68 86 68 92Q68 97 73 96" stroke={PAL.steel} />
        <ellipse cx="81" cy="92" rx="8" ry="5" stroke={PAL.steelDark} />
        <ellipse cx="94" cy="92" rx="8" ry="5" stroke={PAL.steel} />
      </g>
    </g>
  ),

  // "oud en nieuw": New Year's Eve — fireworks bursting in a dark night sky over the rooftops of a street,
  // and in front an oliebol with powdered sugar on a plate.
  'w.oudennieuw': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Night sky with a lighter rim, so it reads on the dark tile too */}
      <rect x="10" y="10" width="100" height="80" rx="6" fill={PAL.navyRim} />
      <rect x="12" y="12" width="96" height="76" rx="5" fill={PAL.navy} />
      <Burst cx={38} cy={34} r={17} color={PAL.yellow} tip={PAL.yellowShine} />
      <Burst cx={80} cy={28} r={14} color={PAL.red} tip={PAL.redLight} n={10} />
      <Burst cx={66} cy={56} r={9} color={PAL.ice} tip={PAL.white} n={8} />
      {/* Rooftops */}
      <path d="M12 88V70L22 60L32 70V66H40V58L50 48L60 58V70L70 62L80 70V60L90 52L100 60V66H108V88Z" fill={PAL.slateDark} />
      <g fill={PAL.yellowLight}>
        <rect x="18" y="74" width="5" height="6" rx="1" />
        <rect x="46" y="66" width="5" height="6" rx="1" />
        <rect x="86" y="70" width="5" height="6" rx="1" />
      </g>
      {/* Plate and oliebol */}
      <ellipse cx="62" cy="102" rx="30" ry="6" fill={PAL.paperShade} />
      <ellipse cx="62" cy="100" rx="30" ry="5.5" fill={PAL.paper} />
      <Shade color={PAL.cardDark} opacity={1} at={[78, 96, 12, 18]}>
        <circle cx="62" cy="86" r="14" fill={PAL.cardShade} />
      </Shade>
      <path d="M50 81Q53 72 62 72Q72 72 74 80Q68 77 64 80Q58 76 54 81Q52 79 50 81Z" fill={PAL.white} />
      <circle cx="56" cy="88" r="1.3" fill={PAL.brown} />
      <circle cx="66" cy="92" r="1.3" fill={PAL.brown} />
      <circle cx="70" cy="85" r="1.3" fill={PAL.brown} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
