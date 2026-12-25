import type { CompatibilityFish, CompatibilityResult } from '@/lib/compatibility';
import type { PezCatalogEntry } from '@/lib/pecesFilters';

export type ExplorerFish = CompatibilityFish & Pick<PezCatalogEntry, 'behaviors' | 'adultSizeMaxCm'> & { varietyNames: readonly string[] };

export interface Mate { fish: ExplorerFish; result: CompatibilityResult }
