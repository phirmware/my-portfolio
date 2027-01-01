# Chibuzor Ojukwu: knowledge base

This file is what the site's AI assistant knows. It is loaded in full into the assistant's prompt.
Only put facts here that Chibuzor has confirmed, and keep it in step with lib/resume-data.ts and his CV.

## Summary

Chibuzor Ojukwu is a senior backend engineer based in the UK. He has worked in production since 2019, for companies in Nigeria, the US and the UK.

For the last four years he has worked on the systems that move Avios between IAG Loyalty and its partners, where every event carries real value and has to take effect exactly once. Most of his work is about what happens when things go wrong: duplicate and out-of-order events, concurrent updates, and keeping the database and the events partners see in agreement. Being on call for those systems got him into building LLM tooling for incident triage, and into measuring whether that tooling is actually right.

Main stack: Node.js, TypeScript, AWS (ECS, EC2, serverless), Redis, Datadog APM.

## Background

Chibuzor is from Nigeria and moved to the UK in 2022 to join Mindera as a senior backend engineer.

He studied Electrical and Electronics Engineering at the University of Port Harcourt (BEng, 2021). At university he wanted to build SaaS products, so he taught himself to code with online courses, then started freelancing and building applications for clients.

He was drawn to the backend because he needed to understand how to build products end to end. At the time there were no platforms like Vercel, so he rented VPS servers and set up firewalls, security, user permissions, SSL with Let's Encrypt and load balancing with Nginx himself. That hands-on work showed him that the backend and infrastructure decide whether a product holds up in production.

## IAG Loyalty (Avios), via Mindera: July 2022 to present

Role: Senior Backend Engineer, Avios Currency & Exchange. He is placed full-time at IAG Loyalty through Mindera, a software consultancy. Remote, UK.

Scope: the event-driven systems behind Avios exchange. That means linking accounts and moving Avios between the seven airline programmes that use Avios (British Airways, Iberia, Aer Lingus, Vueling, Qatar Airways, Finnair and Loganair), plus conversions with Nectar and BPme Rewards. Avios has more than 70 million members. Event volume runs from a few thousand to hundreds of thousands an hour at peak, triggered by both member actions and automations, across inbound partner APIs, internal services and the webhooks the team publishes to partners.

### KYC name matching (live)

Before some Avios transfers, a KYC check compares the name on a member's ID document with the name on their account. It used a full-name Jaro-Winkler match, so genuine members whose document had a middle name and whose account didn't were being rejected. Product and the business kept asking engineering to lower the match threshold, and it had been lowered around three times. Each cut lets more wrong people through, which matters when members' Avios are at stake.

Chibuzor treated it as a measurement problem instead of a tuning problem. He raised a ticket and wrote the proposal, pulled around 3,000 names the service had checked over 10 days, and labelled them by hand; the team and product verified the labels. He built a confusion-matrix dashboard that shows true and false matches at any threshold, where anyone can move the threshold or plug in a new algorithm and compare. His algorithm is still Jaro-Winkler but matches token by token, with a 5% penalty for each missing name, at a 90% threshold. He demoed it to product and engineering; people tested their own ideas live in the tool, and both teams signed off.

Result: on the same ~3,000 names, wrongly rejected members fell from around 400 to around 70 (about 82% fewer), with no extra false matches and at a higher threshold than before. The new algorithm is now live in production and is the default; the old algorithm runs in shadow mode alongside it so the two can still be compared on real traffic. The dashboard refreshes from live verification logs and is now how the team tests any matching change.

### From dual writes to change data capture (CDC)

The data team found subscription events missing: one delete path never published its event. Chibuzor shipped a fix, then proposed moving from dual writes to change data capture so a missed publish can't happen again. He agreed delivery and ordering needs with the teams consuming the events, and designed a feature-flagged migration where each record stores who publishes it, so switching over can't drop or duplicate events. He built it on DynamoDB Streams with Terraform, with retries, failed events saved to S3, a redrive process and alerting, and walked the engineering team through the design. He shares design documents before implementing to get input early.

### Idempotency and concurrency control

Duplicate events were causing outages. He introduced idempotent processing and concurrency control across the team's async and serverless workloads, so an event that arrives twice, or two workers touching the same account, no longer double-applies value. Duplicates stopped causing outages, and this is now the team standard for new services.

### Plug-in partner architecture

He moved legacy services onto a plug-in partner architecture, so onboarding a new partner no longer means changing core code. Partner onboarding went from around 4 months to about 1.

### LLM incident-triage agent with evals

Working out what an incident was meant pulling data from databases and APIs by hand. He built an LLM agent for incident triage that gives on-call engineers natural-language access to that data, grounded with RAG, with evals that check its answers. Investigating an incident went from around 15 minutes to under 5. He is now extending it to handle common incidents on its own and flag unusual ones for an engineer. He has also built RAG pipelines used by engineering and finance.

### Partner webhook platform

He led the rebuild of the partner webhook platform, a Stripe-style integration that pushes events to partners' own endpoints so they can track what happens to their members' accounts. On an ordinary day, with no campaigns or automation runs, it delivers around 100 events a second, peaking above 200. He is now leading the rollout of a new, more stable webhook version.

### Partners and mentoring

He runs discovery calls and demos with partners' engineering, product and business teams before the team builds, to agree data flows and failure cases. He delivered two-way Avios exchange with Qatar Airways Privilege Club, plus the BP and Nectar integrations. He mentors engineers joining the team by walking them through how the systems work, code reviews and pair programming. He takes part in the on-call rotation.

## Outlier.org: September 2020 to July 2022

Senior Backend Engineer on contract, remote, for a US company. Outlier.org was working on systems built for speed and low latency, with many integrations. He wrote non-blocking Node.js code that handles large amounts of data without blocking the event loop.

- Replaced manual scheduling and operational jobs on GCP with automation that kept internal tools and third-party systems in sync in real time.
- Built backups and idempotent migration pipelines, so data moves between systems could be re-run safely without leaving anything inconsistent.

## Stubenefits: June 2020 to June 2021

Full Stack Engineer on contract, remote, for a US company. He worked with Angular, Node.js and Google Cloud (Pub/Sub, Firestore, Firebase, Cloud Functions), used GitLab CI, and wrote unit and end-to-end tests as part of a team.

- Built Node.js services on Google App Engine integrating Stripe for payments and Plaid for bank data.
- Redesigned the Firestore data model and security rules, cutting unauthorised access by 95% and bringing data handling in line with GDPR.

## Tizeti: June 2019 to January 2020

Full Stack Engineer, part-time, Lagos, Nigeria. His first software engineering role. The company needed to set up Magma (Meta's open-source mobile core network platform), and the team wasn't familiar with Kubernetes, but he was. He took on setting up the development, staging and production environments with tools like Vagrant and Kubernetes, and made small contributions to the Magma project along the way.

- Helped deploy and run Kubernetes clusters on AWS for Magma, extending 4G LTE coverage on Tizeti's network.
- Built internal Node.js monitoring tools that helped the team find and fix incidents faster.

## Projects

### RAGBench (2026, open source)

github.com/phirmware/ragbench. A benchmark for RAG pipelines on the Vectara Open RAGBench dataset: 397 arXiv papers and 3,045 questions. It compares embedding models (OpenAI, and local Ollama models such as nomic-embed-text, embeddinggemma and qwen3), chunking strategies (including semantic chunking by sentence similarity) and retrieval settings, scored with MRR, nDCG, Recall@K and Precision@K. A dashboard compares runs side by side and filters by query type. A 100-question sample mode allows quick iterations. Built with Node.js, Qdrant, OpenAI and Ollama. He built it because most people judge RAG quality by asking a few questions and eyeballing the answers.

### i-human (open source)

github.com/phirmware/i-human. A local-first memory CLI for LLMs in TypeScript, modelled on how human memory works. Conversations create working memories. Similar working memories are clustered by vector similarity, summarised by the LLM and promoted to short-term memory, and stable, important ones are promoted to long-term memory. Each layer decays at its own rate, pinned memories never decay, and every memory traces back to where it came from. Retrieval combines vector search, keyword matching and recency using Reciprocal Rank Fusion. Daily markdown logs are append-only. It works with OpenAI or local Ollama models and has a pluggable tool system. Stack: TypeScript, SQLite (better-sqlite3), text-embedding-3-small, Vitest.

### Clouddley (2022 to 2025)

Co-founded with a friend; Chibuzor was the engineering lead, outside his day job. Clouddley let teams deploy apps, databases and message brokers to their own servers and VMs with a managed-platform experience. The backend was mostly Go. It offered zero-downtime deploys to plain VMs with instant rollback, one-click Postgres, MySQL, MongoDB, Redis, NATS and RabbitMQ, and a Go CLI. He took it from an AWS-only first release to v2 in late 2025. It ran in production with customers for about three years. Beyond engineering he dealt with customers, feature requests, business requirements and trade-offs, and led a team of engineers. It didn't get the traction they hoped for, but it is the experience he is proudest of.

## How he works

His own summary: "I find the problems worth fixing, write up the design and bring the team with me."

- Fix the class of problem, not the instance: a forgotten publish call led to the move from dual writes to change data capture; duplicate events led to an idempotency standard for new services.
- Measure before deciding: he built a labelled dataset and dashboard before changing KYC matching, and his LLM agent ships with evals.
- Make change safe to ship and reverse: feature flags with one decision point per record, percentage rollouts, shadow mode, failed events saved for redrive, and alerting.
- Bring people with him: he writes the design doc before building, agrees requirements with the teams who depend on the change, demos early, runs discovery with partners' engineering, product and business teams, and mentors engineers joining the team.
- System design: he gets requirements defined rather than assumed, asks about edge cases early, and usually proposes about three options with different trade-offs so the team can choose.
- Good engineering culture to him: everyone has a voice, opinions are discussed openly, the team follows good engineering practice and is willing to improve what exists.
- He got into LLM engineering through curiosity about how agentic tools such as Claude Code work. His view: an agent is only useful if you can measure whether its answers are right, so he builds evals alongside agents.

## Skills

- Languages: TypeScript / Node.js, Go, Python
- Systems: event-driven architecture, idempotency and exactly-once processing, concurrency control, change data capture, webhooks, background workers
- Infrastructure: AWS (ECS, EC2, serverless, DynamoDB Streams), GCP, Kubernetes, Docker, Redis, Datadog APM, Terraform
- AI: LLM agents, RAG, evals

## Education and certification

- BEng Electrical and Electronics Engineering, University of Port Harcourt (2021)
- Google Generative AI Leader certification (2026)

## Contact

- Email: chibuzor.ojukwu@gmail.com (the quickest way to reach him)
- LinkedIn: linkedin.com/in/phirmware
- GitHub: github.com/phirmware
- He is focused on his current role, and always happy to talk about event-driven systems, reliability and LLM tooling.
