// Verified profile, career history, projects, and metrics for Jared Gross.
// GitHub counts come from the GraphQL contribution calendar (Dec 14, 2026).

export const profile = {
  name: 'Jared Gross',
  location: 'Austin, TX',
  coords: '30.2672° N, 97.7431° W',
  email: 'jaredgrossthe@gmail.com',
  title: 'Jared Gross — Software Engineer',
  description:
    'Jared Gross is a backend and infrastructure engineer in Austin, TX. Software Engineer at AppFolio, formerly Realtor.com. Builder of Mockfish, Atom, Torrential, and Orion. CKA & AWS certified.',
  url: 'https://jaredgrxss.com',
  links: {
    github: 'https://github.com/jaredgrxss',
    linkedin: 'https://linkedin.com/in/jaredgrxss',
    substack: 'https://jaredblogs.substack.com/',
    email: 'mailto:jaredgrossthe@gmail.com',
  },

  bio: [
    'I am a backend and infrastructure engineer based in Austin, TX. Most days I work on payments, compliance automation, background-job pipelines, and financial data infrastructure at AppFolio — previously building serverless AWS billing platforms and high-throughput listing services at Realtor.com.',
    'Off the clock I build systems from first principles to understand how they actually work: a bitboard chess engine in Go (Mockfish), a Python algorithmic trading platform running on my own Linux VPS (Atom), a BitTorrent wire-protocol client in TypeScript (Torrential), and a Ruby dependency analyzer (Orion).',
    'I also write about engineering craft, scalability, and building software alone on Substack — and spend the rest of my time lifting, playing systems-heavy games, and getting outdoors.',
  ],

  stats: [
    {
      value: 1698,
      format: 'locale',
      prefix: '',
      suffix: '',
      label: 'GitHub contributions',
      sub: 'since 2023 · 1,372 in 2026',
    },
    {
      value: 250,
      format: 'plain',
      prefix: '',
      suffix: 'K',
      label: 'Payments vaulted',
      sub: 'TokenEx PCI · first week',
    },
    {
      value: 150,
      format: 'plain',
      prefix: '<',
      suffix: 'ms',
      label: 'Listing p95 latency',
      sub: 'millions of requests / day',
    },
    {
      value: 30,
      format: 'plain',
      prefix: '−',
      suffix: '%',
      label: 'Cloud spend reduced',
      sub: 'Realtor.com re-architecture',
    },
  ],

  marquee: [
    'Payments infrastructure',
    'Distributed systems',
    'Algorithmic trading',
    'Chess engines',
    'PCI compliance',
    'AWS',
    'Kubernetes',
    'Python',
    'Go',
    'Ruby',
    'TypeScript',
  ],

  // Four stations of the live hero schematic.
  stack: [
    {
      id: 'api',
      name: 'API',
      metric: '<150ms p95',
      detail:
        'Property-listing microservice in Node.js + TypeScript serving millions of daily requests at Realtor.com — sub-150ms p95 through caching and query indexing.',
    },
    {
      id: 'queue',
      name: 'QUEUE',
      metric: '100+ hrs/mo',
      detail:
        'Asynchronous chargeback-packet pipeline on SolidQueue + AWS SQS at AppFolio — 100+ ops hours saved per month and half the resolution time.',
    },
    {
      id: 'worker',
      name: 'WORKER',
      metric: 'M+ records',
      detail:
        'Python + Apache Airflow pipelines ingesting millions of financial records into Snowflake, tuned for reliability and downstream analytics.',
    },
    {
      id: 'store',
      name: 'STORE',
      metric: '250K tx',
      detail:
        'TokenEx cardholder vaulting across a shared payments platform — ~250K transactions in week one, keeping sensitive data isolated for PCI compliance.',
    },
  ],

  experience: [
    {
      id: 'appfolio',
      period: '2025 — Present',
      org: 'AppFolio',
      role: 'Software Engineer',
      current: true,
      summary:
        'Payments, compliance automation, and data infrastructure across a shared platform serving property managers.',
      bullets: [
        {
          title: 'TokenEx PCI vaulting across a shared payments platform',
          detail:
            'Engineered a TokenEx cardholder vaulting integration processing ~250K payment transactions in its first week, isolating sensitive cardholder data to maintain PCI compliance.',
          tags: ['PCI', 'TokenEx', 'Payments', 'Ruby on Rails'],
        },
        {
          title: 'Asynchronous chargeback packet pipeline',
          detail:
            'Architected a Rails background-job pipeline on SolidQueue and AWS SQS to automate chargeback packet generation — saving 100+ ops hours per month and cutting resolution time by 50%.',
          tags: ['SolidQueue', 'AWS SQS', 'Async jobs'],
        },
        {
          title: 'Self-service KYC refresh & compliance automation',
          detail:
            'Authored technical RFCs and partnered with underwriting and onboarding teams to ship automated KYC workflows for thousands of customers, saving 50+ support hours per week.',
          tags: ['RFCs', 'Rails', 'React', 'TypeScript', 'PostgreSQL'],
        },
        {
          title: 'Python & Apache Airflow financial ETL into Snowflake',
          detail:
            'Optimized Python and Airflow pipelines ingesting millions of financial records into Snowflake, improving downstream analytics reliability.',
          tags: ['Python', 'Apache Airflow', 'Snowflake'],
        },
        {
          title: 'Test-suite fixture migration & mentorship',
          detail:
            'Led migration off a custom Ruby fixture gem to FactoryBot — cutting CI runtime by ~15–20% and local PostgreSQL test queries by ~50% — while formally mentoring junior engineers.',
          tags: ['CI/CD', 'PostgreSQL', 'FactoryBot', 'Mentorship'],
        },
      ],
    },
    {
      id: 'realtor',
      period: '2023 — 2025',
      org: 'Realtor.com',
      role: 'Software Engineer',
      current: false,
      summary:
        'Serverless billing, high-throughput listing infrastructure, and cloud cost engineering.',
      bullets: [
        {
          title: 'Fault-tolerant AWS serverless billing platform',
          detail:
            'Architected an event-driven billing platform with Step Functions, Lambda, SNS, and SQS processing thousands of transactions per minute with near-linear scalability.',
          tags: ['Step Functions', 'Lambda', 'SNS', 'SQS'],
        },
        {
          title: 'Sub-150ms p95 property-listing microservice',
          detail:
            'Optimized a Node.js and TypeScript microservice serving millions of daily property-listing requests through targeted caching and database indexing.',
          tags: ['Node.js', 'TypeScript', 'Caching', 'Indexing'],
        },
        {
          title: '30% cloud infrastructure cost reduction',
          detail:
            'Re-architected workloads onto AWS Lambda, API Gateway, and pay-per-request DynamoDB, cutting cloud spend by 30%.',
          tags: ['AWS Lambda', 'API Gateway', 'DynamoDB'],
        },
        {
          title: 'Legacy .NET migration & Splunk observability',
          detail:
            'Led migration of a legacy .NET backend to Node.js, TypeScript, and AWS, accelerating release cadence by 60% and expanding Splunk telemetry.',
          tags: ['Migration', 'Node.js', 'Splunk'],
        },
        {
          title: 'CircleCI & Argo CD deployment pipelines',
          detail:
            'Built automated GitOps CI/CD pipelines cutting deployment time by 90% while maintaining 99.99% release reliability.',
          tags: ['Argo CD', 'CircleCI', 'Kubernetes', 'GitOps'],
        },
      ],
    },
  ],

  certifications: [
    { short: 'CKA', name: 'Certified Kubernetes Administrator', issuer: 'CNCF' },
    { short: 'AWS SAA', name: 'Solutions Architect — Associate', issuer: 'Amazon Web Services' },
    { short: 'AWS DVA', name: 'Developer — Associate', issuer: 'Amazon Web Services' },
  ],

  toolkit: [
    { label: 'Languages', items: 'TypeScript, Python, Go, Ruby, SQL, Lua' },
    { label: 'Infra & cloud', items: 'AWS, Kubernetes, Docker, Terraform, Argo CD' },
    { label: 'Data & queues', items: 'PostgreSQL, DynamoDB, Snowflake, Airflow, SQS/SNS' },
    { label: 'Observability', items: 'Datadog, Splunk, Prometheus' },
    { label: 'Editors & OS', items: 'Neovim, Linux, macOS' },
  ],

  education: {
    school: 'University of Mississippi',
    degree: 'B.S. Computer Science',
    year: '2023',
    location: 'Oxford, MS',
  },

  // Other builds shown in the workbench index (from GitHub repos, verified Dec 2026).
  otherBuilds: [
    {
      name: 'Atlas',
      year: '2026',
      language: 'TypeScript',
      visibility: 'Private',
      stack: 'Next.js 16 · React 19 · Drizzle · Postgres · Better Auth',
      summary:
        'AI phone answering and intake automation for small businesses — handles common questions, logs requests, and escalates with full context.',
      url: '',
    },
    {
      name: 'Aurora',
      year: '2026',
      language: 'Vue',
      visibility: 'Private',
      stack: 'Nuxt 4 · Vue 3 · TypeScript · Tailwind v4',
      summary:
        'Vendor onboarding and compliance platform — one-link document collection, automated COI verification, and expiration tracking.',
      url: '',
    },
    {
      name: 'Metrics',
      year: '2026',
      language: 'TypeScript',
      visibility: 'Public',
      stack: 'Next.js · React · TypeScript · Tailwind',
      summary:
        'Personal finance longevity platform uniting accounts, categorized transactions, budgets, and long-horizon spending analytics.',
      url: 'https://github.com/jaredgrxss/metrics',
    },
    {
      name: 'Plutus',
      year: '2025–26',
      language: 'Vue',
      visibility: 'Private',
      stack: 'Nuxt 4 · Pinia · MongoDB · Vitest',
      summary:
        'Personal-finance product experiments — marketing site, authenticated dashboard, spending analytics, and Google OAuth.',
      url: '',
    },
    {
      name: 'Oakline Capital',
      year: '2026',
      language: 'Vue',
      visibility: 'Private',
      stack: 'Nuxt 4 · Vue 3 · TypeScript',
      summary:
        'Design-forward venture capital site — investment thesis, portfolio, team, and responsive motion system.',
      url: '',
    },
    {
      name: 'Euler',
      year: '2026',
      language: 'Python',
      visibility: 'Private',
      stack: 'Python · uv · Alpaca · asyncio',
      summary:
        'A second algorithmic trading system exploring mean-reversion strategies with crisp boundaries between broker, engine, and stats.',
      url: '',
    },
    {
      name: 'Amplify',
      year: '2025',
      language: 'TypeScript',
      visibility: 'Public',
      stack: 'TypeScript · discord.js · Spotify · OpenAI',
      summary:
        'Music discovery and voice-playback Discord bot combining YouTube streaming, Spotify OAuth library saves, and vibe-driven playlists.',
      url: 'https://github.com/jaredgrxss/amplify',
    },
    {
      name: 'Marq',
      year: '2023',
      language: 'JavaScript',
      visibility: 'Public',
      stack: 'JavaScript · Node.js · EJS',
      summary:
        'An online marketplace for shoppers and buyers — listings, carts, and profiles built end to end.',
      url: 'https://github.com/jaredgrxss/marq',
    },
  ],
} as const;
