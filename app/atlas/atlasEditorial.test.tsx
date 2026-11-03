import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import fishBackupData from '../../scripts/fish-data-backup.json';
import { fishUniqueContent } from './fishUniqueContent';
import { articlesDatabase } from '../aprende/articlesData';
import { v2SpeciesMap } from './[fishId]/v2/data';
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
  default: ({ src, alt }: { src: string; alt: string }) => (
    <span data-src={src} aria-label={alt} />
  ),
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

vi.mock('@/components/FishOfTheDayCard', () => ({
  default: () => <div data-testid="fish-of-the-day-card" />,
}));

import HomePage from '@/app/page';

import FishDetailPage, {
  generateStaticParams,
  generateMetadata,
} from './[fishId]/page';

async function renderFishPage(fishId: string) {
  const jsx = await FishDetailPage({ params: Promise.resolve({ fishId }) });
  return render(jsx);
}

describe('Atlas Editorial & Biological Integrity Suite (V1 + V2)', () => {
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

  it('valida el mapeo de categorías reales del catálogo en el contenido renderizado (no V2)', async () => {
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

    // Cíclidos y Cíclidos Enanos deben enlazar a la guía de cíclidos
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

    // Loricárido no-V2 ('otocinclus') debe aplicar plantilla de loricáridos
    {
      const { container, unmount } = await renderFishPage('otocinclus');
      const html = container.innerHTML;
      const text = container.textContent || '';
      expect(html).toContain('href="/aprende/guia-loricariidos"');
      expect(text).toContain('los requerimientos tróficos varían según el género');
      expect(text).not.toContain('Fuente de lignina esencial');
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

    for (const nonCoryId of ['kuhli', 'otocinclus']) {
      const { container, unmount } = await renderFishPage(nonCoryId);
      const html = container.innerHTML;
      const text = container.textContent || '';

      expect(html).not.toContain('href="/aprende/guia-corydoras"');
      expect(text).not.toContain('Como calíctido bentónico');
      unmount();
    }
  });

  it('documenta en borrachito-verdadero que Hemigrammus bleheri es sinónimo de Petitella bleheri y Petitella rhodostoma según Bittencourt et al. (2020) y Eschmeyer\'s Catalog of Fishes', async () => {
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

    const borrachitoRender = await renderFishPage('borrachito');
    const borrachitoText = borrachitoRender.container.textContent || '';
    expect(borrachitoText).toContain('Petitella rhodostoma');
    expect(borrachitoText).not.toContain('Petitella rhodostomus');
    borrachitoRender.unmount();
  });

  /* -------------------------------------------------------------------------- */
  /* PRUEBAS ESPECÍFICAS MODELO EDITORIAL V2 (BETTA, BARBO-TIGRE, ANCISTRUS)   */
  /* -------------------------------------------------------------------------- */

  it('1. Renderiza correctamente la arquitectura V2 para las seis especies piloto y wave2 con contenido diferenciado', async () => {
    const v2Keys = Object.keys(v2SpeciesMap);
    expect(v2Keys.sort()).toEqual(['ancistrus', 'barbo-tigre', 'betta', 'cory', 'guppy', 'neon-tetra']);

    // Betta splendens V2
    {
      const { container, unmount } = await renderFishPage('betta');
      const text = container.textContent || '';
      const html = container.innerHTML;

      expect(text).toContain('Guía especializada');
      expect(text).toContain('Guía Especializada de Hábitat y Bienestar');
      expect(text).toContain('Mínimo 20 Litros (nunca peceras de bola)');
      expect(text).toContain('24–28°C (óptimo continuo 25–27°C con termostato)');
      expect(text).toContain('Montaje del Acuario: Hidráulica de Flujo Suave y Cobertura');
      expect(text).toContain('Fisiología del Órgano Laberinto y el Mito del Agua Fría');
      expect(text).toContain('Comprobador de Preparación del Hábitat para Betta');
      expect(html).toContain('id="checklist-montaje-betta"');
      expect(html).toContain('href="/atlas/betta-halfmoon"');
      expect(html).toContain('href="/atlas/betta-crowntail"');
      expect(html).toContain('href="/atlas/betta-plakat"');
      expect(html).toContain('href="/atlas/betta-dumbo"');
      expect(html).toContain('href="https://www.fishbase.se/summary/4768"');
      unmount();
    }

    // Barbo Tigre V2
    {
      const { container, unmount } = await renderFishPage('barbo-tigre');
      const text = container.textContent || '';
      const html = container.innerHTML;

      expect(text).toContain('Guía especializada');
      expect(text).toContain('Guía Especializada de Cardumen y Convivencia');
      expect(text).toContain('Cardumen jerárquico estricto (mínimo 8–12 ejemplares)');
      expect(text).toContain('Dinámica Social de Cardumen y Mitigación del Picoteo de Aletas');
      expect(text).toContain('Calculador de Agresividad y Matriz de Convivencia');
      expect(text).toContain('inclinados hacia abajo a 45 grados');
      expect(html).toContain('id="analizador-cardumen-barbo"');
      expect(html).toContain('href="/atlas/barbo-tigre-verde"');
      expect(html).toContain('href="/atlas/barbo-tigre-albino"');
      expect(html).toContain('href="/atlas/barbo-tigre-glofish"');
      expect(html).toContain('href="https://www.fishbase.se/summary/4766"');
      unmount();
    }

    // Ancistrus V2
    {
      const { container, unmount } = await renderFishPage('ancistrus');
      const text = container.textContent || '';
      const html = container.innerHTML;

      expect(text).toContain('Guía especializada');
      expect(text).toContain('Guía Especializada de Identificación y Hábitat');
      expect(text).toContain('10 – 15 cm (raramente supera los 12–13 cm en cautividad)');
      expect(text).toContain('Identificación Clave: Ancistrus (12–15 cm) frente al Pleco Común (40–50 cm+)');
      expect(text).toContain('Ecología Trófica: El Papel Real de los Troncos y la Dieta de Fondo');
      expect(text).toContain('Tabla Comparativa: Ancistrus sp. frente al Pleco Común');
      expect(text).not.toContain('Fuente de lignina esencial');
      expect(text).toContain('carece de adaptaciones enzimáticas para asimilar la celulosa');
      expect(text).not.toContain('Necesitan celulosa de la madera para digerir');
      expect(text).not.toContain('xilófagas como Ancistrus');
      expect(html).toContain('id="comparativa-ancistrus-pleco"');
      expect(html).toContain('href="/atlas/otocinclus"');
      expect(text).toContain('Ancistrus Kner, 1854');
      unmount();
    }

    // Neón Tetra V2
    {
      const { container, unmount } = await renderFishPage('neon-tetra');
      const text = container.textContent || '';
      const html = container.innerHTML;

      expect(text).toContain('Guía especializada');
      expect(text).toContain('Guía Especializada de Cardumen y Aguas Blandas');
      expect(text).toContain('Simulador de Cardumen y Espacio de Nado');
      expect(text).toContain('Myers, G. S. (1936)');
      expect(html).toContain('id="simulador-cardumen"');
      expect(html).toContain('href="/atlas/tetra-neon-diamante"');
      expect(html).toContain('href="/atlas/neon-verde"');
      unmount();
    }

    // Guppy V2
    {
      const { container, unmount } = await renderFishPage('guppy');
      const text = container.textContent || '';
      const html = container.innerHTML;

      expect(text).toContain('Guía especializada');
      expect(text).toContain('Guía Especializada de Vivíparos y Control Demográfico');
      expect(text).toContain('Calculadora de Ratio Sexual y Población de Guppys');
      expect(text).toContain('Peters, W. (1859)');
      expect(html).toContain('id="calculadora-ratio-guppy"');
      expect(html).toContain('href="/atlas/guppy-endler"');
      expect(html).toContain('href="/atlas/guppy-mosaico"');
      unmount();
    }

    // Corydoras V2
    {
      const { container, unmount } = await renderFishPage('cory');
      const text = container.textContent || '';
      const html = container.innerHTML;

      expect(text).toContain('Guía especializada');
      expect(text).toContain('Guía Especializada de Siluriformes Bentónicos y Bienestar Social');
      expect(text).toContain('Evaluador de Sustrato y Seguridad de Barbillones');
      expect(text).toContain('Lacépède, B. G. E. (1803)');
      expect(html).toContain('id="guia-sustrato-corydoras"');
      expect(html).toContain('href="/atlas/corydoras-panda"');
      expect(html).toContain('href="/atlas/corydoras-pimienta"');
      expect(html).toContain('href="/atlas/corydoras-sterbai"');
      unmount();
    }
  });

  it('2. Conserva la plantilla original y el hotfix en las restantes 60 fichas legacy', async () => {
    const nonV2Fish = allFish.filter((f) => !v2SpeciesMap[f.id]);
    expect(nonV2Fish).toHaveLength(60);

    // Muestra representativa de especies que no son V2
    for (const testId of ['escalar', 'kuhli', 'cherry', 'goldfish', 'oscar', 'disco']) {
      const { container, unmount } = await renderFishPage(testId);
      const text = container.textContent || '';

      expect(text).not.toContain('Guía especializada');
      expect(text).toContain('Salud y Prevención en');
      expect(text).toContain('Los 6 Errores Más Graves al Mantener');
      expect(text).toContain('ayuda a reducir riesgos sanitarios, aunque no elimina todas las enfermedades');
      unmount();
    }
  });

  it('3. Ausencia de URLs duplicadas en la generación estática', async () => {
    const staticParams = await generateStaticParams();
    expect(staticParams).toHaveLength(66);

    const generatedSlugs = staticParams.map((p) => p.fishId);
    const uniqueSlugs = new Set(generatedSlugs);
    expect(uniqueSlugs.size).toBe(66);
  });

  it('4. Integridad de los metadatos SEO específicos de V2 y del resto de fichas', async () => {
    // Betta V2 metadata
    const bettaMeta = await generateMetadata({ params: Promise.resolve({ fishId: 'betta' }) });
    expect(bettaMeta.title).toBe(v2SpeciesMap['betta'].seoTitle);
    expect(bettaMeta.description).toBe(v2SpeciesMap['betta'].seoDescription);
    expect(bettaMeta.alternates?.canonical).toBe('https://pezcode.me/atlas/betta');

    // Barbo Tigre V2 metadata
    const barboMeta = await generateMetadata({ params: Promise.resolve({ fishId: 'barbo-tigre' }) });
    expect(barboMeta.title).toBe(v2SpeciesMap['barbo-tigre'].seoTitle);
    expect(barboMeta.description).toBe(v2SpeciesMap['barbo-tigre'].seoDescription);
    expect(barboMeta.alternates?.canonical).toBe('https://pezcode.me/atlas/barbo-tigre');

    // Ancistrus V2 metadata
    const ancistrusMeta = await generateMetadata({ params: Promise.resolve({ fishId: 'ancistrus' }) });
    expect(ancistrusMeta.title).toBe(v2SpeciesMap['ancistrus'].seoTitle);
    expect(ancistrusMeta.description).toBe(v2SpeciesMap['ancistrus'].seoDescription);
    expect(ancistrusMeta.alternates?.canonical).toBe('https://pezcode.me/atlas/ancistrus');

    // Neón Tetra V2 metadata
    const neonMeta = await generateMetadata({ params: Promise.resolve({ fishId: 'neon-tetra' }) });
    expect(neonMeta.title).toBe(v2SpeciesMap['neon-tetra'].seoTitle);
    expect(neonMeta.alternates?.canonical).toBe('https://pezcode.me/atlas/neon-tetra');

    // Guppy V2 metadata
    const guppyMeta = await generateMetadata({ params: Promise.resolve({ fishId: 'guppy' }) });
    expect(guppyMeta.title).toBe(v2SpeciesMap['guppy'].seoTitle);

    // Corydoras V2 metadata
    const coryMeta = await generateMetadata({ params: Promise.resolve({ fishId: 'cory' }) });
    expect(coryMeta.title).toBe(v2SpeciesMap['cory'].seoTitle);

    // Ficha legacy no V2
    const escalarMeta = await generateMetadata({ params: Promise.resolve({ fishId: 'escalar' }) });
    expect(escalarMeta.title).toContain('Pterophyllum scalare');
    expect(escalarMeta.alternates?.canonical).toBe('https://pezcode.me/atlas/escalar');
  });

  it('5. Funcionamiento y reactividad de los módulos interactivos V2 en el DOM', async () => {
    // Betta Checklist
    {
      const { container, unmount } = await renderFishPage('betta');
      const checklist = container.querySelector('#checklist-montaje-betta');
      expect(checklist).toBeDefined();

      const buttons = checklist?.querySelectorAll('button');
      expect(buttons?.length).toBeGreaterThanOrEqual(6);

      // Desmarcar un botón y verificar cambio de porcentaje
      const initialText = checklist?.textContent || '';
      expect(initialText).toContain('50%'); // 3 de 6 iniciales = 50%

      fireEvent.click(buttons![0]);
      const updatedText = checklist?.textContent || '';
      expect(updatedText).toContain('33%'); // 2 de 6 = 33%

      unmount();
    }

    // Barbo Compatibility Module
    {
      const { container, unmount } = await renderFishPage('barbo-tigre');
      const simulator = container.querySelector('#analizador-cardumen-barbo');
      expect(simulator).toBeDefined();

      const sizeButtons = simulator?.querySelectorAll('button');
      expect(sizeButtons?.length).toBeGreaterThanOrEqual(4);

      // Cambiar tamaño de grupo a 14
      const btn14 = Array.from(sizeButtons!).find((b) => b.textContent?.includes('14 peces'));
      expect(btn14).toBeDefined();
      fireEvent.click(btn14!);

      expect(simulator?.textContent).toContain('CARDUMEN ROBUSTO');
      unmount();
    }

    // Ancistrus Comparison Table
    {
      const { container, unmount } = await renderFishPage('ancistrus');
      const comp = container.querySelector('#comparativa-ancistrus-pleco');
      expect(comp).toBeDefined();

      const tabButtons = comp?.querySelectorAll('button');
      const plecoTab = Array.from(tabButtons!).find((b) => b.textContent?.includes('Alerta Pleco'));
      expect(plecoTab).toBeDefined();

      fireEvent.click(plecoTab!);
      expect(comp?.textContent).toContain('45-55 cm');
      expect(comp?.textContent).toContain('Bioload: Extremo');
      unmount();
    }

    // Neón School Simulator
    {
      const { container, unmount } = await renderFishPage('neon-tetra');
      const simulator = container.querySelector('#simulador-cardumen');
      expect(simulator).toBeDefined();

      const buttons = simulator?.querySelectorAll('button');
      const btn25 = Array.from(buttons!).find((b) => b.textContent?.includes('25'));
      expect(btn25).toBeDefined();
      fireEvent.click(btn25!);

      expect(simulator?.textContent).toContain('Cardumen Confortable');
      unmount();
    }

    // Guppy Ratio Calculator
    {
      const { container, unmount } = await renderFishPage('guppy');
      const calc = container.querySelector('#calculadora-ratio-guppy');
      expect(calc).toBeDefined();

      const buttons = calc?.querySelectorAll('button');
      expect(buttons?.length).toBeGreaterThanOrEqual(8);
      expect(calc?.textContent).toContain('Proporción Saludable');
      unmount();
    }

    // Corydoras Substrate Guide
    {
      const { container, unmount } = await renderFishPage('cory');
      const guide = container.querySelector('#guia-sustrato-corydoras');
      expect(guide).toBeDefined();

      const buttons = guide?.querySelectorAll('button');
      const volcanicBtn = Array.from(buttons!).find((b) => b.textContent?.includes('Grava Volcánica'));
      expect(volcanicBtn).toBeDefined();
      fireEvent.click(volcanicBtn!);

      expect(guide?.textContent).toContain('Riesgo elevado de abrasión');
      unmount();
    }
  });

  it('6. Ausencia total de enlaces internos rotos en las 66 fichas renderizadas', async () => {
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
      const anchors = Array.from(container.querySelectorAll('a'));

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

  it('7. Accesibilidad de controles y estructura semántica de landmarks', async () => {
    for (const v2Id of ['betta', 'barbo-tigre', 'ancistrus', 'neon-tetra', 'guppy', 'cory']) {
      const { container, unmount } = await renderFishPage(v2Id);

      const navTOC = container.querySelector('nav[aria-label="Índice de la guía"]');
      expect(navTOC, `Falta TOC accesible en ${v2Id}`).toBeDefined();

      const buttons = Array.from(container.querySelectorAll('button'));
      for (const btn of buttons) {
        expect(btn.getAttribute('type')).toBe('button');
      }

      unmount();
    }
  });

  it('8. Ausencia de afirmaciones pseudocientíficas en todas las 66 fichas', async () => {
    for (const fish of allFish) {
      const { container, unmount } = await renderFishPage(fish.id);
      const text = container.textContent || '';

      expect(text, `Termoterapia a 30 °C detectada en ${fish.id}`).not.toMatch(
        /subir temperatura a 30\s*°?C|termoterapia.*30\s*°?C|30\s*°C por 10 días/i
      );
      expect(text, `Prevención absoluta detectada en ${fish.id}`).not.toContain(
        'La gran mayoría de las afecciones en acuario se previene'
      );
      expect(text).not.toContain('El exceso de proteína daña los riñones');
      expect(text).not.toContain('La fibra previene estreñimiento y vejiga natatoria');
      expect(text).not.toContain('Máxima intensidad de color e inmunidad');
      expect(text).not.toContain('Alimento fibroso preventivo');
      expect(text, `Nefrolitiasis detectada en ${fish.id}`).not.toContain('nefrolitiasis');
      expect(text, `Cálculos renales detectados en ${fish.id}`).not.toContain('cálculos renales de sales de calcio');
      expect(text, `Regla dogmática del 50% de medicamentos detectada en ${fish.id}`).not.toMatch(/reducir al 50%.*principio activo/i);
      expect(text, `Escoliosis por descalcificación detectada en ${fish.id}`).not.toContain('escoliosis por descalcificación');
      expect(text, `Acoso letal categórico detectado en ${fish.id}`).not.toContain('sentencia de muerte para la hembra');

      unmount();
    }
  }, 30000);

  it('9. Rigor biológico y científico en la expansión Wave 2 (Corydoras, Neón Tetra, Guppy)', async () => {
    // Corydoras: Taxonomía moderna Dias et al. (2024, zlae053), asignación exacta de especies a sus géneros
    {
      const { container, unmount } = await renderFishPage('cory');
      const text = container.textContent || '';
      const html = container.innerHTML;

      // 1. Verificación bibliográfica precisa de Dias et al. (2024)
      expect(text).toContain('Dias et al.');
      expect(text).toContain('zlae053');
      expect(html).toContain('doi.org/10.1093/zoolinnean/zlae053');
      expect(text).not.toContain('zlae033');

      // 2. Asociación taxonómica verificada con Eschmeyer y Dias et al. (2024)
      // - Corydoras sterbai pertenece a Hoplisoma (Hoplisoma sterbai), NUNCA Osteogaster
      expect(text).toContain('Corydoras Sterbai (Hoplisoma sterbai)');
      expect(text).toContain('Hoplisoma sterbai');
      expect(text).not.toContain('Osteogaster sterbai');

      // - Corydoras paleatus pertenece a Hoplisoma (Hoplisoma paleatum)
      expect(text).toContain('Corydoras Pimienta (Hoplisoma paleatum)');
      expect(text).toContain('Hoplisoma paleatum');

      // - Corydoras panda pertenece a Hoplisoma (Hoplisoma panda)
      expect(text).toContain('Corydoras Panda (Hoplisoma panda)');
      expect(text).toContain('Hoplisoma panda');

      // - Corydoras aeneus pertenece a Osteogaster (Osteogaster aenea)
      expect(text).toContain('Osteogaster aenea');

      // 3. Fisiología y bienestar: barbillones multifactoriales y sal matizada
      expect(text).toContain('multifactorial');
      expect(text).not.toContain('nefrolitiasis');
      expect(text).not.toContain('reducir al 50%');
      expect(text).not.toContain('shock osmótico y fallo renal rápido');
      expect(text).not.toContain('mueren intoxicadas si se añaden tratamientos comunes con sal marina');
      unmount();
    }

    // Neón Tetra: Asociación taxonómica Paracheirodon innesi, parámetros y compatibilidad matizada
    {
      const { container, unmount } = await renderFishPage('neon-tetra');
      const text = container.textContent || '';

      expect(text).toContain('Paracheirodon innesi');
      expect(text).not.toContain('nefrolitiasis');
      expect(text).not.toContain('cálculos renales de sales de calcio');
      expect(text).toContain('estrés metabólico');
      expect(text).toContain('plasticidad fisiológica');
      unmount();
    }

    // Guppy: Asociación taxonómica Poecilia reticulata, manejo etológico y proyección teórica a 90 días
    {
      const { container, unmount } = await renderFishPage('guppy');
      const text = container.textContent || '';

      expect(text).toContain('Poecilia reticulata');
      expect(text).not.toContain('escoliosis por descalcificación');
      expect(text).not.toContain('sentencia de muerte');
      expect(text).not.toContain('acoso letal');
      expect(text).toContain('Proyección Teórica a 90 Días');
      expect(text).toContain('pauta de manejo');
      unmount();
    }
  });

  it('16. verifica el Hero de inicio: invitación destacada al Atlas con 66 especies y ausencia de claims institucionales exagerados', async () => {
    const jsx = await HomePage();
    const { container, unmount } = render(jsx);
    const text = container.textContent || '';
    const html = container.innerHTML;

    // Invitación al Atlas destacada en el Hero
    expect(text).toContain('¿Quieres conocer las especies de nuestro Atlas?');
    expect(text).toContain('Explora nuestras 66 especies de peces e invertebrados acuáticos');
    expect(html).toContain('href="/atlas"');
    expect(text).toContain('Explorar Atlas completo');

    // Botones secundarios integrados
    expect(html).toContain('href="/compatibilidad"');
    expect(text).toContain('Laboratorio de Convivencia');
    expect(html).toContain('href="/calculadoras"');
    expect(text).toContain('Calculadoras Técnicas');

    // Ausencia de afirmaciones pseudocientíficas o exageradas
    expect(text).not.toContain('comunidad #1');
    expect(text).not.toContain('Guías certificadas');
    expect(text).not.toContain('Algoritmo predictivo diseñado para asegurar la');
    expect(text).not.toContain('Información contrastada con especialistas');
    expect(text).toContain('Información contrastada con bases ictiológicas');

    unmount();
  });

  it('17. valida correcciones científicas y bienestar animal en Betta Halfmoon, Black Molly, Corydoras Panda y Corydoras Sterbai', () => {
    // Betta Halfmoon: No recomendar sal de rutina para desgarros de aletas
    const bettaHalfmoon = fishUniqueContent['betta-halfmoon'];
    expect(bettaHalfmoon.careTip).not.toContain('sal de acuario');
    expect(bettaHalfmoon.careTip).toContain('taninos protectores de las hojas de Catappa');

    // Black Molly: No recomendar sal indiscriminada como preventivo en comunitarios
    const blackMolly = fishUniqueContent['molly-negro'];
    expect(blackMolly.careTip).not.toContain('añade sal de acuario como preventivo');
    expect(blackMolly.careTip).toContain('evita salar el agua y prioriza la estabilidad térmica');

    // Corydoras Panda: Coherencia de hábitat fresco 20-25°C
    const coryPanda = fishUniqueContent['corydoras-panda'];
    expect(coryPanda.habitatDetail).toContain('20-25°C');
    expect(coryPanda.habitatDetail).not.toContain('18-24°C');

    // Corydoras Sterbai: Especificación expresa de cardumen mínimo de 6
    const corySterbai = fishUniqueContent['corydoras-sterbai'];
    expect(corySterbai.careTip).toContain('cardumen de al menos 6 ejemplares');
    expect(corySterbai.careTip).toContain('arena fina de sílice');
  });
});
