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
    { value: '~400 → ~70', label: 'members wrongly rejected by KYC, same 10 days of data' },
    { value: '~4 → ~1 mo', label: 'to onboard a new partner' },
    { value: '~15 → <5 min', label: 'to investigate an incident, with an LLM triage agent' },
  ],

  principles: [
    {
      title: 'Fix the class of problem, not the instance',
      text: 'When something breaks, I ask what made it possible. A forgotten publish call became a move to change data capture. Duplicate events became an idempotency standard for every new service.',
      evidence: [
        { label: 'Dual writes to CDC', href: '#case-cdc' },
        { label: 'Idempotency standard', href: '#case-idempotency' },
      ],
    },
    {
      title: 'Measure before deciding',
      text: 'If a team keeps arguing about a number, it usually needs a way to measure it. I built a labelled dataset and dashboard before changing KYC matching, and my LLM agent ships with evals.',
      evidence: [
        { label: 'KYC name matching', href: '#case-kyc' },
        { label: 'Triage agent with evals', href: '#case-triage' },
      ],
    },
    {
      title: 'Make change safe to ship and reverse',
      text: 'Feature flags with one decision point per record, percentage rollouts, shadow mode, failed events saved for redrive, and alerts when anything lands in the failure bucket.',
      evidence: [
        { label: 'CDC migration design', href: '#case-cdc' },
        { label: 'KYC rollout', href: '#case-kyc' },
      ],
    },
    {
      title: 'Bring people with me',
      text: "I write the design doc before I build, agree requirements with the teams who depend on the change, and demo early. I also run discovery with partners' engineering, product and business teams, and mentor engineers joining the team.",
      evidence: [
        { label: 'KYC demo to product', href: '#case-kyc' },
        { label: 'Partner work', href: '#exp-iag' },
      ],
    },
  ],

  caseStudies: [
    {
      id: 'kyc',
      featured: true,
      tag: 'Problem selection · Data-driven decision',
      headline: 'Stopped lowering the bar: wrongly rejected members down from ~400 to ~70',
      title: 'KYC name matching',
      summary:
        'Genuine members were failing KYC name checks, and the fix kept being to lower the match threshold. I turned a guessing game into a measurement problem, then fixed the root cause.',
      metric: { value: '~400 → ~70', label: 'wrongly rejected members, same ~3,000 names' },
      status: 'Live',
      signals: ['Problem selection', 'Influence without authority', 'Shadow-mode rollout', 'Reusable tooling'],
      sections: [
        {
          label: 'Context',
          text: "Before some Avios transfers, a KYC check compares the name on a member's ID document with the name on their account. It used a full-name Jaro-Winkler match, so members whose document had a middle name and whose account didn't were being rejected.",
        },
        {
          label: 'The trap',
          text: "Product and the business kept asking engineering to lower the threshold, and it had been lowered around three times. Every cut lets more wrong people through, which matters when members' Avios are at stake.",
        },
        {
          label: 'Decision',
          text: 'Stop tuning by guesswork. Give every threshold a known false-accept and false-reject rate, then fix the real cause: missing middle names.',
        },
        {
          label: 'What I built',
          text: 'I pulled around 3,000 names the service had checked over 10 days and labelled them by hand, and the team and product verified the labels. I built a confusion-matrix dashboard where anyone can move the threshold or plug in a new algorithm and see the effect. My algorithm matches token by token, with a 5% penalty for each missing name.',
        },
        {
          label: 'Bringing people along',
          text: 'I wrote the proposal and demoed it to product and engineering. People tested their own ideas live in the tool, and both teams signed off.',
        },
        {
          label: 'Result',
          text: 'On the same ~3,000 names, wrongly rejected members fell from around 400 to around 70 (about 82% fewer), with no extra false matches, at a higher threshold than before.',
        },
        {
          label: 'Rollout',
          text: 'The new algorithm is now live and the default. The old one runs in shadow mode alongside it, so the two can still be compared on real traffic.',
        },
        {
          label: 'Left behind',
          text: 'The dashboard refreshes from live verification logs and is now how the team tests any matching change.',
        },
      ],
      stack: ['TypeScript', 'Jaro-Winkler', 'Confusion matrix', 'Shadow mode'],
      question: 'How did he fix the KYC name matching problem?',
    },
    {
      id: 'cdc',
      featured: false,
      tag: 'Architecture · Safe migration',
      headline: 'Made missed events impossible, not just fixed',
      title: 'From dual writes to change data capture',
      summary:
        'A missing event came down to one forgotten publish call. I fixed it, then removed the whole class of bug by publishing from the database itself.',
      metric: null,
      status: 'Built and demoed',
      signals: ['Incident to guardrail', 'Design doc', 'Cross-team requirements', 'Designed for failure'],
      sections: [
        {
          label: 'Problem',
          text: 'The data team found subscription events missing, which made user flows look wrong, for example a subscription deleted with no record of it being created. One delete path never published its event.',
        },
        {
          label: 'Decision',
          text: 'The quick fix closed this bug but not the next one. With dual writes, any missed publish, or a failure between the write and the publish, leaves the database and the events out of step. Change data capture removes that gap.',
        },
        {
          label: 'Alignment',
          text: 'Before designing, I agreed delivery and ordering needs with the teams consuming the events. I wrote a design doc with flow diagrams, shared it for review before building, and walked the engineering team through it.',
        },
        {
          label: 'Safe migration',
          text: 'The feature flag is checked once, before the record is saved, and the decision is stored on the record as its publisher. Each record has exactly one publisher, so flipping the flag can\'t drop or duplicate events. Rollout is by percentage, and backfilling the missing events is a separate step after CDC is live, so nothing can go missing in the meantime.',
        },
        {
          label: 'Designed for failure',
          text: 'DynamoDB Streams set up in Terraform, with retries, batch splitting, failed events saved to S3, a redrive process, and alerts when anything lands in the failure bucket.',
        },
        {
          label: 'Left behind',
          text: 'The team is now discussing using the same approach in other services.',
        },
      ],
      stack: ['DynamoDB Streams', 'Terraform', 'S3', 'Feature flags'],
      question: 'Why did he move from dual writes to change data capture?',
    },
    {
      id: 'idempotency',
      featured: false,
      tag: 'Reliability · Team standard',
      headline: 'Duplicate events stopped causing outages',
      title: 'Idempotency and concurrency control',
      summary:
        'An event that arrives twice, or two workers touching the same account, no longer applies value twice. It is now the team standard for new services.',
      metric: null,
      status: 'Team standard',
      signals: ['Set a technical standard', 'Reliability'],
      sections: [
        { label: 'Problem', text: 'Duplicate events were causing outages, and value could be applied twice.' },
        {
          label: 'What I did',
          text: 'Introduced idempotent processing and concurrency control across our async and serverless workloads.',
        },
        { label: 'Result', text: 'Duplicates stopped causing outages.' },
        { label: 'Left behind', text: 'This is now the team standard for new services.' },
      ],
      stack: ['Node.js', 'Redis', 'AWS serverless'],
      question: 'How does he handle duplicate events and concurrency?',
    },
    {
      id: 'partners',
      featured: false,
      tag: 'Platform · Leverage',
      headline: 'Partner onboarding from ~4 months to ~1',
      title: 'Plug-in partner architecture',
      summary: 'Adding a partner used to mean changing core code. Now partners plug in at the edge.',
      metric: { value: '~4 → ~1 mo', label: 'to onboard a partner' },
      status: 'Live',
      signals: ['Platform thinking', 'Do once, benefit many times'],
      sections: [
        { label: 'Problem', text: 'Onboarding a new partner meant changing core code.' },
        { label: 'What I did', text: 'Moved legacy services onto a plug-in partner architecture.' },
        { label: 'Result', text: 'Partner onboarding went from around 4 months to about 1.' },
      ],
      stack: ['TypeScript', 'AWS ECS'],
      question: 'How did partner onboarding go from 4 months to 1?',
    },
    {
      id: 'triage',
      featured: false,
      tag: 'AI in production · Evals',
      headline: 'Incident investigation from ~15 minutes to under 5',
      title: 'LLM incident-triage agent with evals',
      summary:
        'An LLM agent that gives on-call engineers natural-language access to the data they need, with evals that check its answers.',
      metric: { value: '~15 → <5 min', label: 'per incident investigation' },
      status: 'In use',
      signals: ['Leverage', 'Evals discipline'],
      sections: [
        {
          label: 'Problem',
          text: 'Working out what an incident was meant pulling data from databases and APIs by hand.',
        },
        {
          label: 'What I did',
          text: 'Built an LLM agent for incident triage that fetches that data, grounded with RAG, with evals that check its answers. I have also built RAG pipelines used by engineering and finance.',
        },
        { label: 'Result', text: 'Investigating an incident went from around 15 minutes to under 5.' },
        {
          label: 'Next',
          text: 'Extending it to handle common incidents on its own and flag unusual ones for an engineer.',
        },
      ],
      stack: ['LLM agents', 'RAG', 'Evals'],
      question: 'Tell me about his LLM incident-triage agent',
    },
    {
      id: 'webhooks',
      featured: false,
      tag: 'Technical lead · Partner-facing',
      headline: 'Rebuilt the platform that tells partners what happened',
      title: 'Partner webhook platform',
      summary:
        "A Stripe-style integration that pushes events to partners' own endpoints, so they can track what happens to their members' accounts.",
      metric: { value: '~100/s', label: 'events on an ordinary day, peaks above 200' },
      status: 'New version rolling out',
      signals: ['Technical lead', 'Partner-facing platform'],
      sections: [
        { label: 'What I did', text: 'Led the rebuild of the partner webhook platform.' },
        {
          label: 'Scale',
          text: 'On an ordinary day, with no campaigns or automation runs, it delivers around 100 events a second, peaking above 200.',
        },
        { label: 'Now', text: 'Leading the rollout of a new, more stable webhook version.' },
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
        'Led KYC name matching, the move from dual writes to change data capture, the idempotency standard, the plug-in partner architecture, the LLM triage agent and the webhook platform rebuild (see Selected work).',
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
