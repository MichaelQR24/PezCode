export default function WebSiteSchema() {
  const baseUrl = 'https://pezcode.me';

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Pezcode',
    url: baseUrl,
  };

  const sections = [
    ['Inicio', '/'],
    ['Peces', '/peces'],
    ['Atlas de especies', '/atlas'],
    ['Biblioteca de guías', '/aprende'],
    ['Calculadoras', '/calculadoras'],
    ['Compatibilidad', '/compatibilidad'],
    ['Diagnóstico educativo', '/diagnostico'],
    ['Sobre Nosotros', '/sobre-nosotros'],
    ['Contacto', '/contacto'],
  ];

  const navigationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: sections.map(([name, path], index) => ({
      '@type': 'SiteNavigationElement',
      position: index + 1,
      name,
      url: `${baseUrl}${path}`,
    })),
  };

  return (
    <>
      <script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        id="navigation-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(navigationSchema) }}
      />
    </>
  );
}
