import { spuit } from '../echt/zorgding';
import type { JSX } from 'react';
import { MouwIn, MouwUit, Move, PAL, SKIN } from '../kit';
import { Vinger, deel, diep, streep, type Huid } from '../hand';
import { Bust } from '../bust';

const huid: Huid = { s: SKIN.amina[0], sh: SKIN.amina[1], lijn: diep(SKIN.amina[1]), rechts: true };
/** The hand that gives the jab: two fingers over the barrel, before its rim, and the thumb on the plunger. */
const Prikhand = () => (
  <g transform="translate(114 90) scale(.58)">
    <g transform="translate(17 57) rotate(-14)"><MouwIn c={[PAL.green, PAL.greenShade]} arm={70} /></g>
    {/* The thumb, from its ball behind the plunger, the pad on the end */}
    <Vinger q={[[17, 34], [28, 21], [28, 8], [20.500, 0]]} w={8.200} huid={huid} duim nagel={0.5} />
    {deel(huid, 'M9 58C6 50 -6 42 -14 33C-19 26 -16 17 -9 16L8 18C18 18 25 23 27 29C25 38 24 46 26 57L10 61Z')}
    <path d="M9 58C6 50 -6 42 -14 33C-6 37 6 42 13 57Z" fill={huid.sh} opacity=".45" />
    {/* The ring and the little finger, folded under the barrel */}
    <Vinger q={[[-2, 34], [-12, 30], [-18, 27], [-23, 21.500]]} w={6.400} huid={huid} />
    <Vinger q={[[-2, 26], [-14, 23], [-21, 19], [-25, 13]]} w={7} huid={huid} />
    <Vinger q={[[-8, 24], [-17, 13], [-18, 2], [-14, -9.500]]} w={7.200} huid={huid} nagel={0.3} />
    <Vinger q={[[4, 23], [-6, 12], [-8, 1], [-4, -10]]} w={7.200} huid={huid} nagel={0.3} />
    {deel(huid, 'M-12 26C-10 19 0 17 8 20C14 23 16 30 12 36C2 38 -8 34 -12 26Z')}
    {streep(huid, 'M10 22C16 26 18 32 16 40', 0.45, 0.9)}
    <g transform="translate(17 57) rotate(-14)"><MouwUit c={[PAL.green, PAL.greenShade]} /></g>
  </g>
);

export default {
  // "de tetanusprik": the tetanus jab — Jada, calm, gets a jab in her upper arm: a clean syringe with blue
  // liquid comes in from the right, its needle at her shoulder, the thumb on the plunger (a jab from a nurse, not an accident; not the
  // loose syringe of "de naald" or the needle in the glove of "prikken").
  // On the intro card the syringe comes to her arm, once.
  'w.tetanusprik': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="jada" x={35.5} y={116} scale={0.8} expr="neutral" />
      {/* The syringe, its needle at her shoulder */}
      <Move kind="from" dx={24} dy={-8} once>
        <g transform="translate(-17.500 8) rotate(-24 74 90) translate(72.500 90) scale(.84) translate(-72.500 -90)">
          <g transform="translate(70 61) scale(.49)">{spuit()}</g>
          <Prikhand />
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
