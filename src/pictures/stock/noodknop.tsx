import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { Flake } from '../foodintake/parts';

export default {
  // "de noodknop": the emergency button (inside the cold store: you press it when you need help) — on
  // the frosted inside wall of the freezer (a steel-edged panel, icicles along the top, frost at the
  // foot, a snowflake), a yellow box with a big red mushroom button and a bell sign under it: press it and help comes.
  'w.noodknop': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The freezer wall */}
      <rect x="4" y="6" width="112" height="106" rx="3" fill={PAL.steel} />
      <rect x="8" y="10" width="104" height="98" rx="1.5" fill={PAL.paper} />
      <rect x="8" y="10" width="104" height="98" rx="1.5" fill={PAL.ice} opacity=".45" />
      <path d="M8 13Q8 10 11 10H109Q112 10 112 13V18L106 30L100 18L92 26L84 18L76 34L68 18L60 24L52 18L44 30L36 18L28 26L20 18L14 28L8 20Z" fill={PAL.white} />
      <path d="M8 100Q16 94 24 100Q32 94 40 100Q48 94 56 100Q64 94 72 100Q80 94 88 100Q96 94 104 100Q108 96 112 98V108H8Z" fill={PAL.white} />
      <Flake x={22} y={52} r={8} color={PAL.sky} width={2.6} />
      <Flake x={98} y={78} r={6} color={PAL.sky} width={2.4} />
      {/* The yellow box */}
      <rect x="34" y="34" width="52" height="60" rx="3" fill={PAL.yellowShade} transform="translate(2 3)" />
      <Shade color={PAL.yellowShade} opacity={1} at={[92, 64, 8, 34]}>
        <rect x="34" y="34" width="52" height="60" rx="3" fill={PAL.yellow} />
      </Shade>
      {/* The mushroom button */}
      <ellipse cx="60" cy="62" rx="20" ry="18" fill={PAL.redShade} />
      <ellipse cx="60" cy="59" rx="20" ry="17" fill={PAL.red} />
      <Shine d="M46 54Q48 47 56 45" width={3.4} opacity={0.6} />
      {/* The bell sign */}
      <path d="M54 88V85Q54 79 60 79Q66 79 66 85V88H68H52Z" fill={PAL.ink} />
      <circle cx="60" cy="90" r="1.8" fill={PAL.ink} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
