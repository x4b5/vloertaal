import { spuit } from '../echt/zorgding';
import type { JSX } from 'react';
import { Move, PAL, Hand, SKIN } from '../kit';
import { Bust } from '../bust';

export default {
  // "de tetanusprik": the tetanus jab — Jada, calm, gets a jab in her upper arm: a clean syringe with blue
  // liquid comes in from the right, its needle at her shoulder (a jab from a nurse, not an accident; not the
  // loose syringe of "de naald" or the needle in the glove of "prikken").
  // On the intro card the syringe comes to her arm, once.
  'w.tetanusprik': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="jada" x={42} y={116} scale={0.8} expr="neutral" />
      {/* The syringe, its needle at her shoulder */}
      <Move kind="from" dx={24} dy={-8} once>
        <g transform="translate(-6 11) rotate(-24 74 90)">
          <g transform="translate(70 61) scale(.49)">{spuit()}</g>
          <Hand pose="pinch" x={108} y={107} rotate={-4} scale={0.58} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} />
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
