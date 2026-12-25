import { MetadataRoute } from 'next';
import { getAllFish } from '@/lib/fishService';
import { articlesDatabase } from './aprende/articlesData';

export const dynamic = 'force-static';
export const revalidate = false;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://pezcode.me';

  // Obtener catálogo de peces (con fallback offline determinista a 66 especies)
  const fishDatabase = await getAllFish();

  // Rutas estáticas de la plataforma
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/atlas`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/peces`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/aprende`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/calculadoras`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compatibilidad`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/diagnostico`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/trucos-y-ahorro`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/glosario`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/buscador`,
      changeFrequency: 'monthly',
      priority: 0.6,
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

  // Rutas dinámicas de peces (66 especies). /peces/[slug] no se incluye: su canonical es /atlas/[fishId].
  const fishRoutes: MetadataRoute.Sitemap = fishDatabase.map((fish) => ({
    url: `${baseUrl}/atlas/${fish.id}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Rutas dinámicas de artículos educativos (20 guías)
  const articleRoutes: MetadataRoute.Sitemap = articlesDatabase.map((article) => ({
    url: `${baseUrl}/aprende/${article.id}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Combinar rutas estáticas y dinámicas
  return [...staticRoutes, ...fishRoutes, ...articleRoutes];
}
