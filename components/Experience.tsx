'use client'

import { resumeData } from '@/lib/resume-data'
import { Reveal, SectionHeader, Tag } from './ui'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader eyebrow="Experience" title="Where I've worked" intro="In production since 2019, across companies in Nigeria, the US and the UK." />

        <ol className="relative space-y-6 border-l border-slate-200 pl-6 sm:pl-8 dark:border-white/10">
          {resumeData.experience.map(job => (
            <li key={job.id} id={`exp-${job.id}`} className="relative scroll-mt-24">
              <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-teal-500 bg-slate-50 sm:-left-[39px] dark:bg-[#0b0e14]" aria-hidden />
              <Reveal>
                <div className="card p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">{job.title}</h3>
                    <span className="shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400">{job.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    <span className="font-medium text-teal-700 dark:text-teal-300">{job.company}</span>
                    {job.via && <>, {job.via}</>} · {job.location}
                  </p>
                  {job.summary && <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{job.summary}</p>}
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {job.highlights.map(h => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {job.stack.map(t => <Tag key={t}>{t}</Tag>)}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
