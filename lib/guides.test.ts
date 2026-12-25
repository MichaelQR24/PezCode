import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { articlesDatabase } from '@/app/aprende/articlesData';
import { GUIDE_CONFIG } from '@/app/aprende/guideConfig';
import { GUIDE_TOPICS } from '@/app/aprende/guideTopics';
import fishBackup from '@/scripts/fish-data-backup.json';
import { GUIDE_SUMMARIES, getGuideImage, getGuidesForSpecies, getRelatedGuides, prepareGuideContent } from './guides';

const FISH_IDS = new Set(fishBackup.map((fish) => fish.id));
const ROUTES = new Set(['/peces', '/calculadoras', '/compatibilidad', '/diagnostico', '/glosario', '/buscador', '/faq']);

describe('Guías', () => {
  it('muestra las 20 guías una sola vez y ningún tema queda vacío', () => {
    expect(new Set(GUIDE_SUMMARIES.map((guide) => guide.id)).size).toBe(20);
    for (const topic of GUIDE_TOPICS) expect(GUIDE_SUMMARIES.some((guide) => guide.topic === topic), topic).toBe(true);
  });

  it.each(articlesDatabase.map((article) => [article.id, article] as const))('%s: imagen, peces, enlaces, secciones y fuentes válidos', (id, article) => {
    const config = GUIDE_CONFIG[id];
    expect(fs.existsSync(path.join('public', getGuideImage(id, 'hero').src))).toBe(true);
    for (const fishId of config.fishIds) expect(FISH_IDS.has(fishId), fishId).toBe(true);

    // Las fuentes apuntan a una página concreta, nunca a la portada de un sitio.
    expect(config.sources.length).toBeGreaterThan(1);
    for (const source of config.sources) expect(new URL(source.url).pathname.length, source.url).toBeGreaterThan(1);

    const { sections, html } = prepareGuideContent(article.content);
    expect(sections.length).toBeGreaterThan(3);
    expect(new Set(sections.map((section) => section.id)).size).toBe(sections.length);
    expect(html).not.toMatch(/<h2>|<h[1456]\b|\uFFFD/);

    for (const [, href] of article.content.matchAll(/href="([^"#]*)/g)) {
      const slug = href.split('/')[2];
      const isValid = ROUTES.has(href)
        || (href.startsWith('/peces/') && FISH_IDS.has(slug))
        || (href.startsWith('/aprende/') && articlesDatabase.some((item) => item.id === slug));
      expect(isValid, href).toBe(true);
    }
  });

  it('recomienda guías del mismo tema y nunca la que se está leyendo', () => {
    for (const { id } of articlesDatabase) {
      const related = getRelatedGuides(id);
      expect(related).toHaveLength(3);
      expect(related.map((guide) => guide.id)).not.toContain(id);
    }
    expect(getRelatedGuides('ciclado').every((guide) => guide.topic === 'Primeros pasos')).toBe(true);
    expect(getGuidesForSpecies('ancistrus')[0].id).toBe('guia-loricariidos');
    expect(getGuidesForSpecies('kuhli')).toHaveLength(3);
  });
});
