import type { JSX } from 'react';
import { Arrow, Ground, PAL, SKIN, Shade, limb, type Pt } from '../kit';
import { Figure } from '../bust';

/**
 * The boy of the unit "Recreatie en evenementen" (u.recreation, 4 December 2026): a small boy in a red coat
 * (the coat of "de jas") and a blue cap (the cap of "de pet"), standing, front view. The same boy is
 * in "verdwaald", "het ontmoetingspunt" and "omroepen". (x, y) is the ground between his feet; at
 * s = 1 he is about 66 tall. `face`: 'sad' or 'ok'; `look` turns his eyes (-1 left, 1 right);
 * `reach` puts his near (right) hand there, in his own units (the shoulder at (9.4, -39)).
 */
function Boy({ x, y, s = 1, face = 'ok', look = 0, reach }: { x: number; y: number; s?: number; face?: 'sad' | 'ok'; look?: number; reach?: Pt }) {
  const [sk, sh] = SKIN.amina;
  const hand: Pt = reach ?? [12.4, -21.6];
  const elbow: Pt = [(9.4 + hand[0]) / 2 + 1.4, (-39 + hand[1]) / 2 + 1];
  const ex = look * 1.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Legs in grey trousers, shoes */}
      <path d={limb([-4.2, -22], [-4.6, -4], 7.2, 6)} fill={PAL.steelDark} />
      <path d={limb([4.2, -22], [4.6, -4], 7.2, 6)} fill={PAL.slate} />
      <rect x="-10.6" y="-4.6" width="9" height="4.6" rx="1.4" fill={PAL.slateDark} />
      <rect x="1.6" y="-4.6" width="9" height="4.6" rx="1.4" fill={PAL.slateDark} />
      {/* The far (left) arm */}
      <path d={limb([-9.4, -39], [-12, -23], 6.4, 5.4)} fill={PAL.red} />
      <path d={limb([-11.7, -25.4], [-12, -23], 5.8, 5.4)} fill={PAL.redShade} />
      <circle cx="-12.2" cy="-20.6" r="2.8" fill={sk} />
      {/* The red coat: a stand-up collar, the zip, two pocket flaps, a band at the hem */}
      <path d="M-4.6 -43.4L-9 -41.6Q-11 -40.8 -11 -38.4L-12 -20.4Q-12 -18.4 -10 -18.4H10Q12 -18.4 12 -20.4L11 -38.4Q11 -40.8 9 -41.6L4.6 -43.4Z" fill={PAL.red} />
      <path d="M6 -42.8L9 -41.6Q11 -40.8 11 -38.4L12 -20.4Q12 -18.4 10 -18.4H7.4Z" fill={PAL.redShade} />
      <path d="M-12 -22H12V-20.4Q12 -18.4 10 -18.4H-10Q-12 -18.4 -12 -20.4Z" fill={PAL.redShade} />
      <path d="M0 -41V-19" stroke={PAL.redShade} strokeWidth="1.3" />
      <path d="M-8.4 -29H-3.4M3.4 -29H8.4" stroke={PAL.redShade} strokeWidth="1.6" />
      {/* The near (right) arm, its cuff and hand */}
      <path d={limb([9.4, -39], elbow, 6.4, 5.8)} fill={PAL.red} />
      <path d={limb(elbow, hand, 5.8, 5.4)} fill={PAL.red} />
      <path d={limb([hand[0] + (elbow[0] - hand[0]) * 0.18, hand[1] + (elbow[1] - hand[1]) * 0.18], hand, 5.8, 5.4)} fill={PAL.redShade} />
      <circle cx={hand[0] + (hand[0] - elbow[0]) * 0.22} cy={hand[1] + (hand[1] - elbow[1]) * 0.22} r="2.8" fill={sk} />
      {/* The head: neck, ears, face, a little dark hair under the cap */}
      <rect x="-2.6" y="-46" width="5.2" height="4" fill={sh} />
      <path d="M-6.6 -44Q0 -40.4 6.6 -44L5.6 -41Q0 -38.6 -5.6 -41Z" fill={PAL.redShade} />
      <circle cx="-8" cy="-51" r="2.2" fill={sk} />
      <circle cx="8" cy="-51" r="2.2" fill={sh} />
      <Shade color={sh} opacity={1} at={[9, -50, 4, 10]}>
        <ellipse cx="0" cy="-52" rx="8" ry="8.6" fill={sk} />
      </Shade>
      <path d="M-8.2 -53.6Q-8.6 -58 -6 -59H6Q8.6 -58 8.2 -53.6Q6 -56.6 0 -56.6Q-6 -56.6 -8.2 -53.6Z" fill={PAL.brown} />
      {/* The face */}
      <ellipse cx={-3 + ex} cy="-49.4" rx="1.1" ry="1.3" fill={PAL.ink} />
      <ellipse cx={3 + ex} cy="-49.4" rx="1.1" ry="1.3" fill={PAL.ink} />
      {face === 'sad' ? (
        <>
          
          <path d="M-2 -45.2Q0 -46.6 2 -45.2" fill="none" stroke={PAL.mouth} strokeWidth="1.2" />
        </>
      ) : (
        <path d="M-2.2 -46.4Q0 -44.8 2.2 -46.4" fill="none" stroke={PAL.mouth} strokeWidth="1.3" />
      )}
      {/* The blue cap (the cap of "de pet"): the crown with its seams and button, the bill turned a little to his right */}
      <path d="M-8.8 -56Q-8.8 -66 0 -66.2Q8.8 -66 8.8 -56Z" fill={PAL.blue} />
      <path d="M3 -65.6Q8.8 -64 8.8 -56H4.6Q5 -62 3 -65.6Z" fill={PAL.blueShade} />
      <path d="M-1 -65.6Q-4.6 -62 -4.6 -56.4M1 -65.6Q4 -62 4 -56.4" fill="none" stroke={PAL.blueShade} strokeWidth="1.2" />
      <circle cx="0" cy="-66.2" r="1.4" fill={PAL.blueShade} />
      <path d="M8.6 -56.8Q-2 -58.8 -12.4 -56.6Q-16.6 -55.2 -15.4 -53.2Q-14 -52 -10 -52.6Q0 -54 8.6 -54.2Z" fill={PAL.blue} />
      <path d="M8.6 -55Q0 -54.8 -10 -53.2Q-14 -52.6 -15.4 -53.2Q-14.6 -51.2 -10 -51.4Q0 -52.4 8.6 -53Z" fill={PAL.navy} />
    </g>
  );
}

export default {
  // "het ontmoetingspunt": the meeting point — a blue meeting-point sign on a pole (four white arrows
  // pointing in to a dot), and beside it the lost boy in the red coat and blue cap holding Jada's
  // hand: they wait there for his parents.
  'w.ontmoetingspunt': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={3.6} />
      {/* The sign on its pole */}
      <rect x="26.6" y="48" width="6.8" height="56" rx="1" fill={PAL.steel} />
      <rect x="30.6" y="48" width="2.8" height="56" fill={PAL.steelDark} />
      <rect x="8" y="12" width="44" height="44" rx="2.4" fill={PAL.blueShade} transform="translate(0 3)" />
      <rect x="8" y="12" width="44" height="44" rx="2.4" fill={PAL.blue} />
      <rect x="11" y="15" width="38" height="38" rx="1.6" fill="none" stroke={PAL.white} strokeWidth="1.6" />
      <Arrow from={[30, 18]} to={[30, 28]} color={PAL.white} width={3.6} head={6.4} />
      <Arrow from={[30, 50]} to={[30, 40]} color={PAL.white} width={3.6} head={6.4} />
      <Arrow from={[14, 34]} to={[24, 34]} color={PAL.white} width={3.6} head={6.4} />
      <Arrow from={[46, 34]} to={[36, 34]} color={PAL.white} width={3.6} head={6.4} />
      <circle cx="30" cy="34" r="3.4" fill={PAL.white} />
      {/* The boy and Jada, hand in hand */}
      <Boy x={64} y={104} s={0.74} reach={[19, -36]} />
      <Figure who="jada" x={94} y={104} s={0.8} step={0} left expr="pleased" gaze={[-1, 0.4]} near={[[14, -54], [16.4, -36.6]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
