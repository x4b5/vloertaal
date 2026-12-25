import { ArmErbij } from '../handen';
import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import { PAL, SKIN } from '../kit';

export default {
  // "de wijkverpleegkundige": the district nurse — Amina as the nurse of the home care team: a white tunic
  // with a sky-blue collar and a small house badge (the care at home), the navy care bag beside her
  // (5 December 2026: without the round blob of a hand on its handle; the bag says it alone).
  'w.wijkverpleegkundige': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(52 126) scale(0.86) translate(-60 -134)">
        {/* The tunic */}
        <path d="M18 134C18 106 36 96 60 96C84 96 102 106 102 134Z" fill="#a9d3e8" />
        <path d="M86 104C95 110 102 120 102 134H86C88 122 88 112 86 104Z" fill="#7fb2cd" />
        <path d="M46 96L60 114L74 96" fill="none" stroke={PAL.sky} strokeWidth="4" />
        <path d="M26 134V122M90 134V118" stroke={PAL.sky} strokeWidth="3" />
        {/* The house badge */}
        <rect x="34" y="112" width="18" height="16" rx="3" fill={PAL.blueShade} />
        <path d="M37 120L43 114.5L49 120V125H37Z" fill={PAL.white} />
        <Kop who="amina" expr="pleased" />
      </g>
      {/* The care bag on her arm */}
      <ArmErbij from={[79, 106]} elbow={[92, 119]} to={[95, 95]} w={14} rotate={8} scale={0.52} pose="grip" skin={SKIN.amina} sleeve={['#a9d3e8', '#7fb2cd']}>
      <g transform="translate(0 9)">
      <path d="M86 84Q96 72 106 84" fill="none" stroke={PAL.navyShade} strokeWidth="4" />
      </g>
      </ArmErbij>
      {/* The bag hangs from her fist, in front of the forearm */}
      <g transform="translate(0 9)">
      <rect x="80" y="82" width="32" height="26" rx="5" fill={PAL.navy} />
      <rect x="98" y="82" width="14" height="26" rx="5" fill={PAL.navyShade} />
      <rect x="92" y="88" width="6" height="14" rx="1.4" fill={PAL.white} />
      <path d="M88 95H102" stroke={PAL.white} strokeWidth="5" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
