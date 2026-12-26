import type { JSX } from 'react';
import { usbstick } from '../echt/vijfentwintigste';

export default {
  // "de usb-stick": the USB stick — a blue stick with its steel plug, a label and a small green light.
  'w.usbstick': usbstick,
} as Record<string, () => JSX.Element>;
