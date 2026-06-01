import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Zap, Heart, Users } from 'lucide-react'

const benefits = [
  {
    icon: Shield,
    title: 'Reduce anxiety',
    description: "Stop replaying scenarios in your head at 2am. Practice them with your coach instead. Anxiety shrinks when you're prepared.",
    metric: '87% report lower dating anxiety',
    color: '#9B5DE5',
  },
  {
    icon: Zap,
    title: 'Improve confidence',
    description: "Confidence isn't something you have — it's something you build. DateMentor gives you the reps that turn nerves into poise.",
    metric: '94% feel more self-assured',
    color: '#00D4FF',
  },
  {
    icon: Heart,
    title: 'Communicate deeper',
    description: "Words create worlds. Learn to express yourself clearly, vulnerably, and memorably — in ways that actually land.",
    metric: '3x deeper conversations reported',
    color: '#F72585',
  },
  {
    icon: Users,
    title: 'Build real connections',
    description: "The goal isn't to perform. It's to connect. DateMentor strips away the performance anxiety so the real you can show up.",
    metric: 'Used before 12,000+ first dates',
    color: '#34D399',
  },
]

export default function WhyDateMentor() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-aura-purple/15 top-0 left-[-150px]" />
      <div className="blob w-[400px] h-[400px] bg-aura-pink/10 bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Headline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label mb-4">Why it works</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              The coach you never had,{' '}
              <span className="gradient-text">finally here.</span>
            </h2>
            <p className="text-white/55 text-lg leading-relaxed mb-8">
              Most people struggle with dating not because they're unlovable — but because no one ever taught them how to communicate emotionally. DateMentor changes that.
            </p>

            {/* Visual pill */}
            <div className="glass-card p-6 inline-block">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-aura-purple/30 to-aura-blue-electric/20 flex items-center justify-center border border-aura-purple/20 text-2xl">
                  🧠
                </div>
                <div>
                  <p className="text-white font-semibold font-display">Emotionally intelligent AI</p>
                  <p className="text-white/45 text-sm mt-1">Trained on thousands of real relationship dynamics</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Benefits */}
          <div className="space-y-5">
            {benefits.map((b, i) => {
              const Icon = b.icon
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-5 flex gap-5 group hover:border-aura-purple/30 transition-all duration-300 hover:bg-aura-purple/5"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${b.color}20`,
                      border: `1px solid ${b.color}30`,
                    }}
                  >
                    <Icon size={20} style={{ color: b.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-white mb-1">{b.title}</h3>
                    <p className="text-white/45 text-sm leading-relaxed mb-2">{b.description}</p>
                    <span
                      className="text-xs font-mono"
                      style={{ color: b.color }}
                    >
                      ↑ {b.metric}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
