'use client'

import { resumeData } from '@/lib/resume-data'
import { AskButton, Reveal, SectionHeader, Tag } from './ui'

export default function SelectedWork({ onAskQuestion }: { onAskQuestion: (q: string) => void }) {
  return (
    <section id="work" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Selected work"
          title="Problems worth fixing"
          intro="From my current role on Avios currency and exchange at IAG Loyalty: the problem, what I did, and what changed."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {resumeData.caseStudies.map((cs, i) => (
            <Reveal key={cs.id} delay={(i % 2) * 0.06}>
              <article className="card flex h-full flex-col p-6">
                <p className="text-xs font-mono uppercase tracking-wider text-violet-700 dark:text-violet-300">{cs.tag}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{cs.title}</h3>

                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="font-medium text-slate-900 dark:text-slate-200">Problem</dt>
                    <dd className="text-slate-600 dark:text-slate-400">{cs.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-slate-900 dark:text-slate-200">What I did</dt>
                    <dd className="text-slate-600 dark:text-slate-400">{cs.approach}</dd>
                  </div>
                  <div className="rounded-xl border-l-2 border-emerald-500 bg-emerald-50 px-3 py-2 dark:bg-emerald-400/5">
                    <dt className="font-medium text-emerald-800 dark:text-emerald-300">Result</dt>
                    <dd className="text-slate-700 dark:text-slate-300">{cs.result}</dd>
                  </div>
                </dl>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {cs.stack.map(t => <Tag key={t}>{t}</Tag>)}
                  </div>
                  <AskButton question={cs.question} onAsk={onAskQuestion} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
