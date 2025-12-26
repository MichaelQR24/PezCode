import Script from 'next/script';

export default function WebSiteSchema() {
    const baseUrl = 'https://www.pezcode.me';

    const websiteSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'Pezcode',
        'url': baseUrl,
        'potentialAction': {
            '@type': 'SearchAction',
            'target': `${baseUrl}/buscador?q={search_term_string}`,
            'query-input': 'required name=search_term_string'
        }
    };

    const navigationSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'itemListElement': [
            {
                '@type': 'SiteNavigationElement',
                'position': 1,
                'name': 'Atlas de Peces',
                'url': `${baseUrl}/atlas`
            },
            {
                '@type': 'SiteNavigationElement',
                'position': 2,
                'name': 'Calculadoras',
                'url': `${baseUrl}/calculadoras`
            },
            {
                '@type': 'SiteNavigationElement',
                'position': 3,
                'name': 'Compatibilidad',
                'url': `${baseUrl}/compatibilidad`
            },
            {
                '@type': 'SiteNavigationElement',
                'position': 4,
                'name': 'Aprende',
                'url': `${baseUrl}/aprende`
            },
            {
                '@type': 'SiteNavigationElement',
                'position': 5,
                'name': 'Trucos y Ahorro',
                'url': `${baseUrl}/trucos-y-ahorro`
            }
        ]
    };

    return (
        <>
            <Script
                id="website-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
            />
            <Script
                id="navigation-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(navigationSchema) }}
            />
        </>
    );
}
