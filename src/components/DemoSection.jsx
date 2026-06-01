import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Send, RefreshCw } from 'lucide-react'

const scenarios = [
  {
    label: 'First text back',
    emoji: '📱',
    messages: [
      { role: 'user', text: "I don't know how to text her back. It's been 2 days." },
      { role: 'ai', text: "Two days isn't a disaster — it's just a pause. Re-open with something real: reference what you two talked about and add a light question. Avoid over-explaining the delay. Try: \"Been thinking about what you said about [topic] — are you actually into that or just saying it? 😏\"" },
      { role: 'user', text: "What if she's already moved on?" },
      { role: 'ai', text: "She hasn't. If she had, she wouldn't have left the door open with that last text. The fear you're feeling isn't intuition — it's anxiety. Send the message. Worst case? You know. Best case? You start something real. 💜" },
    ]
  },
  {
    label: 'Preparing for date 1',
    emoji: '🌹',
    messages: [
      { role: 'user', text: "I have a first date tomorrow. Coffee. I always freeze up." },
      { role: 'ai', text: "Freezing happens when you're in your head instead of in the moment. Your job isn't to impress — it's to be genuinely curious. Prepare 3 'story-starters' based on her profile/texts. People love talking about themselves." },
      { role: 'user', text: "She's really into travel and photography. Ideas?" },
      { role: 'ai', text: "Perfect. Ask: \"What's one place that actually surprised you?\" Follow with: \"Would you go back or is it a one-time thing?\" — that second question shows you're actually listening, not just waiting to talk. That's rare. That's attractive. ✨" },
    ]
  },
  {
    label: 'After a great date',
    emoji: '✨',
    messages: [
      { role: 'user', text: "We just got back from our first date and it went SO well. What do I say now?" },
      { role: 'ai', text: "Send a text within 30 mins, while the energy is still alive. Not 'had fun tonight' — that's basic. Try something specific: reference a moment from the date. \"That thing you said about [X] is still stuck in my head.\" Makes her feel seen. 🔥" },
      { role: 'user', text: "She already texted me! She said she had a great time too." },
      { role: 'ai', text: "She's interested — don't overthink it. Respond warm, specific, and end with a soft invite: \"Me too, honestly more than I expected. We should do [something specific] next — you down?\" Confident, not desperate. That's the sweet spot. 💫" },
    ]
  }
]

export default function DemoSection() {
  const [activeScenario, setActiveScenario] = useState(0)
  const scenario = scenarios[activeScenario]

  return (
    <section id="demo" className="relative py-24 overflow-hidden">
      <div className="blob w-[600px] h-[400px] bg-aura-blue-electric/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="section-label mb-4">See it in action</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Your AI coach,{' '}
            <span className="gradient-text">live.</span>
          </h2>
          <p className="text-white/50 max-w-md mx-auto">
            Real conversations. Real coaching. Pick a scenario and see how DateMentor guides you.
          </p>
        </motion.div>

        {/* Scenario selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {scenarios.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setActiveScenario(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                activeScenario === i
                  ? 'bg-gradient-to-r from-aura-purple to-aura-blue-electric text-white shadow-lg shadow-aura-purple/30'
                  : 'glass-card text-white/50 hover:text-white hover:border-aura-purple/30'
              }`}
            >
              <span>{s.emoji}</span>
              {s.label}
            </button>
          ))}
        </div>

        {/* Chat window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="glass-card overflow-hidden">
            {/* Chat header */}
            <div className="px-6 py-4 border-b border-white/8 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-aura-purple to-aura-blue-electric flex items-center justify-center animate-pulse-glow">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm font-display">DateMentor AI Coach</p>
                <p className="text-emerald-400 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  Ready to guide you
                </p>
              </div>
              <div className="ml-auto">
                <button
                  onClick={() => setActiveScenario(activeScenario)}
                  className="text-white/30 hover:text-white/70 transition-colors"
                >
                  <RefreshCw size={14} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScenario}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="p-6 space-y-4"
              >
                {scenario.messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {msg.role === 'ai' && (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-aura-purple to-aura-blue-electric flex items-center justify-center shrink-0 mt-1">
                        <Sparkles size={11} className="text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed rounded-2xl ${
                        msg.role === 'user'
                          ? 'chat-bubble-user text-white/80 rounded-br-sm'
                          : 'chat-bubble-ai text-white rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Input bar */}
            <div className="px-6 pb-6">
              <div className="flex items-center gap-3 bg-white/5 rounded-2xl px-4 py-3 border border-white/8">
                <input
                  type="text"
                  placeholder="Type your situation..."
                  className="flex-1 bg-transparent text-sm text-white/70 placeholder-white/25 outline-none"
                  readOnly
                />
                <button className="w-8 h-8 rounded-xl bg-gradient-to-br from-aura-purple to-aura-blue-electric flex items-center justify-center hover:scale-110 transition-transform">
                  <Send size={13} className="text-white" />
                </button>
              </div>
              <p className="text-center text-white/20 text-xs mt-3 font-mono">
                * Interactive demo — sign up to chat live
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
