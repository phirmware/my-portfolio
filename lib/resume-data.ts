/**
 * Structured profile data for the site.
 * Single source of truth for the UI. The chatbot reads knowledge-base.md,
 * so keep the two in step when facts change.
 */
export interface CaseStudyT {
  id: string
  featured: boolean
  tag: string
  headline: string
  title: string
  summary: string
  metric: { value: string; label: string } | null
  status: string
  signals: string[]
  sections: { label: string; text: string }[]
  stack: string[]
  question: string
}

export const resumeData = {
  name: 'Chibuzor Ojukwu',
  title: 'Senior Backend Engineer',
  currentRole: 'Senior Backend Engineer at IAG Loyalty (Avios)',
  headline: 'I build event-driven systems where every event carries real value and has to take effect exactly once.',
  intro:
    "For the last four years I've worked on the systems that move Avios between IAG Loyalty and its partners, where the hard part is what happens when things go wrong: duplicate and out-of-order events, concurrent updates, and keeping the database and what partners see in agreement. Lately that includes LLM tooling for incident triage, with evals to check it's right.",
  contact: {
    email: 'chibuzor.ojukwu@gmail.com',
    location: 'UK',
    linkedin: 'https://www.linkedin.com/in/phirmware',
    github: 'https://github.com/phirmware',
    linkedinHandle: 'phirmware',
    githubHandle: 'phirmware',
  },

  // Approved public line (LinkedIn, 5 Dec 2026)
  approach: 'I find the problems worth fixing, write up the design and bring the team with me.',

  // Every number here comes from the CV or the confirmed wins log. Keep "around" where it says so.
  stats: [
    { value: '70M+', label: 'Avios members using the currency my systems move' },
    { value: '82% fewer', label: 'genuine members wrongly rejected by ID name checks' },
    { value: '~4 → ~1 mo', label: 'to onboard a new partner' },
    { value: '~15 → <5 min', label: 'to investigate an incident, with an LLM triage agent' },
  ],

  principles: [
    {
      title: 'Fix the class of problem, not the instance',
      text: 'When something breaks, I look for what made it possible and remove that, so the next version of the bug cannot happen either.',
      evidence: [
        { label: 'Change data capture', href: '#case-cdc' },
        { label: 'Idempotency standard', href: '#case-idempotency' },
      ],
    },
    {
      title: 'Measure before deciding',
      text: 'Before changing something people disagree about, I build a way to measure it, so the decision is made on data. The same goes for AI: an agent ships with evals.',
      evidence: [
        { label: 'Identity name matching', href: '#case-kyc' },
        { label: 'Triage agent with evals', href: '#case-triage' },
      ],
    },
    {
      title: 'Make change safe to ship and reverse',
      text: 'Feature flags, gradual rollouts, shadow mode, and a way to replay anything that fails. Big changes should be boring to release.',
      evidence: [
        { label: 'CDC migration', href: '#case-cdc' },
        { label: 'Matching rollout', href: '#case-kyc' },
      ],
    },
    {
      title: 'Bring people with me',
      text: 'I write the design doc before I build, agree requirements with the teams who depend on the change, and demo early. I also work directly with partner teams and mentor engineers joining the team.',
      evidence: [
        { label: 'Matching demo', href: '#case-kyc' },
        { label: 'Partner work', href: '#exp-iag' },
      ],
    },
  ],

  // Public level of detail: the problem as a hard problem in the field, my decision, the outcome.
  // Internal specifics (incidents, team history, implementation internals) are for interviews.
  caseStudies: [
    {
      id: 'kyc',
      featured: true,
      tag: 'Data-driven decisions',
      headline: '82% fewer genuine members wrongly rejected by identity checks',
      title: 'Identity name matching',
      summary:
        'Matching the name on an ID document to the name on an account is harder than it looks. I turned threshold tuning into a measurement problem, then designed a better match.',
      metric: { value: '82% fewer', label: 'false rejections, with no rise in false matches' },
      status: 'Live',
      signals: [],
      sections: [
        {
          label: 'Challenge',
          text: 'Middle names and formatting vary between documents and accounts, and every match threshold trades rejecting real members against letting the wrong person through.',
        },
        {
          label: 'What I did',
          text: 'Built a labelled evaluation set and a dashboard that shows that trade-off at any threshold, then designed a token-based match that handles missing middle names. I demoed it to product and engineering so the decision could be made on data.',
        },
        {
          label: 'Outcome',
          text: 'About 82% fewer false rejections on the evaluation set, with no rise in false matches, at a stricter threshold. It is now live, and the dashboard is how the team evaluates matching changes.',
        },
      ],
      stack: ['TypeScript', 'Jaro-Winkler', 'Evaluation'],
      question: 'How did he improve identity name matching?',
    },
    {
      id: 'cdc',
      featured: false,
      tag: 'Architecture',
      headline: 'Removed a whole class of missed-event bugs',
      title: 'Dual writes to change data capture',
      summary: 'Publishing events from the database itself, so the database and the event stream cannot drift apart.',
      metric: null,
      status: 'Built',
      signals: [],
      sections: [
        {
          label: 'Challenge',
          text: 'When an app writes to its database and then publishes an event as a separate step, any failure in between leaves the two out of step.',
        },
        {
          label: 'What I did',
          text: 'Proposed and designed a move to change data capture. I agreed delivery and ordering guarantees with the teams consuming the events, wrote the design doc, and planned a flag-controlled migration that cannot drop or duplicate events.',
        },
        {
          label: 'Outcome',
          text: 'Built on DynamoDB Streams with retries, replay and alerting. The approach is now being considered for other services.',
        },
      ],
      stack: ['DynamoDB Streams', 'Terraform', 'Feature flags'],
      question: 'Why did he move from dual writes to change data capture?',
    },
    {
      id: 'idempotency',
      featured: false,
      tag: 'Reliability',
      headline: 'Made exactly-once effects the default',
      title: 'Idempotency and concurrency control',
      summary: 'When events carry real value, processing one twice is not an option.',
      metric: null,
      status: 'Team standard',
      signals: [],
      sections: [
        {
          label: 'Challenge',
          text: 'Event systems deliver at least once and workers run in parallel, so the same event can arrive twice, or two workers can touch one account at the same time.',
        },
        {
          label: 'What I did',
          text: 'Introduced idempotent processing and concurrency control across our async and serverless workloads.',
        },
        { label: 'Outcome', text: 'Duplicates no longer apply value twice, and this is now the team standard for new services.' },
      ],
      stack: ['Node.js', 'Redis', 'AWS serverless'],
      question: 'How does he handle duplicate events and concurrency?',
    },
    {
      id: 'partners',
      featured: false,
      tag: 'Platform',
      headline: 'Partner onboarding from ~4 months to ~1',
      title: 'Plug-in partner architecture',
      summary: 'New partners plug in at the edge instead of changing the core.',
      metric: { value: '~4 → ~1 mo', label: 'to onboard a partner' },
      status: 'Live',
      signals: [],
      sections: [
        { label: 'Challenge', text: 'Every new partner integration touched core code.' },
        { label: 'What I did', text: 'Moved legacy services onto a plug-in partner architecture.' },
        { label: 'Outcome', text: 'Partner onboarding went from around 4 months to about 1.' },
      ],
      stack: ['TypeScript', 'AWS ECS'],
      question: 'How did partner onboarding go from 4 months to 1?',
    },
    {
      id: 'triage',
      featured: false,
      tag: 'AI in production',
      headline: 'Incident investigation from ~15 minutes to under 5',
      title: 'LLM incident-triage agent with evals',
      summary: 'An agent that gathers what an on-call engineer needs, with evals that check its answers.',
      metric: { value: '~15 → <5 min', label: 'per incident investigation' },
      status: 'In use',
      signals: [],
      sections: [
        { label: 'Challenge', text: 'Investigating an incident meant pulling data from several systems by hand.' },
        {
          label: 'What I did',
          text: 'Built an LLM agent for incident triage, grounded with RAG, with evals that check its answers. I have also built RAG pipelines used by engineering and finance.',
        },
        {
          label: 'Outcome',
          text: 'Investigation time dropped from around 15 minutes to under 5. Next, it will handle common incidents on its own and flag unusual ones.',
        },
      ],
      stack: ['LLM agents', 'RAG', 'Evals'],
      question: 'Tell me about his LLM incident-triage agent',
    },
    {
      id: 'webhooks',
      featured: false,
      tag: 'Technical lead',
      headline: 'Led the rebuild of the partner webhook platform',
      title: 'Partner webhook platform',
      summary: "A Stripe-style integration that pushes events to partners' own endpoints, so they can track their members' accounts.",
      metric: { value: '~100/s', label: 'events on an ordinary day, peaks above 200' },
      status: 'Next version rolling out',
      signals: [],
      sections: [
        { label: 'What I did', text: 'Led the rebuild, and now lead the rollout of the next version.' },
      ],
      stack: ['Webhooks', 'Node.js', 'AWS'],
      question: 'What is the partner webhook platform he rebuilt?',
    },
  ] as CaseStudyT[],

  experience: [
    {
      id: 'iag',
      title: 'Senior Backend Engineer, Avios Currency & Exchange',
      company: 'IAG Loyalty',
      via: 'placed full-time through Mindera',
      location: 'Remote, UK',
      period: 'Jul 2022 to present',
      summary:
        'Event-driven systems behind Avios exchange: linking accounts and moving Avios between the seven airline programmes that use it (British Airways, Iberia, Aer Lingus, Vueling, Qatar Airways, Finnair and Loganair), plus conversions with Nectar and BPme Rewards. Event volume runs from a few thousand to hundreds of thousands an hour at peak.',
      highlights: [
        'Led identity name matching, the move from dual writes to change data capture, the idempotency standard, the plug-in partner architecture, the LLM triage agent and the webhook platform rebuild (see Selected work).',
        'Run discovery calls and demos with partners\' engineering, product and business teams before we build, to agree data flows and failure cases. Delivered two-way Avios exchange with Qatar Airways Privilege Club, plus the BP and Nectar integrations.',
        'Mentor engineers joining the team: walking them through how the systems work, code reviews and pair programming.',
      ],
      stack: ['Node.js', 'TypeScript', 'AWS (ECS, EC2, serverless)', 'Redis', 'Datadog APM'],
    },
    {
      id: 'outlier',
      title: 'Senior Backend Engineer',
      company: 'Outlier.org',
      via: 'contract',
      location: 'Remote (US company)',
      period: 'Sep 2020 to Jul 2022',
      summary: '',
      highlights: [
        'Replaced manual scheduling and operational jobs on GCP with automation that kept internal tools and third-party systems in sync in real time.',
        'Built backups and idempotent migration pipelines, so data moves between systems could be re-run safely without leaving anything inconsistent.',
      ],
      stack: ['Node.js', 'TypeScript', 'GCP'],
    },
    {
      id: 'stubenefits',
      title: 'Full Stack Engineer',
      company: 'Stubenefits',
      via: 'contract',
      location: 'Remote (US company)',
      period: 'Jun 2020 to Jun 2021',
      summary: '',
      highlights: [
        'Built Node.js services on Google App Engine integrating Stripe for payments and Plaid for bank data.',
        'Redesigned the Firestore data model and security rules, cutting unauthorised access by 95% and bringing data handling in line with GDPR.',
      ],
      stack: ['Node.js', 'GCP App Engine', 'Firestore', 'Stripe', 'Plaid'],
    },
    {
      id: 'tizeti',
      title: 'Full Stack Engineer',
      company: 'Tizeti',
      via: 'part-time',
      location: 'Lagos, Nigeria',
      period: 'Jun 2019 to Jan 2020',
      summary: '',
      highlights: [
        "Helped deploy and run Kubernetes clusters on AWS for Meta's Magma platform, extending 4G LTE coverage on Tizeti's network.",
        'Built internal Node.js monitoring tools that helped the team find and fix incidents faster.',
      ],
      stack: ['Kubernetes', 'AWS', 'Node.js'],
    },
  ],

  projects: [
    {
      id: 'ragbench',
      url: 'https://github.com/phirmware/ragbench',
      linkLabel: 'GitHub',
      title: 'RAGBench',
      period: '2026',
      role: 'Open source',
      description:
        'A benchmark for RAG pipelines on the Vectara Open RAGBench dataset (397 arXiv papers, 3,045 questions). It compares embedding models, chunking strategies and retrieval settings, scores them with MRR, nDCG and recall, and has a dashboard to compare runs side by side.',
      tech: ['Node.js', 'Qdrant', 'OpenAI', 'Ollama'],
      question: 'What is RAGBench and why did he build it?',
    },
    {
      id: 'i-human',
      url: 'https://github.com/phirmware/i-human',
      linkLabel: 'GitHub',
      title: 'i-human',
      period: '2026',
      role: 'Open source',
      description:
        'A local-first memory CLI for LLMs, modelled on how human memory works. Memories move from working to short-term to long-term through consolidation, fade over time unless pinned, and are found with hybrid search (vectors, keywords and recency). Works with OpenAI or local Ollama models.',
      tech: ['TypeScript', 'SQLite', 'Embeddings', 'Tool calling'],
      question: 'How does i-human model memory?',
    },
    {
      id: 'clouddley',
      url: 'https://clouddley.com',
      linkLabel: 'clouddley.com',
      title: 'Clouddley',
      period: '2022 to 2025',
      role: 'Co-founder, engineering lead',
      description:
        'Let teams deploy apps, databases and message brokers to their own servers and VMs with a managed-platform experience. Zero-downtime deploys to plain VMs with instant rollback, one-click Postgres, MySQL, MongoDB, Redis, NATS and RabbitMQ, and a Go CLI. Took it from an AWS-only first release to v2 in late 2025, outside my day job.',
      tech: ['Go', 'Docker', 'VMs', 'Postgres'],
      question: 'What did he learn from building Clouddley?',
    },
  ],

  skills: {
    Languages: ['TypeScript / Node.js', 'Go', 'Python'],
    Systems: [
      'Event-driven architecture',
      'Idempotency and exactly-once processing',
      'Concurrency control',
      'Change data capture',
      'Webhooks',
      'Background workers',
    ],
    Infrastructure: ['AWS (ECS, EC2, serverless)', 'GCP', 'Kubernetes', 'Docker', 'Redis', 'Datadog APM', 'Terraform'],
    AI: ['LLM agents', 'RAG', 'Evals'],
  },

  education: [
    { title: 'BEng Electrical and Electronics Engineering', place: 'University of Port Harcourt', year: '2021' },
    { title: 'Google Generative AI Leader', place: 'Certification', year: '2026' },
  ],
}

export type ResumeData = typeof resumeData
export type Project = (typeof resumeData.projects)[number]
export type Experience = (typeof resumeData.experience)[number]
export type CaseStudy = CaseStudyT
