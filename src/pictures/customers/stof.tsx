import type { JSX } from 'react';
import { stofVeeg, TafelStof, vingerBij } from '../echt/schuur';
import { Hand, PAL, r1, SKIN } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "het stof": the dust — a wooden shelf seen from a little above, its top grey with a layer of
  // dust; a fingertip has drawn a clean line through it, and a little dust cloud rises at the side.
  // (Not "stoffen", the duster at work.)
  'w.stof': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {TafelStof()}
      <Film ms={3000} draw={(t) => {
        const h = Math.round(20 * zacht(t, 0.1, 0.86));
        const [x, y] = vingerBij(h);
        return (
          <>
            {stofVeeg(h)}
            <g transform={`translate(${r1(x)} ${r1(y)})`}>
      {/* The hand whose fingertip drew it */}
      {/* (5 December 2026: the kit's hand from the side, pose "press": the fingertip in the dust at the
          end of the line) */}
      <Hand pose="press" x={96.5} y={31.4} rotate={-150} scale={0.72} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={90} mirror />
            </g>
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
