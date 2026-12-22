import texts from '../verhaal/ti';
import type { RegionTextPack } from './types';

/** "Het verhaal" in one help language, loaded on demand as its own file (src/i18n/index.ts ensureStoryTexts). */
const pack: RegionTextPack = { code: 'ti', texts, url: import.meta.url };
export default pack;
