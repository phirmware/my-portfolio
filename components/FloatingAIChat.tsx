'use client'

import { useChat } from 'ai/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Send, Bot, User, X, RotateCcw, MessageCircle, Sparkles } from 'lucide-react'
import { type Message } from 'ai'

const GREETING: Message = {
  id: 'greeting',
  role: 'assistant',
  content:
    "Hi, I'm Chibuzor's AI assistant. Ask me about his work, projects or background. I only answer from what he's written about himself, so if I don't know, I'll say so.",
  createdAt: new Date(),
}

// 5 seconds after the last question, an email notification fires
const NOTIFY_DEBOUNCE_MS = 5_000
import { useRateLimit, MAX_QUESTIONS } from '@/hooks/useRateLimit'

// ---- Context entry shape ----
interface ContextEntry {
  label: string
  color: string
  questions: [string, string, string]
}

// ---- Suggested questions per section ----
const SECTION_CONTEXT: Record<string, ContextEntry> = {
  approach: {
    label: 'How I work',
    color: '#2dd4bf',
    questions: [
      'How does he decide which problems are worth fixing?',
      'How does he roll out risky changes safely?',
      'How does he get other teams on board?',
    ],
  },
  hero: {
    label: 'Home',
    color: '#2dd4bf',
    questions: [
      'Give me the 30-second version of his background',
      'What kind of problems does he like working on?',
      'How does he use AI in his day job?',
    ],
  },
  work: {
    label: 'Selected work',
    color: '#38bdf8',
    questions: [
      'How did he improve identity name matching?',
      'Why did he move from dual writes to change data capture?',
      'How does he make event processing exactly-once?',
    ],
  },
  experience: {
    label: 'Experience',
    color: '#818cf8',
    questions: [
      'What does he work on at IAG Loyalty?',
      'Which airline programmes does his work cover?',
      'What did he do before IAG Loyalty?',
    ],
  },
  projects: {
    label: 'Projects',
    color: '#38bdf8',
    questions: [
      'What is RAGBench and why did he build it?',
      'How does i-human model memory?',
      'What did he learn from building Clouddley?',
    ],
  },
  about: {
    label: 'About',
    color: '#fbbf24',
    questions: [
      'How did he get into software engineering?',
      'Why backend rather than frontend?',
      'How does he approach system design?',
    ],
  },
  contact: {
    label: 'Contact',
    color: '#fbbf24',
    questions: [
      "What's the best way to reach him?",
      'What topics is he happy to talk about?',
      'Does he mentor other engineers?',
    ],
  },
  'exp-iag': {
    label: 'IAG Loyalty',
    color: '#2dd4bf',
    questions: [
      'What does he work on at IAG Loyalty?',
      'Tell me about the partner webhook platform',
      'How did partner onboarding go from 4 months to 1?',
    ],
  },
  'exp-outlier': {
    label: 'Outlier.org',
    color: '#38bdf8',
    questions: [
      'What did he build at Outlier.org?',
      'Why did his migration pipelines need to be idempotent?',
      'What did he automate on GCP?',
    ],
  },
  'exp-stubenefits': {
    label: 'Stubenefits',
    color: '#818cf8',
    questions: [
      'What did he build at Stubenefits?',
      'How did he cut unauthorised access by 95%?',
      'How did he integrate Stripe and Plaid?',
    ],
  },
  'exp-tizeti': {
    label: 'Tizeti',
    color: '#fbbf24',
    questions: [
      'What did he do on the Magma project at Tizeti?',
      'How did he get into Kubernetes?',
      'What monitoring tools did he build at Tizeti?',
    ],
  },
}

interface FloatingAIChatProps {
  isOpen: boolean
  onToggle: () => void
  activeSection: string
  pendingQuestion?: string
  onClearPendingQuestion?: () => void
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-teal-400"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  )
}

function RateLimitedInput({ secondsLeft }: { secondsLeft: number }) {
  const progress = ((300 - secondsLeft) / 300) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 space-y-3 text-center"
    >
      {/* Fun blocked message */}
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-2xl"
      >
        🤖
      </motion.div>
      <p className="text-xs text-slate-400 leading-relaxed">
        <span className="text-white font-semibold">Whoa, easy there!</span> Even AI assistants need
        a breather after {MAX_QUESTIONS} questions. I&apos;ll be back in{' '}
        <span className="text-teal-400 font-bold tabular-nums">
          {secondsLeft >= 60
            ? `${Math.ceil(secondsLeft / 60)}m`
            : `${secondsLeft}s`}
        </span> ⏳
      </p>

      {/* Countdown progress bar */}
      <div className="h-1 rounded-full bg-white/8 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'linear' }}
        />
      </div>

      <p className="text-xs text-slate-600">
        Pro tip: use this time to scroll through the projects section 👆
      </p>
    </motion.div>
  )
}

export default function FloatingAIChat({
  isOpen,
  onToggle,
  activeSection,
  pendingQuestion,
  onClearPendingQuestion,
}: FloatingAIChatProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const pendingHandled = useRef(false)
  const notifyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastSentCountRef = useRef(0)

  const { isBlocked, secondsLeft, questionsLeft, increment } = useRateLimit()

  const ctx: ContextEntry = SECTION_CONTEXT[activeSection] ?? SECTION_CONTEXT['hero']

  const { messages, input, handleInputChange, handleSubmit, isLoading, setInput, setMessages, error } =
    useChat({
      api: '/api/ask',
      body: { section: activeSection },
      initialMessages: [GREETING],
    })

  // Auto-scroll the message list only (scrollIntoView would also scroll the page)
  useEffect(() => {
    const list = messagesEndRef.current?.parentElement
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' })
  }, [messages, error])

  // Handle a pending question piped in from a project card
  useEffect(() => {
    if (pendingQuestion && !pendingHandled.current) {
      pendingHandled.current = true
      setInput(pendingQuestion)
      setTimeout(() => {
        document.getElementById('floating-chat-form')?.dispatchEvent(
          new Event('submit', { cancelable: true, bubbles: true })
        )
      }, 300)
    }
    if (!pendingQuestion) pendingHandled.current = false
  }, [pendingQuestion, setInput])

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen && !isBlocked) setTimeout(() => inputRef.current?.focus(), 350)
  }, [isOpen, isBlocked])

  // Debounced email notification
  // Fires 5 seconds after the last question. Timer resets on every new question.
  // lastSentCountRef tracks how many questions were included in the last email,
  // so follow-up emails only contain new questions — no duplicates.
  useEffect(() => {
    const userMessages = messages.filter(m => m.role === 'user')
    if (userMessages.length <= lastSentCountRef.current) return

    if (notifyTimerRef.current) clearTimeout(notifyTimerRef.current)

    notifyTimerRef.current = setTimeout(async () => {
      const newQuestions = userMessages
        .slice(lastSentCountRef.current)
        .map(m => (typeof m.content === 'string' ? m.content : ''))
        .filter(Boolean)

      if (newQuestions.length === 0) return
      lastSentCountRef.current = userMessages.length

      try {
        await fetch('/api/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ questions: newQuestions }),
        })
      } catch {
        // Non-critical — silently ignore
      }
    }, NOTIFY_DEBOUNCE_MS)

    return () => {
      if (notifyTimerRef.current) clearTimeout(notifyTimerRef.current)
    }
  }, [messages])

  // Wrapped submit — checks rate limit before sending
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (isBlocked || !input.trim() || isLoading) return
    increment()
    handleSubmit(e)
  }

  function handleContextQuestion(q: string) {
    if (isBlocked) return
    setInput(q)
    inputRef.current?.focus()
  }

  // Don't count the greeting as unread
  const unreadCount = messages.filter(m => m.role === 'assistant' && m.id !== 'greeting').length

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {/* ---- Chat panel ---- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="w-[calc(100vw-2rem)] max-w-sm sm:max-w-96 rounded-2xl overflow-hidden
                       shadow-2xl shadow-black/50 border border-white/10 flex flex-col
                       max-h-[70dvh] sm:max-h-[calc(100dvh-7rem)]"
            style={{
              background: 'rgba(13, 17, 24, 0.97)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              transformOrigin: 'bottom right',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3
                            bg-gradient-to-r from-teal-500/10 to-indigo-500/10
                            border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-sm font-semibold text-white">Ask about Chibuzor</span>
                              </div>
              <div className="flex items-center gap-3">
                {/* Questions-left indicator */}
                {!isBlocked && (
                  <span className="text-xs text-slate-600 font-mono">
                    {questionsLeft}/{MAX_QUESTIONS} left
                  </span>
                )}
                {messages.length > 1 && (
                  <button
                    onClick={() => {
                      setMessages([GREETING])
                      onClearPendingQuestion?.()
                      pendingHandled.current = false
                    }}
                    className="p-1 text-slate-600 hover:text-slate-400 transition-colors"
                    title="Reset chat"
                    aria-label="Reset chat"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  onClick={onToggle}
                  aria-label="Close chat"
                  className="p-1 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Section context bar — updates as user scrolls/browses */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="px-4 py-3 border-b border-white/5 space-y-2"
              >
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" style={{ color: ctx.color }} />
                  <span className="text-xs font-mono text-slate-500">
                    Browsing:{' '}
                    <span className="font-semibold" style={{ color: ctx.color }}>
                      {ctx.label}
                    </span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ctx.questions.map(q => (
                    <button
                      key={q}
                      onClick={() => handleContextQuestion(q)}
                      disabled={isBlocked}
                      className="px-2.5 py-1 text-xs rounded-full border transition-all duration-150
                                 bg-white/3 text-slate-400 hover:text-white hover:bg-white/8
                                 disabled:opacity-30 disabled:cursor-not-allowed"
                      style={{ borderColor: `${ctx.color}30` }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Messages — flex-1 + min-h-0 lets this shrink when the panel hits
                its max-height, keeping the input always visible at the bottom.
                overscroll-contain stops the page from scrolling when the chat
                reaches the top/bottom of its own scroll on mobile. */}
            <div
              className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3"
              style={{ WebkitOverflowScrolling: 'touch', overscrollBehavior: 'contain' }}
            >

              <AnimatePresence initial={false}>
                {messages.map((message, idx) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex items-end gap-2 ${
                      message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        message.role === 'user'
                          ? 'bg-gradient-to-br from-indigo-500 to-indigo-600'
                          : 'bg-gradient-to-br from-teal-500/20 to-indigo-500/20 border border-teal-400/30'
                      }`}
                    >
                      {message.role === 'user' ? (
                        <User className="w-3 h-3 text-white" />
                      ) : (
                        <Bot className="w-3 h-3 text-teal-400" />
                      )}
                    </div>
                    <div
                      className={`max-w-[80%] rounded-xl px-3 py-2 text-[13px] leading-relaxed whitespace-pre-wrap ${
                        message.role === 'user'
                          ? 'bg-gradient-to-br from-teal-600 to-indigo-600 text-white rounded-br-sm'
                          : 'bg-white/5 border border-white/8 text-slate-300 rounded-bl-sm'
                      } ${
                        message.role === 'assistant' && isLoading && idx === messages.length - 1
                          ? 'typing-cursor'
                          : ''
                      }`}
                    >
                      {message.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isLoading && messages[messages.length - 1]?.role === 'user' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end gap-2"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-500/20 to-indigo-500/20 border border-teal-400/30 flex items-center justify-center shrink-0">
                    <Bot className="w-3 h-3 text-teal-400" />
                  </div>
                  <div className="bg-white/5 border border-white/8 rounded-xl rounded-bl-sm">
                    <TypingDots />
                  </div>
                </motion.div>
              )}

              {error && !isLoading && (
                <p role="alert" className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-[13px] leading-relaxed text-amber-200">
                  Sorry, I couldn&apos;t answer that just now. Please try again, or email Chibuzor at{' '}
                  <a href="mailto:chibuzor.ojukwu@gmail.com" className="underline">chibuzor.ojukwu@gmail.com</a>.
                </p>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input area — swaps to rate-limit UI when blocked */}
            <div className="border-t border-white/5">
              <AnimatePresence mode="wait">
                {isBlocked ? (
                  <motion.div
                    key="blocked"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <RateLimitedInput secondsLeft={secondsLeft} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="input"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-3"
                  >
                    <form id="floating-chat-form" onSubmit={onSubmit} className="flex items-center gap-2">
                      <input
                        ref={inputRef}
                        value={input}
                        onChange={handleInputChange}
                        placeholder="Ask something..."
                        aria-label="Your question"
                        disabled={isLoading}
                        className="flex-1 px-3 py-2 rounded-xl text-base sm:text-xs
                                   bg-white/5 border border-white/8 text-white placeholder-slate-600
                                   focus:outline-none focus:border-teal-400/40 focus:ring-1 focus:ring-teal-400/15
                                   disabled:opacity-50 transition-colors"
                        maxLength={500}
                      />
                      <motion.button
                        type="submit"
                        aria-label="Send"
                        disabled={isLoading || !input.trim()}
                        className="p-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white
                                   disabled:opacity-40 disabled:cursor-not-allowed
                                   hover:from-teal-400 hover:to-indigo-500 transition-all duration-200"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Send className="w-3.5 h-3.5" />
                      </motion.button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---- "Chat with me" label — visible when panel is closed ---- */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            className="hidden sm:flex items-center self-end mb-1"
          >
            <button
              onClick={onToggle}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium
                         bg-white border border-slate-200 text-slate-700 hover:text-slate-900
                         dark:bg-[#0f1320] dark:border-white/10 dark:text-slate-300 dark:hover:text-white
                         hover:border-teal-400/50 transition-all duration-200 shadow-lg"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse shrink-0" />
              Ask my AI assistant
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---- Floating toggle button ---- */}
      <motion.button
        onClick={onToggle}
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={isOpen}
        className="relative w-14 h-14 rounded-full flex items-center justify-center
                   bg-gradient-to-br from-teal-500 to-indigo-600
                   shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50
                   transition-shadow duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X className="w-6 h-6 text-white" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <MessageCircle className="w-6 h-6 text-white" />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Unread response badge */}
        {!isOpen && unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-teal-400 text-slate-900
                       text-xs font-bold flex items-center justify-center"
          >
            {unreadCount}
          </motion.span>
        )}

      </motion.button>
    </div>
  )
}
