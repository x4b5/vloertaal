import type { JSX } from 'react';
import { PAL } from '../kit';
import { CastHead } from '../../components/Characters';
import { Bust } from '../bust';

export default {
  // "missen": to miss (someone) — Amina, sad, looks up at a thought cloud: in it Bram, her colleague
  // (his yellow hard hat), who is not there any more. The template of "het heimwee" (the same Amina
  // and cloud, there with the house far away). A memory picture ('hook'): the gloss says the meaning.
  'w.missen': () => (
    <g strokeLinejoin="round">
      <Bust who="amina" x={42} y={128} scale={0.74} emotion="sad" tilt={6} bold />
      {/* The thought cloud: two rising circles, then the cloud */}
      <circle cx="64" cy="64" r="3.2" fill={PAL.ice} />
      <circle cx="70" cy="55" r="4.6" fill={PAL.ice} />
      <clipPath id="missen-cloud">
        <circle cx="76" cy="30" r="15" />
        <circle cx="92" cy="21" r="16" />
        <circle cx="104" cy="33" r="12" />
        <rect x="64" y="24" width="48" height="24" rx="11" />
      </clipPath>
      <g clipPath="url(#missen-cloud)">
        <rect x="58" y="0" width="60" height="52" fill="#e3f5ff" />
        {/* Bram, her colleague, in the cloud: his yellow hard hat and orange vest */}
        <g transform="translate(64.6 2) scale(0.46)">
          <path d="M20 134C20 110 38 98 60 98C82 98 100 110 100 134Z" fill={PAL.orange} />
          <path d="M44 98L52 134M76 98L68 134" stroke={PAL.silver} strokeWidth="6" />
          <CastHead who="bram" expr="pleased" bold />
        </g>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
