/**
 * Copy for the freelance landing page, in English and Spanish.
 * Every claim here traces to the captain's confirmed facts file or to the
 * existing site; do not add numbers, clients or tools that are not in them.
 */
export type LandingLang = 'en' | 'es';

export interface Landing {
  lang: LandingLang;
  path: string;
  otherPath: string;
  otherLabel: string;
  availability: string;
  /** Short labels for the profile layout. */
  ui: { available: string; write: string; label: string };
  title: string;
  metaDescription: string;
  intro: string[];
  experienceHeading: string;
  experience: Array<{ period: string; role: string; where: string; points: string[] }>;
  projectsHeading: string;
  projects: Array<{ name: string; text: string }>;
  humanHeading: string;
  human: string[];
  workHeading: string;
  work: string[];
  postsHeading: string;
  postsNote: string;
  allPosts: string;
  contactHeading: string;
  contactText: string;
  email: string;
  kvk: string;
  btw: string;
}

export const landing: Record<LandingLang, Landing> = {
  en: {
    lang: 'en',
    path: '/',
    otherPath: '/es/',
    otherLabel: 'Español',
    availability: 'From January 2027 · Amsterdam area, hybrid or remote',
    ui: { available: 'Available', write: 'Write to me', label: 'Alejandro Vallecilla · Amsterdam' },
    title: 'Cloud and platform engineer, 15+ years of experience',
    metaDescription:
      'Alejandro Vallecilla is a freelance AWS and Kubernetes platform engineer in Amsterdam with 15+ years of experience, available from January 2027.',
    intro: [
      "I'm Alejandro, a cloud and platform engineer in Amsterdam. I started in 2010 as a Java developer, moved through AWS architecture and Python serverless, and today I build and run Kubernetes platforms.",
      "From January 2027 I'm working for myself as a ZZP'er. Rather than a menu of services, here is what I have done, how I work and who I am.",
    ],
    experienceHeading: 'Experience',
    experience: [
      {
        period: 'Nov 2021 – present',
        role: 'Mission Critical Engineer, AWS Cloud & Platform',
        where: 'Schuberg Philis, Amsterdam',
        points: [
          'Tech lead of a team of 7 engineers running mission-critical AWS and Kubernetes platforms.',
          'Run the EKS clusters behind the e-commerce platform of a major Dutch supermarket chain, with on-call duty through peaks such as Christmas and Black Friday.',
          'Responsible for FinOps across 50–60 AWS accounts (about $2M a year): Savings Plans, reservations and capacity planning deliver about 30% savings a year.',
          'Run workshops, customer sessions and pre-sales conversations, and write the runbooks behind the platform.',
        ],
      },
      {
        period: 'Feb 2019 – Nov 2021',
        role: 'Cloud Engineer',
        where: 'albelli, Amsterdam',
        points: [
          'Central platform team for an AWS Organization of 70 accounts and 8 development teams.',
          'Led the CI/CD Pillar of 6 people, and spent six weeks embedded in each of 4 development teams to learn their pain points before building reusable fixes.',
        ],
      },
      {
        period: 'Aug 2010 – Jan 2019',
        role: 'Software Engineer, DevOps Engineer, Software Architect',
        where: 'SURA, PSL Corp (client HERE Technologies) and Viamericas, Medellín',
        points: [
          'DevOps tech lead for a team of 4 and continuous delivery pipelines for 15 applications at HERE Technologies.',
          'A greenfield AWS landing zone and a move from a monolithic SOAP API to serverless microservices as a freelance architect.',
        ],
      },
    ],
    projectsHeading: 'Projects I am proud of',
    projects: [
      {
        name: 'EKS migration',
        text: 'Led the move from self-managed KOPS clusters to AWS EKS with Istio across about 200 production services, then upgraded 5 clusters from v1.21 to v1.35.',
      },
      {
        name: 'Namespace operator',
        text: 'Built a custom Kubernetes operator with its own CRDs that manages per-team namespaces, with secrets and IAM roles preconfigured. It is still running in production.',
      },
      {
        name: 'Faster delivery for ten teams',
        text: 'Wrote the Helm chart templates and GitHub Actions pipelines that around ten product teams use to deploy, taking new-service setup from days to hours.',
      },
      {
        name: 'Logging platform',
        text: 'Designed and built centralized logging for 60 AWS accounts, about 100 GB a day, replacing a commercial service at half the monthly bill.',
      },
      {
        name: 'Network cost',
        text: 'Redesigned traffic paths with regional NAT gateways, VPC endpoints and DNS resolvers, for an estimated saving of about $60K a year.',
      },
    ],
    humanHeading: 'Beyond the CV',
    human: [
      'I read at least an hour every day, mainly literature, fiction and some essays. I also write: plain-language explanations of cloud for people who are not engineers, and short fiction in Spanish.',
      "After more than ten years in the field I still struggle to explain what I do to friends and family, so I try to explain it kindly. It makes me a better colleague, too.",
    ],
    workHeading: 'How I work',
    work: [
      'Contracts first, and projects as well. I am hands-on: I write the Terraform, the Helm charts and the Python myself.',
      'I work agent-first: I use Claude, Codex, Copilot and opencode, and I am building an agent-driven software factory for my platform work. It speeds up delivery; I check what it produces.',
      'I work in English or Spanish, with Scrum or Kanban teams.',
    ],
    postsHeading: 'Latest writing',
    postsNote: '',
    allPosts: 'All posts in Tech, or fiction in Ficción',
    contactHeading: 'Get in touch',
    contactText: 'Tell me what you are building. I reply by email or LinkedIn.',
    email: 'Email',
    kvk: 'KvK',
    btw: 'btw-id',
  },
  es: {
    lang: 'es',
    path: '/es/',
    otherPath: '/',
    otherLabel: 'English',
    availability: 'Desde enero de 2027 · Zona de Ámsterdam, híbrido o remoto',
    ui: { available: 'Disponible', write: 'Escribir un correo', label: 'Alejandro Vallecilla · Ámsterdam' },
    title: 'Ingeniero cloud y de plataformas, más de 15 años de experiencia',
    metaDescription:
      'Alejandro Vallecilla es ingeniero freelance de plataformas AWS y Kubernetes en Ámsterdam, con más de 15 años de experiencia, disponible desde enero de 2027.',
    intro: [
      'Soy Alejandro, ingeniero cloud y de plataformas en Ámsterdam. Empecé en 2010 como desarrollador Java, pasé por la arquitectura en AWS y el serverless con Python, y hoy construyo y opero plataformas de Kubernetes.',
      'Desde enero de 2027 trabajo por cuenta propia como ZZP\'er. En lugar de un menú de servicios, aquí está lo que he hecho, cómo trabajo y quién soy.',
    ],
    experienceHeading: 'Experiencia',
    experience: [
      {
        period: 'nov. 2021 – actualidad',
        role: 'Mission Critical Engineer, AWS Cloud & Platform',
        where: 'Schuberg Philis, Ámsterdam',
        points: [
          'Tech lead de un equipo de 7 ingenieros que opera plataformas críticas en AWS y Kubernetes.',
          'Opero los clústeres EKS de la plataforma de comercio electrónico de una gran cadena de supermercados neerlandesa, con guardias en picos como Navidad y Black Friday.',
          'Responsable de FinOps en 50–60 cuentas de AWS (unos 2 millones de dólares al año): Savings Plans, reservas y planificación de capacidad logran un ahorro de cerca del 30 % anual.',
          'Doy talleres, sesiones con clientes y conversaciones de preventa, y escribo los runbooks de la plataforma.',
        ],
      },
      {
        period: 'feb. 2019 – nov. 2021',
        role: 'Cloud Engineer',
        where: 'albelli, Ámsterdam',
        points: [
          'Equipo central de plataforma de una AWS Organization de 70 cuentas y 8 equipos de desarrollo.',
          'Lideré el CI/CD Pillar de 6 personas, y pasé seis semanas dentro de cada uno de 4 equipos de desarrollo para entender sus problemas antes de construir soluciones reutilizables.',
        ],
      },
      {
        period: 'ago. 2010 – ene. 2019',
        role: 'Software Engineer, DevOps Engineer, Software Architect',
        where: 'SURA, PSL Corp (cliente HERE Technologies) y Viamericas, Medellín',
        points: [
          'Tech lead DevOps de un equipo de 4 y pipelines de entrega continua para 15 aplicaciones en HERE Technologies.',
          'Una landing zone de AWS desde cero y el paso de una API SOAP monolítica a microservicios serverless, como arquitecto freelance.',
        ],
      },
    ],
    projectsHeading: 'Proyectos de los que estoy orgulloso',
    projects: [
      {
        name: 'Migración a EKS',
        text: 'Lideré el paso de clústeres KOPS autogestionados a AWS EKS con Istio, con unos 200 servicios en producción, y después actualicé 5 clústeres de la v1.21 a la v1.35.',
      },
      {
        name: 'Operador de namespaces',
        text: 'Construí un operador de Kubernetes propio, con sus CRDs, que gestiona los namespaces de cada equipo con secretos y roles de IAM ya configurados. Sigue funcionando en producción.',
      },
      {
        name: 'Entrega más rápida para diez equipos',
        text: 'Escribí las plantillas de Helm y los pipelines de GitHub Actions que usan unos diez equipos de producto para desplegar, y el alta de un servicio nuevo pasó de días a horas.',
      },
      {
        name: 'Plataforma de logs',
        text: 'Diseñé y construí el registro centralizado de 60 cuentas de AWS, unos 100 GB al día, que reemplazó un servicio comercial con la mitad de la factura mensual.',
      },
      {
        name: 'Coste de red',
        text: 'Rediseñé las rutas de tráfico con NAT gateways regionales, VPC endpoints y resolvers DNS, para un ahorro estimado de unos 60 000 dólares al año.',
      },
    ],
    humanHeading: 'Más allá del CV',
    human: [
      'Leo al menos una hora al día, sobre todo literatura, ficción y algunos ensayos. También escribo: explicaciones sencillas de la nube para quien no es ingeniero, y relatos breves en español.',
      'Después de más de diez años en el sector todavía me cuesta explicar a mis amigos y familia a qué me dedico, así que intento explicarlo con amabilidad. También me hace mejor compañero de trabajo.',
    ],
    workHeading: 'Cómo trabajo',
    work: [
      'Primero contratos, y también proyectos. Trabajo con las manos en la masa: escribo yo mismo el Terraform, los charts de Helm y el Python.',
      'Trabajo con agentes primero: uso Claude, Codex, Copilot y opencode, y estoy construyendo una fábrica de software dirigida por agentes para mi trabajo de plataforma. Acelera la entrega; yo reviso lo que produce.',
      'Trabajo en inglés o en español, con equipos de Scrum o Kanban.',
    ],
    postsHeading: 'Lo último que he escrito',
    postsNote: 'Los artículos técnicos están en inglés.',
    allPosts: 'Todos los artículos en Tech, o los relatos en Ficción',
    contactHeading: 'Contacto',
    contactText: 'Cuéntame qué estás construyendo. Respondo por correo o por LinkedIn.',
    email: 'Correo',
    kvk: 'KvK',
    btw: 'btw-id',
  },
};
