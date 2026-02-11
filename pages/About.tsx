
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, CORE_VALUES } from '../constants';
import { useI18nText } from '../services/i18nText';

interface AboutProps {
  currentLang: Language;
  onNavigate: (path: string) => void;
  triggerChatWithPrompt: (prompt: string) => void;
}

const About: React.FC<AboutProps> = ({ currentLang, onNavigate, triggerChatWithPrompt }) => {
  const t = TRANSLATIONS[currentLang];
  const { translateLocalized, translateString } = useI18nText();

  return (
    <div className="animate-in fade-in duration-1000">
      {/* About Hero - Immersive Brand Story Entry */}
      <section className="relative py-32 lg:py-56 bg-blue-950 overflow-hidden">
        <div className="absolute inset-0 opacity-25 bg-[url('https://images.unsplash.com/photo-1454165833222-11d13d285871?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/50 via-blue-950 to-blue-950"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-blue-600/20 backdrop-blur-xl rounded-full text-blue-300 text-[10px] font-black tracking-[0.3em] mb-8 border border-blue-500/30 uppercase">
            {t.aboutHeroTitle}
          </div>
          <h1 className="text-5xl lg:text-8xl font-black text-white leading-tight mb-8 tracking-tighter">
            {t.aboutHeroTagline}
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100/70 max-w-3xl mx-auto leading-relaxed font-medium">
            {t.aboutHeroSub}
          </p>
        </div>
      </section>

      {/* Corporate Evolution & Who We Are */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">{t.whoWeAreSub}</span>
            <h2 className="text-4xl lg:text-6xl font-black text-blue-950 dark:text-white mb-10 tracking-tighter leading-tight">{t.whoWeAreTitle}</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8 font-medium">
              {t.aboutCompanyIntro}
            </p>
            <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-[3rem] border-l-4 border-blue-600 shadow-sm mb-10">
              <p className="text-blue-900 dark:text-blue-100 font-bold leading-relaxed italic">
                "{t.whoWeAreDesc}"
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => triggerChatWithPrompt(translateString("Explain Arham Exim's growth story and expertise."))} 
                className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
              >
                {t.discoverMore}
              </button>
              <button 
                onClick={() => triggerChatWithPrompt(t.askAiCompliance)} 
                className="bg-slate-100 dark:bg-slate-800 text-blue-950 dark:text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                {t.askAiCompliance}
              </button>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 dark:bg-blue-900/10 rounded-full blur-3xl -z-10 group-hover:bg-blue-200 transition-all"></div>
            <div className="rounded-[4rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.15)] relative transform group-hover:-translate-y-2 transition-transform duration-700">
              <img src="https://images.unsplash.com/photo-1521791136064-7986c2923216?auto=format&fit=crop&q=80&w=1200" className="w-full h-[600px] object-cover" alt={translateString("The Arham Team")}/>
              <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-[2.5rem] shadow-2xl border border-white/20">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black italic">A</div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-blue-950 dark:text-white tracking-[0.2em]">{t.brandName}</p>
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 font-bold mt-1">{translateString("EST. 2009 • Global Operations Hub")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Visionary Pillars */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10 lg:gap-12">
          <div className="bg-white dark:bg-slate-900 p-12 lg:p-16 rounded-[4rem] shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all group">
            <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-3xl flex items-center justify-center text-5xl mb-10 group-hover:scale-110 transition-transform">👁️</div>
            <h3 className="text-3xl font-black text-blue-950 dark:text-white mb-6 tracking-tight">{t.visionTitle}</h3>
            <p className="text-slate-500 dark:text-slate-400 font-semibold leading-relaxed text-lg">{t.visionDesc}</p>
          </div>
          <div className="bg-blue-600 p-12 lg:p-16 rounded-[4rem] shadow-2xl shadow-blue-500/20 text-white transform md:-translate-y-8 hover:scale-105 transition-all">
            <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center text-5xl mb-10">🚀</div>
            <h3 className="text-3xl font-black mb-6 tracking-tight">{t.missionTitle}</h3>
            <p className="text-blue-50 font-semibold leading-relaxed text-lg">{t.missionDesc}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-12 lg:p-16 rounded-[4rem] shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all group">
            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-5xl mb-10 group-hover:scale-110 transition-transform">🎯</div>
            <h3 className="text-3xl font-black text-blue-950 dark:text-white mb-6 tracking-tight">{t.mottoTitle}</h3>
            <p className="text-slate-500 dark:text-slate-400 font-semibold leading-relaxed text-lg">{t.mottoDesc}</p>
          </div>
        </div>
      </section>

      {/* Global Presence & Market Readiness - Restored Core Section */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-blue-950 rounded-[4rem] p-12 lg:p-24 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16">
            <div className="absolute top-0 right-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/world-map.png')] pointer-events-none"></div>
            <div className="lg:w-1/2 relative z-10">
              <span className="text-blue-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">{translateString("Strategic Network")}</span>
              <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 tracking-tighter leading-tight">{t.globalPresenceTitle}</h2>
              <p className="text-xl text-blue-100/70 mb-10 font-medium leading-relaxed">{t.globalPresenceDesc}</p>
              <div className="flex flex-wrap gap-8">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">🇮🇳</div>
                  <div>
                    <p className="text-white font-black text-sm leading-none">{translateString("India Operations")}</p>
                    <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest mt-1">{translateString("Headquarters • Vapi/Mumbai")}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">🇨🇳</div>
                  <div>
                    <p className="text-white font-black text-sm leading-none">{translateString("China Corridor")}</p>
                    <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest mt-1">{translateString("Shanghai • Guangzhou Hubs")}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 shadow-2xl">
                 <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white/10 p-6 rounded-2xl text-center">
                        <p className="text-4xl font-black text-white mb-2">50+</p>
                        <p className="text-blue-300 text-[9px] font-black uppercase tracking-widest">{t.globalReach}</p>
                    </div>
                    <div className="bg-white/10 p-6 rounded-2xl text-center">
                        <p className="text-4xl font-black text-white mb-2">15+</p>
                        <p className="text-blue-300 text-[9px] font-black uppercase tracking-widest">{t.experience}</p>
                    </div>
                    <div className="bg-blue-600/30 p-6 rounded-2xl text-center col-span-2 border border-blue-500/30">
                        <p className="text-xl font-black text-white uppercase tracking-widest mb-1">{t.customsExpertise}</p>
                        <p className="text-blue-100/50 text-[9px] font-bold">{translateString("Authorized Economic Operator")}</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values - Professional Foundation */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">{translateString("Our Cultural DNA")}</span>
          <h2 className="text-4xl lg:text-5xl font-black text-blue-950 dark:text-white mb-6 tracking-tighter">{t.coreValuesTitleSection}</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-20 font-semibold leading-relaxed text-lg">{t.coreValuesDesc}</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {CORE_VALUES.map(val => (
              <div key={val.id} className="group bg-slate-50 dark:bg-slate-800 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-2xl transition-all duration-500 flex flex-col items-center">
                <div className="w-20 h-20 bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm flex items-center justify-center text-4xl mb-8 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  {val.icon}
                </div>
                <h4 className="text-xl font-black text-blue-950 dark:text-white mb-4 tracking-tight">{translateLocalized(val.title)}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{translateLocalized(val.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Call-to-Action */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4 bg-slate-50 dark:bg-slate-950 rounded-[4rem] p-12 md:p-20 text-center border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-blue-600/5 rounded-full -ml-16 -mt-16 blur-2xl"></div>
          <h2 className="text-3xl md:text-5xl font-black text-blue-950 dark:text-white mb-10 tracking-tighter leading-tight">
            {t.lookForPartner}
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button 
              onClick={() => onNavigate('/contact')} 
              className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
            >
              {t.contactTeam}
            </button>
            <button 
              onClick={() => triggerChatWithPrompt(t.askAiCapabilities)} 
              className="bg-white dark:bg-slate-800 text-blue-950 dark:text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95"
            >
              {t.talkToAi}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
