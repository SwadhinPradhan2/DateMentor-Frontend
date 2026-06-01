import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Menu, X, User, LogOut, MessageCircle } from 'lucide-react';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Demo', href: '#demo' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({ setCurrentPage, user, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUserName(parsedUser.name || parsedUser.email?.split('@')[0] || 'User');
      } catch (e) {
        setUserName('User');
      }
    }
  }, [user]);

  const handleSignInClick = () => {
    setCurrentPage('signin');
    setMobileOpen(false);
  };

  const handleChatClick = () => {
    setCurrentPage('chat');
    setMobileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    if (onLogout) {
      onLogout();
    }
    setCurrentPage('home');
    setMobileOpen(false);
  };

  const scrollToSection = (href) => {
    setMobileOpen(false);
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'backdrop-blur-2xl bg-[rgba(5,3,15,0.85)] border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#9B5DE5] to-[#00D4FF] flex items-center justify-center shadow-lg shadow-[#9B5DE5]/30">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-display font-800 text-xl tracking-tight text-white">
              Date<span className="bg-gradient-to-r from-[#9B5DE5] to-[#00D4FF] bg-clip-text text-transparent">Mentor</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-white/70 hover:text-white transition-colors duration-300 text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {/* User Avatar / Greeting */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#9B5DE5] to-[#00D4FF] flex items-center justify-center">
                    <User size={12} className="text-white" />
                  </div>
                  <span className="text-sm text-white/80">{userName}</span>
                </div>
                
                <button
                  onClick={handleChatClick}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#9B5DE5] to-[#00D4FF] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-all hover:scale-105"
                >
                  <MessageCircle size={16} />
                  <span>Chat Now</span>
                </button>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-white text-sm font-medium px-4 py-2.5 rounded-full transition-all"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleSignInClick}
                  className="text-white/70 hover:text-white transition-colors text-sm font-medium px-4 py-2"
                >
                  Sign In
                </button>
                <button
                  onClick={handleSignInClick}
                  className="bg-gradient-to-r from-[#9B5DE5] to-[#00D4FF] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-all hover:scale-105"
                >
                  Get Started Free
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white/70 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[65px] left-4 right-4 z-40 bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map(link => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-white/70 hover:text-white font-medium transition-colors text-lg py-2 text-left"
                >
                  {link.label}
                </button>
              ))}

              <div className="border-t border-white/10 pt-4 mt-2 space-y-3">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#9B5DE5] to-[#00D4FF] flex items-center justify-center">
                        <User size={14} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{userName}</p>
                        <p className="text-xs text-white/50">Logged in</p>
                      </div>
                    </div>
                    <button
                      onClick={handleChatClick}
                      className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#9B5DE5] to-[#00D4FF] w-full text-white text-sm font-semibold px-5 py-3 rounded-full"
                    >
                      <MessageCircle size={16} />
                      <span>Go to Chat</span>
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center gap-2 bg-red-500/20 hover:bg-red-500/30 w-full text-white text-sm font-semibold px-5 py-3 rounded-full"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleSignInClick}
                      className="bg-white/10 hover:bg-white/20 w-full text-white text-sm font-semibold px-5 py-3 rounded-full"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={handleSignInClick}
                      className="bg-gradient-to-r from-[#9B5DE5] to-[#00D4FF] w-full text-white text-sm font-semibold px-5 py-3 rounded-full"
                    >
                      Get Started Free
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}