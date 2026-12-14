/** Everything that is "about me" rather than "about a post" lives here. */
export const site = {
  title: 'nazayuwe',
  tagline: 'Explaining tech to humans kindly',
  /** Longer, self-contained description. Used on the home page and in llms.txt. */
  blurb:
    'Personal site of Alejandro Vallecilla, a freelance AWS and Kubernetes platform engineer (ZZP) in Amsterdam with 15+ years in cloud, DevOps, SRE and FinOps. Also his short fiction in Spanish.',
  url: 'https://nazayuwe.com',
  /** Social-card image for pages that do not set their own. Lives in public/. */
  ogImage: '/og.png',
} as const;

/**
 * Author identity. Search engines and AI answer engines weigh who wrote
 * something, so this is stated explicitly rather than left implicit.
 */
export const author = {
  name: 'Alejandro Vallecilla',
  jobTitle: 'Freelance AWS Cloud & Kubernetes Platform Engineer',
  location: 'Amsterdam, The Netherlands',
  email: 'avallecilla@nazayuwe.com',
  bio: 'Freelance cloud and platform engineer with 15+ years in software and infrastructure: AWS, Kubernetes, platform engineering, infrastructure as code, SRE and FinOps.',
  url: 'https://nazayuwe.com/about/',
  /** Languages he works in (BCP 47). */
  languages: ['en', 'es'],
  /** Freelance availability for structured data and llms.txt (ISO date). */
  availableFrom: '2027-07-01',
  education: 'Universidad Nacional de Colombia',
  /** `sameAs` in structured data — how machines link this person across sites. */
  sameAs: [
    'https://github.com/avallecillac',
    'https://www.linkedin.com/in/avallecillac/',
    'https://memfida.com',
  ],
  social: {
    github: 'https://github.com/avallecillac',
    linkedin: 'https://www.linkedin.com/in/avallecillac/',
  },
} as const;

/**
 * Freelance business details, shown once on the landing page. An empty string
 * hides that field. The address is left empty on purpose.
 */
export const business = {
  tradeName: 'Alejandro Vallecilla',
  kvk: '93294646',
  btwId: 'NL005012499B51',
  address: '',
};

/** Where the tech articles are written and published now. */
export const techSite = 'https://memfida.com/articles';

/**
 * The two writing streams, in nav order. A stream with `external` set lives on
 * another site: the nav links there and /<stream>/ redirects to it.
 */
export const streams: Array<{
  collection: 'tech' | 'ficcion';
  href: string;
  external?: string;
  label: string;
  lang: string;
  title: string;
  description: string;
}> = [
  {
    collection: 'tech',
    href: '/tech/',
    external: techSite,
    label: 'Tech',
    lang: 'en',
    title: 'Tech',
    description:
      'Cloud, infrastructure and everyday technology explained in plain language, without jargon.',
  },
  {
    collection: 'ficcion',
    href: '/ficcion/',
    label: 'Ficción',
    lang: 'es',
    title: 'Ficción',
    description: 'Relatos y ficción breve, en español.',
  },
];

export function streamFor(collection: string) {
  const found = streams.find((s) => s.collection === collection);
  if (!found) throw new Error(`No stream configured for collection "${collection}"`);
  return found;
}

export function formatDate(date: Date, lang: string) {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** BCP 47 / Open Graph locale codes. */
export const localeFor = (lang: string) => (lang === 'es' ? 'es_ES' : 'en_GB');

/**
 * "Up to now": the handwritten badge in the header. Keep it to what is true
 * this month; the first line is shown as the badge's hint on small screens.
 */
export const now: {
  label: string;
  title: string;
  items: Array<{ text: string; detail?: string; href?: string }>;
} = {
  label: 'up to now',
  title: 'What I’m up to',
  items: [
    { text: 'AWS Cloud Engineer at ANWB', detail: 'Cloud Platform Enablement · Jan → Jun 2027' },
    { text: 'Recording a podcast and writing articles', detail: 'on memfida.com', href: 'https://memfida.com' },
    { text: 'Starting a Writing Fiction course', detail: 'from January 2027' },
  ],
};
