import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import fishBackupData from '../../scripts/fish-data-backup.json';
import { fishUniqueContent } from './fishUniqueContent';
import { articlesDatabase } from '../aprende/articlesData';
import type { Fish } from './fishData';

const allFish = (fishBackupData as unknown as Fish[]).filter((f) => Boolean(f.id));
const fishByIdMap = new Map<string, Fish>(allFish.map((f) => [f.id, f]));

vi.mock('@/lib/fishService', () => ({
  getAllFish: vi.fn(async () => allFish),
  getFishById: vi.fn(async (id: string) => fishByIdMap.get(id)),
}));

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <span data-src={src} aria-label={alt} />,
}));

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
}));

vi.mock('@/components/WaterBackground', () => ({
  default: () => <div data-testid="water-background" />,
}));

vi.mock('@/components/Breadcrumbs', () => ({
  default: () => <nav data-testid="breadcrumbs" />,
}));

vi.mock('@/components/MoreArticles', () => ({
  default: ({ currentFishCategory }: { currentFishCategory?: string }) => (
    <div data-testid="more-articles" data-category={currentFishCategory} />
  ),
}));

import FishDetailPage from './[fishId]/page';

async function renderFishPage(fishId: string) {
  const jsx = await FishDetailPage({ params: Promise.resolve({ fishId }) });
  return render(jsx);
}

describe('Atlas Editorial & Biological Integrity Suite', () => {
  it('confirma que los 66 IDs válidos del Atlas tienen correspondencia completa en fishUniqueContent sin claves faltantes ni sobrantes', () => {
    expect(allFish).toHaveLength(66);

    const validIds = allFish.map((f) => f.id);
    const validIdSet = new Set(validIds);
    const contentKeys = Object.keys(fishUniqueContent);
    const contentKeySet = new Set(contentKeys);

    const missingKeys = validIds.filter((id) => !contentKeySet.has(id));
    const extraKeys = contentKeys.filter((key) => !validIdSet.has(key));

    expect(missingKeys).toEqual([]);
    expect(extraKeys).toEqual([]);
    expect(contentKeys).toHaveLength(66);
    expect(fishUniqueContent).toHaveProperty('killi-payaso');
    expect(fishUniqueContent).not.toHaveProperty('kill-payaso');

    for (const id of validIds) {
      const entry = fishUniqueContent[id];
      expect(entry, `Entrada faltante para ${id}`).toBeDefined();
      expect(entry.hook.trim().length, `Hook vacío en ${id}`).toBeGreaterThan(20);
      expect(entry.curiosities, `Curiosidades incompletas en ${id}`).toHaveLength(3);
      expect(entry.reproductionTip.trim().length, `reproductionTip vacío en ${id}`).toBeGreaterThan(20);
      expect(entry.careTip.trim().length, `careTip vacío en ${id}`).toBeGreaterThan(20);
      expect(entry.habitatDetail.trim().length, `habitatDetail vacío en ${id}`).toBeGreaterThan(20);
    }
  });

  it('valida el mapeo de categorías reales del catálogo en el contenido renderizado', async () => {
    const categories = new Set(allFish.map((f) => f.category));
    expect(categories).toEqual(
      new Set([
        'Agua Fría',
        'Carácidos',
        'Ciprínidos',
        'Cíclidos',
        'Cíclidos Enanos',
        'Gyrinocheilids',
        'Invertebrados',
        'Killis',
        'Laberíntidos',
        'Lochas',
        'Loricáridos',
        'Siluriformes',
        'Tetras',
        'Vivíparos',
      ])
    );

    // Cíclidos y Cíclidos Enanos deben enlazar a la guía de cíclidos y no forzar Plecostomus/Synodontis universales
    for (const cichlidId of ['escalar', 'ramirezi', 'ciclido-limon']) {
      const { container, unmount } = await renderFishPage(cichlidId);
      const html = container.innerHTML;
      const text = container.textContent || '';
      expect(html).toContain('href="/aprende/guia-ciclidos-sudamericanos"');
      expect(html).toContain('href="/aprende/reproduccion-ciclidos"');
      expect(text).toContain('Plantas Ideales para Acuarios con Cíclidos');
      expect(text).not.toContain('Synodontis spp.');
      expect(text).not.toContain('Los sudamericanos prefieren dieta carnívora con mínimo vegetal');
      unmount();
    }

    // Killis ('killi-payaso') debe renderizar su contenido específico y biotopo de Killis
    {
      const { container, unmount } = await renderFishPage('killi-payaso');
      const text = container.textContent || '';
      expect(text).toContain('Plantas Ideales para Nano Acuarios Biotopo');
      expect(text).toContain(fishUniqueContent['killi-payaso'].hook);
      unmount();
    }

    // Loricáridos ('ancistrus', 'otocinclus') deben distinguir gremios tróficos según el género
    for (const loriId of ['ancistrus', 'otocinclus']) {
      const { container, unmount } = await renderFishPage(loriId);
      const html = container.innerHTML;
      const text = container.textContent || '';
      expect(html).toContain('href="/aprende/guia-loricariidos"');
      expect(text).toContain('los requerimientos tróficos varían según el género');
      expect(text).not.toContain('Fuente de lignina esencial');
      expect(text).toContain('refugio y superficie de pastoreo');
      expect(text).not.toMatch(/necesitan?.*celulosa|requiere celulosa|obtener celulosa y lignina|madera obligatoriamente.*digestión|xilófagas como Ancistrus/i);
      unmount();
    }
  });

  it('comprueba en el DOM renderizado que las fichas de gambas (Neocaridina) cumplen todas las correcciones biológicas y no incluyen Ich de peces', async () => {
    const shrimpIds = allFish.filter((f) => f.category === 'Invertebrados').map((f) => f.id);
    expect(shrimpIds.sort()).toEqual(['cherry', 'gamba-blue-velvet', 'gamba-red-fire']);

    for (const shrimpId of shrimpIds) {
      const { container, unmount } = await renderFishPage(shrimpId);
      const text = container.textContent || '';
      const html = container.innerHTML;

      // 1. No incluir recomendaciones de Ich ni podredumbre de aletas para peces
      expect(text).not.toContain('Ich (Punto Blanco)');
      expect(text).not.toMatch(/Ichthyophthirius/i);
      expect(text).not.toContain('Podredumbre de Aletas');
      expect(html).not.toContain('href="/aprende/ich"');
      expect(html).not.toContain('href="/diagnostico"');

      // 2. Desarrollo directo: sin referencias a «zoeas», usando «crías juveniles» / «gambitas recién nacidas»
      expect(text).not.toMatch(/\bzoeas?\b/i);
      expect(text).toMatch(/crías juveniles|gambitas recién nacidas/i);

      // 3. Cobre: no recomendar de forma absoluta alimentos «sin cobre»; distinguir oligoelemento nutricional (hemocianina) de cobre libre disuelto tóxico en tratamientos
      expect(text).not.toMatch(/sin cobre/i);
      expect(text).not.toMatch(/Evita cobre en cualquier forma/i);
      expect(text).toMatch(/oligoelemento|trazas/i);
      expect(text).toMatch(/hemocianina/i);
      expect(text).toMatch(/cobre libre disuelto|cobre disuelto/i);

      // 4. Anillo blanco / Disecdisis: no presentar el anillo blanco como diagnóstico definitivo de GH/KH
      expect(text).toContain('Problemas de Muda (Disecdisis)');
      expect(text).toContain('no es diagnóstico definitivo de un fallo de GH/KH');

      // 5. Separar epibiontes y parásitos eucariotas (Scutariella, Vorticella) de infecciones bacterianas
      expect(text).toContain('Epibiontes, Parásitos e Infecciones Bacterianas');
      expect(text).toContain('Scutariella japonica (platelminto temnocéfalo)');
      expect(text).toContain('Vorticella (protozoo ciliado)');
      expect(text).toContain('infecciones bacterianas internas');

      // 6. Advertir que peces pequeños aparentemente pacíficos pueden depredar crías de gambas
      expect(text).toContain('Incluso peces pequeños pacíficos pueden depredar crías recién nacidas');

      unmount();
    }
  });

  it('comprueba que los Goldfish reciben pautas de agua fría y no reciben recomendaciones tropicales ni afirmaciones renales/terapéuticas sin respaldo', async () => {
    const coldWaterIds = allFish.filter((f) => f.category === 'Agua Fría').map((f) => f.id);
    expect(coldWaterIds.sort()).toEqual([
      'goldfish',
      'goldfish-fantail',
      'goldfish-ranchu',
      'goldfish-telescopio',
    ]);

    for (const id of coldWaterIds) {
      const { container, unmount } = await renderFishPage(id);
      const text = container.textContent || '';

      expect(text).toContain('Plantas Ideales para Acuarios de Agua Fría');
      expect(text).toContain('Los ciprínidos de agua fría carecen de estómago diferenciado');
      expect(text).not.toContain('El exceso de proteína daña los riñones');
      expect(text).not.toContain('La fibra previene estreñimiento y vejiga natatoria');
      expect(text).not.toContain('Neones, Cardenales');
      expect(text).not.toMatch(/30\s*°\s*C/i);

      unmount();
    }
  });

  it('verifica que las fichas de Corydoras se identifiquen individualmente sin aplicar su guía a otros Siluriformes, Loricáridos o Lochas', async () => {
    const coryIds = ['cory', 'corydoras-panda', 'corydoras-pimienta', 'corydoras-sterbai'];

    for (const id of coryIds) {
      const { container, unmount } = await renderFishPage(id);
      const html = container.innerHTML;
      const text = container.textContent || '';

      expect(html).toContain('href="/aprende/guia-corydoras"');
      expect(text).toContain('Guía Maestra de Corydoras');
      expect(text).toContain('Como calíctido bentónico');
      unmount();
    }

    for (const nonCoryId of ['kuhli', 'ancistrus', 'otocinclus']) {
      const { container, unmount } = await renderFishPage(nonCoryId);
      const html = container.innerHTML;
      const text = container.textContent || '';

      expect(html).not.toContain('href="/aprende/guia-corydoras"');
      expect(text).not.toContain('Como calíctido bentónico');
      unmount();
    }
  });

  it('documenta en borrachito-verdadero que Hemigrammus bleheri es sinónimo de Petitella bleheri según Bittencourt et al. (2020) y Eschmeyer\'s Catalog of Fishes', async () => {
    const { container, unmount } = await renderFishPage('borrachito-verdadero');
    const text = container.textContent || '';

    expect(text).toContain('Petitella bleheri');
    expect(text).toContain('Petitella rhodostoma');
    expect(text).not.toContain('Petitella rhodostomus');
    expect(text).not.toContain('P. rhodostomus');
    expect(text).toContain('Hemigrammus bleheri');
    expect(text).toContain('Bittencourt et al. (2020)');
    expect(text).toContain("Eschmeyer's Catalog of Fishes");

    unmount();
  });

  it('detecta enlaces internos inexistentes y verifica la ausencia de recomendaciones universales a 30 °C o afirmaciones absolutas en las 66 fichas renderizadas', async () => {
    const validArticleIds = new Set<string>(articlesDatabase.map((a) => a.id));
    expect(validArticleIds.size).toBeGreaterThanOrEqual(15);

    const validStaticRoutes = new Set([
      '/',
      '/atlas',
      '/aprende',
      '/calculadoras',
      '/compatibilidad',
      '/diagnostico',
      '/buscador',
      '/faq',
      '/contacto',
      '/trucos-y-ahorro',
      '/acerca',
      '/privacidad',
      '/terminos',
      '/cookies',
      '/seguridad',
      '/aviso-medico',
    ]);
    const validFishIds = new Set(allFish.map((f) => f.id));

    for (const fish of allFish) {
      const { container, unmount } = await renderFishPage(fish.id);
      const text = container.textContent || '';
      const anchors = Array.from(container.querySelectorAll('a'));

      // Verificar ausencia de termoterapia universal a 30 °C y de afirmaciones absolutas retiradas
      expect(text, `Termoterapia a 30 °C detectada en ${fish.id}`).not.toMatch(
        /subir temperatura a 30\s*°?C|termoterapia.*30\s*°?C|30\s*°C por 10 días/i
      );
      expect(text, `Prevención absoluta detectada en ${fish.id}`).not.toContain(
        'La gran mayoría de las afecciones en acuario se previene'
      );
      expect(text, `Prevención prudente ausente en ${fish.id}`).toContain(
        'ayuda a reducir riesgos sanitarios, aunque no elimina todas las enfermedades'
      );
      expect(text).not.toContain('El exceso de proteína daña los riñones');
      expect(text).not.toContain('La fibra previene estreñimiento y vejiga natatoria');
      expect(text).not.toContain('Máxima intensidad de color e inmunidad');
      expect(text).not.toContain('Alimento fibroso preventivo');

      // Validar todos los enlaces internos renderizados
      for (const anchor of anchors) {
        const href = anchor.getAttribute('href');
        if (!href || !href.startsWith('/')) continue;

        const cleanPath = href.split('#')[0].split('?')[0];
        if (validStaticRoutes.has(cleanPath)) continue;

        if (cleanPath.startsWith('/aprende/')) {
          const slug = cleanPath.replace('/aprende/', '');
          expect(
            validArticleIds.has(slug),
            `Enlace interno roto ${cleanPath} en ficha ${fish.id}`
          ).toBe(true);
          continue;
        }

        if (cleanPath.startsWith('/atlas/')) {
          const slug = cleanPath.replace('/atlas/', '');
          expect(
            validFishIds.has(slug),
            `Enlace a ficha inexistente ${cleanPath} en ficha ${fish.id}`
          ).toBe(true);
          continue;
        }

        throw new Error(`Ruta interna desconocida "${cleanPath}" detectada en la ficha ${fish.id}`);
      }

      unmount();
    }
  }, 30000);
});
