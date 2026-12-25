import { articlesDatabase, type Article, type ArticleId } from '@/app/aprende/articlesData';
import { GUIDE_CONFIG } from '@/app/aprende/guideConfig';
import { GUIDE_TOPICS, type GuideLevel, type GuideTopic } from '@/app/aprende/guideTopics';
import { resolveLocalSpeciesImage } from '@/lib/imageUtils';

const WORDS_PER_MINUTE = 200;

export interface GuideImage {
  src: string;
  /** Las imágenes de especies están creadas con IA y se rotulan como tales. */
  isSpecies: boolean;
}

export interface GuideSection {
  id: string;
  title: string;
}

/** Datos de una guía que necesita la biblioteca, sin el contenido completo. */
export interface GuideSummary {
  id: ArticleId;
  title: string;
  excerpt: string;
  topic: GuideTopic;
  level: GuideLevel;
  minutes: number;
  image: GuideImage;
}

function toPlainText(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Minutos de lectura calculados con el texto real de la guía. */
export function getReadingMinutes(html: string): number {
  return Math.max(1, Math.round(toPlainText(html).split(' ').length / WORDS_PER_MINUTE));
}

export function toSectionId(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Añade un ancla a cada sección y devuelve el índice de la guía. */
export function prepareGuideContent(html: string): { html: string; sections: GuideSection[] } {
  const sections: GuideSection[] = [];
  const withAnchors = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_match, inner: string) => {
    const title = toPlainText(inner);
    const id = toSectionId(title);
    sections.push({ id, title });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: withAnchors, sections };
}

export function getGuideImage(id: ArticleId, preset: 'hero' | 'card'): GuideImage {
  const { image } = GUIDE_CONFIG[id];
  if ('home' in image) return { src: `/images/home/home-guia-${image.home}.webp`, isSpecies: false };
  const src = resolveLocalSpeciesImage(image.species, preset);
  if (!src) throw new Error(`La guía "${id}" usa la especie "${image.species}", que no tiene imagen`);
  return { src, isSpecies: true };
}

function toSummary(article: Article): GuideSummary {
  const { topic, level } = GUIDE_CONFIG[article.id];
  return {
    id: article.id,
    title: article.title,
    excerpt: article.excerpt,
    topic,
    level,
    minutes: getReadingMinutes(article.content),
    image: getGuideImage(article.id, 'card'),
  };
}

const CONFIG_ORDER = Object.keys(GUIDE_CONFIG);

/** Todas las guías, ordenadas por tema y, dentro de cada tema, por orden de lectura. */
export const GUIDE_SUMMARIES: readonly GuideSummary[] = articlesDatabase.map(toSummary).sort((a, b) =>
  GUIDE_TOPICS.indexOf(a.topic) - GUIDE_TOPICS.indexOf(b.topic)
  || CONFIG_ORDER.indexOf(a.id) - CONFIG_ORDER.indexOf(b.id)
);

/** Guías para seguir leyendo: primero las siguientes del mismo tema y después las que comparten peces. */
export function getRelatedGuides(id: ArticleId, limit = 3): GuideSummary[] {
  const current = GUIDE_CONFIG[id];
  const position = GUIDE_SUMMARIES.findIndex((guide) => guide.id === id);
  const following = [...GUIDE_SUMMARIES.slice(position + 1), ...GUIDE_SUMMARIES.slice(0, position)];
  const score = (guide: GuideSummary) =>
    (guide.topic === current.topic ? 10 : 0)
    + GUIDE_CONFIG[guide.id].fishIds.filter((fishId) => current.fishIds.includes(fishId)).length;
  return following
    .map((guide) => ({ guide, value: score(guide) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit)
    .map(({ guide }) => guide);
}

/** Guías que tratan de una especie, completadas con las básicas para cualquier acuario. */
export function getGuidesForSpecies(speciesId: string, limit = 3): GuideSummary[] {
  const about = GUIDE_SUMMARIES.filter((guide) => GUIDE_CONFIG[guide.id].fishIds.includes(speciesId));
  const specific = about.filter((guide) => guide.topic === 'Peces y gambas' || guide.topic === 'Cría');
  return [...new Set([...specific, ...about, ...GUIDE_SUMMARIES])].slice(0, limit);
}
