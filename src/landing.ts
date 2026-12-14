/**
 * Copy for the freelance landing page. The site is in English; only the
 * Ficción stories are in Spanish.
 *
 * Every claim here traces to the captain's confirmed facts file or to the
 * existing site; do not add numbers, clients or tools that are not in them.
 *
 * Anything in [square brackets] is a placeholder waiting for a real fact.
 * Red-pencil margin notes (`note`) are optional: leave one out and the margin
 * stays empty.
 */

/** One paragraph of a chapter, with an optional red-pencil note beside it. */
export interface Line {
  text: string;
  note?: string;
  /** Starts a new part of the chapter, with this small heading above the line. */
  section?: string;
}

/** One job, told as a chapter. Newest first; numbered from the oldest. */
export interface Chapter {
  /** Stable id, used for the chapter's anchor (#chapter-<id>). */
  id: string;
  company: string;
  where: string;
  when: string;
  role: string;
  /** The chapter's title: what the job was really about, in a few words. */
  title: string;
  /** Two or three sentences shown on the page, before the chapter is opened. */
  summary: string;
  /** The red-pencil note beside the chapter on the page. */
  cover?: string;
  /** The full chapter, shown when it is opened. */
  lines: Line[];
}

/** A hobby told as a fact: a number or a claim, a sentence, a margin note. */
export interface TrueThing {
  label: string;
  stat: string;
  text: string;
  note?: string;
  /** Turns the note into a link. */
  href?: string;
}

export interface Landing {
  lang: 'en';
  path: string;
  availableLabel: string;
  availableWhen: string;
  availableWhere: string;
  write: string;
  /** Plain-text title, used for the page title and structured data. */
  title: string;
  /** The H1, in three parts; the middle one is italicized unless linked. */
  headline: [string, string, string];
  headlineHref?: string;
  headlineNote: string;
  metaDescription: string;
  intro: string[];
  /** What people can hire Alejandro for. Named the way clients and agents search. */
  servicesHeading: string;
  servicesNote: string;
  services: Array<{ name: string; text: string }>;
  /** Roles and search terms that fit, shown as one line under the services. */
  roles: string[];
  /** Short hiring questions; also published as FAQPage structured data. */
  faqHeading: string;
  /** The appendix page (/work-with-me/): the practical side, kept out of the story. */
  appendix: {
    path: string;
    navLabel: string;
    eyebrow: string;
    heading: string;
    /** Page title for search results. */
    title: string;
    description: string;
    intro: string[];
    /** Link from the availability box on the home page. */
    link: string;
    /** Red-pencil note after the chapters on the home page. */
    note: string;
    backToStory: string;
  };
  faq: Array<{ q: string; a: string }>;
  chaptersHeading: string;
  chaptersNote: string;
  chapters: Chapter[];
  workHeading: string;
  work: Line[];
  toolingHeading: string;
  toolingIntro: string;
  /** Red-pencil hint shown beside the map. */
  toolingNote: string;
  /** The word in the middle of the map. */
  toolingCenter: string;
  /**
   * Categories, placed clockwise around the centre starting at the top. Keep
   * linked categories next to each other so their lines don't cross the map.
   */
  tooling: Array<{ id: string; label: string; items: string }>;
  /** Pencil lines between categories, labelled with what joins them. */
  toolLinks: Array<{ from: string; to: string; via: string }>;
  offHeading: string;
  offIntro: string;
  offNote: string;
  off: TrueThing[];
  contactHeading: [string, string];
  contactText: string;
  contactNote: string;
  /** Labels for the chapter reader. */
  reader: {
    chapter: string;
    read: string;
    close: string;
    newer: string;
    older: string;
    of: string;
    addAnother: string;
    addAnotherHint: string;
  };
  kvk: string;
  btw: string;
}

export const landing: Landing = {
  lang: 'en',
  path: '/',
  availableLabel: 'Available',
  availableWhen: 'July 2027',
  availableWhere: 'Amsterdam area, hybrid or remote',
  write: 'Write to me',
  title: 'Alejandro Vallecilla · Freelance AWS & Kubernetes Engineer, Amsterdam',
  headline: ['I build cloud native systems. I write and talk about it on ', 'memfida.com', ''],
  headlineHref: 'https://memfida.com',
  headlineNote: '← Take a look at the podcast and articles',
  metaDescription:
    'Freelance AWS and Kubernetes platform engineer (ZZP) in Amsterdam. 15+ years in cloud, DevOps, SRE and FinOps. Available for new contracts from July 2027.',
  intro: [
    "I'm Alejandro, a software engineer specialized in cloud and platform engineering. My journey started in 2010 as a Java developer, made my way to full-stack development, moved in 2016 to AWS and cloud native architectures: serverless, event-driven, and container platforms like Kubernetes.",
    "From January 2027, I work as an independent consultant (ZZP'er). My first engagement runs through the first half of 2027 as an AWS Cloud enablement engineer. Rather than a menu of services, here is what I have done, how I work and who I am beyond the professional facade.",
    "I've decided to make my personal website as truthful and transparent as possible, sharing both my professional journey and personal interests. My passion for reading and the cathartic effect of writing inspired the design and content of this site.",
  ],
  servicesHeading: 'What you can hire me for',
  servicesNote: 'contracts and project based engagements',
  // Every line traces to cv-builder docs/FACTS.md.
  services: [
    { name: 'AWS cloud engineering & architecture', text: 'Landing zones and multi-account AWS Organizations, networking with Transit Gateway, serverless and event-driven systems, and the infrastructure under data platforms.' },
    { name: 'Kubernetes platform engineering', text: 'EKS and GKE through the whole lifecycle: migrations, upgrades, Istio, Karpenter, Kyverno, External Secrets Operator and custom operators.' },
    { name: 'Platform engineering & developer enablement', text: 'Golden paths, Helm chart templates and CI/CD pipelines on GitHub Actions and GitLab CI that product teams build on, with GitOps through Flux.' },
    { name: 'Infrastructure as code', text: 'Terraform, AWS CDK in Python and CloudFormation, with the Python tested in pytest and moto.' },
    { name: 'Site reliability engineering (SRE)', text: 'On-call for mission-critical platforms, incident triage, root cause analyses and post-mortems, and observability on Datadog.' },
    { name: 'FinOps & cloud cost optimization', text: 'Savings Plans, reservations and capacity planning, network cost reduction, and cost attribution from AWS CUR.' },
    { name: 'Cloud security & governance', text: 'Service control policies, Control Tower, IAM Identity Center, temporary elevated access and compliance automation with auto-remediation.' },
    { name: 'Migrations & modernization', text: 'Self-managed Kubernetes to EKS, on-prem Oracle to Aurora, and a SOAP monolith to serverless microservices.' },
    { name: 'Agentic engineering', text: 'An agent-driven software factory for platform work, with Claude, Codex, Copilot and opencode.' },
  ],
  roles: [
    'Freelance AWS Cloud Engineer',
    'Kubernetes / Platform Engineer',
    'Cloud & Platform Architect',
    'DevOps Engineer',
    'Site Reliability Engineer',
    'FinOps on AWS',
  ],
  faqHeading: 'Hiring me, in short',
  appendix: {
    path: '/work-with-me/',
    navLabel: 'Work with me',
    eyebrow: 'Appendix A',
    heading: 'Working with me',
    title: 'Hire a freelance AWS & Kubernetes engineer in Amsterdam',
    description:
      'Freelance AWS, Kubernetes and platform engineering, SRE and FinOps from Amsterdam: what Alejandro Vallecilla can be hired for, availability from July 2027, and how to start.',
    intro: [
      "My story is on the front page. This is the practical part: what you can hire me for, when, and how we'd start.",
      "I am hands-on engineer in principle. I enjoy the whole lifecycle of building and maintaining cloud and platform infrastructure: from design and implementation to operating, monitoring and optimizing costs.",
    ],
    link: 'Working with me →',
    note: 'the practical bits are in the appendix →',
    backToStory: '← Back to the story',
  },
  faq: [
    { q: 'When are you available?', a: 'For new work from July 2027. Until then I am on an assignment as AWS Cloud Engineer at ANWB.' },
    { q: 'Where do you work?', a: 'From Amsterdam: hybrid anywhere in the Netherlands, or remote. I work in English or Spanish.' },
    { q: 'How do you work with clients?', a: "As an independent consultant (ZZP'er) registered with the Dutch Chamber of Commerce (KvK), on freelance contracts and on projects." },
    { q: 'Which roles fit?', a: 'AWS cloud engineer, Kubernetes or platform engineer, cloud or platform architect, DevOps engineer, site reliability engineer (SRE), and FinOps work on AWS.' },
    { q: 'How do I reach you?', a: 'By email at avallecilla@nazayuwe.com or on LinkedIn. Tell me what you are building and when you need someone.' },
  ],
  chaptersHeading: 'My working journey',
  chaptersNote: "open one, there's more inside",
  chapters: [
    {
      id: 'schuberg-philis',
      company: 'Schuberg Philis B.V',
      where: 'Amsterdam, Netherlands',
      when: 'Nov 2021 → Dec 2026',
      role: 'Tech lead - AWS and Platform engineering',
      title: 'Keeping an online shop running on Black Fridays',
      summary:
        'As tech lead of seven engineers I ran the EKS clusters behind the e-commerce platform of a major Dutch supermarket chain, and kept 50–60 AWS accounts about 30% cheaper.',
      cover: 'Mission critical platforms',
      lines: [
        { section: 'The platform', text: 'For over 5 years I maintained mission-critical AWS environments and Kubernetes platforms 24/7. ', note: 'Tech lead of 7 engineers team' },
        { text: 'I ran the EKS clusters behind the whole e-commerce platform of a major Dutch supermarket chain, with high request volumes and on-call duty through Christmas and Black Friday.', note: 'yes, also on Christmas' },
        { text: 'I migrated about 200 production services from self-managed KOPS clusters to EKS with Istio cluster mesh, then upgraded 5 clusters from v1.21 to v1.35.', note: '200 services, [how long?]' },
        { text: 'Inside the clusters: Karpenter on Fargate for autoscaling, Kyverno to enforce the platform standards, and External Secrets Operator to sync secrets between AWS and Kubernetes. I wrote the Helm chart templates, the Kyverno policies and the Karpenter configuration myself.' },
        { text: 'I built a custom Kubernetes operator with the Operator Framework and its own CRDs. It manages the lifecycle of per-team namespaces, with secrets and IAM roles preconfigured.', note: 'still running in prod ✓' },
        { text: 'I took part in the migration from ingress-nginx to Envoy Gateway, and worked hands-on with the AWS Load Balancer Controller, ALB, NLB and Istio ingress gateways. On the Linux side: AMI builds with EC2 Image Builder, EC2 fleets and node troubleshooting.' },
        { text: 'A serverless secrets syncer in Python: when a secret is created or updated in AWS Secrets Manager, an event starts a Step Functions workflow that handles the secret’s lifecycle and syncs it into Kubernetes.', note: 'tested with pytest + moto' },
        { section: 'Delivery', text: 'Around ten product teams deployed with the Helm chart templates and GitHub Actions pipelines from my team. Setting up a new service went from days to hours. GitOps with Flux ran the core platform operators, and many repositories lived on GitLab CI.', note: 'days → hours' },
        { section: 'Cost', text: 'FinOps for 50–60 AWS accounts, about $2M a year: Savings Plans for EC2, Lambda and ECS, reservations for RDS and ElastiCache, and capacity planning. About 30% saved every year.', note: 'the boring savings are the best ones' },
        { text: 'Network cost: regional NAT gateways, VPC endpoints for S3, SQS, SNS, DynamoDB and API Gateway, DNS resolvers that keep on-prem and other-cloud traffic off the internet, and same-AZ placement for non-critical Kubernetes apps. An estimated $5K a month, about $60K a year.' },
        { section: 'Data', text: 'For a data platform in a medallion architecture (Glue streaming jobs, Step Functions, Lambda, Lake Formation, Athena, QuickSight) I built all the infrastructure and the Python ingestion. A data engineer designed the lake and wrote the Glue jobs and the queries.', note: 'credit where it’s due' },
        { section: 'Reliability', text: 'On call, I triaged production incidents. I led many RCA meetings and wrote the post-mortems, coordinating the analysis and assigning action items, with incident.io, Opsgenie and Rootly.' },
        { text: 'Observability on Datadog for logs, metrics, traces and APM: agents in the clusters, CloudWatch Logs forwarded through Kinesis Data Firehose, and every dashboard and monitor managed in Terraform.', note: 'monitors as code' },
        { section: 'Security and governance', text: 'Cloud security risk assessments; organization-wide SCPs for tagging, blocked regions and no console passwords; IAM Identity Center with OIDC and Control Tower for new accounts; temporary elevated access limited to resources a developer owns; permission boundaries for CI/CD roles. Security Hub, GuardDuty, KMS and AWS Private CA.' },
        { section: 'Sharing', text: 'I ran workshops to show new platform tooling, like a golden path that bootstraps new AWS accounts and repositories preloaded with our own Terraform modules. I wrote the Confluence docs and README runbooks, and joined customer sessions, executive conversations and pre-sales work.' },
        { text: 'Lately I work agent-first: I am building an agent-driven software factory for my platform work, across Terraform, Python Lambdas, Step Functions, Bash, AMI builds, GitHub Actions, GitLab CI, Helm and Flux.', note: 'too early for numbers' },
      ],
    },
    {
      id: 'gke-freelance',
      company: 'Freelance',
      where: 'Remote',
      when: 'Oct → Dec 2022',
      role: 'Kubernetes Engineer',
      title: 'Hardening a K8s cluster for coffee subscriptions',
      summary:
        'A short freelance contract for a US e-commerce company that sells coffee subscriptions: I hardened their GKE cluster on Google Cloud and put all of it in Terraform.',
      cover: 'Google Cloud, for a change',
      lines: [
        { text: 'A US e-commerce company selling coffee subscriptions needed its Kubernetes cluster on Google Cloud made solid. I hardened their GKE cluster.' },
        { text: 'I codified the cluster, its provisioning and the in-cluster operators in Terraform, and upgraded it to Kubernetes 1.26.', note: 'all of it in Terraform' },
      ],
    },
    {
      id: 'albelli',
      company: 'albelli',
      where: 'Amsterdam, Netherlands',
      when: 'Feb 2019 → Nov 2021',
      role: 'Cloud Engineer, central platform team',
      title: 'Six-week internships inside dev teams',
      summary:
        'In the cloud enablement team we governed, monitored and secured 70 AWS accounts. I embedded with four development teams to learn their pains, then built solutions every team could reuse.',
      cover: 'Cloud enablement for dev teams',
      lines: [
        { section: 'Enablement', text: 'In 2019 I joined albelli in Amsterdam, in the cloud enablement team that offered core services to 8 development teams across an AWS Organization of 70 accounts.', note: 'first job in Amsterdam' },
        { text: 'To understand their pain, I did six-week internships inside each of 4 development teams. After each one I went back to the enablement team, built the solution and made it reusable for the other teams.', note: '4 teams × 6 weeks' },
        { text: 'I led the CI/CD Pillar of 6 people: standards across teams, and CI/CD metrics for leadership.' },
        { section: 'Logging', text: 'I designed and built the in-house logging platform that replaced Sumo Logic at half the monthly bill: 60 AWS accounts, about 100 GB a day.', note: '−50% on the bill' },
        { text: 'Logstash and Fluentd collect and format, Kinesis Data Firehose carries, Amazon Elasticsearch Service stores, Grafana shows and alerts. Logs came from Lambda, ECS tasks, on-prem applications, CloudWatch, AWS WAF and VPC Flow Logs, kept 30 days hot, 90 warm and 5 years cold.' },
        { section: 'Governance', text: 'A fully serverless compliance platform for 50+ AWS accounts (AWS Config, Lambda, Python, Bash, SQS, SNS), deployed with AWS CDK in Python. It remediates non-compliant resources, enforces mandatory tags and cleans up orphaned and unused resources.' },
        { text: 'Networking moved from a VPC per account to shared VPCs per environment (sandbox, acceptance, production), with on-prem connectivity centralized through Transit Gateway and VPN. Each team got its dev, test, acc and prod accounts with the network already in place.' },
        { section: 'Cost and self-service', text: 'Cost visibility per application: cost allocation tags and AWS CUR files in S3 as Parquet, Lambdas to normalize and attribute them, Looker Studio to show them, and billing alerts per application. Then I coached teams on refactoring for cost.' },
        { text: 'A Python Slack bot let teams bootstrap GitHub repositories and provision AWS resources: Slack → API Gateway → Lambda → Step Functions. I also moved containerized apps onto ECS and EKS.', note: 'self-service, from Slack' },
      ],
    },
    {
      id: 'viamericas',
      company: 'Viamericas Corporation',
      where: 'Medellín, Colombia',
      when: 'Sep 2016 → Feb 2017',
      role: 'Software Architect, freelance',
      title: 'From a SOAP monolith to serverless',
      summary:
        'Alongside PSL, as a freelance architect for a US company in the financial industry, I designed the move from a monolithic SOAP API to serverless microservices on AWS.',
      cover: 'Software and Cloud architecting',
      lines: [
        { text: 'I designed the target architecture: a monolithic SOAP API broken into domain-driven REST microservices on serverless AWS.' },
        { text: 'I built a greenfield AWS landing zone in Terraform: multi-account, VPC networking, Route 53, IAM, and baselines for logging and security.' },
        { text: 'Standard integration contracts for third parties halved the time it took to integrate a new one.', note: 'integrations −50%' },
      ],
    },
    {
      id: 'psl',
      company: 'PSL Corp (now Perficient)',
      where: 'Medellín, Colombia',
      when: 'Aug 2013 → Jan 2019',
      role: 'Software Engineer → DevOps Engineer',
      title: 'My technical academy',
      summary:
        'Almost six years on large systems, growing from software engineer to DevOps tech lead for HERE Technologies.',
      cover: 'Engineering growth and DevOps practices',
      lines: [
        { section: 'HERE Technologies · DevOps Engineer · 2014–2019', text: 'PSL was my technical academy. For almost six years I worked with other engineers on large systems.', note: '[who taught you most?]' },
        { text: 'I was the DevOps tech lead for a team of 4, embedded with the development teams of HERE Technologies.' },
        { text: 'Continuous delivery pipelines for 15 applications: manual releases became one-click deployments.', note: '15 apps' },
        { text: 'Moving to ECS Fargate cut infrastructure cost by 25% across all the AWS accounts, and made deployments 70% faster.', note: '−25% cost, 70% faster' },
        { text: 'I migrated a self-managed, on-prem Oracle database of 250 million records to Amazon Aurora with AWS DMS, from the migration strategy to the SQL.', note: '250 million rows' },
        { text: 'Terraform, CloudFormation, Python, Bash, Groovy, Chef and Jenkins; Splunk, ELK, Grafana and CloudWatch; Nexus to Artifactory; SLAs for configuration tests.' },
        { section: 'Xtiva Systems · Software Engineer · 2013–2014', text: 'A Java and Spring SaaS that provisioned AWS infrastructure on demand, on Apache Mesos, Marathon, Docker and HAProxy with service discovery.' },
        { text: 'A continuous delivery tool in Java, with Jenkins pipelines for deployments, database backups and anonymizing production data.' },
        { section: 'On the side · 2014', text: 'With one other engineer I built our own construction-management product, funded by a construction company: a Grails REST API with AngularJS for budgets, purchasing, deliveries, quotes and time and cost tracking.', note: 'my full-stack years' },
      ],
    },
    {
      id: 'sura',
      company: 'SURA',
      where: 'Medellín, Colombia',
      when: 'Aug 2010 → May 2013',
      role: 'Software Engineer',
      title: 'Java, Oracle and a first small team',
      summary:
        'A Java developer at an insurance company. I redesigned a medical-evaluation application and managed a small outsourced team.',
      cover: 'How to handle stress with composure',
      lines: [
        { text: 'My career started in 2010 at SURA, an insurance company in Medellín, first as an intern and then on a permanent contract, as a Java developer on Oracle and PL/SQL.', note: 'where it all started' },
        { text: 'Java, JSP, HTML, Oracle 11g PL/SQL, web services and Maven. I redesigned a medical-evaluation application, gathering the requirements with its end users.' },
        { text: 'I managed a 3-person outsourced team and resolved more than 40 bugs.' },
      ],
    },
  ],
  workHeading: 'How I work',
  work: [
    { text: 'Contracts first, and projects as well. I am hands-on: I write the Terraform, the Helm charts and the Python myself.' },
    { text: 'I work agent-first: I use Claude, Codex, Copilot and opencode, and I am building an agent-driven software factory for my platform work. It speeds up delivery; I check what it produces.', note: 'I still read every diff' },
    { text: 'I work in English or Spanish, with Scrum or Kanban teams.' },
  ],
  toolingHeading: 'Tools I work with',
  toolingIntro: 'Throughout my career, I have used a variety of tools and technologies to build and manage cloud-native applications.',
  toolingNote: 'pick a constellation',
  toolingCenter: 'platform',
  // Every tool here is confirmed in cv-builder (docs/FACTS.md and the CV skills rows).
  tooling: [
    { id: 'aws', label: 'AWS', items: 'EKS, ECS Fargate, Lambda, API Gateway, Step Functions, DynamoDB, SQS / SNS, Kinesis, Aurora / RDS, EFS / EBS, CloudFront, EC2 Image Builder, Transit Gateway, Route 53' },
    { id: 'kubernetes', label: 'Kubernetes', items: 'GKE, Istio, Cilium, Karpenter, Kyverno, External Secrets Operator, Helm, Envoy Gateway, AWS Load Balancer Controller, Operator Framework, Docker' },
    { id: 'cicd', label: 'GitOps & CI/CD', items: 'Flux, GitHub Actions, GitLab CI, Jenkins, CodePipeline / CodeBuild / CodeDeploy, Nexus, Artifactory' },
    { id: 'agentic', label: 'Agentic', items: 'Agent-driven software factory, Claude, Codex, Copilot, opencode' },
    { id: 'languages', label: 'Languages', items: 'Python (pytest, moto), Go, Java, Groovy, Bash, SQL' },
    { id: 'data', label: 'Data', items: 'Glue, Lake Formation, Athena, QuickSight, Kinesis Data Firehose, AWS DMS, Oracle PL/SQL, PostgreSQL, MSSQL' },
    { id: 'observability', label: 'Observability', items: 'Datadog, Grafana, Elasticsearch / ELK, Logstash / Fluentd, Splunk, CloudWatch, incident.io, Opsgenie, Rootly' },
    { id: 'security', label: 'Security', items: 'IAM Identity Center, Organizations & SCPs, Control Tower, AWS Config, Security Hub, GuardDuty, KMS, AWS Private CA' },
    { id: 'iac', label: 'Infra as code', items: 'Terraform, AWS CDK (Python), CloudFormation, Chef' },
  ],
  toolLinks: [
    { from: 'aws', to: 'kubernetes', via: 'EKS' },
    { from: 'kubernetes', to: 'cicd', via: 'Helm + Flux' },
    { from: 'agentic', to: 'languages', via: 'software factory' },
    { from: 'languages', to: 'data', via: 'Python ingestion' },
    { from: 'iac', to: 'aws', via: 'Terraform, CDK' },
    { from: 'languages', to: 'iac', via: 'CDK in Python' },
    { from: 'observability', to: 'kubernetes', via: 'Datadog agents' },
    { from: 'security', to: 'aws', via: 'SCPs, Control Tower' },
  ],
  offHeading: 'Off the clock',
  offIntro: 'To keep sanity, I try to balance work with personal pursuits',
  offNote: '',
  off: [
    { label: 'Reading', stat: '~20 books a year', text: 'My morning ritual consists of a cup of coffee and an hour of reading before starting the day: mostly literature and fiction, some essays.', note: 'now reading: Soldados de Salamina - Javier Cercas' },
    { label: 'Tennis', stat: 'Amateur level competition', text: 'I play as many tournaments as I can each summer, to test my winter training.', note: 'KNLTB rating: 5.4' },
    { label: 'Writing', stat: '', text: "I write short fiction in Spanish in this blog, and about technology on memfida.com", note: '→ read them in Ficción', href: '/ficcion/' },
    { label: 'Travel', stat: '32 countries / 385 cities', text: 'From Medellín to Amsterdam, and counting the places in between.', note: 'favourite so far: Iceland' },
    { label: 'Geek stuff', stat: 'AI Agents, Cloud', text: 'Experimenting with AI agents and building ideas.', note: 'last one: local-first apps', href: 'https://github.com/avallecillac/especulati' },
  ],
  contactHeading: ["Tell me what you're ", 'building.'],
  contactText: 'I reply by email or LinkedIn, in English or Spanish.',
  contactNote: 'I reply, promise.',
  reader: {
    chapter: 'Chapter',
    read: 'Read the chapter',
    close: 'Close chapter',
    newer: 'Newer',
    older: 'Older',
    of: 'of',
    addAnother: '+ another true thing',
    addAnotherHint: 'a number, a sentence, a margin note',
  },
  kvk: 'KvK',
  btw: 'btw-id',
};
