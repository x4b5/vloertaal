import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de schaal": the dish (a flat steel dish for food in the kitchen) — a light stainless steel dish seen a
  // little from above: a wide flat rim and in its well a portion of food (sliced carrots, green beans and
  // potatoes).
  'w.schaal': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={96} rx={52} ry={5} />
      {/* The walls, seen from the front */}
      <path d="M12 70L20 90Q22 94 28 94H92Q98 94 100 90L108 70Z" fill={PAL.steel} />
      <path d="M92 94Q98 94 100 90L108 70H96L90 94Z" fill={PAL.slate} />
      {/* The rim and the well */}
      <rect x="8" y="40" width="104" height="34" rx="10" fill={PAL.mist} />
      <rect x="18" y="46" width="84" height="23" rx="6" fill={PAL.steel} />
      <rect x="22" y="50" width="76" height="16" rx="5" fill={PAL.slate} opacity=".35" />
      {/* The food */}
      {[[30, 54], [38, 58], [32, 62], [44, 54]].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="5" ry="3.4" fill={PAL.orange} />
      ))}
      <path d="M52 52L66 62M58 50L70 58M54 58L64 66M62 52L74 62" stroke={PAL.leaf} strokeWidth="3.4" />
      {[[82, 54], [90, 58], [80, 62], [92, 52]].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="5.6" ry="4.4" fill={PAL.yellow} />
      ))}
      <Shine d="M16 44H50" width={3} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
