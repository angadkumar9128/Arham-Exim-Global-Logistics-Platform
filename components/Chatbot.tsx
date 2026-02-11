
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { gemini } from '../services/geminiService';
import { ChatMessage, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { useI18nText } from '../services/i18nText';

interface ChatbotProps {
  currentLang: Language;
  initialPrompt?: string;
  onPromptReset?: () => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ currentLang, initialPrompt, onPromptReset }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isNudged, setIsNudged] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const t = TRANSLATIONS[currentLang];
  const { translateString } = useI18nText();

  // Nudge logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsNudged(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  // Handle external prompts (from Home, About, etc.)
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim() !== "") {
      setIsOpen(true);
      handleSend(initialPrompt);
      if (onPromptReset) onPromptReset();
    }
  }, [initialPrompt]);

  // Handle scroll to bottom
  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  // Toggle handling with body scroll lock for mobile
  useEffect(() => {
    if (isOpen && window.innerWidth < 640) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || isLoading) return;

    if (!customText) setInput('');
    setIsNudged(false);
    
    const userMsg: ChatMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Logic: Send only the last 10 messages to maintain context without hitting token limits unnecessarily
      const contextHistory = messages.slice(-10);
      const responseText = await gemini.sendMessage(contextHistory, textToSend);
      const modelMsg: ChatMessage = { role: 'model', text: responseText };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMsg: ChatMessage = { role: 'model', text: translateString("I'm sorry, I encountered an issue. Please try again.") };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`fixed z-[200] flex flex-col items-end transition-all duration-300 ${isOpen ? 'inset-0 sm:inset-auto sm:bottom-8 sm:right-8' : 'bottom-6 right-6 md:bottom-8 md:right-8'}`}>
      
      {/* Nudge Notification - Desktop only */}
      {isNudged && !isOpen && messages.length === 0 && (
        <div className="hidden sm:block bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl shadow-2xl mb-4 max-w-[200px] animate-in slide-in-from-right-10 duration-500">
          <p className="text-xs font-bold text-blue-900 dark:text-blue-100 leading-tight">
            {t.chatPrompt}
          </p>
          <button 
            onClick={() => setIsOpen(true)}
            className="mt-2 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline"
          >
            {translateString("Chat Now")}
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white dark:bg-slate-900 w-full h-full sm:w-[380px] sm:h-[600px] sm:max-h-[80vh] sm:rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] border-none sm:border sm:border-slate-100 dark:sm:border-slate-800 flex flex-col overflow-hidden sm:mb-6 animate-in slide-in-from-bottom-full sm:zoom-in-95 sm:slide-in-from-bottom-0 duration-300">
          
          {/* Header */}
          <div className="bg-blue-950 p-5 md:p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-blue-500/30">🤖</div>
              <div>
                <h3 className="font-black text-base leading-none">Arham AI</h3>
                <div className="flex items-center mt-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">{translateString("Enterprise Support")}</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-2.5 bg-white/10 hover:bg-white/20 rounded-xl transition-all active:scale-90"
              aria-label={translateString("Close Chat")}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef} 
            className="flex-1 overflow-y-auto p-5 md:p-6 space-y-5 bg-slate-50/50 dark:bg-slate-900/50 scroll-smooth"
          >
            {messages.length === 0 && (
              <div className="text-center mt-16 px-6">
                <div className="bg-blue-600/10 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-3xl w-24 h-24 flex items-center justify-center mx-auto mb-8 text-4xl shadow-inner rotate-3">
                  👋
                </div>
                <h4 className="text-blue-950 dark:text-white font-black text-xl mb-3 tracking-tight">{translateString("Welcome to Arham Exim")}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{t.chatPrompt}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-2">
                   <button 
                    onClick={() => handleSend(translateString("What logistics services do you offer?"))}
                    className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-[10px] font-bold text-slate-600 dark:text-slate-300 hover:border-blue-500 transition-all"
                   >
                     {translateString("Our Services")}
                   </button>
                   <button 
                    onClick={() => handleSend(translateString("Tell me about China-India routes."))}
                    className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-[10px] font-bold text-slate-600 dark:text-slate-300 hover:border-blue-500 transition-all"
                   >
                     {translateString("Global Routes")}
                   </button>
                </div>
              </div>
            )}
            
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-blue-950 dark:text-slate-200 rounded-tl-none font-medium'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl rounded-tl-none shadow-sm">
                  <div className="flex space-x-1.5">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 md:p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 pb-safe shrink-0">
            <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800/50 rounded-2xl px-4 py-1.5 border border-slate-100 dark:border-slate-700 focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white dark:focus-within:bg-slate-800 transition-all shadow-inner">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={translateString("Type your message...")}
                disabled={isLoading}
                className="bg-transparent border-none flex-1 text-sm py-3 focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500 font-medium dark:text-white disabled:opacity-50"
              />
              <button 
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 disabled:opacity-30 shadow-lg shadow-blue-500/30 transition-all active:scale-90"
                aria-label={translateString("Send message")}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button - Hidden when open on mobile to save space */}
      {(!isOpen || window.innerWidth >= 640) && (
        <button
          id="chatbot-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className={`bg-blue-600 hover:bg-blue-700 text-white p-5 rounded-3xl shadow-[0_20px_50px_rgba(37,99,235,0.4)] transition-all hover:scale-105 active:scale-95 flex items-center justify-center group ${isOpen ? 'rotate-90 bg-blue-950 shadow-none' : ''}`}
          aria-label={isOpen ? translateString("Close AI Support") : translateString("Open AI Support")}
        >
          {isOpen ? (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <div className="relative">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-blue-600 animate-ping"></span>
            </div>
          )}
        </button>
      )}

      <style>{`
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom);
        }
      `}</style>
    </div>
  );
};

export default Chatbot;
