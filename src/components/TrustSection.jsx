import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function CountUp({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, target, duration])

  return (
    <span ref={ref} className="stat-counter">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

const stats = [
  { value: 48000, suffix: '+', label: 'Conversations coached', emoji: '💬' },
  { value: 94, suffix: '%', label: 'Felt more confident after 1 week', emoji: '🚀' },
  { value: 12000, suffix: '+', label: 'Dates successfully prepared', emoji: '💗' },
  { value: 4.9, suffix: '/5', label: 'Average user rating', emoji: '⭐' },
]

const brands = ['Introverts', 'Creators', 'Students', 'Professionals', 'Shy people', 'Late bloomers']

export default function TrustSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="blob w-[400px] h-[400px] bg-aura-blue-electric/10 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Trusted by thousands</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Real people. Real{' '}
            <span className="gradient-text">growth.</span>
          </h2>
          <p className="text-white/50 max-w-md mx-auto">
            Trusted by introverts, creators, students, and professionals who want to communicate with confidence.
          </p>
        </motion.div>

        {/* Rolling brand tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {brands.map((b, i) => (
            <motion.span
              key={b}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass-card px-4 py-2 text-sm text-white/60 rounded-full border border-white/8 hover:border-aura-purple/40 hover:text-white transition-all cursor-default"
            >
              {b}
            </motion.span>
          ))}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 text-center hover:border-aura-purple/30 transition-all duration-300 hover:shadow-lg hover:shadow-aura-purple/10"
            >
              <div className="text-3xl mb-3">{s.emoji}</div>
              <div className="text-4xl font-extrabold font-display gradient-text mb-2">
                {s.value === 4.9 ? s.value + s.suffix : <CountUp target={s.value} suffix={s.suffix} />}
              </div>
              <p className="text-white/45 text-sm leading-snug">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
