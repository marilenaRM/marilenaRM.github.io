import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Lang } from '../i18n';

/** Public URL of the CV PDF for this language, or null until the file is dropped in public/. */
export function getCv(lang: Lang): string | null {
  return existsSync(join(process.cwd(), 'public', `cv-${lang}.pdf`)) ? `/cv-${lang}.pdf` : null;
}
