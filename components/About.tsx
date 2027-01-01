'use client'

import { GraduationCap } from 'lucide-react'
import { resumeData } from '@/lib/resume-data'
import { Reveal, SectionHeader } from './ui'

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader eyebrow="About" title="How I got here" />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              I studied Electrical and Electronics Engineering at the University of Port Harcourt, but what I really wanted was
              to build software products. So I taught myself to code and started freelancing while I was still at university.
            </p>
            <p>
              Back then, putting an app online meant renting a VPS and setting up the firewall, users, SSL and Nginx myself.
              That is what pulled me towards the backend. It is where a product either holds up under real load or it
              doesn&apos;t.
            </p>
            <p>
              I moved to the UK in 2022. These days I care most about the unglamorous parts: idempotency, ordering, retries,
              and knowing something has gone wrong before a partner tells you. I bring the same habit to LLM work. An agent
              is only useful if you can measure whether its answers are right.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Toolbox</h3>
              <dl className="mt-3 space-y-3">
                {Object.entries(resumeData.skills).map(([group, items]) => (
                  <div key={group} className="grid gap-1 text-sm sm:grid-cols-[124px_1fr] sm:gap-3">
                    <dt className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 pt-0.5">{group}</dt>
                    <dd className="text-slate-700 dark:text-slate-300">{items.join(' · ')}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Education and certification</h3>
              <ul className="mt-3 space-y-2">
                {resumeData.education.map(e => (
                  <li key={e.title} className="flex gap-3 text-sm">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" aria-hidden />
                    <span className="text-slate-700 dark:text-slate-300">
                      {e.title} <span className="text-slate-500 dark:text-slate-400">· {e.place}, {e.year}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
