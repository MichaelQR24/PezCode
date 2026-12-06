/* eslint-disable @typescript-eslint/no-unused-vars, @next/next/no-img-element */
import React, { act } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import { hydrateRoot } from 'react-dom/client';
import fishBackupData from '../../scripts/fish-data-backup.json';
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
  default: ({ src, alt, fill, priority, sizes, className, ...props }: { src: string; alt: string; fill?: boolean; priority?: boolean; sizes?: string; className?: string }) => (
    <img src={src} alt={alt} data-fill={fill ? 'true' : undefined} data-sizes={sizes} className={className} {...props} />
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

import FishDetailPage from './[fishId]/_staged.page';

describe('React 19 Hydration & Responsive DOM Integrity Suite', () => {
  const targetSpecies = ['betta', 'barbo-tigre', 'ancistrus', 'neon-tetra', 'guppy', 'cory'];

  for (const fishId of targetSpecies) {
    it(`garantiza hidratación 100% limpia sin hydration mismatch para /atlas/${fishId}`, async () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      // 1. SSR / Server HTML generation
      const jsx = await FishDetailPage({ params: Promise.resolve({ fishId }) });
      const serverHtml = renderToString(jsx);

      // 2. Client DOM mounting
      const container = document.createElement('div');
      container.innerHTML = serverHtml;
      document.body.appendChild(container);

      // 3. React 19 Client Hydration inside act
      let root: any;
      await act(async () => {
        root = hydrateRoot(container, jsx);
      });

      // Check that no hydration error was logged by React
      const hydrationErrors = consoleErrorSpy.mock.calls.filter((args) =>
        args.some(
          (arg) =>
            typeof arg === 'string' &&
            (arg.includes('Hydration failed') ||
              arg.includes('did not match') ||
              arg.includes('server rendered HTML'))
        )
      );

      expect(hydrationErrors, `Hydration mismatch detectado en ${fishId}`).toHaveLength(0);

      // Cleanup
      await act(async () => {
        root?.unmount();
      });
      document.body.removeChild(container);
      consoleErrorSpy.mockRestore();
    });

    it(`confirma ausencia total de bloques <ins> publicitarios en el DOM de /atlas/${fishId}`, async () => {
      const jsx = await FishDetailPage({ params: Promise.resolve({ fishId }) });
      const html = renderToString(jsx);
      expect(html).not.toContain('<ins');
      expect(html).not.toContain('adsbygoogle');
    });

    it(`confirma que la imagen hero en /atlas/${fishId} tiene contenedor responsive sin desbordamiento`, async () => {
      const jsx = await FishDetailPage({ params: Promise.resolve({ fishId }) });
      const html = renderToString(jsx);
      expect(html).toMatch(/aspect-4\/3|aspect-16\/10/);
      expect(html).toContain('w-full lg:w-1/2');
      expect(html).toContain('break-words');
    });
  }
});
