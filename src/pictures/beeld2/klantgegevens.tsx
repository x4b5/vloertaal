import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';
import { ContactCard } from './gegevens';

export default {
  // "de klantgegevens": the customer details — the contact card of "de gegevens" (a head, a house, a
  // phone, each with a grey line), but the head is the photo of Amina, the customer of "de klant",
  // and her full orange shopping bag of that picture is clipped to the card: whose details these
  // are. A memory picture ('hook').
  'w.klantgegevens': () => (
    <g>
      <ContactCard
        x={10}
        y={28}
        w={92}
        h={74}
        first={
          <g>
            <rect x="21" y="34" width="22" height="22" rx="2" fill={PAL.ice} />
            <svg x={21} y={34} width={22} height={22} viewBox="21 34 22 22" overflow="hidden">
              <Bust who="amina" x={32} y={70} scale={0.36} expr="pleased" />
            </svg>
          </g>
        }
      />
      {/* Her shopping bag of "de klant", on a clip at the top right of the card */}
      <g strokeLinecap="round" transform="translate(4 4)">
        <path d="M84 20Q85 10 90 10Q95 10 96 20M92 20Q93 10 98 10Q103 10 104 20" fill="none" stroke={PAL.orangeShade} strokeWidth="2.6" />
        <path d="M90 16L88 4" stroke={PAL.card} strokeWidth="5" />
        <path d="M101 16L104 3" stroke={PAL.leaf} strokeWidth="5" />
        <Shade color={PAL.orangeShade} opacity={1} at={[112, 32, 6, 16]}>
          <path d="M82 18H106L108 42Q108 44 106 44H82Q80 44 80 42Z" fill={PAL.orange} />
        </Shade>
        <rect x="82" y="18" width="24" height="4" fill={PAL.orangeShade} opacity=".45" />
        <Shine d="M84 26V38" width={2.6} opacity={0.45} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
