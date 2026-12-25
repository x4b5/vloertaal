import { Zon } from '../echt/vast';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

/** The glass of the roof. */
const GLASS = PAL.ice;

/** The pleats of the screen, folded up at the left post. */
const PLEATS = [20, 27, 34];

/** A young plant on the floor at x. */
const plant = (x: number) => (
  <g key={x}>
    <rect x={x - 6} y="96" width="12" height="8" rx="1.2" fill={PAL.clay} />
    <path d={`M${x} 96V86M${x} 90Q${x - 8} 88 ${x - 9} 82Q${x - 2} 82 ${x} 89M${x} 88Q${x + 8} 86 ${x + 9} 80Q${x + 2} 80 ${x} 87`} fill={PAL.leaf} stroke={PAL.leafShade} strokeWidth="1.6" strokeLinejoin="round" />
  </g>
);

export default {
  // "het kasscherm": the greenhouse screen — one bay of a glass greenhouse in cross-section: the glass
  // roof with one peak on two posts, and under the gutters a silver-white cloth screen (as the aluminised screens are): folded up in pleats
  // at the left post, drawn out from there as a clear, thick band half across the bay, an arrow
  // showing it closes on to the right. The sun's rays stop on the screen and the plants under it are
  // in the shade; where it is still open a ray reaches the plant.
  // On the intro card it plays once and slowly (it happens once: the screen runs out of its pleats).
  'w.kasscherm': () => (
    <g strokeLinejoin="round">
      {/* The sun and its rays: stopped by the screen, through to the floor where it is open */}
      <Zon x={19} y={19} r={10} />
      <path d="M34 26L46 50M48 24L58 50M80 24L90 82" stroke={PAL.yellow} strokeWidth="3.6" strokeLinecap="round" opacity=".9" />
      {/* The glass roof: one peak */}
      <path d="M12 54L60 18L108 54Z" fill={GLASS} opacity=".7" />
      <path d="M12 54L60 18L108 54" fill="none" stroke={PAL.steel} strokeWidth="4.4" strokeLinecap="round" />
      <path d="M36 36V54M84 36V54" stroke={PAL.steel} strokeWidth="2" />
      {/* The posts and the floor */}
      <path d="M14 54V104M106 54V104" stroke={PAL.steel} strokeWidth="4.4" strokeLinecap="round" />
      <path d="M8 104.6H112" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      {/* The shade under the screen */}
      <path d="M16 66H72V103H16Z" fill={PAL.slate} opacity=".12" />
      {[30, 58, 90].map(plant)}
      {/* The screen: a thick silver cloth band out of the pleats, its shaded underside (Move: it grows from its left edge) */}
      <Move kind="grow" grow={0.06} once>
        <path d="M36 57H72V67H36Z" fill={PAL.silverShade} />
        <path d="M36 57H72V62H36Z" fill={PAL.silver} />
      </Move>
      {/* The folded-up part at the left post */}
      {PLEATS.map((x) => (
        <rect key={x} x={x - 3.2} y="55" width="6.4" height="16" rx="1.6" fill={PAL.silverShade} />
      ))}
      {PLEATS.map((x) => (
        <rect key={`l${x}`} x={x - 3.2} y="55" width="3.4" height="16" rx="1.2" fill={PAL.silver} />
      ))}
      {/* It closes: on to the right */}
      <Arrow from={[48, 76]} to={[84, 76]} color={PAL.sky} width={5.6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
