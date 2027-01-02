# Chibuzor Ojukwu: personal site

One-page portfolio with an AI assistant that answers questions about my work. Built with Next.js 15, Tailwind CSS and Framer Motion.

## Quick start

```bash
npm install
cp .env.example .env.local   # add OPENAI_API_KEY
npm run dev                  # http://localhost:3000
```

## How the assistant works

```
Visitor question
     ↓
/api/ask checks origin and length
     ↓
Whole knowledge-base.md goes in the system prompt
     ↓
gpt-4o-mini streams the answer (Vercel AI SDK)
```

The knowledge base is small (a few thousand tokens), so the model reads all of it on every question instead of doing vector search. There is no embeddings file to regenerate: edit `knowledge-base.md`, push, and the assistant is up to date. If the knowledge base grows past roughly 50k tokens, move back to retrieval.

Guard rails: answers only from the knowledge base, no invented numbers, and a client-side limit of 5 questions per visitor with a 5-minute cooldown. Questions asked are emailed to me (`/api/notify`).

## Updating content

- Page content: `lib/resume-data.ts`
- Assistant knowledge: `knowledge-base.md`

Keep both in step with the CV. Every number should come from the CV.

## Project structure

```
app/
  layout.tsx            Fonts, metadata, theme provider
  page.tsx              Page layout and chat state
  opengraph-image.tsx   Social share image
  api/ask/route.ts      Assistant endpoint
  api/notify/route.ts   Emails questions visitors ask
components/
  Hero, SelectedWork, Experience, Projects, About, Contact
  NavBar, ThemeToggle, FloatingAIChat, ui.tsx
hooks/
  useActiveSection.ts   Which section is on screen (drives chat suggestions)
  useRateLimit.ts       Client-side question limit
lib/resume-data.ts      Content for the page
knowledge-base.md       Content for the assistant
```

## Environment variables

| Variable | Description |
| --- | --- |
| `OPENAI_API_KEY` | Required for the assistant |
| `NEXT_PUBLIC_SITE_URL` | Production URL, used for allowed origins and metadata |
| `NOTIFY_EMAIL_USER`, `NOTIFY_EMAIL_PASS` | Gmail account and app password for question notifications |
