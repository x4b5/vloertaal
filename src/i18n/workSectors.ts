import type { SectorId } from '../content/sectors';
import type { CultureTranslation } from './culture/types';

/**
 * A help language's work translations come in parts in the build (scripts/workSectors.ts): its
 * file (src/i18n/packs/<lang>.ts) has the core, and each sector's own words, sentences, chats and
 * tips are a small file of their own. This is where a language's file, once loaded, names its
 * sector files; src/i18n/index.ts (ensureWorkSectors) loads them from here.
 *
 * Empty in development and in the tests: there a language's file has all its work translations.
 */
export interface WorkSectorFile {
  default: CultureTranslation;
  /** Where the file was loaded from (saved with the app for offline use). */
  url: string;
}

export type WorkSectorLoaders = Partial<Record<SectorId, () => Promise<WorkSectorFile>>>;

/** Per help language (its code), the loaders of its sector files; filled by the language's file as it loads. */
export const workSectorFiles: Partial<Record<string, WorkSectorLoaders>> = {};
