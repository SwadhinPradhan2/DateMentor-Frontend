import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: "Is DateMentor a dating app?",
    a: "No — DateMentor is not a dating app. We don't match people. We coach you on how to communicate, connect, and show up better in your conversations, texting, and dates. Think of it as a personal trainer, but for your emotional and communication skills.",
  },
  {
    q: "Is my data private and secure?",
    a: "Absolutely. Your conversations with DateMentor are end-to-end encrypted and never shared with third parties. Your personal data is never used to train public AI models. You can delete everything at any time.",
  },
  {
    q: "How is DateMentor different from ChatGPT?",
    a: "DateMentor is purpose-built for relationship and communication coaching. It has emotional intelligence training, a memory system that tracks your growth, scenario-based practice, and actionable coaching — not just generic chat. It knows your patterns, your fears, and your progress.",
  },
  {
    q: "Can I use it if I'm already in a relationship?",
    a: "Yes! Many users use DateMentor to improve communication with their partner — having difficult conversations, expressing needs better, or working through emotional patterns. It's for anyone who wants to communicate more deeply.",
  },
  {
    q: "What does the Voice AI feature do?",
    a: "Voice AI lets you practice conversations out loud. You speak, DateMentor responds — coaching you on tone, word choice, emotional delivery, and timing. It's especially useful for practicing nervewracking conversations before they happen in real life.",
  },
  {
    q: "How quickly will I see results?",
    a: "Most users report feeling noticeably more confident in their texting and conversations within 1-2 weeks of regular practice. The AI tracks your progress and shows you your communication score improving over time.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes, always. No lock-ins, no hoops to jump through. Cancel anytime from your account settings. Your free tier access remains forever.",
  },
]

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className={`glass-card overflow-hidden transition-all duration-300 ${isOpen ? 'border-aura-purple/30' : ''}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
      >
        <span className={`font-display font-semibold text-base transition-colors ${isOpen ? 'text-white' : 'text-white/75'}`}>
          {item.q}
        </span>
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen
              ? 'bg-gradient-to-br from-aura-purple to-aura-blue-electric'
              : 'bg-white/8 border border-white/10'
          }`}
        >
          {isOpen
            ? <Minus size={14} className="text-white" />
            : <Plus size={14} className="text-white/60" />
          }
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="px-6 pb-6 text-white/50 text-sm leading-relaxed border-t border-white/5 pt-4">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="relative py-24 overflow-hidden">
      <div className="blob w-[400px] h-[400px] bg-aura-purple/15 bottom-0 right-0" />

      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">Got questions?</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            We've got{' '}
            <span className="gradient-text">answers.</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <FAQItem
                item={item}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/35 text-sm mt-10"
        >
          Still have questions?{' '}
          <a href="mailto:hello@DateMentor.ai" className="text-aura-purple hover:text-white transition-colors">
            hello@DateMentor.ai
          </a>
        </motion.p>
      </div>
    </section>
  )
}
