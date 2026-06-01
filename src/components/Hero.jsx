import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Sparkles, Heart, MessageCircle } from 'lucide-react'

const chatMessages = [
  { role: 'user', text: "I don't know how to text her back..." },
  { role: 'ai', text: "Take a breath. Let's flip the script — try playful confidence instead of overthinking it. 💜" },
  { role: 'user', text: "What do I say after a long silence?" },
  { role: 'ai', text: "Own it with humor: \"My thumbs were on vacation.\" Then pivot to something you both care about." },
  { role: 'user', text: "She said she had fun on our first date!" },
  { role: 'ai', text: "That's your green light. Suggest something more specific for next time — she's waiting for the lead. ✨" },
]

function ChatPreview() {
  const [visible, setVisible] = useState([])
  const [typing, setTyping] = useState(false)
  const indexRef = useRef(0)

  useEffect(() => {
    const addNext = () => {
      if (indexRef.current >= chatMessages.length) {
        setTimeout(() => {
          indexRef.current = 0
          setVisible([])
          setTyping(false)
          setTimeout(addNext, 600)
        }, 3000)
        return
      }
      const msg = chatMessages[indexRef.current]
      if (msg.role === 'ai') {
        setTyping(true)
        setTimeout(() => {
          setTyping(false)
          setVisible(prev => [...prev, msg])
          indexRef.current++
          setTimeout(addNext, 1400)
        }, 1200)
      } else {
        setVisible(prev => [...prev, msg])
        indexRef.current++
        setTimeout(addNext, 800)
      }
    }
    const t = setTimeout(addNext, 800)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="glass-card p-5 w-full max-w-sm mx-auto relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-white/8 mb-4">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-aura-purple to-aura-blue-electric flex items-center justify-center">
          <Sparkles size={14} className="text-white" />
        </div>
        <div>
          <p className="text-white text-sm font-semibold font-display">Maya💞</p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 text-xs">Active coach</span>
          </div>
        </div>
        <div className="ml-auto flex gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
      </div>

      {/* Messages */}
      <div className="space-y-3 min-h-[220px]">
        {visible.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'chat-bubble-user text-white/85'
                  : 'chat-bubble-ai text-white'
              }`}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}

        {typing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="chat-bubble-ai px-4 py-3">
              <div className="flex gap-1 items-center">
                {[0, 0.2, 0.4].map((delay, i) => (
                  <motion.span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-aura-purple"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.5, delay, repeat: Infinity }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Bar */}
      <div className="mt-4 flex items-center gap-2 bg-white/5 rounded-full px-4 py-2.5 border border-white/8">
        <MessageCircle size={14} className="text-white/30 shrink-0" />
        <span className="text-white/25 text-sm flex-1">Ask your coach anything...</span>
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-aura-purple to-aura-blue-electric flex items-center justify-center">
          <ArrowRight size={12} className="text-white" />
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background blobs */}
      <div className="blob w-[600px] h-[600px] bg-aura-purple/20 top-[-100px] left-[-200px]" />
      <div className="blob w-[500px] h-[500px] bg-aura-blue-electric/15 top-[100px] right-[-150px]" />
      <div className="blob w-[400px] h-[400px] bg-aura-pink/10 bottom-[-50px] left-[30%]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left: Copy */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8 rounded-full"
          >
            <Sparkles size={13} className="text-aura-purple" />
            <span className="section-label">AI Relationship Coach</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="text-white/40 text-[11px] font-mono">v2.0 now live</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6"
          >
            Dating is hard.{' '}
            <br />
            <span className="gradient-text">Talking</span>{' '}
            shouldn't be.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-white/55 text-lg lg:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10"
          >
            Your personal AI coach for conversations, texting confidence, and emotional intelligence. Practice before the real thing — and show up as your best self.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a
              href="#pricing"
              className="glow-button text-white font-semibold px-8 py-4 rounded-full text-base inline-flex items-center justify-center gap-2"
            >
              <span>Start Practicing</span>
              <ArrowRight size={16} />
            </a>
            <a
              href="#demo"
              className="outline-button text-white font-medium px-8 py-4 rounded-full text-base inline-flex items-center justify-center gap-2"
            >
              <Play size={15} className="text-aura-purple" />
              Watch Demo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex items-center gap-6 justify-center lg:justify-start"
          >
            <div className="flex -space-x-2">
              {['#9B5DE5', '#00D4FF', '#F72585', '#FFB800', '#34D399'].map((c, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-aura-dark"
                  style={{ background: `linear-gradient(135deg, ${c}, ${c}99)` }}
                />
              ))}
            </div>
            <div>
              <p className="text-white text-sm font-semibold">
                <span className="gradient-text-blue">48,000+</span> conversations coached
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                {[...Array(5)].map((_, i) => (
                  <Heart key={i} size={10} className="text-aura-pink fill-aura-pink" />
                ))}
                <span className="text-white/40 text-xs ml-1">4.9/5 rating</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Chat Preview */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Glow behind card */}
            <div className="absolute inset-0 bg-aura-purple/20 rounded-3xl blur-3xl scale-110" />

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-5 -left-8 glass-card px-3 py-2 flex items-center gap-2 z-10"
            >
              <span className="text-lg">💬</span>
              <span className="text-white text-xs font-semibold">Reply suggested</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-5 -right-6 glass-card px-3 py-2 flex items-center gap-2 z-10"
            >
              <span className="text-lg">✨</span>
              <span className="text-white text-xs font-semibold">Confidence +24%</span>
            </motion.div>

            <div className="relative z-10">
              <ChatPreview />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="section-label">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-white/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}
