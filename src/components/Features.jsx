import React from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Mic2, Calendar, Brain, Database, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: MessageSquare,
    title: 'AI Reply Suggestions',
    description: 'Never stare at a blank screen again. Get context-aware, emotionally intelligent reply suggestions that sound like you — only better.',
    color: '#9B5DE5',
    tag: 'Texting',
  },
  {
    icon: Mic2,
    title: 'Practice Conversations',
    description: 'Roleplay real scenarios before they happen. Rehearse your first date, a vulnerable confession, or even a difficult breakup.',
    color: '#00D4FF',
    tag: 'Simulation',
  },
  {
    icon: Calendar,
    title: 'First Date Coaching',
    description: 'Upload the chat, get a full brief. Topics to explore, questions to ask, energy to bring. Walk in prepared, walk out impressed.',
    color: '#F72585',
    tag: 'Preparation',
  },
  {
    icon: Brain,
    title: 'Emotional Intelligence',
    description: 'Understand the emotions beneath the words. Learn to read between the lines and respond with empathy and clarity.',
    color: '#FFB800',
    tag: 'EQ Training',
  },
  {
    icon: Database,
    title: 'Personalized AI Memory',
    description: "Your coach remembers everything — your history, your patterns, your growth. It gets smarter with every conversation.",
    color: '#34D399',
    tag: 'Premium',
  },
  {
    icon: TrendingUp,
    title: 'Confidence Building',
    description: 'Track your growth over time. See your communication score improve, your anxiety decrease, and your confidence soar.',
    color: '#FF6EC7',
    tag: 'Growth',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-24 overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-aura-purple/15 bottom-0 left-[-100px]" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Everything you need</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Built for every moment{' '}
            <br className="hidden md:block" />
            <span className="gradient-text">that matters.</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto text-lg">
            Six powerful tools, one AI coach. DateMentor helps you grow from the inside out.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card-hover p-6 group"
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="feature-icon-wrap"
                    style={{ '--icon-color': f.color }}
                  >
                    <Icon size={20} style={{ color: f.color }} />
                  </div>
                  <span
                    className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-full border"
                    style={{
                      color: f.color,
                      borderColor: `${f.color}40`,
                      background: `${f.color}15`,
                    }}
                  >
                    {f.tag}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-aura-purple transition-colors">
                  {f.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">
                  {f.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-1.5 text-aura-purple/60 group-hover:text-aura-purple transition-colors">
                  <span className="text-xs font-medium">Learn more</span>
                  <span className="text-xs group-hover:translate-x-1 transition-transform inline-block">→</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
