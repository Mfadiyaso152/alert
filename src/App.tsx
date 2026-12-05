import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Language, SectionId } from './types/alert';
import { UI_COPY } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SafetyGuideSection } from './components/SafetyGuideSection';
import { GetInvolvedSection } from './components/GetInvolvedSection';
import { Footer } from './components/Footer';

const SECTION_IDS: SectionId[] = ['home', 'about', 'guide', 'get-involved'];

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<SectionId>('home');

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (SECTION_IDS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleNavigate = useCallback((id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F1D29]">
        <Navbar
          lang={lang}
          activeSection={activeSection}
          onToggleLanguage={handleToggleLanguage}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          <HeroSection lang={lang} onNavigate={handleNavigate} />
          <AboutSection lang={lang} />
          <SafetyGuideSection lang={lang} />
          <GetInvolvedSection lang={lang} />
        </main>

        <Footer
          lang={lang}
          onToggleLanguage={handleToggleLanguage}
          onNavigate={handleNavigate}
        />
      </div>
    </MotionConfig>
  );
}
