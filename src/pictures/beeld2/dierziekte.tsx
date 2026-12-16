import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, limb } from '../kit';

/** Pig pink, as in "het varken" (dieren/varken.tsx). */
const PINK = PAL.redLight;
const PINK_SHADE = '#d99a90';
const SNOUT = '#c97f74';

/** The pig of "het varken", side view, head to the left, in its own 120 box (feet on y 104). */
function Pig() {
  return (
    <g>
      <path d={limb([40, 78], [42, 100], 9, 7)} fill={PINK_SHADE} />
      <path d={limb([86, 76], [88, 100], 10, 7)} fill={PINK_SHADE} />
      <path d="M102 56Q110 52 108 46Q106 42 102 46Q100 50 106 50Q112 48 112 42" fill="none" stroke={PINK_SHADE} strokeWidth="2.6" />
      <Shade color={PAL.clay} opacity={0.22} at={[78, 96, 52, 20]}>
        <path d="M30 46Q38 34 62 34H84Q104 34 104 60Q104 84 84 84H46Q30 84 24 72L16 70Q12 68 12 63V54Q12 50 16 49Z" fill={PINK} />
      </Shade>
      <path d="M10 50Q10 48 12 48H16Q18 48 18 50V68Q18 70 16 70H12Q10 70 10 68Z" fill={SNOUT} />
      <path d="M13.4 55V58M13.4 61V64" stroke={PAL.clayShade} strokeWidth="2.2" />
      <path d="M19 70Q24 72 28 69" fill="none" stroke={PINK_SHADE} strokeWidth="1.6" />
      {/* A tired eye: the upper lid half down */}
      <circle cx="30" cy="53" r="2.2" fill={PAL.ink} />
      <path d="M27.4 52.4Q30 50.6 32.6 52.4" fill="none" stroke={PINK_SHADE} strokeWidth="2.4" />
      <path d="M36 40Q42 34 48 38L42 54Q34 54 30 48Z" fill={PINK_SHADE} />
      <path d={limb([50, 78], [50, 100], 10, 7.4)} fill={PINK} />
      <path d={limb([94, 76], [96, 100], 11, 7.4)} fill={PINK} />
      <path d="M45.6 99H54.4L55 104H45Z M91.6 99H100.4L101 104H91Z" fill={PAL.clayShade} />
      <path d="M37.6 99H46.4L47 104H37Z M83.6 99H92.4L93 104H83Z" fill={PAL.brown} />
      <Shine d="M54 39Q64 37 74 37.6" width={3} opacity={0.7} />
    </g>
  );
}

/** A round germ, as in "de bacterie": a green ball with short knobbed spikes; no face. */
function Germ({ x, y, r }: { x: number; y: number; r: number }) {
  const n = 8;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a = (i * 2 * Math.PI) / n + 0.3;
        const [c, s] = [Math.cos(a), Math.sin(a)];
        return (
          <g key={i}>
            <path d={`M${x + c * r * 0.8} ${y + s * r * 0.8}L${x + c * r * 1.38} ${y + s * r * 1.38}`} stroke={PAL.greenShade} strokeWidth={r * 0.3} />
            <circle cx={x + c * r * 1.45} cy={y + s * r * 1.45} r={r * 0.27} fill={PAL.greenShade} />
          </g>
        );
      })}
      <Shade color={PAL.greenShade} opacity={1} at={[x + r * 0.9, y + r * 0.5, r * 0.6, r * 1.1]}>
        <circle cx={x} cy={y} r={r} fill={PAL.green} />
      </Shade>
      <circle cx={x - r * 0.3} cy={y + r * 0.25} r={r * 0.2} fill={PAL.greenShade} />
      <circle cx={x + r * 0.3} cy={y - r * 0.3} r={r * 0.16} fill={PAL.greenShade} />
      <Shine d={`M${x - r * 0.62} ${y - r * 0.2}Q${x - r * 0.5} ${y - r * 0.6} ${x - r * 0.15} ${y - r * 0.7}`} color={PAL.lime} width={Math.max(1.6, r * 0.22)} opacity={0.8} />
    </g>
  );
}

export default {
  // "de dierziekte": the animal disease — the pink pig of "het varken", its eye half shut (it does
  // not feel well); round green germs as in "de bacterie" float over it. Nothing gory: no spots,
  // no wounds. A memory picture ('hook').
  'w.dierziekte': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={105} rx={42} ry={4} />
      <g transform="translate(58 105) scale(0.84) translate(-60 -104)">
        <Pig />
      </g>
      <Germ x={76} y={27} r={12} />
      <Germ x={42} y={25} r={8} />
      <Germ x={100} y={44} r={5.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
