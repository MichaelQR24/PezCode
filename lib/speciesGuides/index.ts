import { BOTTOM_GUIDES } from './bottom';
import { FEATURE_GUIDES } from './feature';
import { LIVEBEARER_GUIDES } from './livebearers';
import { SCHOOLING_GUIDES } from './schooling';
import type { SpeciesGuide } from './types';

export type { SpeciesGuide } from './types';

/** Fichas de las 29 especies que no tienen guía especializada en `app/peces/[slug]/v2/data`. */
export const SPECIES_GUIDES: Readonly<Record<string, SpeciesGuide>> = {
  ...LIVEBEARER_GUIDES,
  ...BOTTOM_GUIDES,
  ...SCHOOLING_GUIDES,
  ...FEATURE_GUIDES,
};
