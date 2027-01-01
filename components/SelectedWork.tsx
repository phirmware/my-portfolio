'use client'

import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { resumeData, type CaseStudy } from '@/lib/resume-data'
import { AskButton, Reveal, SectionHeader, Tag } from './ui'

function Signals({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Staff signals">
      {items.map(s => (
        <li
          key={s}
          className="rounded-full border border-amber-300/70 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-900
                     dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-200"
        >
          {s}
        </li>
      ))}
    </ul>
  )
}

function Status({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800
                     dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
      {text}
    </span>
  )
}

function Sections({ cs, columns }: { cs: CaseStudy; columns?: boolean }) {
  return (
    <dl className={columns ? 'grid gap-x-10 gap-y-5 md:grid-cols-2' : 'space-y-4'}>
      {cs.sections.map(sec => (
        <div key={sec.label} className={sec.label === 'Result' ? 'rounded-xl border-l-2 border-teal-500 bg-teal-50/70 px-3 py-2 dark:bg-teal-400/5' : ''}>
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{sec.label}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{sec.text}</dd>
        </div>
      ))}
    </dl>
  )
}

function Featured({ cs, onAsk }: { cs: CaseStudy; onAsk: (q: string) => void }) {
  return (
    <article id={`case-${cs.id}`} className="card scroll-mt-24 overflow-hidden">
      <div className="grid gap-8 border-b border-slate-200 p-6 sm:p-8 lg:grid-cols-[1.5fr_1fr] dark:border-white/10">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">Featured · {cs.title}</span>
            <Status text={cs.status} />
          </div>
          <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl dark:text-white">{cs.headline}</h3>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">{cs.summary}</p>
          <div className="mt-5">
            <Signals items={cs.signals} />
          </div>
        </div>
        {cs.metric && (
          <div className="flex flex-col justify-center rounded-2xl bg-slate-900 p-6 text-white dark:bg-white/[0.06]">
            <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">{cs.metric.value}</span>
            <span className="mt-2 text-sm text-slate-300">{cs.metric.label}</span>
            <span className="mt-4 text-xs text-slate-400">About 82% fewer, with no extra false matches and a higher threshold.</span>
          </div>
        )}
      </div>
      <div className="p-6 sm:p-8">
        <Sections cs={cs} columns />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">{cs.stack.map(t => <Tag key={t}>{t}</Tag>)}</div>
          <AskButton question={cs.question} onAsk={onAsk} />
        </div>
      </div>
    </article>
  )
}

function CaseCard({ cs, onAsk }: { cs: CaseStudy; onAsk: (q: string) => void }) {
  const [open, setOpen] = useState(false)

  // Open automatically when someone follows a link to this case study
  useEffect(() => {
    const check = () => { if (window.location.hash === `#case-${cs.id}`) setOpen(true) }
    check()
    window.addEventListener('hashchange', check)
    return () => window.removeEventListener('hashchange', check)
  }, [cs.id])

  return (
    <article id={`case-${cs.id}`} className="card flex scroll-mt-24 flex-col p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">{cs.title}</span>
        <Status text={cs.status} />
      </div>
      <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-slate-900 dark:text-white">{cs.headline}</h3>
      {cs.metric && (
        <p className="mt-3 flex items-baseline gap-2">
          <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{cs.metric.value}</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">{cs.metric.label}</span>
        </p>
      )}
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{cs.summary}</p>
      <div className="mt-4">
        <Signals items={cs.signals} />
      </div>

      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls={`case-${cs.id}-details`}
        className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-teal-700 hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-100"
      >
        {open ? 'Hide the details' : 'Read the decision and trade-offs'}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>

      <div id={`case-${cs.id}-details`} hidden={!open} className="mt-4 border-t border-slate-200 pt-4 dark:border-white/10">
        <Sections cs={cs} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
        <div className="flex flex-wrap gap-1.5">{cs.stack.map(t => <Tag key={t}>{t}</Tag>)}</div>
        <AskButton question={cs.question} onAsk={onAsk} />
      </div>
    </article>
  )
}

export default function SelectedWork({ onAskQuestion }: { onAskQuestion: (q: string) => void }) {
  const featured = resumeData.caseStudies.filter(c => c.featured)
  const rest = resumeData.caseStudies.filter(c => !c.featured)

  return (
    <section id="work" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Selected work"
          title="Problems worth fixing"
          intro="From my current role on Avios currency and exchange at IAG Loyalty. Each one leads with the outcome; open it for the decision, the trade-offs and how it shipped."
        />

        <div className="space-y-5">
          {featured.map(cs => (
            <Reveal key={cs.id}>
              <Featured cs={cs} onAsk={onAskQuestion} />
            </Reveal>
          ))}
          <div className="grid items-start gap-5 md:grid-cols-2">
            {rest.map((cs, i) => (
              <Reveal key={cs.id} delay={(i % 2) * 0.06}>
                <CaseCard cs={cs} onAsk={onAskQuestion} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
