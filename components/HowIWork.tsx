'use client'

import { ArrowDownRight } from 'lucide-react'
import { resumeData } from '@/lib/resume-data'
import { Reveal, SectionHeader } from './ui'

export default function HowIWork() {
  return (
    <section id="approach" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="How I work"
          title="Four habits, each with proof"
          intro="The pattern behind the work below. Every habit links to the case study that shows it."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {resumeData.principles.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.06} className="h-full">
              <div className="card flex h-full flex-col p-6">
                <span className="font-mono text-sm font-semibold text-teal-700 dark:text-teal-300">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.text}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  {p.evidence.map(e => (
                    <a
                      key={e.label}
                      href={e.href}
                      className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 transition-colors hover:bg-teal-100
                                 dark:bg-teal-400/10 dark:text-teal-200 dark:hover:bg-teal-400/20"
                    >
                      {e.label} <ArrowDownRight className="h-3 w-3" aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
