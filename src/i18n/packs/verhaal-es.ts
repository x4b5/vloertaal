import texts from '../verhaal/es';
import type { RegionTextPack } from './types';

/** "Het verhaal" in one help language, loaded on demand as its own file (src/i18n/index.ts ensureStoryTexts). */
const pack: RegionTextPack = { code: 'es', texts, url: import.meta.url };
export default pack;
