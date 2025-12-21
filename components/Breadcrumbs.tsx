'use client';

import { Fragment } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';

type Breadcrumb = {
  name: string;
  url: string;
};

const BreadcrumbSchema = ({ breadcrumbs }: { breadcrumbs: Breadcrumb[] }) => {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': breadcrumbs.map((breadcrumb, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': breadcrumb.name,
      'item': breadcrumb.url,
    })),
  };

  return (
    <Script
      id="breadcrumb-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />
  );
};

const Breadcrumbs = () => {
  const pathname = usePathname();

  // No mostrar breadcrumbs en la página de inicio
  if (pathname === '/') {
    return null;
  }

  // Convertir la ruta en un array de segmentos
  const pathSegments = pathname.split('/').filter(segment => segment !== '');

  // Mapear los segmentos a breadcrumbs
  const breadcrumbs: Breadcrumb[] = pathSegments.map((segment, index) => {
    // Decodificar el segmento en caso de que tenga caracteres especiales
    const decodedSegment = decodeURIComponent(segment);

    // Crear la URL hasta este punto
    const url = '/' + pathSegments.slice(0, index + 1).join('/');

    // Convertir el segmento en un nombre legible
    let name = decodedSegment;

    // Si es un ID de pez, obtener el nombre del pez
    if (pathSegments[index - 1] === 'atlas' && index > 0) {
      // Aquí iría la lógica para obtener el nombre del pez si estuviéramos en una página específica
      // Por ahora, usamos un nombre más legible
      name = decodedSegment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    } else {
      // Convertir rutas comunes a nombres legibles
      switch (decodedSegment) {
        case 'atlas':
          name = 'Atlas de Peces';
          break;
        case 'calculadoras':
          name = 'Calculadoras';
          break;
        case 'compatibilidad':
          name = 'Compatibilidad';
          break;
        case 'trucos-y-ahorro':
          name = 'Trucos y Ahorro';
          break;
        case 'contacto':
          name = 'Contacto';
          break;
        case 'faq':
          name = 'Preguntas Frecuentes';
          break;
        case 'aprende':
          name = 'Aprende';
          break;
        case 'buscador':
          name = 'Buscador';
          break;
        default:
          name = decodedSegment
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
      }
    }

    return {
      name,
      url,
    };
  });

  // Añadir la página de inicio al principio
  breadcrumbs.unshift({ name: 'Inicio', url: '/' });

  return (
    <nav className="mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm text-slate-500">
        {breadcrumbs.map((breadcrumb, index) => (
          <Fragment key={breadcrumb.url}>
            {index > 0 && <li className="mx-2">/</li>}
            <li>
              {index === breadcrumbs.length - 1 ? (
                <span className="text-slate-800 font-medium" aria-current="page">
                  {breadcrumb.name}
                </span>
              ) : (
                <Link
                  href={breadcrumb.url}
                  className="hover:text-blue-600 transition-colors"
                >
                  {breadcrumb.name}
                </Link>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
      <BreadcrumbSchema breadcrumbs={breadcrumbs} />
    </nav>
  );
};

export default Breadcrumbs;