// SRF Data projects shown on the homepage; also used for JSON-LD.
export interface Project {
  title: string;
  year: number;
  url: string;
  description: string;
  collaborators: string;
  tasks: string;
  award?: string | string[];
}

export const projects: Project[] = [
  {
    title: '169 versuchte Femizide – so brutal ist die Gewalt gegen Frauen',
    year: 2026,
    url: 'https://www.srf.ch/news/schweiz/exklusive-recherche-169-versuchte-femizide-so-brutal-ist-die-gewalt-gegen-frauen',
    description: 'Anhand von 9\'228 Seiten Gerichtsurteile können wir erstmals Hintergrund und Details der Taten sowie Lebensumstände der Täter und Opfer beleuchten. Und lassen die Opfer sprechen.',
    collaborators: 'Mit Simone Rau und Stefanie Hasler',
    tasks: 'Datenanalyse, KI-Infrastruktur',
  },
  {
    title: 'Der toxische Sog der Manosphere',
    year: 2025,
    url: 'https://www.srf.ch/news/schweiz/radikalisierung-auf-tiktok-der-toxische-sog-der-manosphere',
    description: 'Unsere Recherche zeigt am Beispiel von TikTok, wie schnell junge Männer in die Manosphere abrutschen. Dafür haben wir Handys automatisiert und rund 120\'000 Videos analysiert.',
    collaborators: 'Mit Julian Schmidli und Keto Schumacher',
    tasks: 'Scraping, Datenanalyse, Visualisierung & Frontend',
    award: ["Journalismuspreis Informatik", "Prix MultiMédia Akademien der Wissenschaften Schweiz", "Shortlist Deutscher Reporter:innen Preis (Datenjournalismus + Multimedia)"]
  },
  {
    title: 'Der Spion in unseren Handys',
    year: 2024,
    url: 'https://www.srf.ch/news/schweiz/tracking-mit-ortungsdiensten-der-spion-in-unseren-handys',
    description: 'Anhand eines Daten-Samples konnten wir zeigen, was angeblich anonyme Standortdaten aus dem Online-Werbesystem über uns und kritische Schweizer Infrastruktur preisgeben.',
    collaborators: 'Mit Julian Schmidli und Keto Schumacher',
    tasks: 'Datenanalyse, Visualisierung & Frontend',
    award: "Shortlist Deutscher Reporter:innen Preis (Datenjournalismus + Multimedia)"
  },
  {
    title: 'Am Puls des Planeten – Klimamonitor',
    year: 2023,
    url: 'https://www.srf.ch/news/schweiz/klimamonitor-am-puls-des-planeten-taegliche-zahlen-und-fakten-zum-klima',
    description: 'Die wichtigsten Zahlen und Fakten zum Klima, täglich aktualisiert und bezogen auf den eigenen Wohnort.',
    collaborators: 'Mit Julian Schmidli und Lukas Frischknecht',
    tasks: 'Data Engineering, Automatisierung, Visualisierung & Frontend',
    award: 'Swiss Press Award (Online)'
  }
];
