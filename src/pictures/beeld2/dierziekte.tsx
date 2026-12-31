import { varken } from '../echt/dieren';
import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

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
        {varken()}
      </g>
      <Germ x={76} y={27} r={12} />
      <Germ x={42} y={25} r={8} />
      <Germ x={100} y={44} r={5.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
