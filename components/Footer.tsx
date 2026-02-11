
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, NAV_ITEMS } from '../constants';
import { useI18nText } from '../services/i18nText';

interface FooterProps {
  currentLang: Language;
  onNavigate: (path: string) => void;
}

const Footer: React.FC<FooterProps> = ({ currentLang, onNavigate }) => {
  const t = TRANSLATIONS[currentLang];
  const { translateLocalized, translateString } = useI18nText();

  return (
    <footer className="bg-blue-950 py-24 text-slate-400 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <span className="text-3xl font-black text-white tracking-tighter">ARHAM<span className="text-blue-500">EXIM</span></span>
            <p className="mt-8 text-lg max-w-sm leading-relaxed text-slate-500">
              {translateLocalized({ en: "A global leader in supply chain orchestration, compliance-first customs brokerage, and multi-modal logistics.", zh: "全球领先的供应链协调者，合规优先的报关经纪及多式联运物流专家。" })}
            </p>
          </div>
          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-8">{translateString("Quick Links")}</h4>
            <nav className="flex flex-col space-y-4">
              {NAV_ITEMS.map(item => (
                <button 
                  key={item.path} 
                  onClick={() => onNavigate(item.path)} 
                  className="text-left text-sm hover:text-white transition-colors"
                >
                  {translateLocalized(item.label)}
                </button>
              ))}
              <button 
                onClick={() => onNavigate('/admin')} 
                className="text-left text-blue-500/50 hover:text-blue-500 text-[10px] font-black uppercase tracking-widest"
              >
                {translateString("Admin Portal")}
              </button>
            </nav>
          </div>
          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-8">{translateString("Global Compliance")}</h4>
            <div className="space-y-4 text-sm">
              <p>{translateString("AEO Certified Broker")}</p>
              <p>{translateString("Customs Authorized (India)")}</p>
              <p>{translateString("IATA / FIATA Partner")}</p>
            </div>
          </div>
        </div>
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.2em]">{t.footerText}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
