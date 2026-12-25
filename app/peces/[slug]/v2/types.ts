export interface VerifiedParams {
  temp: string;
  ph: string;
  gh: string;
  minAquarium: string;
  adultSize: string;
  dietCategory: string;
  socialBehavior: string;
  swimmingZone: string;
}

export interface EditorialSection {
  id: string;
  title: string;
  badge?: string;
  paragraphs: string[];
  bulletPoints?: string[];
  callout?: {
    tone: 'info' | 'warning' | 'alert' | 'success';
    title: string;
    content: string;
  };
}

export interface RelatedVarietyItem {
  id: string;
  name: string;
  badge: string;
  description: string;
  href: string;
}

export interface SpecificFAQ {
  question: string;
  answer: string;
  relatedGuide?: {
    label: string;
    href: string;
  };
}

export interface VerifiedCitation {
  author: string;
  work: string;
  link: string;
  label: string;
  databaseName: string;
  verifiedNotes: string;
}

export interface SpeciesEditorialV2 {
  fishId: string;
  heroBadge: string;
  seoTitle: string;
  seoDescription: string;
  leadSummary: string;
  searchIntentTarget: string;
  verifiedParams: VerifiedParams;
  sections: EditorialSection[];
  interactiveType:
    | 'betta-checklist'
    | 'barbo-compatibility'
    | 'ancistrus-comparison'
    | 'neon-school-simulator'
    | 'guppy-ratio-calculator'
    | 'corydoras-substrate-guide';
  varietiesSection?: {
    title: string;
    subtitle: string;
    items: RelatedVarietyItem[];
  };
  specificFAQs: SpecificFAQ[];
  citation: VerifiedCitation;
}

