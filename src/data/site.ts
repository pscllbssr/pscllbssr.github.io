// Central site + author data, used for meta tags, JSON-LD, RSS and llms.txt.
export const SITE = {
  url: 'https://pscl.lbssr.ch',
  name: 'Pascal Albisser',
  locale: 'de_CH',
  lang: 'de-CH',
  defaultImage: '/images/pascal.jpg',
  blogTitle: 'Blog von Pascal Albisser – Datenjournalismus, KI & Automatisierung',
  blogDescription:
    'Werkstattberichte und Methoden aus dem Datenjournalismus: KI-gestützte Dokumentanalyse, lokale LLMs, Scraping, Automatisierung und Datenschutz. Mit praktischen Erfahrungen aus der Arbeit bei SRF Data.',
};

export const AUTHOR = {
  id: `${SITE.url}/#person`,
  name: 'Pascal Albisser',
  jobTitle: 'Datenjournalist & Full-Stack Data Developer',
  image: `${SITE.url}/images/pascal.jpg`,
  bio: 'Pascal Albisser ist Datenjournalist bei SRF Data und Full-Stack Data Developer. Er analysiert grosse Datensätze und Dokumentmengen mit KI, baut Scraping- und Automatisierungs-Pipelines und entwickelt interaktive Datengeschichten. Seine Arbeiten wurden u. a. mit dem Swiss Press Award, dem Journalismuspreis Informatik und dem Prix MultiMédia ausgezeichnet.',
  worksFor: { name: 'SRF Data', url: 'https://www.srf.ch/data' },
  address: { locality: 'Münsingen', country: 'CH' },
  sameAs: [
    'https://www.linkedin.com/in/pascal-albisser',
    'https://threema.id/KCYR9NKH',
  ],
  knowsAbout: [
    'Datenjournalismus',
    'Large Language Models',
    'KI-gestützte Inhaltsanalyse',
    'Lokale KI-Modelle',
    'Web Scraping',
    'Automatisierung',
    'Datenvisualisierung',
    'Anonymisierung und Datenschutz',
    'Python',
    'Frontend-Entwicklung',
  ],
  awards: [
    'Swiss Press Award Online (Klimamonitor, SRF)',
    'Journalismuspreis Informatik (Der toxische Sog der Manosphere, SRF)',
    'Prix MultiMédia der Akademien der Wissenschaften Schweiz (Der toxische Sog der Manosphere, SRF)',
  ],
};

export function personJsonLd() {
  return {
    '@type': 'Person',
    '@id': AUTHOR.id,
    name: AUTHOR.name,
    jobTitle: AUTHOR.jobTitle,
    description: AUTHOR.bio,
    image: AUTHOR.image,
    url: SITE.url,
    worksFor: { '@type': 'Organization', name: AUTHOR.worksFor.name, url: AUTHOR.worksFor.url },
    address: {
      '@type': 'PostalAddress',
      addressLocality: AUTHOR.address.locality,
      addressCountry: AUTHOR.address.country,
    },
    knowsAbout: AUTHOR.knowsAbout,
    award: AUTHOR.awards,
    sameAs: AUTHOR.sameAs,
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, SITE.url).toString();
}
