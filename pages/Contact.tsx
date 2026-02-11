
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, INDIA_BRANCHES, ABROAD_BRANCHES } from '../constants';
import { useI18nText } from '../services/i18nText';
import InquiryForm from '../components/InquiryForm';
import MapView from '../components/MapView';

interface ContactProps {
  currentLang: Language;
}

const Contact: React.FC<ContactProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];
  const { translateLocalized, translateString } = useI18nText();
  const hqAddress = "276, ‘B’ Wing, Fortune Landmark, GIDC, Vapi Dist – Valsad, Gujarat";

  return (
    <div className="animate-in fade-in duration-700">
      <section className="relative py-32 lg:py-52 bg-blue-950 overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl lg:text-8xl font-black mb-8 tracking-tighter leading-none">{t.contactHeroTitle}</h1>
          <p className="text-xl lg:text-2xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed font-medium">{t.contactHeroSub}</p>
        </div>
      </section>

      <section className="py-24 px-4 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          <div className="space-y-16">
            <div className="p-10 bg-slate-50 dark:bg-slate-800 rounded-[3rem] border border-slate-100 dark:border-slate-700 shadow-sm">
              <h3 className="text-2xl font-black text-blue-950 dark:text-white mb-8">{translateString("Support Center")}</h3>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.emailUs}</p>
                  <a href="mailto:info@arhamexim.com" className="text-lg font-black text-blue-600 hover:text-blue-700 transition-colors block">info@arhamexim.com</a>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.callUs}</p>
                  <a href="tel:+912602400000" className="text-lg font-black text-blue-600 hover:text-blue-700 transition-colors block">+91 260 2400000</a>
                </div>
              </div>
            </div>
            <MapView address={hqAddress} />
            
            {/* Branches Grid */}
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 mb-6">{t.indiaBranches}</h4>
                {INDIA_BRANCHES.map((b, i) => (
                  <div key={i} className="bg-slate-50 dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 mb-4">
                    <p className="font-black text-blue-950 dark:text-white mb-2">{translateLocalized(b.name)}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{translateLocalized(b.address)}</p>
                    <p className="text-[10px] font-black text-blue-600">{b.phone}</p>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 mb-6">{t.abroadBranches}</h4>
                {ABROAD_BRANCHES.map((b, i) => (
                  <div key={i} className="bg-slate-50 dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 mb-4">
                    <p className="font-black text-blue-950 dark:text-white mb-2">{translateLocalized(b.name)}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{translateLocalized(b.address)}</p>
                    <p className="text-[10px] font-black text-blue-600">{b.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-28 h-fit space-y-12">
            <h2 className="text-4xl lg:text-5xl font-black text-blue-950 dark:text-white tracking-tighter">{translateString("Connect With Us")}</h2>
            <InquiryForm currentLang={currentLang}/>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
