import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Zap, Sparkles } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: { monthly: 0, annual: 0 },
    description: 'Start your journey. No credit card needed.',
    cta: 'Get started free',
    ctaStyle: 'outline',
    features: [
      '5 coaching sessions/month',
      'AI reply suggestions',
      'Basic conversation practice',
      'First date checklist',
      'Community access',
    ],
    missing: [
      'Voice AI coaching',
      'AI memory & personalization',
      'Emotional insight reports',
      'Unlimited sessions',
    ],
  },
  {
    name: 'Premium',
    price: { monthly: 19, annual: 12 },
    description: 'Unlimited coaching. Real transformation.',
    cta: 'Start Premium',
    ctaStyle: 'glow',
    popular: true,
    features: [
      'Unlimited coaching sessions',
      'Voice AI coaching',
      'Personalized AI memory',
      'Advanced emotional insights',
      'First date deep-briefs',
      'Confidence progress tracker',
      'Priority support',
      'All future features',
    ],
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="pricing" className="relative py-24 overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-aura-purple/20 top-0 left-1/2 -translate-x-1/2" />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="section-label mb-4">Simple pricing</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Invest in how you{' '}
            <span className="gradient-text">connect.</span>
          </h2>
          <p className="text-white/50 max-w-md mx-auto mb-8">
            Start free. Upgrade when you're ready to go deeper.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 glass-card px-2 py-2 rounded-full">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                !annual ? 'bg-white/10 text-white' : 'text-white/40'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                annual ? 'bg-gradient-to-r from-aura-purple to-aura-blue-electric text-white' : 'text-white/40'
              }`}
            >
              Annual
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full border border-emerald-500/20">
                -37%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl p-8 ${
                plan.popular ? 'pricing-card-popular' : 'glass-card'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-aura-purple to-aura-blue-electric text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg shadow-aura-purple/40">
                    <Sparkles size={11} />
                    Most popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  {plan.popular ? (
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-aura-purple to-aura-blue-electric flex items-center justify-center">
                      <Zap size={13} className="text-white" />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
                      <Sparkles size={13} className="text-white/60" />
                    </div>
                  )}
                  <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
                </div>
                <p className="text-white/45 text-sm mb-5">{plan.description}</p>

                <div className="flex items-end gap-1">
                  <span className="font-display text-5xl font-extrabold text-white">
                    ${annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="text-white/40 mb-2">/mo</span>
                  {annual && plan.price.annual > 0 && (
                    <span className="text-white/30 line-through text-sm mb-2 ml-1">
                      ${plan.price.monthly}
                    </span>
                  )}
                </div>
                {plan.price.annual > 0 && (
                  <p className="text-white/30 text-xs mt-1">Billed annually</p>
                )}
              </div>

              <a
                href="#"
                className={`w-full py-3 rounded-xl font-semibold text-sm text-center block mb-7 transition-all duration-300 ${
                  plan.ctaStyle === 'glow'
                    ? 'glow-button text-white'
                    : 'outline-button text-white'
                }`}
              >
                <span>{plan.cta}</span>
              </a>

              <div className="space-y-3">
                {plan.features.map(f => (
                  <div key={f} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/20">
                      <Check size={11} className="text-emerald-400" />
                    </div>
                    <span className="text-white/65 text-sm">{f}</span>
                  </div>
                ))}
                {plan.missing?.map(f => (
                  <div key={f} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white/20 text-xs font-bold">—</span>
                    </div>
                    <span className="text-white/25 text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/25 text-sm mt-8"
        >
          No contracts. Cancel anytime. Your data stays private, always.
        </motion.p>
      </div>
    </section>
  )
}
