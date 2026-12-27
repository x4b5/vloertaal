import { laadruimteScheef, ladingScheef } from '../echt/zeventiende';
import { vrachtLading } from '../echt/zestiende';
import { bandOverLading } from '../echt/vijftiende';
import { ruwmat } from '../echt/werkspul';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL, Shade, Shine, Move } from '../kit';
import { klepplaat, laadklep } from '../echt/achterkant';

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

  // "de lading": the load — an open flat trailer, seen from its corner, full of cardboard boxes on pallets with
  // a strap over them and a headboard at the front. The boxes are the subject (not the grey closed box of
  // "de oplegger").
  'w.lading': vrachtLading,

  // "de laadklep": the tail lift — the back of a lorry, side on: the steel platform hangs half-way
  // between the floor of the box and the road, on its lift arms, with a pallet and a box on it and
  // an orange marker flag on its outer corner ("lossen" is the arrow out to the floor).
  // On the intro card the platform comes up from the road.
  'w.laadklep': () => <g>{laadklep()}<Move kind="from" dy={12} once>{klepplaat()}</Move></g>,

  // "de spanband": the ratchet strap — a thick orange strap with the steel ratchet buckle in the
  // middle (the toothed wheel, the strap wound on it, the lever with its black grip) and a steel
  // J-hook at each end.
  'w.spanband': bandOverLading,

  // "verschuiven": to shift — inside the trailer, seen from the open back: the stack of boxes has
  // slid to the right wall and leans against it; a dashed outline on the floor in the middle shows
  // where it stood, a small arrow goes from there to it.
  // On the intro card the boxes slide from the middle to the wall.
  'w.verschuiven': () => (
    <g>
      {laadruimteScheef()}
      <Move kind="from" dx={-46} once>{ladingScheef()}</Move>
      <Arrow from={[38, 68]} to={[70, 68]} color={PAL.sky} width={6} head={10} />
    </g>
  ),

  // "de antislipmat": the anti-slip mat — a thick black rubber mat with a grid of raised dots, seen
  // from above at an angle; the corner block of a wooden pallet stands on it.
  'w.antislipmat': () => ruwmat(),
} as Record<string, () => JSX.Element>;
