/**
 * JSON-LD builders.
 *
 * Structured data is the single highest-leverage thing on this site for both
 * search engines and AI answer engines: it states, unambiguously and in a
 * format built for machines, what a page is, who wrote it, when, in what
 * language, and what it says. Everything else on a page has to be inferred.
 */
import { site, author, business, streamFor } from './site';
import { postPath, wordCount, type Post } from './posts';

const abs = (path: string) => new URL(path, site.url).href;

const personSchema = {
  '@type': 'Person',
  '@id': abs('/#author'),
  name: author.name,
  jobTitle: author.jobTitle,
  description: author.bio,
  email: `mailto:${author.email}`,
  url: author.url,
  sameAs: [...author.sameAs],
  knowsLanguage: [...author.languages],
  homeLocation: { '@type': 'Place', name: author.location },
  alumniOf: { '@type': 'CollegeOrUniversity', name: author.education },
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Freelance cloud and platform engineer',
    occupationLocation: { '@type': 'Country', name: 'Netherlands' },
    skills:
      'AWS, Kubernetes (EKS, GKE), platform engineering, Terraform, AWS CDK, Helm, GitOps with Flux, GitHub Actions, GitLab CI, Python, Go, site reliability engineering, Datadog, FinOps, cloud security and governance',
  },
  // Confirmed in cv-builder docs/FACTS.md; keep in step with the landing page.
  knowsAbout: [
    'Amazon Web Services (AWS)',
    'AWS landing zones and multi-account AWS Organizations',
    'Kubernetes',
    'Amazon EKS',
    'Google Kubernetes Engine (GKE)',
    'Platform engineering',
    'Developer platforms and golden paths',
    'DevOps',
    'Site reliability engineering (SRE)',
    'Incident response and post-mortems',
    'Infrastructure as code',
    'Terraform',
    'AWS CDK',
    'CloudFormation',
    'Helm',
    'GitOps',
    'Flux',
    'Istio',
    'Karpenter',
    'Kyverno',
    'Kubernetes operators',
    'CI/CD',
    'GitHub Actions',
    'GitLab CI',
    'Serverless',
    'AWS Lambda',
    'AWS Step Functions',
    'Event-driven architecture',
    'FinOps',
    'Cloud cost optimization',
    'Cloud security and governance',
    'Observability',
    'Datadog',
    'Python',
    'Go',
    'Cloud migration',
    'Data platform infrastructure on AWS',
    'Agentic engineering',
  ],
} as const;

const websiteSchema = {
  '@type': 'WebSite',
  '@id': abs('/#website'),
  url: site.url,
  name: site.title,
  description: site.blurb,
  inLanguage: ['en', 'es'], // English site; the Ficción stories are in Spanish
  publisher: { '@id': abs('/#author') },
} as const;

/** Wraps nodes in a single @graph so the whole page is one connected object. */
const graph = (nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

/** Home page: who this is and what the site is. */
export const websiteGraph = () => graph([websiteSchema, personSchema]);

/** About page: the author is the subject of the page. */
export const aboutGraph = () =>
  graph([
    websiteSchema,
    personSchema,
    {
      '@type': 'AboutPage',
      '@id': abs('/about/#page'),
      url: abs('/about/'),
      name: `About the author: ${author.name}`,
      isPartOf: { '@id': abs('/#website') },
      mainEntity: { '@id': abs('/#author') },
    },
  ]);

/** A stream index is a Blog whose posts are listed in order. */
export const streamGraph = (collection: 'tech' | 'ficcion', posts: Post[]) => {
  const stream = streamFor(collection);
  return graph([
    websiteSchema,
    personSchema,
    {
      '@type': 'Blog',
      '@id': abs(`${stream.href}#blog`),
      url: abs(stream.href),
      name: `${stream.title} — ${site.title}`,
      description: stream.description,
      inLanguage: stream.lang,
      isPartOf: { '@id': abs('/#website') },
      author: { '@id': abs('/#author') },
      blogPost: posts.map((post) => ({
        '@type': 'BlogPosting',
        '@id': abs(`${postPath(post)}#post`),
        headline: post.data.title,
        url: abs(postPath(post)),
        datePublished: post.data.date.toISOString(),
      })),
    },
  ]);
};

/**
 * A post. `BlogPosting` plus a breadcrumb trail, and — when the post declares
 * takeaways — those same points restated so an answer engine can lift a
 * specific, attributable claim rather than guessing from prose.
 */
export const postGraph = (post: Post, ogImageUrl: string) => {
  const stream = streamFor(post.collection);
  const url = abs(postPath(post));
  const { title, description, date, updated, lang, tags, takeaways } = post.data;

  const nodes: object[] = [
    websiteSchema,
    personSchema,
    {
      '@type': 'BlogPosting',
      '@id': `${url}#post`,
      isPartOf: { '@id': abs('/#website') },
      mainEntityOfPage: url,
      url,
      headline: title,
      description,
      inLanguage: lang,
      datePublished: date.toISOString(),
      dateModified: (updated ?? date).toISOString(),
      author: { '@id': abs('/#author') },
      publisher: { '@id': abs('/#author') },
      image: ogImageUrl,
      articleSection: stream.title,
      keywords: tags.join(', '),
      wordCount: wordCount(post),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumbs`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.title, item: abs('/') },
        { '@type': 'ListItem', position: 2, name: stream.title, item: abs(stream.href) },
        { '@type': 'ListItem', position: 3, name: title, item: url },
      ],
    },
  ];

  if (takeaways.length > 0) {
    nodes.push({
      '@type': 'ItemList',
      '@id': `${url}#takeaways`,
      name: lang === 'es' ? 'Puntos clave' : 'Key points',
      itemListElement: takeaways.map((point, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: point,
      })),
    });
  }

  return graph(nodes);
};

type Service = { name: string; text: string };

/** The freelance business, run by the existing Person. Same node on every page that needs it. */
const businessNode = (description: string, services: Service[]) =>
  ({
      '@type': 'ProfessionalService',
      '@id': abs('/#business'),
      name: business.tradeName,
      url: abs('/'),
      description,
      founder: { '@id': abs('/#author') },
      employee: { '@id': abs('/#author') },
      email: `mailto:${author.email}`,
      areaServed: [
        { '@type': 'Country', name: 'Netherlands' },
        { '@type': 'Place', name: 'European Union (remote)' },
      ],
      knowsLanguage: [...author.languages],
      serviceType: services.map((s) => s.name),
      // What can be hired, and from when.
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Freelance cloud and platform engineering',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          availabilityStarts: author.availableFrom,
          itemOffered: { '@type': 'Service', name: s.name, description: s.text, provider: { '@id': abs('/#author') } },
        })),
      },
      ...(business.btwId && { vatID: business.btwId }),
      ...(business.kvk && {
        identifier: { '@type': 'PropertyValue', propertyID: 'KvK', value: business.kvk },
      }),
      ...(business.address && { address: business.address }),
      sameAs: [...author.sameAs],
    });

/** Home page: the story. The business and what it offers, without the FAQ. */
export const landingGraph = (lang: 'en' | 'es', path: string, description: string, services: Service[]) =>
  graph([
    websiteSchema,
    personSchema,
    businessNode(description, services),
    {
      '@type': 'WebPage',
      '@id': `${abs(path)}#page`,
      url: abs(path),
      inLanguage: lang,
      isPartOf: { '@id': abs('/#website') },
      about: { '@id': abs('/#author') },
      mainEntity: { '@id': abs('/#author') },
    },
  ]);

/** The appendix page: what to hire Alejandro for, and the hiring FAQ. */
export const workGraph = (
  path: string,
  title: string,
  description: string,
  services: Service[],
  faq: Array<{ q: string; a: string }>,
) =>
  graph([
    websiteSchema,
    personSchema,
    businessNode(description, services),
    {
      '@type': 'WebPage',
      '@id': `${abs(path)}#page`,
      url: abs(path),
      name: title,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': abs('/#website') },
      about: { '@id': abs('/#business') },
      mainEntity: { '@id': abs('/#business') },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.title, item: abs('/') },
          { '@type': 'ListItem', position: 2, name: title, item: abs(path) },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${abs(path)}#faq`,
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ]);

/** Appendix B: the glossary, as a set of defined terms. Only ready entries are published. */
export const glossaryGraph = (
  path: string,
  title: string,
  description: string,
  entries: Array<{ id: string; word: string; senses: string[] }>,
) =>
  graph([
    websiteSchema,
    personSchema,
    {
      '@type': 'DefinedTermSet',
      '@id': `${abs(path)}#glossary`,
      name: title,
      description,
      url: abs(path),
      inLanguage: 'en',
      creator: { '@id': abs('/#author') },
      hasDefinedTerm: entries.map((e) => ({
        '@type': 'DefinedTerm',
        '@id': `${abs(path)}#${e.id}`,
        name: e.word,
        description: e.senses.join(' '),
        url: `${abs(path)}#${e.id}`,
        inDefinedTermSet: { '@id': `${abs(path)}#glossary` },
      })),
    },
  ]);
