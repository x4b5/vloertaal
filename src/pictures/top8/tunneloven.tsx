import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL, Shine } from '../kit';

/** A kiln cart on the rails at x (its left end): a steel deck on wheels, a stack of pale tiles on it. */
const cart = (x: number, tiles: string = PAL.paper) => (
  <g>
    <circle cx={x + 5} cy="96" r="3.4" fill={PAL.slateDark} />
    <circle cx={x + 17} cy="96" r="3.4" fill={PAL.slateDark} />
    <rect x={x} y="88" width="22" height="6" rx="1.4" fill={PAL.steel} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={x + 3} y={82 - i * 6} width="16" height="5" rx="1" fill={i % 2 ? PAL.paperShade : tiles} />
    ))}
  </g>
);

export default {
  // "de tunneloven": the tunnel kiln (a long oven; the products ride slowly through it) — a long, low kiln
  // seen from the side, open at both ends; through its wall three small glowing windows show the carts
  // inside. On the rails a row of carts with stacks of tiles: one going in on the left, one coming out on
  // the right (the tiles now baked a darker clay). An arrow over it shows the way through.
  // On the intro card the cart rides slowly into the kiln (three rounds: the carts keep going in).
  'w.tunneloven': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The rails */}
      <rect x="4" y="99" width="112" height="4" rx="2" fill={PAL.slate} />
      {/* The cart going in (behind the kiln's wall once it is in) */}
      <Move kind="slow" dx={-24}>{cart(8)}</Move>
      {/* The cart coming out, baked */}
      {cart(90, PAL.clay)}
      {/* The kiln body: roof, wall, the dark open ends */}
      <path d="M28 54L34 48H94L88 54Z" fill={PAL.steel} />
      <rect x="28" y="54" width="62" height="45" fill={PAL.clayShade} />
      <rect x="28" y="54" width="62" height="6" fill={PAL.clay} />
      <rect x="28" y="66" width="5" height="33" fill={PAL.ink} />
      <rect x="85" y="66" width="5" height="33" fill={PAL.ink} />
      {/* The windows: the glow inside, a cart's stack dark against it */}
      {[38, 52, 66].map((x) => (
        <g key={x}>
          <rect x={x} y="66" width="12" height="18" rx="2" fill={PAL.orange} />
          <rect x={x + 1.8} y="68" width="8.4" height="14" rx="1.4" fill={PAL.yellow} />
          <rect x={x + 3} y="74" width="6" height="8" fill={PAL.redShade} opacity=".7" />
        </g>
      ))}
      <Shine d="M34 51H64" width={2.4} opacity={0.55} />
      {/* The way through */}
      <Arrow from={[16, 32]} to={[102, 32]} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
