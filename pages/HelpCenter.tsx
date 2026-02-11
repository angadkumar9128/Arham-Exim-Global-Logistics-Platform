
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, HELP_CAPABILITIES, HELP_STEPS } from '../constants';
import { useI18nText } from '../services/i18nText';

interface HelpCenterProps {
  currentLang: Language;
  triggerChatWithPrompt: (prompt: string) => void;
  onNavigate: (path: string) => void;
}

const HelpCenter: React.FC<HelpCenterProps> = ({ currentLang, triggerChatWithPrompt, onNavigate }) => {
  const t = TRANSLATIONS[currentLang];
  const { translateLocalized, translateString } = useI18nText();

  return (
    <div className="animate-in fade-in duration-700">
      <section className="relative py-32 lg:py-48 bg-blue-950 overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <h1 className="text-5xl lg:text-7xl font-black mb-8 relative z-10 tracking-tighter">{t.helpCenterHeroTitle}</h1>
        <p className="text-xl text-blue-100/80 max-w-2xl mx-auto relative z-10 font-medium">{t.helpCenterHeroSub}</p>
        <div className="mt-12 relative z-10">
          <button onClick={() => triggerChatWithPrompt(translateString("Hello Arham AI, how can you help me today?"))} className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:shadow-xl transition-all active:scale-95">{t.startAiChat}</button>
        </div>
      </section>

      <section className="py-24 px-4 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-black text-blue-950 dark:text-white mb-4">{t.capabilitiesTitle}</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HELP_CAPABILITIES.map((cap) => (
              <div key={cap.id} onClick={() => triggerChatWithPrompt(translateString(cap.prompt))} className="group p-10 bg-slate-50 dark:bg-slate-800 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-2xl transition-all cursor-pointer">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{cap.icon}</div>
                <h3 className="text-2xl font-black text-blue-950 dark:text-white mb-4">{translateLocalized(cap.title)}</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium mb-8 leading-relaxed">{translateLocalized(cap.desc)}</p>
                <div className="text-blue-600 font-black text-xs uppercase tracking-widest flex items-center group-hover:translate-x-2 transition-transform">
                  {t.startAiChat} →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-4xl font-black text-blue-950 dark:text-white mb-4">{t.howToUseTitle}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {HELP_STEPS.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-xl font-black mb-8 relative z-10 shadow-lg shadow-blue-600/20">
                  {i + 1}
                </div>
                <h4 className="text-xl font-black text-blue-950 dark:text-white mb-4">{translateLocalized(step.title)}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-xs font-medium">{translateLocalized(step.desc)}</p>
                {i < HELP_STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[65%] w-[70%] h-px bg-slate-200 dark:bg-slate-800"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HelpCenter;
