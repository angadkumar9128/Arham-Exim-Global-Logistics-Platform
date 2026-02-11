
import React, { useState } from 'react';
import { Language, InquiryFormData } from '../types';
import { TRANSLATIONS, SERVICES } from '../constants';
import { useI18nText } from '../services/i18nText';

interface InquiryFormProps {
  currentLang: Language;
}

const InquiryForm: React.FC<InquiryFormProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang];
  const { translateLocalized, translateString } = useI18nText();
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceType: '',
    origin: '',
    destination: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // SAFE EXTENSION: Trigger EmailJS notifications asynchronously
    import("../services/emailService").then(module => {
      module.sendContactEmails(formData);
    });

    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-[3.5rem] shadow-2xl text-center border border-green-100 dark:border-green-900/30 animate-in zoom-in-95">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8">
          <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl md:text-3xl font-black text-blue-950 dark:text-white mb-4">{translateString("Inquiry Received")}</h3>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-8">
          {translateString("Our team will reach out within 2 business hours.")}
        </p>
        <button onClick={() => { setIsSubmitted(false); }} className="bg-blue-600 text-white px-8 md:px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest">{translateString("Done")}</button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 md:p-10 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl border border-slate-100 dark:border-slate-700 w-full transition-colors duration-300">
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="name" required value={formData.name} onChange={handleChange} className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-white" placeholder={t.formName} />
            <input name="company" required value={formData.company} onChange={handleChange} className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-white" placeholder={t.formCompany} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-white" placeholder={t.formEmail} />
            <input name="phone" required value={formData.phone} onChange={handleChange} className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-white" placeholder={t.formPhone} />
          </div>
          <select name="serviceType" required value={formData.serviceType} onChange={handleChange} className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-white">
            <option value="">{t.formService}</option>
            {SERVICES.map(s => <option key={s.id} value={s.id}>{translateLocalized(s.title)}</option>)}
          </select>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="origin" required value={formData.origin} onChange={handleChange} className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-white" placeholder={t.formOrigin} />
            <input name="destination" required value={formData.destination} onChange={handleChange} className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-white" placeholder={t.formDest} />
          </div>
          <textarea name="message" rows={4} value={formData.message} onChange={handleChange} className="w-full p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-white resize-none" placeholder={translateString("Requirements...")}></textarea>
          <button type="submit" className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20">{t.formSubmit}</button>
        </div>
      </form>
    </div>
  );
};

export default InquiryForm;
