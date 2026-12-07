export default function WebSiteSchema() {
  const baseUrl = 'https://pezcode.me';

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Pezcode',
    url: baseUrl,
  };

  const navigationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: [
      {
        '@type': 'SiteNavigationElement',
        position: 1,
        name: 'Inicio',
        url: `${baseUrl}/`,
      },
      {
        '@type': 'SiteNavigationElement',
        position: 2,
        name: 'Peces',
        url: `${baseUrl}/peces`,
      },
      {
        '@type': 'SiteNavigationElement',
        position: 3,
        name: 'Sobre Nosotros',
        url: `${baseUrl}/sobre-nosotros`,
      },
      {
        '@type': 'SiteNavigationElement',
        position: 4,
        name: 'Contacto',
        url: `${baseUrl}/contacto`,
      },
    ],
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
