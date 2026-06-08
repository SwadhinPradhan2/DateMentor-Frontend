import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Menu, X, LogOut, Copy, Check, Trash2, Heart, MessageCircle, Users, Brain, Coffee, ArrowLeft } from 'lucide-react';

export default function ChatPage({ onLogout, onBackToHome }) {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content: "Hey there! 👋 I'm DateMentor, your personal AI dating coach.\n\nTell me about your dating situation — a text you received, an upcoming date, or any confusion. I'll help you respond confidently."
    }
  ]);
  

  const API_URL = import.meta.env.VITE_API_URL;
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [user, setUser] = useState(null);
  const messagesEndRef = useRef(null);


  // Suggestion categories with icons and prompts
  const suggestions = [
    {
      icon: <Heart size={16} />,
      text: "Preparing for first date",
      prompt: "I have a first date coming up. Can you help me prepare? Give me tips on conversation starters, what to wear, and how to make a good impression."
    },
    {
      icon: <MessageCircle size={16} />,
      text: "How to text a girl",
      prompt: "I need help with texting a girl. What should I message her to keep the conversation interesting and get her attention?"
    },
    {
      icon: <Users size={16} />,
      text: "Just went through breakup",
      prompt: "I just went through a breakup. Can you help me heal and get back into dating when I'm ready?"
    },
    {
      icon: <Brain size={16} />,
      text: "Confidence tips",
      prompt: "I struggle with confidence in dating. Can you give me practical tips to build my self-confidence?"
    },
    {
      icon: <Coffee size={16} />,
      text: "Ice breakers",
      prompt: "Give me some creative ice breakers to start conversations on dating apps."
    },
    {
      icon: <Heart size={16} />,
      text: "Moving too fast",
      prompt: "I think I'm moving too fast in my relationship. How do I slow things down without hurting feelings?"
    }
  ];

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token) {
      if (onLogout) onLogout();
      return;
    }
    
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        console.error('Error parsing user data', e);
      }
    }
    
    fetchConversations();
  }, []);

  // Function to go back to homepage WITHOUT logging out
  const goBackToHome = () => {
    if (onBackToHome) {
      onBackToHome(); // Just navigate back, keep user logged in
    }
  };

  const fetchConversations = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/conversations`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (res.status === 401) {
        handleLogout();
        return;
      }
      
      if (res.ok) {
        const data = await res.json();
        setConversations(data);
      }
    } catch (err) {
      console.error('Failed to fetch conversations', err);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const sendMessage = async (messageText = null) => {
    const messageToSend = messageText || input;
    if (!messageToSend.trim() || isLoading) return;

    const userMsg = { role: 'user', content: messageToSend };
    setMessages(prev => [...prev, userMsg]);
    
    if (!messageText) {
      setInput('');
    }
    setIsLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          message: messageToSend,
          conversation_id: conversationId
        })
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();

      if (data.conversation_id) {
        setConversationId(data.conversation_id);
        fetchConversations();
      }

      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: data.reply 
      }]);

    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        role: 'ai',
        content: "Sorry, the AI coach is not responding. Make sure backend is running."
      }]);
    }

    setIsLoading(false);
  };

  const startNewChat = () => {
    setMessages([{
      role: 'ai',
      content: "Hey there! 👋 I'm DateMentor, your personal AI dating coach.\n\nTell me about your dating situation — a text you received, an upcoming date, or any confusion. I'll help you respond confidently."
    }]);
    setConversationId(null);
    setInput('');
    setShowSidebar(false);
  };

  const loadConversation = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/conversations/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages);
        setConversationId(id);
        setShowSidebar(false);
      }
    } catch (err) {
      console.error('Failed to load conversation', err);
    }
  };

  const deleteConversation = async (id, e) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this conversation?')) return;
    
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/conversations/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (res.ok) {
        if (conversationId === id) {
          startNewChat();
        }
        fetchConversations();
      }
    } catch (err) {
      console.error('Failed to delete conversation', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    if (onLogout) {
      onLogout();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#05030F] flex flex-col text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Back Button - Navigate to home without logout */}
            <button 
              onClick={goBackToHome}
              className="p-2 hover:bg-white/10 rounded-xl transition-all flex items-center gap-2"
              title="Back to Home"
            >
              <ArrowLeft size={24} />
              <span className="hidden sm:inline text-sm">Back</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#9B5DE5] to-[#00D4FF] flex items-center justify-center">
                <Sparkles size={24} />
              </div>
              <div>
                <h1 className="font-bold text-xl">Maya💞</h1>
                <p className="text-emerald-400 text-sm">Your Dating Coach</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {user && (
              <span className="text-sm text-white/60 hidden md:block">
                {user.name || user.email?.split('@')[0] || 'User'}
              </span>
            )}
            <button 
              onClick={startNewChat}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-sm"
            >
              New Chat
            </button>
            <button 
              onClick={handleLogout}
              className="p-2 hover:bg-red-500/20 rounded-xl transition-all"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 relative">
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-40 w-80 bg-black/95 backdrop-blur-xl transform transition-transform duration-300 ${showSidebar ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 border-r border-white/10 flex flex-col`}>
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="font-semibold">Conversations</h2>
            <button 
              onClick={() => setShowSidebar(false)}
              className="p-1 hover:bg-white/10 rounded-lg lg:hidden"
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {conversations.length === 0 ? (
              <div className="text-center text-white/40 py-8">
                <Sparkles size={40} className="mx-auto mb-3 opacity-50" />
                <p className="text-sm">No conversations yet</p>
                <p className="text-xs mt-1">Start a new chat above!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {conversations.map(conv => (
                  <div
                    key={conv.id}
                    onClick={() => loadConversation(conv.id)}
                    className={`group relative w-full text-left p-3 rounded-xl transition-all cursor-pointer ${
                      conversationId === conv.id ? 'bg-white/10' : 'hover:bg-white/5'
                    }`}
                  >
                    <p className="text-sm font-medium truncate pr-8">{conv.title}</p>
                    <p className="text-xs text-white/40 mt-1">
                      {new Date(conv.created_at).toLocaleDateString()}
                    </p>
                    {conv.message_count > 0 && (
                      <p className="text-xs text-white/30 mt-1">
                        {conv.message_count} messages
                      </p>
                    )}
                    <button
                      onClick={(e) => deleteConversation(conv.id, e)}
                      className="absolute top-3 right-3 p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/20"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Menu button to toggle sidebar on mobile */}
        <button
          onClick={() => setShowSidebar(!showSidebar)}
          className="fixed bottom-24 left-4 z-30 p-3 rounded-full bg-black/80 backdrop-blur-xl border border-white/10 lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Main chat area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Messages */}
          <div className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 overflow-y-auto">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-4 mb-6 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                {msg.role === 'ai' && (
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#9B5DE5] to-[#00D4FF] flex items-center justify-center mt-1 flex-shrink-0">
                    <Sparkles size={18} />
                  </div>
                )}
                <div className={`max-w-[85%] sm:max-w-[75%] px-5 py-4 rounded-3xl text-[15.5px] leading-relaxed relative group ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-r from-[#9B5DE5] to-[#00D4FF] text-white' 
                    : 'bg-white/5'
                }`}>
                  <div className="whitespace-pre-wrap break-words">{msg.content}</div>
                  
                  {msg.role === 'ai' && (
                    <button
                      onClick={() => copyToClipboard(msg.content, i)}
                      className="absolute top-2 right-2 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all bg-black/50 hover:bg-black/70"
                    >
                      {copiedIndex === i ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-4">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#9B5DE5] to-[#00D4FF] flex items-center justify-center mt-1 flex-shrink-0">
                  <Sparkles size={18} className="animate-pulse" />
                </div>
                <div className="bg-white/5 px-5 py-4 rounded-3xl">
                  <div className="flex gap-1">
                    <span className="animate-bounce">●</span>
                    <span className="animate-bounce delay-100">●</span>
                    <span className="animate-bounce delay-200">●</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input area with suggestion chips */}
          <div className="sticky bottom-0 bg-gradient-to-t from-black to-transparent pt-6 pb-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              
              {/* Suggestion Chips */}
              <div className="mb-4 overflow-x-auto scrollbar-hide">
                <div className="flex gap-2 pb-2">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => sendMessage(suggestion.prompt)}
                      disabled={isLoading}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all whitespace-nowrap text-sm disabled:opacity-50"
                    >
                      {suggestion.icon}
                      <span>{suggestion.text}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Input Box */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex items-end gap-3">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message or tap a suggestion above..."
                  className="flex-1 bg-transparent px-5 py-4 outline-none resize-y min-h-[52px] max-h-[160px] text-[15.5px] placeholder:text-white/30"
                  rows={1}
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isLoading}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#9B5DE5] to-[#00D4FF] flex items-center justify-center hover:scale-105 transition-all disabled:opacity-60 disabled:hover:scale-100"
                >
                  <Send size={20} className="text-white" />
                </button>
              </div>
              <p className="text-xs text-white/20 text-center mt-3">
                DateMentor gives dating advice. Always trust your judgment in real situations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}