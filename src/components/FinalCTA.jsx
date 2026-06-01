import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Big background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[800px] h-[500px] rounded-full bg-aura-purple/15 blur-[120px]" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[300px] rounded-full bg-aura-blue-electric/10 blur-[100px]" />
      </div>

      {/* Floating elements */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 left-[10%] text-4xl opacity-30"
      >
        💜
      </motion.div>
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 7, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-[12%] text-3xl opacity-25"
      >
        ✨
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 left-[15%] text-2xl opacity-20"
      >
        💬
      </motion.div>
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 8, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 right-[20%] text-3xl opacity-25"
      >
        🌹
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-8">
            <Sparkles size={13} className="text-aura-pink" />
            <span className="section-label">Your story starts here</span>
          </div>

          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
            Your next conversation{' '}
            <br />
            could{' '}
            <span className="gradient-text">change everything.</span>
          </h2>

          <p className="text-white/50 text-xl leading-relaxed max-w-2xl mx-auto mb-12">
            Don't leave your connections to chance. Start practicing, start growing, start showing up as the version of you that people never forget.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="glow-button text-white font-bold px-10 py-5 rounded-full text-lg inline-flex items-center justify-center gap-2"
            >
              <span>Start Free Today</span>
              <ArrowRight size={18} />
            </a>
            <a
              href="#demo"
              className="outline-button text-white font-medium px-10 py-5 rounded-full text-lg inline-flex items-center justify-center gap-2"
            >
              See how it works
            </a>
          </div>

          <p className="text-white/25 text-sm mt-6">
            Free forever plan. No credit card required.
          </p>
        </motion.div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-24 glass-card p-8 max-w-2xl mx-auto"
        >
          <p className="text-white/70 text-lg leading-relaxed italic font-light mb-4">
            "The right words at the right moment can change the entire trajectory of a relationship. DateMentor makes sure you find them."
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-aura-purple to-aura-blue-electric flex items-center justify-center">
              <Sparkles size={12} className="text-white" />
            </div>
            <span className="text-white/40 text-sm">DateMentor AI, your personal coach</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
