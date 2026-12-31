import type { JSX } from 'react';
import { Hand, PAL, r1, SKIN } from '../kit';
import { Film } from '../film';
import { pose } from '../gang';

export default {
  // "vouwen": to fold — a white towel with blue stripes on a table, seen from above. Two hands hold the
  // corners of its right half and lay it over onto the left half: we see the lifted half's grey underside
  // coming over, and a dashed line on the table where it lay. The crease runs down the middle.
  'w.vouwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The table, seen as the folder sees it */}
      <path d="M12 18H108L120 104H0Z" fill={PAL.wood} />
      <path d="M0 104H120V111H0Z" fill={PAL.woodShade} />
      {/* The half of the towel that lies flat, its border and fringe towards us */}
      <path d="M25 40H95L103 90H17Z" fill="#8a6a44" opacity=".35" transform="translate(1.5 2.4)" />
      <path d="M25 40H95L103 90H17Z" fill="#f4f7f9" />
      <path d="M18.6 80.4H101.4M19.4 75.4H100.6" stroke={PAL.sky} strokeWidth="2.6" />
      <path d={Array.from({ length: 22 }, (_, i) => `M${19 + i * 3.9} 90V93.4`).join('')} stroke="#dfe7ec" strokeWidth="1.8" />
      <Film ms={3600} draw={(t) => {
        // The far half comes up by its corners, over the crease, and down on the other half
        const { p: [s, hoog] } = pose(t, [0, { p: [-0.42, 0] }], [0.12, { p: [-0.42, 0] }], [0.42, { p: [-0.5, 1] }], [0.62, { p: [0.3, 1] }], [0.88, { p: [1, 0] }], [1, { p: [1, 0] }]);
        const vouw = 5 * (1 - Math.max(0, s));
        const y = r1(-34 * (1 - s) - 6 * hoog + vouw);
        const x = 9 * hoog;
        return (
          <>
            {/* The shadow of the half that comes over */}
            {s > 0 && <path d="M25 40H95L101.4 80Q60 88 18.6 80Z" fill="#37474f" opacity={r1(0.28 * s * 100) / 100} />}
      {/* The other half, brought over from the crease at the back: a rounded back, its edge in the two hands */}
            <g transform={`translate(60 ${r1(32 + vouw)}) scale(${(1 + hoog * 0.04).toFixed(3)} ${s.toFixed(3)}) translate(-60 -32)`}>
      <path d="M25 41C24 30 27 24 33 23H87C93 24 96 30 95 41L107 66Q84 74 60 72Q36 74 13 66Z" fill="#fbfcfd" />
      <path d="M25 41C24 30 27 24 33 23H87C93 24 96 30 95 41Q92 32 86 31H34Q28 32 25 41Z" fill="#dbe4ea" />
      <path d="M16.6 58.8Q38 66 60 64.4Q82 66 103.4 58.8M18.6 54.4Q38 61 60 59.6Q82 61 101.4 54.4" fill="none" stroke={PAL.sky} strokeWidth="2.6" />
      <path d="M40 27Q35 42 34 54M80 27Q85 42 86 54M60 30V50" fill="none" stroke="#cdd8df" strokeWidth="1.6" opacity=".8" />
      <path d={Array.from({ length: 24 }, (_, i) => { const x = 14.6 + i * 3.94; const t = Math.abs(x - 60) / 47; return `M${r1(x)} ${r1(72.6 - 6.4 * t * t)}l0 3.4`; }).join('')} stroke="#dfe7ec" strokeWidth="1.8" />
            </g>
            {/* The two hands, from our side, a corner in each */}
            <g transform={`translate(${r1(x * 0.3 + (1 - s) * 5)} ${y})`}><Hand pose="pinch" x={2} y={86} rotate={14} scale={0.66} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={130} /></g>
      <g transform={`translate(${r1(-x * 0.3 - (1 - s) * 5)} ${y})`}><Hand pose="pinch" x={118} y={86} rotate={-14} mirror scale={0.66} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={130} /></g>
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
