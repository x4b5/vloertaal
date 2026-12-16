import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

/** A small forklift with its load, in the photo on the report: the mast, the cab and the box. */
function ForkliftPhoto({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="34" height="24" rx="1" fill="#e3f5ff" />
      <rect x="0" y="18" width="34" height="6" fill={PAL.mist} />
      {/* The box on the forks */}
      <rect x="4" y="9" width="9" height="8" fill={PAL.card} />
      <rect x="3" y="17" width="12" height="1.6" fill={PAL.steelDark} />
      {/* The mast */}
      <rect x="14" y="4" width="2.4" height="15" fill={PAL.slate} />
      {/* The body, the guard and the counterweight */}
      <path d="M16 12H22L24 6H27V12H30V19H16Z" fill={PAL.orange} />
      <path d="M21 4H28V5.6H21Z" fill={PAL.slate} />
      <circle cx="19.6" cy="19.4" r="2.6" fill={PAL.tyre} />
      <circle cx="27.6" cy="19.4" r="2.6" fill={PAL.tyre} />
    </g>
  );
}

export default {
  // "het verslag": the report (a text about your work) — a few typed pages, stapled together: on the
  // first a heading, a photo of the work (the forklift with its load) and lines of text. A pen lies
  // across it. A memory picture ('hook'): "het portfolio" and "het cijfer" (the same lesson) are
  // papers too.
  'w.verslag': () => (
    <g strokeLinecap="round">
      {/* The pages under it, fanned a little */}
      <g transform="rotate(6 60 62)">
        <rect x="30" y="16" width="62" height="84" rx="2" fill={PAL.paperShade} />
      </g>
      <g transform="rotate(3 60 62)">
        <rect x="29" y="15" width="62" height="84" rx="2" fill={PAL.mist} />
        <rect x="29" y="15" width="62" height="84" rx="2" fill={PAL.paper} transform="translate(-1 -1)" />
      </g>
      {/* The first page */}
      <rect x="27" y="16" width="62" height="84" rx="2" fill={PAL.paperShade} transform="translate(1.6 2.4)" />
      <Shade color={PAL.paperShade} opacity={1} at={[92, 58, 8, 50]}>
        <rect x="27" y="16" width="62" height="84" rx="2" fill={PAL.white} />
      </Shade>
      {/* The heading */}
      <path d="M35 26H70" stroke={PAL.navy} strokeWidth="4.6" />
      {/* The photo of the work, and text beside and under it */}
      <ForkliftPhoto x={35} y={34} />
      <path d="M74 38H81M74 46H81M74 54H79" stroke={PAL.line} strokeWidth="2.4" />
      <path d="M35 66H81M35 74H81M35 82H81M35 90H66" stroke={PAL.line} strokeWidth="2.4" />
      {/* The staple in the corner */}
      <path d="M31 22L37 16" stroke={PAL.steelDark} strokeWidth="2" />
      <Shine d="M31 34V54" width={2.4} opacity={0.5} />
      {/* The pen lying across the page */}
      <g transform="translate(70 104) rotate(-52)">
        <path d="M0 0L8 -3.6V3.6Z" fill={PAL.paperShade} />
        <path d="M0 0L3 -1.3V1.3Z" fill={PAL.ink} />
        <rect x="8" y="-3.6" width="36" height="7.2" rx="1.4" fill={PAL.blue} />
        <rect x="8" y="0.8" width="36" height="2.8" fill={PAL.blueShade} />
        <rect x="42" y="-3.6" width="6" height="7.2" rx="1.4" fill={PAL.slate} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
