import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import DemoSection from './components/DemoSection';
import WhyAuraTalk from './components/WhyAuraTalk';
import Testimonials from './components/Testimonials';
import TrustSection from './components/TrustSection';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import SignIn from './components/SignIn';
import ChatPage from './components/ChatPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  // Check authentication status on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        console.log("User is authenticated:", parsedUser);
      } catch (e) {
        console.error("Error parsing user data", e);
        setUser(null);
      }
    }
  }, []);

  const handleSignInSuccess = (userData) => {
    console.log("SignIn success, setting user and navigating to chat...", userData);
    setUser(userData);
    setCurrentPage('chat');
  };

  const handleLogout = () => {
    console.log("Logging out...");
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setCurrentPage('home');
  };

  return (
    <>
      <Navbar 
        setCurrentPage={setCurrentPage} 
        user={user}
        onLogout={handleLogout}
      />
      
      {currentPage === 'chat' && <ChatPage onLogout={handleLogout} onBackToHome={() => setCurrentPage('home')} />}
      {currentPage === 'signin' && <SignIn onSignInSuccess={handleSignInSuccess} onBackToHome={() => setCurrentPage('home')} />}
      {currentPage === 'home' && (
        <>
          <Hero />
          <Features />
          <HowItWorks />
          <DemoSection />
          <WhyAuraTalk />
          <Testimonials />
          <TrustSection />
          <Pricing />
          <FAQ />
          <FinalCTA />
          <Footer />
          
          {/* Floating Chat Button */}
          <button
            onClick={() => {
              if (user) {
                setCurrentPage('chat');
              } else {
                setCurrentPage('signin');
              }
            }}
            className="fixed bottom-8 right-8 w-16 h-16 rounded-3xl bg-gradient-to-br from-[#9B5DE5] to-[#00D4FF] flex items-center justify-center shadow-2xl shadow-[#9B5DE5]/50 hover:scale-110 transition-all z-50 group"
          >
            <Sparkles size={32} className="text-white group-hover:rotate-12 transition-transform" />
          </button>
        </>
      )}
    </>
  );
}

export default App;