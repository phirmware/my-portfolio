'use client'

import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import NavBar from '@/components/NavBar'
import Hero from '@/components/Hero'
import HowIWork from '@/components/HowIWork'
import SelectedWork from '@/components/SelectedWork'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import About from '@/components/About'
import Contact from '@/components/Contact'
import FloatingAIChat from '@/components/FloatingAIChat'
import { useActiveSection } from '@/hooks/useActiveSection'

// Top-level sections plus individual experience cards. IntersectionObserver
// picks whichever is most visible, so the chat can suggest relevant questions.
const SECTION_IDS = [
  'hero',
  'approach',
  'work',
  'experience',
  'projects',
  'about',
  'contact',
  'exp-iag',
  'exp-outlier',
  'exp-stubenefits',
  'exp-tizeti',
]

export default function Home() {
  // Closed by default so the chat never covers the hero, especially on mobile
  const [aiOpen, setAiOpen] = useState(false)
  const [pendingQuestion, setPendingQuestion] = useState<string | undefined>()

  const activeSection = useActiveSection(SECTION_IDS, 'hero')

  const handleAskQuestion = useCallback((question: string) => {
    setPendingQuestion(question)
    setAiOpen(true)
  }, [])

  const handleOpenChat = useCallback(() => setAiOpen(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <NavBar onOpenChat={handleOpenChat} activeSection={activeSection} />

      <main id="main" className="min-h-screen">
        <Hero onOpenChat={handleOpenChat} />
        <HowIWork />
        <SelectedWork onAskQuestion={handleAskQuestion} />
        <Experience />
        <Projects onAskQuestion={handleAskQuestion} />
        <About />
        <Contact />
      </main>

      <FloatingAIChat
        isOpen={aiOpen}
        onToggle={() => setAiOpen(o => !o)}
        activeSection={activeSection}
        pendingQuestion={pendingQuestion}
        onClearPendingQuestion={() => setPendingQuestion(undefined)}
      />
    </MotionConfig>
  )
}
