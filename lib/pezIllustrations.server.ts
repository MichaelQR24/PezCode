import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { isPreviewEnvironment } from '@/lib/adsenseConfig';

/** Manifest explícito de ilustraciones, independiente de fotografías científicas. */
const ILLUSTRATION_FILES: Readonly<Record<string, string>> = {
  betta: 'betta.webp',
  guppy: 'guppy.webp',
  'neon-tetra': 'neon-tetra.webp',
  'barbo-tigre': 'barbo-tigre.webp',
  cory: 'corydoras-paleatus.webp',
  ancistrus: 'ancistrus.webp',
};

/** Solo se llama durante la construcción de componentes de servidor. */
export function getPreviewFishIllustration(slug: string): string | undefined {
  if (!isPreviewEnvironment() || !Object.prototype.hasOwnProperty.call(ILLUSTRATION_FILES, slug)) {
    return undefined;
  }
  const file = ILLUSTRATION_FILES[slug];
  const path = join(process.cwd(), 'public', 'images', 'peces', 'ilustraciones', file);
  return existsSync(path) ? '/images/peces/ilustraciones/' + file : undefined;
}
