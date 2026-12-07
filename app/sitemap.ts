import { MetadataRoute } from 'next';
import { PECES_CATALOG } from '@/lib/pecesCatalog';

export const dynamic = 'force-static';
export const revalidate = false;

/**
 * Etapa 02.1 (Inicio + Peces): sitemap acotado estrictamente a las rutas activas
 * (Inicio, Peces + 6 fichas de referencia y páginas legales/institucionales).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://pezcode.me';

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/peces`,
      changeFrequency: 'weekly',
      priority: 0.9,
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

  const pecesRoutes: MetadataRoute.Sitemap = PECES_CATALOG.map((fish) => ({
    url: `${baseUrl}/peces/${fish.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...pecesRoutes];
}
