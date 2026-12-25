import { SpeciesEditorialV2 } from '../types';
import { bettaV2Data } from './bettaData';
import { barboTigreV2Data } from './barboTigreData';
import { ancistrusV2Data } from './ancistrusData';
import { neonTetraV2Data } from './neonTetraData';
import { guppyV2Data } from './guppyData';
import { coryV2Data } from './coryData';

export const v2SpeciesMap: Record<string, SpeciesEditorialV2> = {
  betta: bettaV2Data,
  'barbo-tigre': barboTigreV2Data,
  ancistrus: ancistrusV2Data,
  'neon-tetra': neonTetraV2Data,
  guppy: guppyV2Data,
  cory: coryV2Data,
};

export function isV2Species(fishId: string): boolean {
  return Boolean(v2SpeciesMap[fishId]);
}

export function getV2SpeciesData(fishId: string): SpeciesEditorialV2 | undefined {
  return v2SpeciesMap[fishId];
}

