/**
 * Structured profile data for the site.
 * Single source of truth for the UI. The chatbot reads knowledge-base.md,
 * so keep the two in step when facts change.
 */
export const resumeData = {
  name: 'Chibuzor Ojukwu',
  title: 'Senior Backend Engineer',
  currentRole: 'Senior Backend Engineer at IAG Loyalty (Avios)',
  headline: 'I build event-driven systems where every event carries real value and has to take effect exactly once.',
  intro:
    "For the last four years I've worked on the systems that move Avios between IAG Loyalty and its partners. Most of my work is about what happens when things go wrong: duplicate and out-of-order events, concurrent updates, and keeping the database and the events partners see in agreement. Being on call for those systems got me into building LLM tooling for incident triage, and into measuring whether that tooling is actually right.",
  contact: {
    email: 'chibuzor.ojukwu@gmail.com',
    location: 'UK',
    linkedin: 'https://www.linkedin.com/in/phirmware',
    github: 'https://github.com/phirmware',
    linkedinHandle: 'phirmware',
    githubHandle: 'phirmware',
  },

  // Every number here comes from the CV. Keep "around" where the CV says it.
  stats: [
    { value: '70M+', label: 'Avios members using the currency my systems move' },
    { value: '~400 → ~70', label: 'members wrongly rejected by KYC checks, over 10 days' },
    { value: '~4 → ~1 mo', label: 'to onboard a new partner' },
    { value: '~15 → <5 min', label: 'to investigate an incident, with an LLM triage agent' },
  ],

  caseStudies: [
    {
      id: 'kyc',
      tag: 'Data-driven decisions',
      title: 'KYC name matching',
      problem:
        'Genuine members were failing KYC name checks because their account had no middle name, and the fix kept being to lower the match threshold.',
      approach:
        'I hand-labelled around 3,000 recent verifications and built a confusion-matrix dashboard showing true and false matches at any threshold. Then I used it to test a token-by-token Jaro-Winkler match with a penalty for missing names.',
      result:
        'Wrongly rejected members fell from around 400 to around 70 over the 10 days, with no extra false matches and a higher threshold than before. The dashboard refreshes from live logs and is now how the team tests matching changes. The new match is going out in shadow mode first.',
      stack: ['TypeScript', 'Jaro-Winkler', 'Dashboards'],
      question: 'How did he fix the KYC name matching problem?',
    },
    {
      id: 'cdc',
      tag: 'Design and migration',
      title: 'From dual writes to change data capture',
      problem:
        'The data team found subscription events missing: one delete path never published its event.',
      approach:
        'I shipped a fix, then proposed moving from dual writes to change data capture so a missed publish can\'t happen again. I agreed delivery and ordering needs with the teams consuming the events, and designed a feature-flagged migration where each record stores who publishes it, so switching over can\'t drop or duplicate events.',
      result:
        'Built on DynamoDB Streams with Terraform, with retries, failed events saved to S3, a redrive process and alerting. I walked the engineering team through the design before rollout.',
      stack: ['DynamoDB Streams', 'Terraform', 'S3', 'Feature flags'],
      question: 'Why did he move from dual writes to change data capture?',
    },
    {
      id: 'idempotency',
      tag: 'Reliability standard',
      title: 'Idempotency and concurrency control',
      problem: 'Duplicate events were causing outages.',
      approach:
        'I introduced idempotent processing and concurrency control across our async and serverless workloads, so an event that arrives twice, or two workers touching the same account, no longer double-applies value.',
      result: 'Duplicates stopped causing outages, and this is now the team standard for new services.',
      stack: ['Node.js', 'Redis', 'AWS serverless'],
      question: 'How does he handle duplicate events and concurrency?',
    },
    {
      id: 'partners',
      tag: 'Architecture',
      title: 'Plug-in partner architecture',
      problem: 'Onboarding a new partner meant changing core code.',
      approach: 'I moved legacy services onto a plug-in partner architecture, so each partner lives at the edge instead of in the core.',
      result: 'Partner onboarding went from around 4 months to about 1.',
      stack: ['TypeScript', 'AWS ECS'],
      question: 'How did partner onboarding go from 4 months to 1?',
    },
    {
      id: 'triage',
      tag: 'AI in production',
      title: 'LLM incident-triage agent with evals',
      problem: 'I was the only on-call engineer for a stretch.',
      approach:
        'On my own initiative I built an LLM agent for incident triage, with evals that check its answers. I also built RAG pipelines used by engineering and finance.',
      result:
        "Investigating an incident went from around 15 minutes to under 5. I'm now extending it to handle common incidents on its own and flag unusual ones for an engineer.",
      stack: ['LLM agents', 'RAG', 'Evals', 'Datadog'],
      question: 'Tell me about his LLM incident-triage agent',
    },
    {
      id: 'webhooks',
      tag: 'Platform',
      title: 'Partner webhook platform',
      problem: "Partners need to track what happens to their members' accounts.",
      approach:
        "I led the rebuild of the partner webhook platform, a Stripe-style integration that pushes events to partners' own endpoints.",
      result:
        'On an ordinary day, with no campaigns or automation runs, it delivers around 100 events a second, peaking above 200. I\'m now leading the rollout of a new, more stable webhook version.',
      stack: ['Webhooks', 'Node.js', 'AWS'],
      question: 'What is the partner webhook platform he rebuilt?',
    },
  ],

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
        'Led KYC name matching, the dual-writes to CDC migration, the idempotency standard, the plug-in partner architecture, the LLM triage agent and the webhook platform rebuild (see Selected work).',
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
export type CaseStudy = (typeof resumeData.caseStudies)[number]
