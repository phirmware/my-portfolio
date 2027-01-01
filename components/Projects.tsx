'use client'

import { ArrowUpRight } from 'lucide-react'
import { resumeData } from '@/lib/resume-data'
import { AskButton, Reveal, SectionHeader, Tag } from './ui'

export default function Projects({ onAskQuestion }: { onAskQuestion: (q: string) => void }) {
  return (
    <section id="projects" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Outside the day job"
          intro="Things I build to go deeper on retrieval, agent memory and running infrastructure for other people."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {resumeData.projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06} className="h-full">
              <article className="card group flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-300"
                    aria-label={`Open ${p.title} (${p.linkLabel})`}
                  >
                    {p.linkLabel} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{p.role} · {p.period}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map(t => <Tag key={t}>{t}</Tag>)}
                  </div>
                  <div className="mt-4">
                    <AskButton question={p.question} onAsk={onAskQuestion} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
