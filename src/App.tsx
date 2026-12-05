import { useEffect, useState } from 'react';
import { Language } from './types/alert';
import { UI_COPY } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SafetyGuideSection } from './components/SafetyGuideSection';
import { GetInvolvedSection } from './components/GetInvolvedSection';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = UI_COPY.seo[lang].title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', UI_COPY.seo[lang].description);
    }
  }, [lang]);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F1D29]">
      <Navbar lang={lang} onToggleLanguage={handleToggleLanguage} />

      <main className="flex-1">
        <HeroSection lang={lang} />
        <AboutSection lang={lang} />
        <SafetyGuideSection lang={lang} />
        <GetInvolvedSection lang={lang} />
      </main>

      <Footer lang={lang} onToggleLanguage={handleToggleLanguage} />
    </div>
  );
}
