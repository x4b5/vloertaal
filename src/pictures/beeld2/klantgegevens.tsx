import { boodschappentas } from '../echt/twaalfde';
import type { JSX } from 'react';
import { PAL } from '../kit';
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
        x={6}
        y={18}
        w={92}
        h={74}
        first={
          <g>
            <rect x="17" y="24" width="22" height="22" rx="2" fill={PAL.ice} />
            <svg x={17} y={24} width={22} height={22} viewBox="21 34 22 22" overflow="hidden">
              <Bust who="amina" x={32} y={70} scale={0.36} expr="pleased" />
            </svg>
          </g>
        }
      />
      {/* Her shopping bag of "de klant" stands in front of the card */}
      <g transform="translate(66 57) scale(.5)">{boodschappentas()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
