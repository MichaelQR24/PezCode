import { BehindTheGlassStory } from './types';
import { loricariidsAndAlgaeStories } from './loricariidsAndAlgae';
import { cyprinidsAndBarbsStories } from './cyprinidsAndBarbs';
import { bettasAndAnabantoidsStories } from './bettasAndAnabantoids';
import { livebearersStories } from './livebearers';
import { corydorasAndLoachesStories } from './corydorasAndLoaches';
import { invertebratesStories } from './invertebrates';
import { coldwaterStories } from './coldwater';
import { cichlidsAndDiscusStories } from './cichlidsAndDiscus';
import { dwarfCichlidsStories } from './dwarfCichlids';
import { tetrasAndKillisStories } from './tetrasAndKillis';

export * from './types';

export const allStoriesList: BehindTheGlassStory[] = [
  ...loricariidsAndAlgaeStories,
  ...cyprinidsAndBarbsStories,
  ...bettasAndAnabantoidsStories,
  ...livebearersStories,
  ...corydorasAndLoachesStories,
  ...invertebratesStories,
  ...coldwaterStories,
  ...cichlidsAndDiscusStories,
  ...dwarfCichlidsStories,
  ...tetrasAndKillisStories,
];

export const behindTheGlassStories: Record<string, BehindTheGlassStory> = allStoriesList.reduce(
  (acc, story) => {
    acc[story.id] = story;
    return acc;
  },
  {} as Record<string, BehindTheGlassStory>
);

export function getStoryByFishId(fishId: string): BehindTheGlassStory | undefined {
  return behindTheGlassStories[fishId];
}

export function getAllStories(): BehindTheGlassStory[] {
  return allStoriesList;
}

export function hasStory(fishId: string): boolean {
  return fishId in behindTheGlassStories;
}

