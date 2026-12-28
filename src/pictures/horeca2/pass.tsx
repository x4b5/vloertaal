import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN, Shine } from '../kit';

/** A plate of food seen at a slant: meat, potatoes, greens. */
const dish = (cx: number, cy: number) => (
  <g>
    <ellipse cx={cx} cy={cy + 2.4} rx="15" ry="6" fill={PAL.paperShade} />
    <ellipse cx={cx} cy={cy} rx="15" ry="6" fill={PAL.white} />
    <ellipse cx={cx - 4} cy={cy - 2} rx="6" ry="3.6" fill={PAL.wood} />
    <circle cx={cx + 4} cy={cy - 1.6} r="2.8" fill={PAL.yellow} />
    <path d={`M${cx - 2} ${cy + 2.4}L${cx + 6} ${cy + 0.6}`} stroke={PAL.leaf} strokeWidth="2.8" strokeLinecap="round" />
  </g>
);

export default {
  // "de pass": the pass (the hot counter between the kitchen and the restaurant where the plates wait for the
  // waiter) — a steel counter under a bridge of two glowing heat lamps, plates waiting under them; from the
  // left (the kitchen) the cook's hand in a white sleeve sets a plate down, from the right (the restaurant)
  // the waiter's hand in a black sleeve takes one.
  'w.pass': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={50} ry={4} />
      {/* The bridge: two posts and the lamp bar, the warm light falling on the plates */}
      <rect x="20" y="22" width="5" height="50" rx="1" fill={PAL.steel} />
      <rect x="95" y="22" width="5" height="50" rx="1" fill={PAL.steel} />
      <path d="M38 34L28 68H58L50 34ZM70 34L62 68H92L82 34Z" fill={PAL.yellowLight} opacity="0.7" />
      <rect x="16" y="18" width="88" height="10" rx="2" fill={PAL.slate} />
      {[44, 76].map((x) => (
        <g key={x}>
          <path d={`M${x - 9} 36L${x - 6} 28H${x + 6}L${x + 9} 36Z`} fill={PAL.slateDark} />
          <rect x={x - 7} y="35" width="14" height="3" rx="1.5" fill={PAL.orange} />
        </g>
      ))}
      {/* The counter */}
      <rect x="8" y="70" width="104" height="6" rx="1" fill={PAL.mist} />
      <rect x="12" y="76" width="96" height="28" fill={PAL.steel} />
      <rect x="12" y="76" width="96" height="3" fill={PAL.slate} opacity="0.5" />
      <Shine d="M18 84V98" width={2.4} opacity={0.6} />
      {/* The cook's hand (from the kitchen) and the waiter's hand (to the restaurant): the fingers under the rim, the thumb on it */}
      <Hand pose="vel" x={16} y={67} rotate={90} scale={0.5} skin={SKIN.bram} sleeve={[PAL.white, PAL.paperShade]} arm={40} />
      <Hand pose="vel" x={104} y={67} rotate={-90} mirror scale={0.5} skin={SKIN.jada} sleeve={[PAL.ink, PAL.slateDark]} arm={40} />
      {/* The plates waiting under the lamps */}
      {dish(44, 66)}
      {dish(76, 66)}
      <Hand pose="velduim" x={16} y={67} rotate={90} scale={0.5} skin={SKIN.bram} />
      <Hand pose="velduim" x={104} y={67} rotate={-90} mirror scale={0.5} skin={SKIN.jada} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
