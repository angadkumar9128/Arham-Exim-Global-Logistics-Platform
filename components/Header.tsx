import React, { useState, useRef, useEffect, useId } from 'react';
import { NAV_ITEMS, TRANSLATIONS } from '../constants';
import { GLOBAL_LANGUAGES } from '../constants/globalLanguages';
import { Language } from '../types';
import { useI18nText } from '../services/i18nText';

interface HeaderProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  onNavigate: (path: string) => void;
  currentPath: string;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentLang, onLangChange, onNavigate, currentPath, theme, onThemeToggle }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const { translateLocalized, translateString } = useI18nText();

  const translations = TRANSLATIONS[currentLang];
  const normalizedLang = (currentLang || 'en').toLowerCase();
  const displayLangCode = normalizedLang.split('-')[0];
  const langListId = useId();

  const isLangActive = (code: string) => {
    const normalizedCode = (code || 'en').toLowerCase();
    return (
      normalizedLang === normalizedCode ||
      normalizedLang.startsWith(`${normalizedCode}-`) ||
      normalizedCode.startsWith(`${normalizedLang}-`)
    );
  };

  const handleNavigate = (path: string) => {
    onNavigate(path);
    setIsMenuOpen(false);
    setIsLangOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (isMenuOpen) {
      setIsLangOpen(false);
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLangOpen(false);
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="fixed top-0 w-full z-[100] transition-all duration-300">
      <div className="hidden lg:block bg-blue-950 text-white/80 py-2 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.15em]">

          <div className="flex space-x-8">
            <span className="flex items-center"><span className="text-blue-500 mr-2 text-xs">📍</span> {translateString("Vapi HQ, Gujarat, India")}</span>
            <span className="flex items-center"><span className="text-blue-500 mr-2 text-xs">📞</span> +91 260 2400000</span>
          </div>
          <div className="flex space-x-6 text-white/40">
            <span>{translateString("AEO Certified Broker")}</span>
            <span>{translateString("ISO 9001:2015 Compliance")}</span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">

            <div
              className="flex items-center cursor-pointer group shrink-0"
              onClick={() => handleNavigate('/')}
            >
              <div className="w-9 h-9 md:w-11 md:h-11 bg-blue-600 rounded-lg md:rounded-xl flex items-center justify-center mr-3 group-hover:scale-105 transition-transform shadow-lg shadow-blue-600/20">
                <span className="text-white font-black text-xl md:text-2xl italic leading-none">A</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black text-blue-950 dark:text-white tracking-tighter leading-none">
                  ARHAM<span className="text-blue-600">EXIM</span>
                </span>
                <span className="text-[7px] md:text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">Global Logistics Platform</span>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-6 lg:space-x-10">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigate(item.path)}
                  className={`text-[11px] font-bold uppercase tracking-widest transition-all hover:text-blue-600 relative py-2 ${currentPath === item.path ? 'text-blue-600' : 'text-slate-500 dark:text-slate-400'
                    }`}
                >
                  {translateLocalized(item.label)}
                  {currentPath === item.path && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600 rounded-full animate-in fade-in slide-in-from-bottom-1"></span>
                  )}
                </button>
              ))}
            </nav>

            <div className="flex items-center space-x-1 md:space-x-4 shrink-0 pr-2 sm:pr-0">

              <button
                onClick={onThemeToggle}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                title="Toggle Theme"
              >
                {theme === 'light' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.95 16.95l.707.707M7.05 7.05l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" /></svg>
                )}
              </button>

              <div className="relative" ref={langDropdownRef} data-no-translate>
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-[11px] font-bold text-slate-600 dark:text-slate-400 min-w-[70px] justify-between"
                  aria-haspopup="listbox"
                  aria-expanded={isLangOpen}
                  aria-controls={langListId}
                >
                  <svg className="w-4 h-4 text-blue-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  <span className="uppercase">{displayLangCode}</span>
                  <svg className={`w-3 h-3 transition-transform duration-200 shrink-0 ${isLangOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isLangOpen && (
                  <div
                    id={langListId}
                    role="listbox"
                    className="absolute right-0 mt-3 w-48 bg-white dark:bg-slate-800 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.2)] border border-slate-100 dark:border-slate-700 overflow-hidden animate-in fade-in zoom-in-95 duration-200 py-1 max-h-[350px] overflow-y-auto custom-scrollbar"
                  >
                    {GLOBAL_LANGUAGES.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => { onLangChange(lang.code); setIsLangOpen(false); }}
                        className={`w-full px-4 py-3 text-left text-[11px] font-bold uppercase tracking-widest hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors ${isLangActive(lang.code) ? 'text-blue-600 bg-blue-50/50 dark:bg-blue-900/20' : 'text-slate-600 dark:text-slate-400'}`}
                        role="option"
                        aria-selected={isLangActive(lang.code)}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={toggleMenu}
                className="md:hidden p-3 text-blue-950 dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl transition-all active:scale-95"
                aria-label="Toggle Menu"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16m-7 6h7" /></svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden fixed inset-0 z-[110] transition-opacity duration-300" id="mobile-menu">
            <div className="absolute inset-0 bg-blue-950/40 backdrop-blur-md" onClick={toggleMenu}></div>
            <div className="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white dark:bg-slate-900 shadow-2xl flex flex-col animate-in slide-in-from-right-full duration-500 ease-out">
              <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">{translateString("Navigation")}</span>
                <button onClick={toggleMenu} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-8 px-6 space-y-3 no-scrollbar">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => handleNavigate(item.path)}
                    className={`w-full text-left font-black uppercase tracking-widest text-sm p-5 rounded-2xl transition-all flex justify-between items-center ${currentPath === item.path ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'text-blue-950 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                  >
                    {translateLocalized(item.label)}
                    <svg className={`w-4 h-4 opacity-50 ${currentPath === item.path ? 'text-white' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                  </button>
                ))}
              </nav>
              <div className="p-8 border-t border-slate-100 dark:border-slate-800">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-[2.5rem] border border-slate-100 dark:border-slate-700">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 text-center">{translateString("Contact Priority Hub")}</p>
                  <a href="tel:+912602400000" className="text-blue-600 font-black text-center block text-sm mb-1">+91 260 2400000</a>
                  <p className="text-[9px] text-slate-400 text-center font-bold">{translateString("24/7 Support")}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
    </header >
  );
};

export default Header;
