import type { JSX } from 'react';
import { PAL } from '../kit';
import { MailWindow } from './nalezen';

export default {
  // "het onderwerp": the subject (of an e-mail) — the e-mail of this lesson with a yellow glow behind
  // the subject field at the top, above the text. A memory picture ('hook'): beste and nalezen use the
  // same e-mail, with the glow on the opening line or a magnifying glass over the text.
  'w.onderwerp': () => (
    <g>
      <MailWindow />
      <rect x="13" y="27.5" width="94" height="20" rx="3" fill={PAL.yellowLight} opacity=".85" />
      <rect x="18" y="31" width="84" height="13" rx="2" fill={PAL.white} />
      <path d="M24 37.5H62" stroke={PAL.slate} strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
