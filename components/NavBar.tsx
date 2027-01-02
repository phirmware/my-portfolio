'use client'

import { useEffect, useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const NAV_LINKS = [
  { id: 'approach', label: 'Approach' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function NavBar({ onOpenChat, activeSection }: { onOpenChat: () => void; activeSection: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      if (window.scrollY > 40) setIsOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Experience cards report their own ids (exp-*); treat them as "experience"
  const current = activeSection.startsWith('exp-') ? 'experience' : activeSection

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 backdrop-blur-md transition-colors duration-300 ${
        scrolled || isOpen
          ? 'border-b border-slate-200 bg-slate-50/85 dark:border-white/10 dark:bg-[#0b0e14]/85'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-slate-900">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" className="flex items-center gap-2.5 font-semibold text-slate-900 dark:text-white" aria-label="Chibuzor Ojukwu, back to top">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-sky-600 text-xs font-bold text-white">CO</span>
          <span className="hidden text-sm sm:inline">Chibuzor Ojukwu</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV_LINKS.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={current === link.id ? 'true' : undefined}
              className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                current === link.id
                  ? 'bg-slate-200/70 text-slate-900 dark:bg-white/10 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenChat}
            className="hidden items-center gap-1.5 rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors
                       hover:border-teal-600 hover:text-teal-700 sm:inline-flex dark:border-white/15 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Ask AI
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(o => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 md:hidden dark:text-slate-200"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-menu" className="border-t border-slate-200 px-5 pb-5 pt-2 md:hidden dark:border-white/10" aria-label="Mobile">
          {NAV_LINKS.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setIsOpen(false)}
              className="block border-b border-slate-200/70 py-3 text-base text-slate-700 dark:border-white/5 dark:text-slate-200"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => { setIsOpen(false); onOpenChat() }}
            className="mt-4 inline-flex items-center gap-2 text-base font-medium text-teal-700 dark:text-teal-300"
          >
            <Sparkles className="h-4 w-4" aria-hidden /> Ask my AI assistant
          </button>
        </nav>
      )}
    </header>
  )
}
