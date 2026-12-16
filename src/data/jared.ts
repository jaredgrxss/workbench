// Verified profile, career history, projects, and metrics for Jared Gross.
// GitHub contribution counts were pulled from the GraphQL contribution calendar on Dec 15, 2026.
// Repo stats (commits, PRs) come from the GitHub REST API for @jaredgrxss.

export const profile = {
  name: 'Jared Gross',
  location: 'Austin, TX',
  email: 'jaredgrossthe@gmail.com',
  title: 'Jared Gross — Software Engineer',
  description:
    'Jared Gross is a software engineer in Austin, TX — building payments and data infrastructure at AppFolio and products like Atlas, Metrics, Mockfish, and Orion. CKA and AWS certified.',
  url: 'https://jaredgrxss.com',
  links: {
    github: 'https://github.com/jaredgrxss',
    linkedin: 'https://linkedin.com/in/jaredgrxss',
    substack: 'https://jaredblogs.substack.com/',
    email: 'mailto:jaredgrossthe@gmail.com',
  },
} as const;

// Product chapters / scale metrics. Numbers match the verified experience data below.
export const scaleMetrics = [
  {
    value: 250,
    prefix: '~',
    suffix: 'K',
    label: 'payment transactions vaulted',
    detail:
      'Engineered TokenEx cardholder vaulting across a shared payments platform in its first week — isolating sensitive card data for PCI compliance.',
    tags: ['PCI', 'TokenEx', 'Payments'],
  },
  {
    value: 100,
    prefix: '',
    suffix: '+',
    label: 'ops hours saved per month',
    detail:
      'Architected an asynchronous Rails chargeback-packet pipeline on SolidQueue + AWS SQS, cutting resolution time in half.',
    tags: ['SolidQueue', 'AWS SQS', 'Rails'],
  },
  {
    value: 50,
    prefix: '',
    suffix: '+',
    label: 'support hours saved per week',
    detail:
      'Shipped self-service KYC refresh workflows with underwriting and onboarding — writing the RFCs and partnering across teams.',
    tags: ['KYC', 'RFCs', 'React'],
  },
  {
    value: 150,
    prefix: '<',
    suffix: 'ms',
    label: 'p95 listing latency',
    detail:
      'Optimized a Node.js + TypeScript property-listing microservice serving millions of daily requests through targeted caching and query indexing.',
    tags: ['Node.js', 'TypeScript', 'Caching'],
  },
  {
    value: 30,
    prefix: '',
    suffix: '%',
    label: 'cloud spend reduced',
    detail:
      'Re-architected workloads onto AWS Lambda, API Gateway, and pay-per-request DynamoDB — and led a legacy .NET to Node/TypeScript migration that accelerated releases 60%.',
    tags: ['Lambda', 'DynamoDB', 'Migration'],
  },
  {
    value: 90,
    prefix: '',
    suffix: '%',
    label: 'faster deployments',
    detail:
      'Built automated CircleCI + Argo CD GitOps pipelines holding 99.99% release reliability while expanding Splunk observability.',
    tags: ['Argo CD', 'CircleCI', 'GitOps'],
  },
] as const;

export const experience = [
  {
    id: 'appfolio',
    period: '2025 — Present',
    org: 'AppFolio',
    role: 'Software Engineer',
    current: true,
    summary:
      'Payments infrastructure, compliance automation, and financial data pipelines on a shared platform serving property managers.',
    bullets: [
      'Engineered TokenEx cardholder vaulting across a shared payments platform — ~250K transactions in week one, keeping cardholder data isolated for PCI compliance.',
      'Architected an async chargeback-packet pipeline on SolidQueue + AWS SQS, saving 100+ ops hours per month and cutting resolution time 50%.',
      'Shipped self-service KYC refresh workflows for thousands of customers, saving 50+ support hours per week; authored RFCs and formally mentored junior engineers.',
      'Optimized Python + Apache Airflow pipelines ingesting millions of financial records into Snowflake; led a test-suite migration to FactoryBot cutting CI runtime ~15–20%.',
    ],
    tags: ['Ruby on Rails', 'React', 'PostgreSQL', 'AWS SQS', 'Airflow', 'Snowflake', 'TokenEx'],
  },
  {
    id: 'realtor',
    period: '2023 — 2025',
    org: 'Realtor.com',
    role: 'Software Engineer',
    current: false,
    summary:
      'Serverless billing, high-throughput listing infrastructure, cloud cost engineering, and GitOps delivery.',
    bullets: [
      'Architected an event-driven AWS billing platform with Step Functions, Lambda, SNS, and SQS — thousands of transactions per minute with near-linear scalability.',
      'Drove a Node.js + TypeScript listing microservice to sub-150ms p95 across millions of daily requests through caching and database indexing.',
      'Re-architected workloads onto Lambda, API Gateway, and DynamoDB for 30% lower cloud spend; led a .NET → Node/TypeScript migration that accelerated releases 60%.',
      'Built CircleCI + Argo CD deployment pipelines cutting deploy time 90% at 99.99% release reliability, and expanded Splunk telemetry across services.',
    ],
    tags: ['TypeScript', 'Node.js', 'AWS Lambda', 'Step Functions', 'DynamoDB', 'Argo CD', 'Splunk'],
  },
] as const;

export const certifications = [
  { short: 'CKA', name: 'Certified Kubernetes Administrator', issuer: 'CNCF' },
  { short: 'AWS SAA', name: 'Solutions Architect — Associate', issuer: 'Amazon Web Services' },
  { short: 'AWS DVA', name: 'Developer — Associate', issuer: 'Amazon Web Services' },
] as const;

export const toolkit = [
  { label: 'Languages', items: 'TypeScript, Python, Go, Ruby, SQL, Lua' },
  { label: 'Infra & cloud', items: 'AWS, Kubernetes, Docker, Terraform, Argo CD' },
  { label: 'Data & queues', items: 'PostgreSQL, MongoDB, Snowflake, DynamoDB, Airflow, SQS/SNS' },
  { label: 'Product & web', items: 'Next.js, React, Node.js, Tailwind, Plaid, OpenAI' },
  { label: 'Observability', items: 'Datadog, Splunk, Prometheus' },
] as const;

export const education = {
  school: 'University of Mississippi',
  degree: 'B.S. Computer Science',
  year: '2023',
  location: 'Oxford, MS',
} as const;

// Product builds beyond the two flagship case studies.
export const moreBuilds = [
  {
    name: 'Amplify',
    year: '2025',
    language: 'TypeScript',
    visibility: 'Public',
    meta: 'Built in 7 days',
    stack: 'TypeScript · discord.js · Spotify OAuth · OpenAI',
    summary:
      'A music-discovery Discord bot with voice playback, queue controls, Spotify library saves, and vibe-prompted playlists — shipped in one week.',
    url: 'https://github.com/jaredgrxss/amplify',
  },
  {
    name: 'Marq',
    year: '2023',
    language: 'JavaScript',
    visibility: 'Public',
    meta: 'Senior project',
    stack: 'Node.js · Express · MongoDB · Stripe',
    summary:
      'A full-stack online marketplace with listings, carts, profiles, authentication, and Stripe checkout — built end to end.',
    url: 'https://github.com/jaredgrxss/marq',
  },
  {
    name: 'Plutus',
    year: '2025—26',
    language: 'Vue',
    visibility: 'Private',
    meta: 'Product experiments',
    stack: 'Nuxt 4 · Pinia · MongoDB · Vitest',
    summary:
      'Personal-finance product experiments: marketing site, authenticated dashboard, spending analytics, and Google OAuth.',
    url: '',
  },
] as const;
