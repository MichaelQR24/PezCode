import Script from 'next/script';

export default function OrganizationSchema() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://pezcode.me/#organization',
        'name': 'Pezcode',
        'url': 'https://pezcode.me',
        'logo': {
            '@type': 'ImageObject',
            'url': 'https://pezcode.me/images/iconopezcodeicon.ico'
        },
        'description': 'Plataforma educativa de referencia sobre acuariofilia y cuidado responsable de especies acuáticas.',
        'founder': {
            '@type': 'Person',
            'name': 'Michael Querevalu Ramos',
            'jobTitle': 'Founder & Chief Editor',
            'url': 'https://pezcode.me/sobre-nosotros'
        },
        'contactPoint': {
            '@type': 'ContactPoint',
            'email': 'pezcodeall@gmail.com',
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
