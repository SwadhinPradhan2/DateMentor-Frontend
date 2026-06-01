import React from 'react'
import { motion } from 'framer-motion'
import { Upload, Zap, TrendingUp } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Upload,
    title: 'Share your situation',
    description: 'Upload a chat screenshot, describe your scenario, or start from scratch. DateMentor instantly understands your context.',
    color: '#9B5DE5',
    detail: 'Text, screenshot, or voice',
  },
  {
    step: '02',
    icon: Zap,
    title: 'Get AI coaching',
    description: 'Your personal AI coach analyzes the emotional dynamics, gives reply suggestions, and helps you practice the conversation.',
    color: '#00D4FF',
    detail: 'Personalized in real time',
  },
  {
    step: '03',
    icon: TrendingUp,
    title: 'Show up better',
    description: 'Walk into every date, text, and conversation with clarity and confidence. Track your growth over time.',
    color: '#F72585',
    detail: 'Progress & insights included',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 overflow-hidden">
      <div className="blob w-[400px] h-[400px] bg-aura-pink/10 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="section-label mb-4">Simple process</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Three steps to a{' '}
            <span className="gradient-text">better you.</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-[16.66%] right-[16.66%] h-[1px] bg-gradient-to-r from-aura-purple via-aura-blue-electric to-aura-pink opacity-30" />

          <div className="grid lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="text-center lg:text-left"
                >
                  {/* Icon circle */}
                  <div className="flex justify-center lg:justify-start mb-6">
                    <div className="relative">
                      <div
                        className="w-20 h-20 rounded-2xl flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${step.color}25, ${step.color}10)`,
                          border: `1px solid ${step.color}30`,
                          boxShadow: `0 0 30px ${step.color}20`,
                        }}
                      >
                        <Icon size={28} style={{ color: step.color }} />
                      </div>
                      <div
                        className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-mono font-bold border"
                        style={{
                          background: `${step.color}20`,
                          borderColor: `${step.color}50`,
                          color: step.color,
                        }}
                      >
                        {step.step}
                      </div>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-white/50 leading-relaxed mb-4">
                    {step.description}
                  </p>
                  <span
                    className="inline-block text-xs font-mono px-3 py-1.5 rounded-full border"
                    style={{
                      color: step.color,
                      borderColor: `${step.color}30`,
                      background: `${step.color}10`,
                    }}
                  >
                    {step.detail}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
