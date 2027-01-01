'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'

export function SectionHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string
  title: string
  intro?: string
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="text-xs font-mono uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">{eyebrow}</p>
      <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">{intro}</p>}
    </div>
  )
}

/** Fades content up once as it enters the viewport. Respects reduced motion via MotionConfig. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

/** Always-visible "ask the assistant" button. Works on touch screens, unlike hover overlays. */
export function AskButton({ question, onAsk }: { question: string; onAsk: (q: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onAsk(question)}
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium
                 text-slate-700 transition-colors hover:border-teal-600 hover:text-teal-700
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500
                 dark:border-white/15 dark:text-slate-300 dark:hover:border-teal-400/60 dark:hover:text-teal-300"
      aria-label={`Ask the AI assistant: ${question}`}
    >
      <MessageCircle className="h-3.5 w-3.5" aria-hidden />
      Ask about this
    </button>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600
                     dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
      {children}
    </span>
  )
}
