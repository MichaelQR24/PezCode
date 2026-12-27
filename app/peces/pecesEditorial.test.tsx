import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import fishBackupData from '../../scripts/fish-data-backup.json';
import { OWNER_EXPERIENCE } from '@/lib/ownerExperience';
import { SPECIES_GUIDES } from '@/lib/speciesGuides';
import { getShortVarieties, SHORT_VARIETIES } from '@/lib/shortVarieties';
import { articlesDatabase } from '../aprende/articlesData';
import { v2SpeciesMap } from './[slug]/v2/data';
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
} from './[slug]/page';

async function renderFishPage(fishId: string) {
  const jsx = await FishDetailPage({ params: Promise.resolve({ slug: fishId }) });
  return render(jsx);
}

describe('Peces Editorial & Biological Integrity Suite (V1 + V2)', () => {
  it('cada una de las 35 especies tiene un texto propio: guía especializada o ficha en lib/speciesGuides', () => {
    expect(allFish).toHaveLength(35);
    const written = [...Object.keys(v2SpeciesMap), ...Object.keys(SPECIES_GUIDES)];
    expect(new Set(written).size).toBe(written.length);
    expect(written.sort()).toEqual(allFish.map((f) => f.id).sort());

    for (const [id, guide] of Object.entries(SPECIES_GUIDES)) {
      const words = JSON.stringify([guide.lead, guide.sections, guide.faqs, guide.fits, guide.avoid]).split(/\s+/).length;
      expect(words, `Texto corto en ${id}`).toBeGreaterThanOrEqual(280);
      expect(guide.sources.length, `Sin fuentes en ${id}`).toBeGreaterThan(0);
      for (const source of guide.sources) expect(source.href, id).toMatch(/^https:\/\//);
      expect(JSON.stringify(guide), `Texto oculto o de relleno en ${id}`).not.toMatch(/\*\*|\blorem\b|\bTODO\b|\uFFFD/);
    }
  });

  it('ninguna frase se repite entre las fichas', () => {
    const seen = new Map<string, string>();
    for (const [id, guide] of Object.entries(SPECIES_GUIDES)) {
      const texts = [guide.lead, ...guide.fits, ...guide.avoid, ...guide.sections.flatMap((s) => s.text), ...guide.faqs.map((f) => f.answer)];
      const sentences = new Set(texts.flatMap((text) => text.split(/(?<=[.?!])\s+/)).filter((sentence) => sentence.split(' ').length >= 7));
      for (const sentence of sentences) {
        expect(seen.get(sentence), `Repetida en ${id}: ${sentence}`).toBeUndefined();
        seen.set(sentence, id);
      }
    }
  });

  it('la ficha muestra los datos, el texto completo, las variedades y las fuentes', async () => {
    for (const fish of allFish.filter((f) => SPECIES_GUIDES[f.id])) {
      const guide = SPECIES_GUIDES[fish.id];
      const { container, unmount } = await renderFishPage(fish.id);
      const text = container.textContent || '';
      expect(container.querySelectorAll('h1'), fish.id).toHaveLength(1);
      expect(text).toContain(guide.lead);
      expect(text).toContain(fish.params.temp);
      for (const section of guide.sections) for (const paragraph of section.text) expect(text).toContain(paragraph);
      for (const faq of guide.faqs) expect(text).toContain(faq.answer);
      for (const source of guide.sources) expect(container.querySelector(`a[href="${source.href}"]`), source.href).not.toBeNull();
      expect(container.querySelector(`a[href="/compatibilidad?pez=${fish.id}"]`)).not.toBeNull();
      unmount();
    }
  });

  it('cada variedad está dentro de la ficha de su especie, con ancla y texto', async () => {
    for (const fish of allFish) {
      const { container, unmount } = await renderFishPage(fish.id);
      for (const variety of getShortVarieties(fish.id)) {
        const tile = container.querySelector(`#${variety.id}`);
        expect(tile?.textContent, variety.id).toContain(variety.trait);
        expect(tile?.textContent, variety.id).toContain(variety.note);
      }
      unmount();
    }
    expect(SHORT_VARIETIES).toHaveLength(48);
  });

  it('la experiencia de Michael aparece solo en las fichas de los peces que contó, separada de la nota', async () => {
    for (const fish of allFish) {
      const { container, unmount } = await renderFishPage(fish.id);
      const section = container.querySelector('#experiencia');
      const experience = OWNER_EXPERIENCE[fish.id];
      expect(Boolean(section), fish.id).toBe(Boolean(experience));
      for (const paragraph of experience?.story ?? []) expect(section?.textContent).toContain(paragraph);
      if (experience) expect(section?.textContent).toContain(`Nota de la ficha: ${experience.note}`);
      unmount();
    }
  });

  it('la ficha de la gamba cherry no recomienda tratamientos de peces y avisa del cobre', async () => {
    const { container, unmount } = await renderFishPage('cherry');
    const text = container.textContent || '';
    expect(text).not.toMatch(/Ichthyophthirius|punto blanco|\bzoeas?\b/i);
    expect(container.innerHTML).not.toContain('href="/diagnostico"');
    expect(text).toMatch(/cobre/i);
    expect(text).toMatch(/muda/i);
    unmount();
  });

  it('usa los nombres científicos vigentes en los dos borrachitos', async () => {
    for (const [id, name] of [['borrachito', 'Petitella rhodostoma'], ['borrachito-verdadero', 'Petitella bleheri']]) {
      const { container, unmount } = await renderFishPage(id);
      expect(container.textContent).toContain(name);
      expect(container.textContent).not.toContain('Petitella rhodostomus');
      unmount();
    }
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
      expect(html).toContain('id="betta-halfmoon"');
      expect(html).toContain('id="betta-crowntail"');
      expect(html).toContain('id="betta-plakat"');
      expect(html).toContain('id="betta-dumbo"');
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
      expect(html).toContain('id="barbo-tigre-verde"');
      expect(html).toContain('id="barbo-tigre-albino"');
      expect(html).toContain('id="barbo-tigre-glofish"');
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
      expect(html).toContain('href="/peces/otocinclus"');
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
      expect(html).toContain('id="tetra-neon-diamante"');
      expect(html).toContain('href="/peces/neon-verde"');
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
      expect(html).toContain('href="/peces/guppy-endler"');
      expect(html).toContain('id="guppy-mosaico"');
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
      expect(html).toContain('href="/peces/corydoras-panda"');
      expect(html).toContain('href="/peces/corydoras-pimienta"');
      expect(html).toContain('href="/peces/corydoras-sterbai"');
      unmount();
    }
  });

  it('2. Ninguna ficha contiene relatos de ficción ni enlaces a páginas de variedades', async () => {
    const varietyIds = new Set(SHORT_VARIETIES.map((variety) => variety.id));
    for (const fish of allFish) {
      const { container, unmount } = await renderFishPage(fish.id);
      expect(container.textContent, fish.id).not.toMatch(/Detrás del Cristal|Intención de consulta|\*\*/);
      for (const anchor of container.querySelectorAll('a[href^="/peces/"]')) {
        expect(varietyIds.has(anchor.getAttribute('href')!.replace('/peces/', '')), `${fish.id}: ${anchor.getAttribute('href')}`).toBe(false);
      }
      for (const anchor of container.querySelectorAll('nav a[href^="#"]')) {
        expect(container.querySelector(anchor.getAttribute('href')!), `${fish.id}: ${anchor.getAttribute('href')}`).not.toBeNull();
      }
      unmount();
    }
  }, 30000);

  it('3. Ausencia de URLs duplicadas en la generación estática', async () => {
    const staticParams = await generateStaticParams();
    expect(staticParams).toHaveLength(35);

    const generatedSlugs = staticParams.map((p) => p.slug);
    const uniqueSlugs = new Set(generatedSlugs);
    expect(uniqueSlugs.size).toBe(35);
  });

  it('4. Integridad de los metadatos SEO específicos de V2 y del resto de fichas', async () => {
    // Betta V2 metadata
    const bettaMeta = await generateMetadata({ params: Promise.resolve({ slug: 'betta' }) });
    expect(bettaMeta.title).toBe(v2SpeciesMap['betta'].seoTitle);
    expect(bettaMeta.description).toBe(v2SpeciesMap['betta'].seoDescription);
    expect(bettaMeta.alternates?.canonical).toBe('https://pezcode.me/peces/betta');

    // Barbo Tigre V2 metadata
    const barboMeta = await generateMetadata({ params: Promise.resolve({ slug: 'barbo-tigre' }) });
    expect(barboMeta.title).toBe(v2SpeciesMap['barbo-tigre'].seoTitle);
    expect(barboMeta.description).toBe(v2SpeciesMap['barbo-tigre'].seoDescription);
    expect(barboMeta.alternates?.canonical).toBe('https://pezcode.me/peces/barbo-tigre');

    // Ancistrus V2 metadata
    const ancistrusMeta = await generateMetadata({ params: Promise.resolve({ slug: 'ancistrus' }) });
    expect(ancistrusMeta.title).toBe(v2SpeciesMap['ancistrus'].seoTitle);
    expect(ancistrusMeta.description).toBe(v2SpeciesMap['ancistrus'].seoDescription);
    expect(ancistrusMeta.alternates?.canonical).toBe('https://pezcode.me/peces/ancistrus');

    // Neón Tetra V2 metadata
    const neonMeta = await generateMetadata({ params: Promise.resolve({ slug: 'neon-tetra' }) });
    expect(neonMeta.title).toBe(v2SpeciesMap['neon-tetra'].seoTitle);
    expect(neonMeta.alternates?.canonical).toBe('https://pezcode.me/peces/neon-tetra');

    // Guppy V2 metadata
    const guppyMeta = await generateMetadata({ params: Promise.resolve({ slug: 'guppy' }) });
    expect(guppyMeta.title).toBe(v2SpeciesMap['guppy'].seoTitle);

    // Corydoras V2 metadata
    const coryMeta = await generateMetadata({ params: Promise.resolve({ slug: 'cory' }) });
    expect(coryMeta.title).toBe(v2SpeciesMap['cory'].seoTitle);

    // Fichas de lib/speciesGuides
    const escalarMeta = await generateMetadata({ params: Promise.resolve({ slug: 'escalar' }) });
    expect(escalarMeta.title).toContain('Pterophyllum scalare');
    expect(escalarMeta.alternates?.canonical).toBe('https://pezcode.me/peces/escalar');

    const metas = await Promise.all(allFish.map((f) => generateMetadata({ params: Promise.resolve({ slug: f.id }) })));
    expect(new Set(metas.map((m) => m.title)).size).toBe(35);
    expect(new Set(metas.map((m) => m.description)).size).toBe(35);
    for (const id of Object.keys(SPECIES_GUIDES)) {
      const meta = await generateMetadata({ params: Promise.resolve({ slug: id }) });
      expect(String(meta.title).length, id).toBeLessThanOrEqual(65);
      expect(meta.description?.length, id).toBeGreaterThanOrEqual(70);
      expect(meta.description?.length, id).toBeLessThanOrEqual(165);
    }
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

  it('6. Ausencia total de enlaces internos rotos en las 35 fichas renderizadas', async () => {
    const validArticleIds = new Set<string>(articlesDatabase.map((a) => a.id));
    expect(validArticleIds.size).toBeGreaterThanOrEqual(15);

    const validStaticRoutes = new Set([
      '/',
      '/peces',
      '/aprende',
      '/calculadoras',
      '/compatibilidad',
      '/diagnostico',
      '/faq',
      '/contacto',
      '/trucos-y-ahorro',
      '/sobre-nosotros',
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

        if (cleanPath.startsWith('/peces/')) {
          const slug = cleanPath.replace('/peces/', '');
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

  it('8. Ausencia de afirmaciones pseudocientíficas en todas las 35 fichas', async () => {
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
      expect(text).toContain('Corydoras sterbai en Hoplisoma (Hoplisoma sterbai)');
      expect(text).toContain('Hoplisoma sterbai');
      expect(text).not.toContain('Osteogaster sterbai');

      // - Corydoras paleatus pertenece a Hoplisoma (Hoplisoma paleatum)
      expect(text).toContain('Corydoras paleatus en Hoplisoma paleatum');
      expect(text).toContain('Hoplisoma paleatum');

      // - Corydoras panda pertenece a Hoplisoma (Hoplisoma panda)
      expect(text).toContain('Corydoras panda en Hoplisoma panda');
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

  it('16. verifica el Hero de inicio (Etapa 01): calculadora de litraje integrada, sin fotos caídas y ausencia de claims exagerados', async () => {
    const jsx = HomePage();
    const { container, unmount } = render(jsx);
    const text = container.textContent || '';
    const html = container.innerHTML;

    // Calculadora de litraje integrada en el Hero azul original
    expect(text).toContain('Calculadora de Litraje');
    expect(text).toContain('Calcula los litros de tu acuario');
    expect(html).toContain('id="calculadora-litraje"');

    // Las fotos de Cloudinary se perdieron: no deben solicitarse
    expect(html).not.toContain('res.cloudinary.com');

    // Ausencia de afirmaciones pseudocientíficas o exageradas
    expect(text).not.toContain('comunidad #1');
    expect(text).not.toContain('Guías certificadas');
    expect(text).not.toContain('Algoritmo predictivo diseñado para asegurar la');
    expect(text).not.toContain('Información contrastada con especialistas');
    expect(text).toContain('Las guías y las fichas citan de dónde sale cada dato');

    unmount();
  });
});
