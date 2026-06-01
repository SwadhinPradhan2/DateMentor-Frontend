import React from 'react'
import { Sparkles, Twitter, Instagram, Linkedin, Github } from 'lucide-react'

const footerLinks = {
  Product: ['Features', 'Pricing', 'Demo', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Support: ['Help Center', 'Contact', 'Status', 'Community'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
}

const socials = [
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Linkedin, href: '#', label: 'LinkedIn' },
  { Icon: Github, href: '#', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16 overflow-hidden">
      <div className="blob w-[300px] h-[300px] bg-aura-purple/10 bottom-0 left-0" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-aura-purple to-aura-blue-electric flex items-center justify-center shadow-lg shadow-aura-purple/30">
                <Sparkles size={16} className="text-white" />
              </div>
              <span className="font-display font-800 text-xl tracking-tight text-white">
                Date<span className="gradient-text">Mentor</span>
              </span>
            </a>
            <p className="text-white/35 text-sm leading-relaxed max-w-xs mb-6">
              AI-powered relationship and communication coaching. Talk better. Connect deeper. Love stronger.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:border-aura-purple/40 hover:bg-aura-purple/10 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white/60 text-xs font-mono uppercase tracking-wider mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/35 text-sm hover:text-white/70 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm">
            © 2025 DateMentor Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white/25 text-sm">All systems operational</span>
          </div>
          <p className="text-white/20 text-xs font-mono">
            Made with 💜 for better human connection
          </p>
        </div>
      </div>
    </footer>
  )
}
