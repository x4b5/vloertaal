import { pompkop, pomplijf } from '../echt/bijdingen';
import type { JSX } from 'react';
import { Hand, PAL, r1, SKIN, Sparkle } from '../kit';
import { Film } from '../film';
import { recht, zacht } from '../gang';

export default {
  // "desinfecteren": to disinfect (to kill germs) — a white pump bottle of disinfectant with a blue label
  // and a red cross; a drop falls from its nozzle into an open hand held under it, in front of the bottle; sparkles: clean.
  // On the intro card the drop falls into the hand: three rounds (you do it every time you go in).
  'w.desinfecteren': () => (
    <g strokeLinejoin="round">
      <g transform="translate(-6 11) scale(.9)">
        {/* The finger pushes the pump down, then the drop falls into the hand */}
        <Film ms={3400} draw={(t) => {
          const duw = zacht(t, 0.2, 0.36) - zacht(t, 0.6, 0.8);
          const ver = zacht(t, 0, 0.2) - zacht(t, 0.8, 1) * 0.12;
          return (
            <>
              <g transform={`translate(0 ${r1(6 * duw)})`}>{pompkop()}</g>
              {pomplijf()}
              <Hand pose="press" x={24} y={r1(-24.500 + 6 * duw - 14 * (0.88 - ver))} rotate={176} scale={0.92} skin={SKIN.amina} sleeve={[PAL.paper, PAL.paperShade]} arm={60} />
            </>
          );
        }} />
      </g>
      {/* The flat hand under the nozzle, palm up (the side pose of 5 December 2026, as in "koelen") */}
      <Hand pose="palm" x={76} y={91} rotate={-94} scale={0.8} skin={SKIN.amina} sleeve={[PAL.paper, PAL.paperShade]} arm={60} />
      <Film ms={3400} draw={(t) => {
        const val = recht(t, 0.34, 0.5);
        return <>{(t > 0.34 && t < 0.5) || t >= 0.86 ? (
          <g transform={`translate(-14 ${r1(t < 0.5 ? -22 + 46 * val * val : 2 - 8 * (1 - zacht(t, 0.86, 1)))})`}>
            <path d="M66 52Q66 58 70 64A6 6 0 1 1 62 64Q66 58 66 52Z" fill={PAL.ice} />
            <path d="M66 58Q70 62 70 66" fill="none" stroke={PAL.sky} strokeWidth="2" strokeLinecap="round" />
          </g>
        ) : null}</>;
      }} />
      <Sparkle x={94} y={46} r={7} color={PAL.sky} />
      <Sparkle x={104} y={60} r={4.5} color={PAL.ice} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
