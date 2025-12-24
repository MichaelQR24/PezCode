import Script from 'next/script';

export default function OrganizationSchema() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://www.pezcode.me/#organization',
        'name': 'PezCode',
        'url': 'https://www.pezcode.me',
        'logo': {
            '@type': 'ImageObject',
            'url': 'https://www.pezcode.me/images/iconopezcodeicon.ico'
        },
        'description': 'Plataforma líder en educación acuariófila y cuidado responsable de especies acuáticas.',
        'founder': {
            '@type': 'Person',
            'name': 'Michael Querevalu Ramos',
            'jobTitle': 'Founder & Chief Editor',
            'url': 'https://www.pezcode.me/sobre-nosotros'
        },
        'contactPoint': {
            '@type': 'ContactPoint',
            'email': 'contacto@pezcode.me',
            'contactType': 'customer support'
        },
        'knowsAbout': [
            'Acuariofilia',
            'Peces de agua dulce',
            'Ecología acuática',
            'Aquascaping',
            'Bienestar animal'
        ]
    };

    return (
        <Script
            id="organization-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
