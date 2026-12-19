import type { JSX } from 'react';
import { Arrow, Ground, PAL, Shade, Shine } from '../kit';

/**
 * Word pictures of "Securing the load" (u.truck, l.load): de oplegger, de lading, de laadklep, de
 * spanband, verschuiven and de antislipmat. All still (docs/tekenstijl.md: no motion words in this
 * unit). Six different main shapes, so they never look alike in one picture choice: the closed grey
 * trailer box on its legs, the open bed full of cardboard, the steel platform half-way down, the
 * orange strap with its ratchet, the inside of the trailer seen from the back, and the black mat.
 */

/** A wheel seen from the side (the wheel of "de vrachtwagen", ./group50.tsx). */
function Wheel({ cx, cy, r = 10 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.slateDark} />
      <circle cx={cx} cy={cy} r={r * 0.5} fill={PAL.mist} />
      <circle cx={cx} cy={cy} r={r * 0.2} fill={PAL.steel} />
    </g>
  );
}

/** A wooden pallet seen from the front, `w` wide, standing on y + 12 (the pallet of "lossen"). */
function PalletFront({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y + 3} width={w} height="6" fill={PAL.brown} opacity=".85" />
      <rect x={x} y={y} width={w} height="4" rx="1.5" fill={PAL.card} />
      {[x, x + w / 2 - 3.5, x + w - 7].map((bx) => <rect key={bx} x={bx} y={y + 3} width="7" height="6" fill={PAL.cardShade} />)}
      <rect x={x} y={y + 8} width={w} height="4" rx="1.5" fill={PAL.card} />
    </g>
  );
}

/** A flat cardboard box seen from the front (the boxes of "de stelling"), top left at (x, y). */
function FlatBox({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="1.5" fill={PAL.card} />
      <rect x={x + w * 0.72} y={y} width={w * 0.28} height={h} rx="1.5" fill={PAL.cardShade} />
      <rect x={x + w / 2 - 3} y={y} width="6" height={h * 0.4} fill={PAL.tape} />
      <path d={`M${x + 2.5} ${y + 2}H${x + w * 0.66}`} stroke={PAL.cardLight} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

/** A ratchet wheel: a disc with `n` square-ish teeth round it, centred on (cx, cy). */
function gear(cx: number, cy: number, r: number, n: number, t: number) {
  const p: string[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 0.45) / n) * Math.PI * 2;
    const a2 = ((i + 0.55) / n) * Math.PI * 2;
    const a3 = ((i + 1) / n) * Math.PI * 2;
    const at = (a: number, rr: number) => `${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
    p.push(`${i ? 'L' : 'M'}${at(a0, r)}L${at(a1, r)}L${at(a2, r + t)}L${at(a3, r + t)}`);
  }
  return `${p.join('')}Z`;
}

/** A steel J-hook at the end of a strap: the eye at (x, y), the hook opening downwards, `dir` 1 to the right. */
function Hook({ x, y, dir = 1 }: { x: number; y: number; dir?: 1 | -1 }) {
  const d = `M${x} ${y}H${x + dir * 10}Q${x + dir * 18} ${y} ${x + dir * 18} ${y + 8}Q${x + dir * 18} ${y + 15} ${x + dir * 11} ${y + 15}`;
  return (
    <g>
      <rect x={dir > 0 ? x - 3 : x - 5} y={y - 6} width="8" height="12" rx="1.5" fill={PAL.steelDark} />
      <path d={d} fill="none" stroke={PAL.steel} strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x + dir * 6} ${y - 1.2}H${x + dir * 10}`} stroke={PAL.mist} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "de oplegger": the trailer — a long grey trailer box on its own, WITHOUT a cab: three axles at the
  // back, and at the front, where the cab would be, the landing leg with its foot on the ground and the
  // kingpin plate under the nose ("de vrachtwagen" has the red cab).
  'w.oplegger': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={103} rx={54} ry={4} />
      {/* The box */}
      <Shade color={PAL.steel} opacity={0.55} at={[60, 84, 70, 14]}>
        <rect x="8" y="24" width="104" height="56" rx="2" fill={PAL.mist} />
      </Shade>
      <path d="M34 28V64M60 28V64M86 28V64" stroke={PAL.steel} strokeWidth="1.8" opacity=".75" />
      {/* The rear door frame on the left, the stripe */}
      <rect x="8" y="24" width="6" height="56" rx="1.5" fill={PAL.steel} />
      <rect x="14" y="64" width="98" height="7" fill={PAL.red} />
      <rect x="14" y="69" width="98" height="2" fill={PAL.redShade} />
      <Shine d="M18 30H40" width={3} opacity={0.8} />
      {/* The chassis under the box, with the kingpin plate under the nose */}
      <rect x="8" y="79" width="104" height="6" rx="1.5" fill={PAL.slate} />
      <rect x="94" y="84" width="18" height="3.4" rx="1" fill={PAL.slateDark} />
      <rect x="101" y="86" width="5" height="5" rx="1" fill={PAL.steelDark} />
      {/* The landing leg with its crank and foot */}
      <rect x="76" y="84" width="6" height="15" rx="1" fill={PAL.steelDark} />
      <rect x="77" y="84" width="4" height="9" fill={PAL.steel} />
      <rect x="71" y="98" width="16" height="4" rx="1" fill={PAL.slateDark} />
      <path d="M82 88H87V93" fill="none" stroke={PAL.steelDark} strokeWidth="2" />
      {/* Three axles at the back */}
      <Wheel cx={21} cy={92} r={9.5} />
      <Wheel cx={41} cy={92} r={9.5} />
      <Wheel cx={61} cy={92} r={9.5} />
    </g>
  ),

  // "de lading": the load — an open flat trailer bed, side on, full of cardboard: two pallets with
  // stacks of boxes and a headboard at the front. The boxes are the subject (not the grey closed box of
  // "de oplegger").
  'w.lading': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={54} ry={4} />
      {/* The headboard at the front (right) */}
      <rect x="104" y="30" width="7" height="52" rx="1.5" fill={PAL.steelDark} />
      <path d="M107.5 36V76" stroke={PAL.steel} strokeWidth="1.6" />
      {/* Pallet one: a block of four boxes and one on top */}
      <PalletFront x={10} y={70} w={44} />
      <FlatBox x={10} y={50} w={22} h={20} />
      <FlatBox x={32} y={50} w={22} h={20} />
      <FlatBox x={10} y={30} w={22} h={20} />
      <FlatBox x={32} y={30} w={22} h={20} />
      <FlatBox x={18} y={14} w={28} h={16} />
      {/* Pallet two: a stack of three */}
      <PalletFront x={58} y={70} w={44} />
      <FlatBox x={58} y={46} w={44} h={24} />
      <FlatBox x={62} y={24} w={36} h={22} />
      {/* The bed and the chassis */}
      <rect x="6" y="82" width="106" height="6" rx="1.5" fill={PAL.wood} />
      <rect x="6" y="86" width="106" height="2" fill={PAL.woodShade} />
      <rect x="10" y="88" width="102" height="4" fill={PAL.slate} />
      <Wheel cx={22} cy={95} r={9} />
      <Wheel cx={42} cy={95} r={9} />
      <Wheel cx={92} cy={95} r={9} />
    </g>
  ),

  // "de laadklep": the tail lift — the back of a lorry, side on: the steel platform hangs half-way
  // between the floor of the box and the road, on its lift arms, with a pallet and a box on it and
  // an orange marker flag on its outer corner ("lossen" is the arrow out to the floor).
  'w.laadklep': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={64} cy={104} rx={52} ry={4} />
      {/* The box of the lorry, its open back */}
      <Shade color={PAL.steel} opacity={0.55} at={[86, 80, 40, 12]}>
        <rect x="58" y="16" width="54" height="58" rx="2" fill={PAL.mist} />
      </Shade>
      <rect x="58" y="56" width="54" height="7" fill={PAL.sky} />
      <rect x="58" y="61" width="54" height="2" fill={PAL.skyShade} />
      <rect x="52" y="18" width="7" height="56" rx="1.5" fill={PAL.slateDark} />
      <rect x="50" y="16" width="4" height="60" rx="1.5" fill={PAL.steel} />
      {/* The chassis and a wheel */}
      <rect x="50" y="74" width="62" height="6" rx="1.5" fill={PAL.slate} />
      <Wheel cx={94} cy={90} r={10} />
      {/* The lift arms from under the floor to the platform */}
      <path d="M62 80L50 90M70 80L54 92" stroke={PAL.steelDark} strokeWidth="4" />
      <rect x="64" y="78" width="10" height="6" rx="1" fill={PAL.slateDark} />
      {/* The platform, half-way down */}
      <rect x="10" y="88" width="46" height="6" rx="1.5" fill={PAL.steel} />
      <rect x="10" y="92" width="46" height="2" fill={PAL.steelDark} />
      <path d="M12 89.6H54" stroke={PAL.mist} strokeWidth="1.4" strokeDasharray="2 2" />
      {/* The marker flag on its corner */}
      <path d="M12 88V70" stroke={PAL.steelDark} strokeWidth="2" />
      <path d="M12.6 70H21L12.6 78Z" fill={PAL.orange} />
      {/* The pallet and the box on it */}
      <PalletFront x={18} y={76} w={34} />
      <FlatBox x={20} y={52} w={30} h={24} />
    </g>
  ),

  // "de spanband": the ratchet strap — a thick orange strap with the steel ratchet buckle in the
  // middle (the toothed wheel, the strap wound on it, the lever with its black grip) and a steel
  // J-hook at each end.
  'w.spanband': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(-14 60 64)">
        {/* The strap from hook to hook */}
        <rect x="22" y="62" width="78" height="11" rx="1" fill={PAL.orange} />
        <rect x="22" y="70" width="78" height="3" fill={PAL.orangeShade} />
        <path d="M26 64.6H40M82 64.6H96" stroke={PAL.orangeLight} strokeWidth="1.8" />
        <Hook x={22} y={67.5} dir={-1} />
        <Hook x={100} y={67.5} dir={1} />
        {/* The ratchet: the base frame */}
        <rect x="40" y="56" width="42" height="23" rx="2" fill={PAL.steelDark} />
        <rect x="42" y="58" width="38" height="5" rx="1" fill={PAL.steel} />
        {/* The lever up to the right, its black grip */}
        <path d="M58 64L92 34" stroke={PAL.steel} strokeWidth="8" />
        <path d="M60 60L88 35" stroke={PAL.mist} strokeWidth="2" />
        <path d="M86 39L99 28" stroke={PAL.steel} strokeWidth="12.6" />
        <path d="M86 39L99 28" stroke={PAL.slateDark} strokeWidth="10" />
        {/* The toothed wheel with the strap wound round its spindle */}
        <path d={gear(58, 67, 11, 12, 3.4)} fill={PAL.steel} />
        <circle cx="58" cy="67" r="7.6" fill={PAL.orange} />
        <circle cx="58" cy="67" r="7.6" fill="none" stroke={PAL.orangeShade} strokeWidth="1.4" />
        <circle cx="58" cy="67" r="2.6" fill={PAL.steelDark} />
        <Shine d="M44 59.6H54" width={2} opacity={0.6} />
      </g>
    </g>
  ),

  // "verschuiven": to shift — inside the trailer, seen from the open back: the stack of boxes has
  // slid to the right wall and leans against it; a dashed outline on the floor in the middle shows
  // where it stood, a small arrow goes from there to it. A still picture (no movement in this unit).
  'w.verschuiven': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The rear frame of the trailer */}
      <rect x="8" y="12" width="104" height="92" rx="3" fill={PAL.steel} />
      {/* The inside: ceiling, walls, floor and the front wall */}
      <path d="M15 19H105L90 32H30Z" fill={PAL.steelDark} />
      <path d="M15 19L30 32V80L15 97Z" fill={PAL.mist} />
      <path d="M105 19L90 32V80L105 97Z" fill={PAL.paperShade} />
      <rect x="30" y="32" width="60" height="48" fill={PAL.silverShade} />
      <path d="M15 97L30 80H90L105 97Z" fill={PAL.wood} />
      <path d="M22 89H98" stroke={PAL.woodShade} strokeWidth="1.4" />
      {/* Where the stack stood: a dashed outline */}
      <rect x="38" y="42" width="26" height="46" rx="1" fill="none" stroke={PAL.slate} strokeWidth="2" strokeDasharray="4 3.4" />
      {/* The stack, slid to the right and leaning on the wall */}
      <g transform="rotate(9 94 90)">
        <FlatBox x={68} y={70} w={26} h={20} />
        <FlatBox x={70} y={52} w={24} h={18} />
        <FlatBox x={72} y={36} w={20} h={16} />
      </g>
      <Arrow from={[44, 66]} to={[68, 66]} color={PAL.sky} width={6} head={10} />
    </g>
  ),

  // "de antislipmat": the anti-slip mat — a thick black rubber mat with a grid of raised dots, seen
  // from above at an angle; the corner block of a wooden pallet stands on it.
  'w.antislipmat': () => {
    const dots: [number, number][] = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 9; c++) {
        const t = (r + 0.5) / 5;
        const y = 70 + t * 28;
        const x0 = 26 - t * 14;
        const x1 = 102 - t * 6;
        dots.push([x0 + ((c + 0.5) / 9) * (x1 - x0), y]);
      }
    }
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={106} rx={52} ry={3.5} />
        {/* The mat: its thick edge, its top with the raised dots */}
        <path d="M12 98L26 70H102L110 98V104H12Z" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2.6" paintOrder="stroke" />
        <path d="M12 98L26 70H102L110 98Z" fill={PAL.slate} />
        <path d="M12 98H110" stroke={PAL.steelDark} strokeWidth="1.4" />
        <g fill={PAL.coat}>
          {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.9 + (y - 70) * 0.03} />)}
        </g>
        {/* The pallet standing on it: the deck boards going back, the side, the front with three blocks */}
        <path d="M100 62L112 54V70L100 78Z" fill={PAL.cardDark} />
        <path d="M44 62L56 54H112L100 62Z" fill={PAL.cardShade} />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = 44 + i * 11.6;
          return <path key={i} d={`M${a} 62L${a + 12} 54H${a + 20}L${a + 8} 62Z`} fill={PAL.cardLight} />;
        })}
        <rect x="44" y="62" width="56" height="5" rx="1" fill={PAL.card} />
        <rect x="44" y="66" width="56" height="8" fill={PAL.brown} opacity=".85" />
        {[44, 67, 91].map((bx) => <rect key={bx} x={bx} y="66" width="9" height="8" fill={PAL.card} />)}
        <rect x="44" y="73" width="56" height="5" rx="1" fill={PAL.card} />
        <path d="M47 64H96M47 75H96" stroke={PAL.cardLight} strokeWidth="1.4" />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
