'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from 'lucide-react'
import { resumeData } from '@/lib/resume-data'

const { contact } = resumeData

const SOCIALS = [
  { href: contact.github, icon: Github, label: 'GitHub' },
  { href: contact.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: `mailto:${contact.email}`, icon: Mail, label: 'Email' },
]

export default function Hero({ onOpenChat }: { onOpenChat: () => void }) {
  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
  }

  return (
    <section id="hero" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      {/* Background: soft grid and one glow, kept quiet so the text leads */}
      <div className="pointer-events-none absolute inset-0 dot-grid" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-60 dark:opacity-100"
        style={{ background: 'radial-gradient(ellipse, rgba(34,211,238,0.14) 0%, rgba(139,92,246,0.08) 45%, transparent 70%)', filter: 'blur(40px)' }}
        aria-hidden
      />

      <motion.div
        className="relative mx-auto max-w-5xl px-5 sm:px-8"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.p variants={item} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
          {resumeData.currentRole}
        </motion.p>

        <motion.h1 variants={item} className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
          Chibuzor Ojukwu
        </motion.h1>

        <motion.p variants={item} className="mt-5 max-w-3xl text-xl leading-snug text-slate-800 sm:text-2xl dark:text-slate-200">
          {resumeData.headline}
        </motion.p>

        <motion.p variants={item} className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {resumeData.intro}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500
                       dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            See selected work <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
          <button
            type="button"
            onClick={onOpenChat}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-cyan-600 hover:text-cyan-700
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500
                       dark:border-white/20 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <Sparkles className="h-4 w-4" aria-hidden /> Ask my AI assistant
          </button>
          <div className="ml-1 flex items-center gap-1">
            {SOCIALS.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-full p-2.5 text-slate-500 transition-colors hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Icon className="h-5 w-5" aria-hidden />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Proof points, all from the CV */}
        <motion.dl variants={item} className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-4 dark:border-white/10 dark:bg-white/10">
          {resumeData.stats.map(stat => (
            <div key={stat.label} className="bg-white p-4 sm:p-5 dark:bg-[#0b0f1a]">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">{stat.value}</span>
                <span className="mt-1 block text-xs leading-snug text-slate-500 sm:text-sm dark:text-slate-400">{stat.label}</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}
