import type { JSX } from 'react';
import { Ground, PAL, Shade } from '../kit';

/** A file icon: a white page with its top right corner folded over and grey lines; (x, y) = top left. */
function FileIcon({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const f = w * 0.32;
  const page = `M${x} ${y + 2}Q${x} ${y} ${x + 2} ${y}H${x + w - f}L${x + w} ${y + f}V${y + h - 2}Q${x + w} ${y + h} ${x + w - 2} ${y + h}H${x + 2}Q${x} ${y + h} ${x} ${y + h - 2}Z`;
  return (
    <g strokeLinejoin="round">
      <path d={page} fill={PAL.paperShade} transform="translate(2 3)" />
      <path d={page} fill={PAL.white} />
      <path d={`M${x + w - f} ${y}V${y + f - 2}Q${x + w - f} ${y + f} ${x + w - f + 2} ${y + f}H${x + w}Z`} fill={PAL.mist} />
      <path d={`M${x + 6} ${y + h * 0.42}H${x + w - 6}M${x + 6} ${y + h * 0.58}H${x + w - 6}M${x + 6} ${y + h * 0.74}H${x + w * 0.6}`} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** A yellow folder seen from the front, its tab on the top left; (x, y) = top left of the tab. */
function Folder({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <path d={`M${x} ${y + 2}Q${x} ${y} ${x + 2} ${y}H${x + w * 0.38}L${x + w * 0.46} ${y + 5}H${x + w - 2}Q${x + w} ${y + 5} ${x + w} ${y + 7}V${y + h - 2}Q${x + w} ${y + h} ${x + w - 2} ${y + h}H${x + 2}Q${x} ${y + h} ${x} ${y + h - 2}Z`} fill={PAL.yellowShade} />
      <rect x={x} y={y + 10} width={w} height={h - 10} rx="2" fill={PAL.yellow} />
    </g>
  );
}

export default {
  // "het bestand": the file (on a computer) — the computer screen of "de computer" with one big file on
  // it (a page with its corner folded over), chosen with the mouse arrow, and a yellow folder beside it.
  'w.bestand': () => (
    <g strokeLinejoin="round">
      <Ground cy={106} rx={34} ry={3.5} />
      {/* The stand */}
      <path d="M53 80H67L71 98H49Z" fill={PAL.steel} />
      <rect x="40" y="97" width="40" height="6" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
      {/* The monitor */}
      <rect x="10" y="14" width="100" height="70" rx="6" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      <Shade color={PAL.slateDark} opacity={1} at={[112, 48, 10, 40]}>
        <rect x="10" y="14" width="100" height="70" rx="6" fill={PAL.slate} />
      </Shade>
      <rect x="16" y="20" width="88" height="58" rx="2" fill={PAL.sky} />
      {/* The folder, the chosen file and the mouse arrow */}
      <Folder x={22} y={34} w={24} h={20} />
      <rect x="54" y="24" width="40" height="50" rx="3" fill={PAL.blueLight} />
      <FileIcon x={60} y={28} w={28} h={38} />
      <path d="M84 56L84 74L88.5 69.5L92 77L95.5 75.5L92 68L98 68Z" fill={PAL.ink} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
