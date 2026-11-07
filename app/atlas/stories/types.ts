export interface FishStory {
  title: string;
  tone: string;
  paras: string[];
  lesson: string;
  disclosure: string;
  reviewStatus: 'pending-human-review' | 'reviewed';
}
