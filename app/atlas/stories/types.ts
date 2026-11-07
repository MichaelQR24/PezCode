export interface BehindTheGlassStory {
  id: string;
  fishTitle: string;
  scientificName: string;
  category: string;
  title: string;
  character: string;
  perspective: 'first_person' | 'third_person' | 'observer' | 'dialogue_driven' | 'in_media_res';
  narrativeTone: string;
  centralConflict: string;
  twistOrDiscovery: string;
  outcomeType: 'success' | 'learning_through_loss' | 'ongoing_adaptation' | 'open_reflection';
  /**
   * Complete literary narrative text (500 to 900 words), structured with paragraphs.
   */
  story: string;
  /**
   * Technical and biological synthesis (100 to 180 words)
   */
  behindTheStory: {
    biologicalContext: string;
    observableSignals: string[];
    checklistFactors: string[];
    reasonableActions: string[];
    errorsToAvoid: string[];
    veterinaryNote?: string;
  };
  disclaimer: string;
  sources: Array<{
    name: string;
    url?: string;
    scope: string;
  }>;
}

