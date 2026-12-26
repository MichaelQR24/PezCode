export interface GuideSource {
  label: string;
  href: string;
}

/** Texto propio de una especie. Los datos del agua y el litraje salen del catálogo, no se repiten aquí. */
export interface SpeciesGuide {
  /** Lo más importante de este pez en dos o tres frases. */
  lead: string;
  adultSize: string;
  group: string;
  diet: string;
  /** Para quién sí y para quién no. */
  fits: string[];
  avoid: string[];
  sections: { title: string; text: string[] }[];
  faqs: { question: string; answer: string }[];
  sources: GuideSource[];
}

export function seriouslyFish(slug: string, name: string): GuideSource {
  return { label: `Seriously Fish: ${name} (en inglés)`, href: `https://www.seriouslyfish.com/species/${slug}/` };
}
