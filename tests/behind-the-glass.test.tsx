import { describe, it, expect } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  allStoriesList,
  behindTheGlassStories,
  getStoryByFishId,
  getAllStories,
  hasStory
} from '@/app/atlas/stories';
import { BehindTheGlass } from '@/components/BehindTheGlass';
import fishBackup from '@/scripts/fish-data-backup.json';

describe('Colección Editorial: Detrás del Cristal (66 Historias)', () => {
  const catalogIds = fishBackup.map((f: { id: string }) => f.id);

  it('debe contener exactamente 66 historias en la colección', () => {
    expect(allStoriesList).toHaveLength(66);
    expect(Object.keys(behindTheGlassStories)).toHaveLength(66);
    expect(getAllStories()).toHaveLength(66);
  });

  it('debe corresponder exactamente 1 a 1 con los 66 IDs del catálogo oficial', () => {
    const storyIds = Object.keys(behindTheGlassStories);

    // Cada ID del catálogo debe tener historia
    catalogIds.forEach((id) => {
      expect(hasStory(id), `Falta historia para el pez: ${id}`).toBe(true);
      const story = getStoryByFishId(id);
      expect(story).toBeDefined();
      expect(story?.id).toBe(id);
    });

    // No debe haber IDs huérfanos fuera del catálogo
    storyIds.forEach((id) => {
      expect(catalogIds, `ID desconocido en historias: ${id}`).toContain(id);
    });
  });

  it('debe tener 66 títulos únicos y originales sin duplicados', () => {
    const titles = allStoriesList.map((s) => s.title.trim());
    const uniqueTitles = new Set(titles);
    expect(uniqueTitles.size).toBe(66);
  });

  it('debe contener todos los campos requeridos y estructura biológica en cada historia', () => {
    allStoriesList.forEach((story) => {
      expect(story.id, `ID faltante en ${story.title}`).toBeTruthy();
      expect(story.fishTitle, `fishTitle faltante en ${story.id}`).toBeTruthy();
      expect(story.scientificName, `scientificName faltante en ${story.id}`).toBeTruthy();
      expect(story.category, `category faltante en ${story.id}`).toBeTruthy();
      expect(story.title, `title faltante en ${story.id}`).toBeTruthy();
      expect(story.character, `character faltante en ${story.id}`).toBeTruthy();
      expect(story.perspective, `perspective faltante en ${story.id}`).toMatch(
        /^(first_person|third_person|observer|dialogue_driven|in_media_res)$/
      );
      expect(story.narrativeTone, `narrativeTone faltante en ${story.id}`).toBeTruthy();
      expect(story.centralConflict, `centralConflict faltante en ${story.id}`).toBeTruthy();
      expect(story.twistOrDiscovery, `twistOrDiscovery faltante en ${story.id}`).toBeTruthy();
      expect(story.outcomeType, `outcomeType faltante en ${story.id}`).toMatch(
        /^(success|learning_through_loss|ongoing_adaptation|open_reflection)$/
      );

      // Verificación de narrativa
      expect(typeof story.story).toBe('string');
      const paragraphs = story.story.split('\n\n').filter(p => p.trim().length > 0);
      expect(paragraphs.length, `La historia ${story.id} debe tener al menos 3 párrafos`).toBeGreaterThanOrEqual(3);

      const wordCount = story.story.trim().split(/\s+/).length;
      expect(wordCount, `Palabras en ${story.id} (${wordCount})`).toBeGreaterThanOrEqual(350);

      // Verificación de "Lo que queda detrás de la historia"
      expect(story.behindTheStory, `behindTheStory faltante en ${story.id}`).toBeDefined();
      expect(story.behindTheStory.biologicalContext.length).toBeGreaterThan(50);
      expect(story.behindTheStory.observableSignals.length).toBeGreaterThanOrEqual(3);
      expect(story.behindTheStory.checklistFactors.length).toBeGreaterThanOrEqual(3);
      expect(story.behindTheStory.reasonableActions.length).toBeGreaterThanOrEqual(3);
      expect(story.behindTheStory.errorsToAvoid.length).toBeGreaterThanOrEqual(3);
      if (story.behindTheStory.veterinaryNote) {
        expect(story.behindTheStory.veterinaryNote.length).toBeGreaterThan(20);
      }

      // Disclaimer de transparencia
      expect(story.disclaimer).toContain('Relato recreado con fines educativos');
      expect(story.disclaimer).toContain('Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia');

      // Fuentes consultadas
      expect(story.sources.length).toBeGreaterThanOrEqual(1);
      story.sources.forEach((src) => {
        expect(src.name).toBeTruthy();
        expect(src.scope).toBeTruthy();
      });
    });
  });

  it('cumple con el rigor científico y bienestar animal en los contenidos', () => {
    // 1. Ancistrus: madera como biofilm/refugio, no digestión obligada de celulosa
    const ancistrusStory = getStoryByFishId('ancistrus');
    expect(ancistrusStory?.behindTheStory.biologicalContext).toMatch(/biofilm|aufwuchs|perifiton/i);
    expect(ancistrusStory?.behindTheStory.errorsToAvoid.join(' ')).toMatch(/celulosa como nutriente principal/i);

    // 2. Gambas Neocaridina: desarrollo directo sin zoeas
    const cherryStory = getStoryByFishId('cherry');
    expect(cherryStory?.story).not.toMatch(/\bzoeas?\b/i);
    expect(cherryStory?.behindTheStory.biologicalContext).not.toMatch(/\bzoeas?\b/i);
    expect(cherryStory?.story).toMatch(/desarrollo directo/i);

    // 3. Corydoras: arena suave y no tratamientos abrasivos
    const coryStory = getStoryByFishId('cory');
    expect(coryStory?.behindTheStory.checklistFactors.join(' ')).toMatch(/arena fina/i);

    // 4. Killi payaso: slug canónico killi-payaso
    expect(hasStory('killi-payaso')).toBe(true);
    expect(hasStory('kill-payaso')).toBe(false);
  });

  describe('Componente UI: BehindTheGlass', () => {
    const sampleStory = getStoryByFishId('otocinclus')!;

    it('renderiza la cabecera, título y metadatos correctamente', () => {
      render(<BehindTheGlass story={sampleStory} />);

      expect(screen.getByRole('heading', { level: 2, name: sampleStory.title })).toBeDefined();
      expect(screen.getByText(/Detrás del Cristal · Colección Editorial/i)).toBeDefined();
      expect(screen.getByText(new RegExp(sampleStory.character, 'i'))).toBeDefined();
    });

    it('renderiza el disclaimer obligatorio de transparencia editorial', () => {
      render(<BehindTheGlass story={sampleStory} />);
      expect(screen.getByText(/Transparencia editorial:/i)).toBeDefined();
      expect(screen.getByText(new RegExp(sampleStory.disclaimer, 'i'))).toBeDefined();
    });

    it('renderiza la sección técnica "Lo que queda detrás de la historia"', () => {
      render(<BehindTheGlass story={sampleStory} />);

      expect(screen.getByRole('heading', { level: 3, name: /Lo que queda detrás de la historia/i })).toBeDefined();
      expect(screen.getByText(/Situación biológica real/i)).toBeDefined();
      expect(screen.getByText(/Señales observables/i)).toBeDefined();
      expect(screen.getByText(/Factores del acuario a verificar/i)).toBeDefined();
      expect(screen.getByText(/Pautas de actuación razonables/i)).toBeDefined();
      expect(screen.getByText(/Errores que empeoran el cuadro/i)).toBeDefined();
    });

    it('garantiza la presencia de todo el texto narrativo en el DOM para SEO e indexación estática', () => {
      render(<BehindTheGlass story={sampleStory} />);

      // Los párrafos iniciales están presentes
      const paragraphs = sampleStory.story.split('\n\n').filter(p => p.trim());
      expect(screen.getByText(paragraphs[0])).toBeDefined();

      // El contenedor extendido existe en el DOM (no se omite en SSR/SSG)
      const extendedContainer = document.getElementById('story-extended-text');
      expect(extendedContainer).not.toBeNull();
      expect(extendedContainer?.getAttribute('aria-hidden')).toBe('true');
      expect(extendedContainer?.className).toContain('hidden');

      // Al expandir, se retira 'hidden' y aria-hidden pasa a 'false'
      const toggleButton = screen.getByRole('button', { name: /Leer historia completa/i });
      fireEvent.click(toggleButton);
      expect(extendedContainer?.getAttribute('aria-hidden')).toBe('false');
      expect(extendedContainer?.className).toContain('space-y-4');
    });

    it('permite alternar entre lectura comprimida y expandida mediante el botón interactivo', () => {
      render(<BehindTheGlass story={sampleStory} />);

      const toggleButton = screen.getByRole('button', { name: /Leer historia completa/i });
      expect(toggleButton).toBeDefined();
      expect(toggleButton.getAttribute('aria-expanded')).toBe('false');

      // Click para expandir
      fireEvent.click(toggleButton);
      expect(toggleButton.getAttribute('aria-expanded')).toBe('true');
      expect(screen.getByRole('button', { name: /Contraer historia/i })).toBeDefined();

      // Click para contraer
      fireEvent.click(toggleButton);
      expect(toggleButton.getAttribute('aria-expanded')).toBe('false');
      expect(screen.getByRole('button', { name: /Leer historia completa/i })).toBeDefined();
    });
  });
});
