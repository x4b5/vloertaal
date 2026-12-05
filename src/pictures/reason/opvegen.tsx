import type { JSX } from 'react';
import { Ground, Hand, Motion, PAL, SKIN, Shine } from '../kit';

/** A shard of clear glass: a light face and a darker edge. */
function Shard({ d, edge }: { d: string; edge: string }) {
  return (
    <g>
      <path d={d} fill={PAL.ice} />
      <path d={edge} fill={PAL.sky} />
    </g>
  );
}

export default {
  // "opvegen": to sweep up — a hand brush sweeps broken glass into a dustpan: the pan lies on the
  // floor, its open side to the right, its handle up to the left; shards of clear glass lie between
  // the pan and the brush and in the pan; motion lines behind the brush.
  'w.opvegen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={52} ry={3.6} />
      {/* The dustpan, seen from the front and a little above: the handle, the far side wall and the
          back wall (inside), the floor of the pan, then the near side wall */}
      <path d="M17 82L7 58" stroke={PAL.blueShade} strokeWidth="6" />
      <path d="M26 92V74L64 92Z" fill={PAL.blueShade} />
      <path d="M12 102V84L26 74V92Z" fill={PAL.blueShade} />
      <path d="M12 102L26 92H64L52 102Z" fill={PAL.blueLight} />
      <Shard d="M26 97L36 92L33 100Z" edge="M36 92L33 100L31 99.4Z" />
      <path d="M12 102V84L52 103.6H12Z" fill={PAL.blue} />
      <path d="M12 103H54L56 104.6H12Z" fill={PAL.blueShade} />
      <Shine d="M14.6 86.6L36 96.6" width={2} opacity={0.5} />
      {/* The shards still on the floor, with a glint */}
      <Shard d="M54 103L62 88L71 102Z" edge="M62 88L71 102H66.4Z" />
      <Shard d="M70 100L80 93.6L77 104Z" edge="M80 93.6L77 104L74.6 103.4Z" />
      <path d="M59.6 97.6L62 93.4M73.6 99L76 97.2" stroke={PAL.white} strokeWidth="1.6" opacity=".9" />
      {/* The brush: bristles on the floor, the wooden back, the handle up to the hand */}
      <path d="M80 94H102L104 104H78Z" fill={PAL.slate} />
      <path d="M95 94H102L104 104H97Z" fill={PAL.slateDark} />
      <rect x="78" y="86" width="26" height="9" rx="1.6" fill={PAL.wood} />
      <rect x="97" y="86" width="7" height="9" rx="1.6" fill={PAL.woodShade} />
      <path d="M99 87L109 68" stroke={PAL.wood} strokeWidth="6" />
      <Shine d="M81 88.6H91" width={2} opacity={0.5} />
      {/* The fist round the handle (5 December 2026, pose "grip"), the arm off to the right */}
      <Hand pose="grip" x={113.9} y={77.7} rotate={-62} scale={0.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={20} />
      <Motion x={108} y={98} dir={0} spread={30} n={2} len={5} gap={1} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
