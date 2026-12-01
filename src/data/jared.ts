// 100% real profile, career history, credentials, and GitHub stats for Jared Gross.
// Edit this file to update bio, roles, metrics, or links.

export const profile = {
  name: 'Jared Gross',
  firstName: 'Jared',
  lastName: 'Gross',
  handle: 'jaredgrxss',
  siteName: 'workbench',
  location: 'Austin, TX',
  coords: '30.2672° N, 97.7431° W',
  email: 'jaredgrossthe@gmail.com',
  title: 'Jared Gross — Backend & Infrastructure Engineer',
  description:
    'Jared Gross is a backend and infrastructure engineer in Austin, TX. Software Engineer at AppFolio, formerly Realtor.com. Builder of Mockfish, Atom, and Orion. CKA & AWS certified.',
  url: 'https://jaredgrxss.com',
  links: {
    github: 'https://github.com/jaredgrxss',
    linkedin: 'https://linkedin.com/in/jaredgrxss',
    substack: 'https://jaredblogs.substack.com/',
    email: 'mailto:jaredgrossthe@gmail.com',
  },

  heroPrompts: [
    { cmd: 'jared.role', out: '"Backend & Infrastructure Engineer"' },
    { cmd: 'jared.work', out: '"Software Engineer @ AppFolio"' },
    { cmd: 'mockfish.prune(depth=10)', out: '"13.1M -> 1.0M nodes (-92%)"' },
    { cmd: 'atom.stack', out: '["Python 3.12", "Alpaca", "uv", "VPS"]' },
    { cmd: 'jared.certs', out: '["CKA", "AWS SAA", "AWS DVA"]' },
  ],

  traceFrames: [
    {
      file: '~/olemiss/cs/degree.py',
      line: 2023,
      fn: 'graduate',
      code: 'degree = BS("Computer Science", campus="Oxford, MS")',
      carets: '         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^',
      note: '# University of Mississippi',
    },
    {
      file: '~/realtor/billing/workflow.ts',
      line: 2023,
      fn: 'scale_platform',
      code: 'serve(aws_step_functions, p95_ms="<150", cloud_cost="-30%")',
      carets: '      ^^^^^^^^^^^^^^^^^^  ^^^^^^^^^^^^^  ^^^^^^^^^^^^^^^^',
      note: '# Realtor.com · SWE (2023–2025)',
    },
    {
      file: '~/mockfish/engine/search.go',
      line: 2024,
      fn: 'alpha_beta_lmr',
      code: 'nodes = prune(bitboards, depth=10)  # 13M -> 1M (-92%)',
      carets: '        ^^^^^^^^^^^^^^^^^^^^^^^^^^',
      note: '# UCI Chess Engine in Go',
    },
    {
      file: '~/appfolio/payments/tokenex.rb',
      line: 2025,
      fn: 'vault_and_automate',
      code: 'vault(pci_tx=250_000) | enqueue(SolidQueue, SQS) | etl(Airflow)',
      carets: '^^^^^^^^^^^^^^^^^^^^^   ^^^^^^^^^^^^^^^^^^^^^^^^   ^^^^^^^^^^^^',
      note: '# AppFolio · Software Engineer (2025–Present)',
    },
    {
      file: '~/atom/src/atom/cli.py',
      line: 2026,
      fn: 'run_workbench',
      code: 'trade(alpaca_paper=True) & ship(contribs_ytd=2356)',
      carets: '^^^^^^^^^^^^^^^^^^^^^^^^   ^^^^^^^^^^^^^^^^^^^^^^^',
      note: '# Python Trading + 2,356 contribs in 2026',
    },
  ],

  bio: [
    'I am a backend and infrastructure engineer based in Austin, TX. Most days I work on payments, compliance automation, background-job pipelines, and data infrastructure at AppFolio — previously building serverless AWS billing platforms and high-throughput listing microservices at Realtor.com.',
    'Off the clock I build systems from first principles to understand how they actually work: a bitboard UCI chess engine in Go (Mockfish), a BitTorrent wire-protocol client in TypeScript (Torrential), a Ruby dependency analyzer (Orion), and a Python algorithmic trading platform (Atom) running on my own Linux VPS.',
    'I also write on Substack about engineering craft, solo SaaS experiments, Neovim, and attention — and spend the rest of my time lifting, playing systems-heavy games, and getting outdoors.',
  ],

  quickFacts: [
    { label: 'Based in', value: 'Austin, TX' },
    { label: 'Current role', value: 'Software Engineer · AppFolio' },
    { label: 'Education', value: 'B.S. CS · Ole Miss' },
    { label: 'Editor & OS', value: 'Neovim · Linux / macOS' },
  ],

  kpis: [
    { value: '3,059', label: 'GitHub contributions (2,542 past yr)' },
    { value: '250K', label: 'First-week PCI transactions vaulted' },
    { value: '<150ms', label: 'Listing service p95 (millions req/day)' },
    { value: '3×', label: 'Kubernetes & AWS certifications' },
  ],

  rolesSummary: [
    { title: 'Software Engineer · AppFolio', period: '2025 to now' },
    { title: 'Software Engineer · Realtor.com', period: '2023 to 2025' },
    { title: 'Certified Kubernetes Administrator (CKA)', period: 'CNCF' },
    { title: 'AWS Solutions Architect & Developer', period: 'Associate' },
    { title: 'B.S. Computer Science · Ole Miss', period: 'Oxford, MS' },
  ],

  // Exact GitHub contribution counts from github.com/jaredgrxss (3,059 total; 2,542 rolling 12-month)
  githubByYear: [
    { year: '23', fullYear: '2023', total: 12, squares: 1, inProgress: false },
    { year: '24', fullYear: '2024', total: 57, squares: 1, inProgress: false },
    { year: '25', fullYear: '2025', total: 633, squares: 3, inProgress: false },
    { year: '26', fullYear: '2026', total: 2356, squares: 12, inProgress: true },
  ],

  experienceLedger: [
    {
      id: 'appfolio',
      tag: '2025—NOW',
      org: 'AppFolio',
      role: 'Software Engineer',
      headline:
        'TokenEx PCI vaulting (~250K tx wk 1) / SolidQueue + SQS chargeback pipeline / Python + Airflow Snowflake ETL / FactoryBot migration',
      badge: 'CURRENT',
      defaultOpen: true,
      items: [
        {
          title: 'TokenEx PCI vaulting across shared payments platform',
          detail:
            'Engineered a TokenEx cardholder vaulting integration processing ~250K payment transactions in its first week, isolating sensitive cardholder data to maintain PCI compliance.',
          tags: ['PCI', 'TokenEx', 'Payments', 'Ruby on Rails'],
        },
        {
          title: 'Asynchronous chargeback packet pipeline',
          detail:
            'Architected a Ruby on Rails background-job pipeline on SolidQueue and AWS SQS to automate chargeback packet generation — saving 100+ ops hours/month and cutting resolution time by 50%.',
          tags: ['SolidQueue', 'AWS SQS', 'Async Jobs'],
        },
        {
          title: 'Self-service KYC refresh & 4-year compliance automation',
          detail:
            'Authored technical RFCs and partnered with underwriting and onboarding teams to ship automated KYC workflows for thousands of customers, saving 50+ support hours/week.',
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
      tag: '2023—2025',
      org: 'Realtor.com',
      role: 'Software Engineer',
      headline:
        'AWS Step Functions serverless billing / Sub-150ms p95 listing microservice / -30% cloud cost re-architecture / Argo CD & CircleCI',
      badge: '',
      defaultOpen: false,
      items: [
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
    {
      id: 'stack',
      tag: 'TOOLKIT',
      org: 'Certifications & Infrastructure',
      role: 'CKA · AWS SAA · AWS DVA',
      headline:
        'TypeScript, Go, Python, Ruby, SQL / AWS, Kubernetes, Docker, Terraform, Argo CD / PostgreSQL, Snowflake, Airflow, Datadog, Splunk',
      badge: '3 CERTS',
      defaultOpen: false,
      items: [
        {
          title: 'Cloud & Kubernetes Certifications',
          detail:
            'Certified Kubernetes Administrator (CKA), AWS Certified Solutions Architect – Associate, and AWS Certified Developer – Associate.',
          tags: ['CKA', 'AWS SAA', 'AWS DVA'],
        },
        {
          title: 'Languages & Runtimes',
          detail:
            'TypeScript, Python (3.12 / uv / asyncio), Go, Ruby (Rails / SolidQueue), SQL, and Lua (custom Neovim setup).',
          tags: ['Python', 'Go', 'TypeScript', 'Ruby', 'SQL'],
        },
        {
          title: 'Data, Queues & Observability',
          detail:
            'PostgreSQL, DynamoDB, Snowflake, Apache Airflow, AWS SQS/SNS, Step Functions, Docker, Kubernetes, Argo CD, Datadog, and Splunk.',
          tags: ['PostgreSQL', 'Kubernetes', 'Airflow', 'Datadog'],
        },
      ],
    },
  ],

  otherBuilds: [
    {
      name: 'Atlas',
      lang: 'TypeScript · Next.js 16 · Drizzle · Postgres',
      visibility: 'Private',
      summary:
        'AI voice answering and intake automation for small businesses — handles common phone questions, logs requests, and escalates with context.',
      url: '',
    },
    {
      name: 'Metrics',
      lang: 'TypeScript · Next.js · React',
      visibility: 'Public',
      summary:
        'Personal finance longevity platform uniting accounts, categorized transactions, budgets, and long-horizon spending analytics.',
      url: 'https://github.com/jaredgrxss/metrics',
    },
    {
      name: 'Amplify',
      lang: 'TypeScript · discord.js · Spotify · OpenAI',
      visibility: 'Public',
      summary:
        'Music discovery and voice-playback Discord bot combining YouTube streaming, Spotify OAuth library saves, and vibe-driven playlist generation.',
      url: 'https://github.com/jaredgrxss/amplify',
    },
    {
      name: 'Neovim & Codeforces',
      lang: 'Lua · Algorithms · Linux VPS',
      visibility: 'Private',
      summary:
        'Personal Neovim development environment and competitive programming templates maintained alongside self-hosted VPS workloads.',
      url: '',
    },
  ],

  offTheClock: [
    {
      key: 'Interests',
      value: 'Distributed systems, applied math, scalability, systematic trading, and hard problems',
    },
    {
      key: 'Hobbies',
      value: 'Strength training & lifting, systems-heavy and competitive gaming, getting outdoors',
    },
    {
      key: 'Currently tinkering with',
      value: 'Python equity strategies on Alpaca (Atom), VPS infra, and long-form essays',
    },
  ],
} as const;
