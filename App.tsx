
import React, { useState, useEffect } from 'react';
import { GalleryImage } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { INITIAL_GALLERY } from './constants';
import { useLanguage } from './context/LanguageContext';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import HelpCenter from './pages/HelpCenter';

const App: React.FC = () => {
  const { selectedLang, setLanguage } = useLanguage();

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('arham_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'light';
  });

  const [currentPath, setCurrentPath] = useState('/');
  const [chatInitialPrompt, setChatInitialPrompt] = useState<string | undefined>(undefined);
  
  const [gallery, setGallery] = useState<GalleryImage[]>(() => {
    const saved = localStorage.getItem('arham_gallery');
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const [isAdminAuth, setIsAdminAuth] = useState(() => sessionStorage.getItem('arham_admin_token') === 'active');

  useEffect(() => {
    localStorage.setItem('arham_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('arham_gallery', JSON.stringify(gallery));
  }, [gallery]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const triggerChatWithPrompt = (prompt: string) => {
    setChatInitialPrompt(prompt);
    const toggle = document.getElementById('chatbot-toggle');
    if (toggle) toggle.click();
  };

  const handleAdminLogin = (user: string, pass: string) => {
    if (user === 'admin' && pass === 'admin123') {
      setIsAdminAuth(true);
      sessionStorage.setItem('arham_admin_token', 'active');
    } else {
      alert("Invalid credentials.");
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuth(false);
    sessionStorage.removeItem('arham_admin_token');
    setCurrentPath('/gallery');
  };

  const renderContent = () => {
    switch (currentPath) {
      case '/':
        return <Home currentLang={selectedLang} onNavigate={setCurrentPath} triggerChatWithPrompt={triggerChatWithPrompt} />;
      case '/about':
        return <About currentLang={selectedLang} onNavigate={setCurrentPath} triggerChatWithPrompt={triggerChatWithPrompt} />;
      case '/services':
        return <Services currentLang={selectedLang} onNavigate={setCurrentPath} triggerChatWithPrompt={triggerChatWithPrompt} />;
      case '/gallery':
        return <Gallery currentLang={selectedLang} gallery={gallery} onNavigate={setCurrentPath} />;
      case '/help':
        return <HelpCenter currentLang={selectedLang} triggerChatWithPrompt={triggerChatWithPrompt} onNavigate={setCurrentPath} />;
      case '/contact':
        return <Contact currentLang={selectedLang} />;
      case '/admin':
        return (
          <Admin 
            currentLang={selectedLang} 
            gallery={gallery} 
            setGallery={setGallery} 
            isAdminAuth={isAdminAuth} 
            onLogin={handleAdminLogin} 
            onLogout={handleAdminLogout} 
          />
        );
      default:
        return <Home currentLang={selectedLang} onNavigate={setCurrentPath} triggerChatWithPrompt={triggerChatWithPrompt} />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'} ${selectedLang === 'zh' || selectedLang === 'zh-CN' ? 'chinese-text' : ''}`}>
      <Header 
        currentLang={selectedLang} 
        onLangChange={setLanguage} 
        onNavigate={setCurrentPath} 
        currentPath={currentPath}
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      <main className="pt-16 lg:pt-[104px] transition-all duration-300">
        {renderContent()}
      </main>
      <Footer currentLang={selectedLang} onNavigate={setCurrentPath} />
      <Chatbot currentLang={selectedLang} initialPrompt={chatInitialPrompt} onPromptReset={() => setChatInitialPrompt(undefined)}/>
    </div>
  );
};

export default App;
