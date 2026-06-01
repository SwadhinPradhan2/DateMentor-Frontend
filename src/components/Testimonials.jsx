import React from 'react'
import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Jordan K.',
    role: 'Graphic designer, 26',
    avatar: '🧑🏽‍🎨',
    text: "I'm an introvert and texting first was my nightmare. After 2 weeks with DateMentor, I actually asked someone out AND she said yes. The coaching made me feel like I had a wise friend in my pocket.",
    rating: 5,
    tag: 'Introvert Win',
    color: '#9B5DE5',
  },
  {
    name: 'Priya M.',
    role: 'Medical student, 23',
    avatar: '👩🏽‍⚕️',
    text: "The 'First Date Prep' feature is unreal. I uploaded our chats and got a complete brief on what to talk about, what to avoid, and how to end the date well. Felt like a cheat code.",
    rating: 5,
    tag: 'First Date Coach',
    color: '#00D4FF',
  },
  {
    name: 'Tyler R.',
    role: 'Software engineer, 29',
    avatar: '🧑🏻‍💻',
    text: "I know how to write great code, but I had no idea how to write a good text. DateMentor taught me that vulnerability + humor = magnetic. My match rate on apps went up, but more importantly, dates actually go somewhere now.",
    rating: 5,
    tag: 'Communication Skills',
    color: '#F72585',
  },
  {
    name: 'Sofia L.',
    role: 'Content creator, 24',
    avatar: '👩🏼‍🎤',
    text: "I thought I was good at talking online... but I was just performing. DateMentor helped me drop the act and be genuinely curious about people. Game changer for my relationships.",
    rating: 5,
    tag: 'Emotional Growth',
    color: '#FFB800',
  },
  {
    name: 'Marcus T.',
    role: 'Teacher, 31',
    avatar: '👨🏾‍🏫',
    text: "After my last relationship ended I lost all confidence. DateMentor didn't just help me text better — it helped me understand my own emotional patterns. That's the real value.",
    rating: 5,
    tag: 'Self-discovery',
    color: '#34D399',
  },
  {
    name: 'Aisha N.',
    role: 'Marketing manager, 27',
    avatar: '👩🏾‍💼',
    text: "The AI memory is wild — it remembered that I have anxiety around rejection and started coaching me specifically for that. It feels personal in a way no app has ever felt.",
    rating: 5,
    tag: 'AI Memory',
    color: '#FF6EC7',
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <span key={i} className="text-yellow-400 text-sm">★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="blob w-[500px] h-[400px] bg-aura-blue-electric/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Love stories start here</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            They were nervous too.{' '}
            <span className="gradient-text">Now look.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-6 hover:border-aura-purple/30 hover:bg-aura-purple/5 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <Quote size={20} style={{ color: t.color, opacity: 0.6 }} />
                <span
                  className="text-[10px] font-mono px-2.5 py-1 rounded-full border"
                  style={{
                    color: t.color,
                    borderColor: `${t.color}30`,
                    background: `${t.color}12`,
                  }}
                >
                  {t.tag}
                </span>
              </div>

              <p className="text-white/65 text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-xl border border-white/10">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-white/35 text-xs">{t.role}</p>
                  </div>
                </div>
                <StarRating count={t.rating} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
