'use client'

import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { resumeData } from '@/lib/resume-data'
import { Reveal } from './ui'

const { contact } = resumeData

const LINKS = [
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: Linkedin, label: 'LinkedIn', value: `in/${contact.linkedinHandle}`, href: contact.linkedin },
  { icon: Github, label: 'GitHub', value: contact.githubHandle, href: contact.github },
]

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 pt-20 pb-10">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="card relative overflow-hidden p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-70"
              style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.14) 0%, transparent 70%)', filter: 'blur(30px)' }}
              aria-hidden
            />
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">Contact</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Let&apos;s talk</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
              I&apos;m always happy to talk about event-driven systems, reliability, and making LLM tooling you can trust.
              Email is the quickest way to reach me.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {LINKS.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-teal-600
                             dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-teal-400/60"
                >
                  <Icon className="h-5 w-5 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden />
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">{label}</span>
                    <span className="block truncate text-sm font-medium text-slate-900 dark:text-slate-100">{value}</span>
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPin className="h-4 w-4" aria-hidden /> {contact.location}
            </p>
          </div>
        </Reveal>

        <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-white/10 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Chibuzor Ojukwu</p>
          <p>Built with Next.js, Tailwind CSS and Framer Motion. Assistant runs on OpenAI.</p>
        </footer>
      </div>
    </section>
  )
}
