
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, SERVICES, WHY_US, INDUSTRIES, TESTIMONIALS, LOGISTICS_PARTNERS } from '../constants';
import { useI18nText } from '../services/i18nText';

interface HomeProps {
  currentLang: Language;
  onNavigate: (path: string) => void;
  triggerChatWithPrompt: (prompt: string) => void;
}

const Home: React.FC<HomeProps> = ({ currentLang, onNavigate, triggerChatWithPrompt }) => {
  const t = TRANSLATIONS[currentLang];
  const { translateLocalized, translateString } = useI18nText();

  return (
    <div className="animate-in fade-in duration-1000">
      {/* Hero Section - High-End Visuals */}
      <section className="relative min-h-[85vh] lg:min-h-screen flex items-center pt-10 overflow-hidden bg-blue-950">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/90 to-blue-950/40 lg:to-transparent"></div>
        
        {/* Animated Background Element */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-left py-12 md:py-24">
            <div className="inline-flex items-center px-4 py-2 bg-blue-600/20 backdrop-blur-xl rounded-full text-blue-300 text-[10px] font-black tracking-[0.25em] mb-8 border border-blue-500/30 uppercase">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3 animate-ping"></span>
              {t.welcomeTitle}
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1] mb-8 tracking-tighter">
              {t.heroTitle.split(' ').map((word, i) => (
                <span key={i} className={i > 4 ? "text-blue-500" : ""}>{word} </span>
              ))}
            </h1>
            <p className="text-lg md:text-xl text-blue-100/70 mb-10 max-w-xl leading-relaxed font-medium">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button 
                onClick={() => onNavigate('/contact')} 
                className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-sm md:text-lg hover:bg-blue-700 transition-all shadow-[0_20px_40px_rgba(37,99,235,0.3)] active:scale-95 group"
              >
                {t.getStarted} <span className="inline-block group-hover:translate-x-1 transition-transform ml-2">→</span>
              </button>
              <button 
                onClick={() => triggerChatWithPrompt(translateString("How can Arham AI assist my shipments today?"))} 
                className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-10 py-5 rounded-2xl font-black text-sm md:text-lg transition-all flex items-center justify-center"
              >
                <span className="mr-3 text-xl">🤖</span> {t.talkToAi}
              </button>
            </div>
          </div>
          
          <div className="hidden lg:block relative group">
            <div className="absolute -inset-4 bg-blue-600/20 rounded-[4rem] blur-2xl group-hover:bg-blue-600/30 transition-all"></div>
            <div className="relative bg-white/5 backdrop-blur-3xl p-6 rounded-[3.5rem] border border-white/10 shadow-2xl">
              <div className="overflow-hidden rounded-3xl h-[520px]">
                <img 
                  src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=1200" 
                  alt={translateString("Logistics Operations")} 
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000" 
                />
              </div>
              {/* Floating Status UI */}
              <div className="absolute top-12 -left-8 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/20 animate-bounce duration-[3000ms]">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white">✓</div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-blue-950 tracking-widest">{translateString("Customs Cleared")}</p>
                    <p className="text-[9px] text-slate-500 font-bold">{translateString("Port of Shanghai • Live")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Metrics Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-16 lg:gap-24 text-center divide-y sm:divide-y-0 sm:divide-x divide-slate-100 dark:divide-slate-800">
            <div className="py-8 sm:py-0">
              <div className="text-6xl lg:text-7xl font-black text-blue-950 dark:text-white mb-2 tracking-tighter">{t.projectsDone}</div>
              <p className="text-blue-600 font-black uppercase tracking-[0.2em] text-[10px] mb-3">{t.projectsUnit}</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm font-semibold">{t.statsSub_reach}</p>
            </div>
            <div className="py-8 sm:py-0 px-4">
              <div className="text-6xl lg:text-7xl font-black text-blue-950 dark:text-white mb-2 tracking-tighter">{t.clientsRating}</div>
              <p className="text-blue-600 font-black uppercase tracking-[0.2em] text-[10px] mb-3">{t.clientsUnit}</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm font-semibold">{t.statsSub_cert}</p>
            </div>
            <div className="py-8 sm:py-0">
              <div className="text-6xl lg:text-7xl font-black text-blue-950 dark:text-white mb-2 tracking-tighter">{t.yearsExp}</div>
              <p className="text-blue-600 font-black uppercase tracking-[0.2em] text-[10px] mb-3">{t.yearsUnit}</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm font-semibold">{t.statsSub_exp}</p>
            </div>
          </div>
          <div className="mt-16 text-center">
            <p className="text-slate-400 dark:text-slate-500 text-sm font-bold uppercase tracking-[0.3em]">{t.trustedByStatement}</p>
          </div>
        </div>
      </section>

      {/* Logistics Partners - Restored Logo Cloud */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-12">{t.partnersTitle}</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale dark:invert hover:grayscale-0 transition-all duration-500">
            {LOGISTICS_PARTNERS.map(partner => (
              <img key={partner.name} src={partner.logo} alt={partner.name} className="h-6 md:h-10 w-auto object-contain" />
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 md:py-32 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">{translateString("Our Global Capabilities")}</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-blue-950 dark:text-white tracking-tighter">{t.services}</h2>
              <div className="w-20 h-2 bg-blue-600 rounded-full mt-6"></div>
            </div>
            <button 
              onClick={() => onNavigate('/services')}
              className="px-8 py-4 bg-slate-100 dark:bg-slate-800 text-blue-950 dark:text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-sm"
            >
              {t.viewAllServices}
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map(s => (
              <div key={s.id} className="group bg-slate-50 dark:bg-slate-800 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-2xl transition-all duration-500">
                <div className="text-6xl mb-10 group-hover:scale-110 group-hover:-rotate-6 transition-transform">{s.icon}</div>
                <h3 className="text-2xl font-black text-blue-950 dark:text-white mb-4 tracking-tight">{translateLocalized(s.title)}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-10 font-medium leading-relaxed">{translateLocalized(s.description)}</p>
                <button onClick={() => onNavigate('/services')} className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center group-hover:translate-x-2 transition-transform">
                  {t.learnMore} <span className="ml-2">→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Decision Guide - Restored Interaction Section */}
      <section className="py-24 bg-blue-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-blue-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">{translateString("Intelligent Logistics")}</span>
            <h2 className="text-4xl lg:text-6xl font-black mb-8 tracking-tighter">{t.aiGuideTitle}</h2>
            <p className="text-xl text-blue-100/70 mb-12 leading-relaxed">{t.aiGuideSub}</p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => triggerChatWithPrompt(translateString("Compare air and sea freight for electronics from Shenzhen to Mumbai."))}
                className="px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-all"
              >
                {translateString("Compare Routes")}
              </button>
              <button 
                onClick={() => triggerChatWithPrompt(translateString("What documents do I need for machinery import into India?"))}
                className="px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-all"
              >
                {translateString("Check Documents")}
              </button>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-2xl p-10 rounded-[4rem] border border-white/10">
            <div className="space-y-6">
              <div className="flex items-center space-x-4 bg-white/10 p-5 rounded-[2rem] border border-white/5 animate-pulse">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl">🧠</div>
                <div>
                  <div className="h-2 w-32 bg-white/40 rounded-full mb-2"></div>
                  <div className="h-2 w-48 bg-white/20 rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-white/10 p-5 rounded-[2rem] border border-white/5 translate-x-4">
                <div className="w-12 h-12 bg-blue-400 rounded-2xl flex items-center justify-center text-2xl">📊</div>
                <div>
                  <div className="h-2 w-40 bg-white/40 rounded-full mb-2"></div>
                  <div className="h-2 w-24 bg-white/20 rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center space-x-4 bg-white/10 p-5 rounded-[2rem] border border-white/5 translate-x-8">
                <div className="w-12 h-12 bg-blue-300 rounded-2xl flex items-center justify-center text-2xl">⚓</div>
                <div>
                  <div className="h-2 w-20 bg-white/40 rounded-full mb-2"></div>
                  <div className="h-2 w-36 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Enhanced Grid */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">{translateString("The Arham Advantage")}</span>
            <h2 className="text-4xl md:text-5xl font-black text-blue-950 dark:text-white tracking-tighter">{t.whyChooseUsTitle}</h2>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {WHY_US.map(w => (
              <div key={w.title.en} className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all group text-center flex flex-col items-center">
                <div className="text-5xl mb-8 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">{w.icon}</div>
                <h4 className="text-lg font-black text-blue-950 dark:text-white mb-4 tracking-tight leading-tight">{translateLocalized(w.title)}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{translateLocalized(w.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Philosophy Section - Restored from translations */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 dark:bg-blue-900/20 rounded-full -z-10 animate-pulse"></div>
              <h2 className="text-4xl lg:text-6xl font-black text-blue-950 dark:text-white mb-8 tracking-tighter">{t.howWeSupportTitle}</h2>
              <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{t.howWeSupportSub}</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-sm">
                <div className="text-4xl mb-4">🛡️</div>
                <p className="text-blue-950 dark:text-white font-black text-sm uppercase tracking-widest">{t.trustTitle}</p>
              </div>
              <div className="bg-blue-600 p-8 rounded-[2.5rem] shadow-xl shadow-blue-600/20 translate-y-6">
                <div className="text-4xl mb-4">🌍</div>
                <p className="text-white font-black text-sm uppercase tracking-widest">{t.globalReach}</p>
              </div>
              <div className="bg-slate-900 dark:bg-slate-700 p-8 rounded-[2.5rem] shadow-xl">
                <div className="text-4xl mb-4">⚖️</div>
                <p className="text-white font-black text-sm uppercase tracking-widest">{t.customsExpertise}</p>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-700 translate-y-6">
                <div className="text-4xl mb-4">🏢</div>
                <p className="text-blue-950 dark:text-white font-black text-sm uppercase tracking-widest">{t.officeLocation}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-blue-950 dark:text-white tracking-tighter">{t.industries}</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-4 font-bold uppercase tracking-[0.2em] text-[10px]">{t.industryNote}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {INDUSTRIES.map(ind => (
              <div key={ind.id} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 text-center hover:shadow-2xl transition-all group hover:-translate-y-2">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-500">{ind.icon}</div>
                <p className="text-[10px] font-black uppercase tracking-widest text-blue-950 dark:text-white leading-tight">{translateLocalized(ind.name)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">{translateString("Proven Success")}</span>
            <h2 className="text-4xl font-black text-blue-950 dark:text-white tracking-tighter">{t.testimonialTitle}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((test, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-800 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-700 italic shadow-sm hover:shadow-2xl transition-all group">
                <div className="text-blue-600 text-4xl mb-8 group-hover:scale-110 transition-transform">“</div>
                <p className="text-slate-600 dark:text-slate-300 mb-12 text-lg leading-relaxed font-medium">"{translateLocalized(test.text)}"</p>
                <div className="flex items-center space-x-5">
                  <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-500/20">
                    {test.name[0]}
                  </div>
                  <div>
                    <p className="font-black text-lg text-blue-950 dark:text-white leading-none">{test.name}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">{test.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section - Elite Design */}
      <section className="py-24 md:py-40 px-4 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-6xl mx-auto bg-blue-600 rounded-[4rem] p-12 md:p-24 lg:p-32 text-center text-white relative overflow-hidden shadow-[0_40px_80px_rgba(37,99,235,0.4)]">
          {/* Abstract Shapes */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full -mr-64 -mt-64 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-900/40 rounded-full -ml-48 -mb-48 blur-3xl"></div>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-12 relative z-10 leading-[1.1] tracking-tighter max-w-4xl mx-auto">{t.readyToMove}</h2>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 relative z-10">
            <button 
              onClick={() => onNavigate('/contact')} 
              className="w-full sm:w-auto bg-blue-950 text-white px-12 py-6 rounded-[2rem] font-black text-sm md:text-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95"
            >
              {t.getStarted}
            </button>
            <button 
              onClick={() => triggerChatWithPrompt(translateString("I need a logistics quote."))} 
              className="w-full sm:w-auto bg-white text-blue-600 px-12 py-6 rounded-[2rem] font-black text-sm md:text-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95"
            >
              {t.talkToAi}
            </button>
          </div>
          
          <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-12 relative z-10">
            <div className="flex items-center text-[10px] font-black uppercase tracking-[0.25em]">
              <span className="text-blue-300 mr-3">✓</span> {translateString("AEO Certified")}
            </div>
            <div className="flex items-center text-[10px] font-black uppercase tracking-[0.25em]">
              <span className="text-blue-300 mr-3">✓</span> {translateString("ISO 9001:2015")}
            </div>
            <div className="flex items-center text-[10px] font-black uppercase tracking-[0.25em]">
              <span className="text-blue-300 mr-3">✓</span> {translateString("24/7 Priority Support")}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
