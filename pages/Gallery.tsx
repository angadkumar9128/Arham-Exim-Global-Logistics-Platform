
import React, { useState, useEffect } from 'react';
import { Language, GalleryImage } from '../types';
import { TRANSLATIONS } from '../constants';
import { useI18nText } from '../services/i18nText';

interface GalleryProps {
  currentLang: Language;
  gallery: GalleryImage[];
  onNavigate: (path: string) => void;
}

const Gallery: React.FC<GalleryProps> = ({ currentLang, gallery, onNavigate }) => {
  const t = TRANSLATIONS[currentLang];
  const { translateLocalized, translateString } = useI18nText();
  const [lightboxImg, setLightboxImg] = useState<GalleryImage | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    if (lightboxImg) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [lightboxImg]);

  return (
    <div className="animate-in fade-in duration-1000">
      {/* Gallery Hero - Cinematic Entry */}
      <section className="relative py-32 lg:py-56 bg-blue-950 overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 via-blue-950/90 to-blue-950"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center px-4 py-2 bg-blue-600/20 backdrop-blur-xl rounded-full text-blue-300 text-[10px] font-black tracking-[0.3em] mb-8 border border-blue-500/30 uppercase">
             {t.galleryTitle}
          </div>
          <h1 className="text-5xl lg:text-8xl font-black mb-8 tracking-tighter leading-tight">{t.galleryHeroTitle}</h1>
          <p className="text-xl lg:text-2xl text-blue-100/70 relative z-10 max-w-3xl mx-auto font-medium leading-relaxed">
            {t.galleryHeroSub}
          </p>
        </div>
      </section>

      {/* Main Gallery Grid - Premium Staggered Effect */}
      <section className="py-24 px-4 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {gallery.map((img, idx) => (
              <article 
                key={img.id} 
                onClick={() => setLightboxImg(img)} 
                className={`group cursor-pointer relative rounded-[3rem] overflow-hidden bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)] ${idx % 3 === 1 ? 'md:translate-y-8' : ''}`}
              >
                <div className="overflow-hidden aspect-[4/3] bg-slate-200 dark:bg-slate-700 relative">
                   {/* Loader Placeholder Animation */}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 animate-pulse"></div>
                  
                  <img 
                    src={img.url} 
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 relative z-10" 
                    alt={translateLocalized(img.caption)}
                  />
                  
                  {/* Premium Interaction Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-950/20 to-transparent p-10 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="w-12 h-1 bg-blue-500 rounded-full mb-6"></div>
                      <p className="text-white font-black text-2xl mb-3 tracking-tight">{translateLocalized(img.caption)}</p>
                      <div className="flex items-center text-blue-400 text-[10px] font-black uppercase tracking-[0.25em]">
                         {translateString("View Full Asset")} <span className="ml-3 text-lg">⊕</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Immersive Lightbox Experience */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 z-[200] bg-blue-950/98 backdrop-blur-3xl flex items-center justify-center p-4 lg:p-20 animate-in fade-in duration-500" 
          onClick={() => setLightboxImg(null)}
          role="dialog"
          aria-modal="true"
        >
          {/* Elite Close Button */}
          <button 
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-all z-[210] p-4 bg-white/5 hover:bg-white/10 rounded-full"
            onClick={() => setLightboxImg(null)}
            aria-label={translateString("Close Asset View")}
          >
            <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          <div className="relative max-w-7xl w-full h-full flex flex-col items-center justify-center gap-12" onClick={e => e.stopPropagation()}>
            <div className="relative w-full max-h-[75vh] group/lightbox">
              <div className="absolute -inset-4 bg-blue-600/10 rounded-[4rem] blur-2xl -z-10"></div>
              <img 
                src={lightboxImg.url} 
                className="rounded-[3rem] w-full h-full max-h-[75vh] object-contain shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10" 
                alt={translateString("Detailed Infrastructure Visual")} 
              />
            </div>
            
            <div className="text-center max-w-2xl animate-in slide-in-from-bottom-8 duration-700 delay-200">
              <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4">{translateString("Infrastructure Milestone")}</p>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">{translateLocalized(lightboxImg.caption)}</h2>
              <div className="flex justify-center space-x-4">
                <div className="px-5 py-2.5 bg-white/5 rounded-full text-[9px] font-black text-white/40 uppercase tracking-widest border border-white/5">
                  {translateString("Strategic Hub")}
                </div>
                <div className="px-5 py-2.5 bg-white/5 rounded-full text-[9px] font-black text-white/40 uppercase tracking-widest border border-white/5">
                  {translateString("Enterprise Logistics")}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Conversion Section */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-blue-600 rounded-[4rem] p-12 lg:p-24 border border-blue-500 shadow-2xl text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
             <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-12 tracking-tighter leading-tight">{t.readyToMove}</h2>
             <div className="flex flex-wrap justify-center gap-6">
                <button 
                  onClick={() => onNavigate('/contact')} 
                  className="bg-blue-950 text-white px-12 py-6 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:shadow-2xl transition-all active:scale-95"
                >
                  {t.getStarted}
                </button>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
