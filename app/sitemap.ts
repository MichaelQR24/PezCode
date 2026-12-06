import { MetadataRoute } from 'next';

export const dynamic = 'force-static';
export const revalidate = false;

/**
 * Etapa 01 (Inicio): sitemap acotado estrictamente a las rutas activas
 * (Inicio + páginas legales e institucionales). Las rutas funcionales
 * temporalmente retiradas se conservan en el repositorio como `_staged.page.tsx`
 * y se reincorporarán progresivamente en etapas posteriores.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://pezcode.me';

  const activeRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/sobre-nosotros`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contacto`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/seguridad`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacidad`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terminos`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/cookies`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/avisos`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  return activeRoutes;
}
