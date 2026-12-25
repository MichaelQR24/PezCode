import { describe, it, expect, vi } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import FishOfTheDayCard from './FishOfTheDayCard';
import type { FishOfTheDayEntry } from '@/lib/fishOfTheDay';

describe('FishOfTheDayCard', () => {
  it('no entra en bucle infinito cuando se omite entries o se pasa [] en desarrollo local', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const { getByTestId, rerender, unmount } = render(
        <FishOfTheDayCard isLocalDevelopment={true} />
      );

      await waitFor(() => {
        expect(getByTestId('fish-of-the-day-dev-demo')).toBeInTheDocument();
      });

      // Re-renderizar con nuevas referencias de array vacío no debe disparar actualizaciones infinitas
      rerender(<FishOfTheDayCard entries={[]} isLocalDevelopment={true} />);
      rerender(<FishOfTheDayCard isLocalDevelopment={true} />);

      const maxDepthErrors = consoleErrorSpy.mock.calls.filter((call) =>
        call.some((arg) => String(arg).includes('Maximum update depth exceeded'))
      );
      expect(maxDepthErrors).toEqual([]);
      expect(consoleErrorSpy).not.toHaveBeenCalled();

      unmount();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });
  it('no renderiza ningún bloque vacío ni ficticio en producción cuando no hay especies publicadas', () => {
    const { container } = render(<FishOfTheDayCard entries={[]} isLocalDevelopment={false} />);
    expect(container.innerHTML).toBe('');
  });

  it('muestra una demostración claramente diferenciada solo en desarrollo local y sin enlaces a /peces', async () => {
    const { getByTestId, container } = render(
      <FishOfTheDayCard entries={[]} isLocalDevelopment={true} />
    );

    await waitFor(() => {
      expect(getByTestId('fish-of-the-day-dev-demo')).toBeInTheDocument();
    });

    const text = container.textContent || '';
    expect(text).toContain('Vista previa de desarrollo local');
    expect(text).toContain('Rotación America/Lima');
    expect(container.innerHTML).not.toContain('href="/peces');
    expect(container.innerHTML).not.toContain('res.cloudinary.com');
  });

  it('renderiza una especie publicada con fotografía real, parámetros, créditos y enlace a /peces', async () => {
    const published: FishOfTheDayEntry[] = [
      {
        id: 'betta',
        commonName: 'Pez Betta',
        scientificName: 'Betta splendens',
        shortDescription: 'Anabántido territorial de aguas cálidas.',
        temperature: '24–28 °C',
        waterParameters: 'pH 6.5–7.5',
        adultSize: '6–7 cm',
        difficulty: 'Fácil',
        href: '/peces/betta',
        photoUrl: '/images/species/betta-hero.webp',
        photoAlt: 'Pez Betta macho',
        photoCredit: {
          author: 'Autor Verificado',
          license: 'CC BY-SA 4.0',
        },
      },
    ];

    const { getByTestId, container } = render(
      <FishOfTheDayCard entries={published} isLocalDevelopment={false} />
    );

    await waitFor(() => {
      expect(getByTestId('fish-of-the-day-card')).toBeInTheDocument();
    });

    expect(container.textContent).toContain('Pez Betta');
    expect(container.textContent).toContain('Betta splendens');
    expect(container.textContent).toContain('Autor Verificado · CC BY-SA 4.0');
    expect(container.innerHTML).toContain('href="/peces/betta"');
    expect(container.innerHTML).toContain('/images/species/betta-hero.webp');
  });
});

it('muestra una especie de referencia en Preview con marcador honesto y enlace activo', async () => {
  const entries: FishOfTheDayEntry[] = [{
    id: 'guppy', commonName: 'Guppy', scientificName: 'Poecilia reticulata',
    shortDescription: 'Vivíparo tropical.', temperature: '22–28 °C',
    waterParameters: 'pH 7.0–8.2', adultSize: '3–6.5 cm', href: '/peces/guppy',
  }];
  const { getByTestId, container } = render(
    <FishOfTheDayCard entries={[]} previewEntries={entries} isLocalDevelopment={false} />
  );
  await waitFor(() => expect(getByTestId('fish-of-the-day-preview')).toBeInTheDocument());
  expect(container.textContent).toContain('Imagen pendiente');
  expect(container.textContent).toContain('aprobación final pendiente');
  expect(container.querySelector('img')).toBeNull();
  expect(container.innerHTML).toContain('href="/peces/guppy"');
});

it('usa una ilustración solo en Preview sin atribuir créditos fotográficos falsos', async () => {
  const entry: FishOfTheDayEntry = {
    id: 'cory', commonName: 'Corydoras', scientificName: 'Corydoradinae',
    shortDescription: 'Pez de fondo.', temperature: '20–26 °C',
    waterParameters: 'pH 6.0–7.5', adultSize: '4.5–7 cm',
    href: '/peces/cory', illustrationUrl: '/images/peces/ilustraciones/corydoras-paleatus.webp',
  };
  const { getByTestId, container, rerender } = render(
    <FishOfTheDayCard previewEntries={[entry]} isLocalDevelopment={false} />
  );
  await waitFor(() => expect(getByTestId('fish-of-the-day-preview')).toBeInTheDocument());
  expect(container.querySelector('img')?.getAttribute('src')).toBe(entry.illustrationUrl);
  expect(container.textContent).toContain('Imagen ilustrativa creada con IA');
  rerender(<FishOfTheDayCard entries={[]} isLocalDevelopment={false} />);
  expect(container.innerHTML).toBe('');
});
