
import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, SERVICES, INDUSTRIES, LOGISTICS_PARTNERS, PROCESS_STEPS, TECH_ADVANTAGES, SERVICE_DETAILS } from '../constants';
import { useI18nText } from '../services/i18nText';

interface ServicesProps {
  currentLang: Language;
  onNavigate: (path: string) => void;
  triggerChatWithPrompt: (prompt: string) => void;
}

const Services: React.FC<ServicesProps> = ({ currentLang, onNavigate, triggerChatWithPrompt }) => {
  const t = TRANSLATIONS[currentLang];
  const { translateLocalized, translateLocalizedArray, translateString } = useI18nText();
  const [activeDetail, setActiveDetail] = useState<string | null>(null);

  return (
    <div className="animate-in fade-in duration-1000">
      {/* Services Hero - Elite Visual Entry */}
      <section className="relative py-32 lg:py-56 bg-blue-950 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 via-blue-950/80 to-blue-950"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-blue-600/20 backdrop-blur-xl rounded-full text-blue-300 text-[10px] font-black tracking-[0.3em] mb-8 border border-blue-500/30 uppercase">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse"></span>
            {t.servicesHeroEmoji} {t.welcomeTitle}
          </div>
          <h1 className="text-6xl lg:text-8xl font-black text-white leading-tight mb-8 tracking-tighter">
            {t.servicesHeroTitle}
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100/70 max-w-3xl mx-auto leading-relaxed font-medium">
            {t.servicesHeroSub}
          </p>
        </div>
      </section>

      {/* Comprehensive Services Grid with Deep Details */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">{translateString("Our Portfolio")}</span>
            <h2 className="text-4xl lg:text-6xl font-black text-blue-950 dark:text-white tracking-tighter mb-6">{t.services}</h2>
            <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {SERVICE_DETAILS.map((s) => (
              <div 
                key={s.id} 
                className="group bg-slate-50 dark:bg-slate-800 rounded-[4rem] p-10 lg:p-16 border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)] transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-10">
                  <div className="text-7xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500">{s.icon}</div>
                  <button 
                    onClick={() => triggerChatWithPrompt(`${translateString("Tell me more about")} ${translateLocalized(s.title)} ${translateString("and its benefits.")}`)}
                    className="bg-blue-600/10 text-blue-600 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                  >
                    {t.askAiService}
                  </button>
                </div>
                
                <h3 className="text-3xl lg:text-4xl font-black text-blue-950 dark:text-white mb-6 tracking-tight">{translateLocalized(s.title)}</h3>
                <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed mb-10 font-medium">
                  {translateLocalized(SERVICES.find(orig => orig.id === s.id)?.description || {})}
                </p>

                <div className="grid md:grid-cols-2 gap-10 mb-12">
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">{t.serviceIncludes}</p>
                    <ul className="space-y-3">
                      {translateLocalizedArray(s.includes).map((item, i) => (
                        <li key={i} className="flex items-center text-sm font-bold text-slate-600 dark:text-slate-300">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">{t.keyBenefits}</p>
                    <ul className="space-y-3">
                      {translateLocalizedArray(s.benefits).map((benefit, i) => (
                        <li key={i} className="flex items-center text-sm font-bold text-slate-600 dark:text-slate-300">
                          <span className="text-blue-500 mr-3">✓</span> {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button 
                  onClick={() => onNavigate('/contact')}
                  className="w-full bg-blue-950 dark:bg-slate-700 text-white py-6 rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all shadow-xl active:scale-95"
                >
                  {t.requestSpecificQuote}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Process - Restored Elite Visualization */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24">
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">{translateString("How We Operate")}</span>
            <h2 className="text-4xl lg:text-6xl font-black text-blue-950 dark:text-white tracking-tighter">{t.processTitle}</h2>
          </div>
          
          <div className="relative">
            {/* Desktop Connector Line */}
            <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-200 dark:via-blue-900/40 to-transparent -z-0"></div>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-12 relative z-10">
              {PROCESS_STEPS.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="w-24 h-24 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-xl flex items-center justify-center text-4xl mb-8 border border-slate-100 dark:border-slate-800 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
                    {step.icon}
                  </div>
                  <div className="absolute -top-4 -right-2 bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    {idx + 1}
                  </div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-blue-950 dark:text-white mb-4 leading-tight">{translateLocalized(step.title)}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold leading-relaxed">{translateLocalized(step.desc)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Advantage - Immersive Section */}
      <section className="py-24 bg-blue-950 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-blue-900/20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-blue-400 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">{translateString("Digital Core")}</span>
              <h2 className="text-4xl lg:text-7xl font-black tracking-tighter mb-8">{t.techAdvantageTitle}</h2>
              <p className="text-xl text-blue-100/60 font-medium leading-relaxed mb-12">
                {translateString("We leverage machine learning and IoT integration to ensure every shipment in the Arham network is visible, secure, and optimized for speed.")}
              </p>
              <button 
                onClick={() => triggerChatWithPrompt(translateString("How does Arham Exim use technology to prevent port congestion delays?"))}
                className="bg-white text-blue-950 px-10 py-5 rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-blue-50 transition-all active:scale-95"
              >
                {translateString("Learn About Arham AI")}
              </button>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {TECH_ADVANTAGES.map((tech, idx) => (
                <div key={idx} className={`p-10 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3.5rem] hover:bg-white/10 transition-all group ${idx === 1 ? 'sm:translate-y-12' : ''}`}>
                  <div className="text-5xl mb-8 group-hover:scale-110 transition-transform">{tech.icon}</div>
                  <h4 className="text-2xl font-black mb-4 tracking-tight">{translateLocalized(tech.title)}</h4>
                  <p className="text-blue-100/50 text-sm font-semibold leading-relaxed">{translateLocalized(tech.desc)}</p>
                </div>
              ))}
              <div className="p-10 bg-blue-600 rounded-[3.5rem] shadow-2xl shadow-blue-600/20 flex flex-col justify-center items-center text-center">
                 <p className="text-4xl font-black mb-2">99.9%</p>
                 <p className="text-white/80 text-[10px] font-black uppercase tracking-widest">{translateString("Uptime Visibility")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve - Restored & Polished */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">{translateString("Market Segments")}</span>
            <h2 className="text-4xl lg:text-6xl font-black text-blue-950 dark:text-white tracking-tighter mb-4">{t.industries}</h2>
            <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">{t.industryNote}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {INDUSTRIES.map(ind => (
              <div 
                key={ind.id} 
                className="p-10 bg-slate-50 dark:bg-slate-800 rounded-[3rem] border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center group hover:bg-blue-600 transition-all duration-500 shadow-sm hover:shadow-2xl hover:-translate-y-2"
              >
                <div className="text-6xl mb-8 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">{ind.icon}</div>
                <h4 className="text-base font-black text-blue-950 dark:text-white group-hover:text-white transition-colors leading-tight tracking-tight">
                  {translateLocalized(ind.name)}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics Partners - Restored Branding */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-[10px] font-black text-slate-400 dark:text-slate-500 text-center mb-16 uppercase tracking-[0.4em]">{t.partnersTitle}</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-32 opacity-40 grayscale dark:invert hover:opacity-100 hover:grayscale-0 transition-all duration-700">
            {LOGISTICS_PARTNERS.map(partner => (
              <img key={partner.name} src={partner.logo} alt={partner.name} className="h-8 md:h-12 w-auto object-contain" />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Conversion CTA */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 bg-blue-600 rounded-[4rem] p-16 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
          <h2 className="text-4xl md:text-5xl font-black mb-12 relative z-10 tracking-tighter">{t.readyToMove}</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <button 
              onClick={() => onNavigate('/contact')}
              className="bg-blue-950 text-white px-12 py-6 rounded-[2rem] font-black text-lg hover:shadow-2xl transition-all active:scale-95"
            >
              {t.getStarted}
            </button>
            <button 
              onClick={() => triggerChatWithPrompt(translateString("Compare air and sea freight for urgent machinery components."))}
              className="bg-white text-blue-600 px-12 py-6 rounded-[2rem] font-black text-lg hover:shadow-2xl transition-all active:scale-95"
            >
              {t.talkToAi}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
