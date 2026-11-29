import { useEffect } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbientMotionLayer } from './components/AmbientMotionLayer';
import { BeyondSection } from './components/BeyondSection';
import { CodeShowcaseSection } from './components/CodeShowcaseSection';
import { ContactSection } from './components/ContactSection';
import { DesktopCursorGlow } from './components/DesktopCursorGlow';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroReveal } from './components/IntroReveal';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

const TITLE_BY_LANGUAGE = {
  en: 'Michael Muriuki — Technology, AI & Pharmaceutical Sciences',
  sw: 'Michael Muriuki — Teknolojia, Akili Bandia na Sayansi ya Famasia',
  fr: 'Michael Muriuki — Technologie, IA et Sciences Pharmaceutiques',
  es: 'Michael Muriuki — Tecnología, IA y Ciencias Farmacéuticas',
} as const;

function SeoMetadataSync() {
  const { language } = useLanguage();

  useEffect(() => {
    document.title = TITLE_BY_LANGUAGE[language] ?? TITLE_BY_LANGUAGE.en;

    const absoluteUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = absoluteUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = absoluteUrl;

    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (ogImage && ogImage.getAttribute('content')?.startsWith('/')) {
      ogImage.content = `${window.location.origin}${ogImage.getAttribute('content')}`;
    }
    const twImage = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twImage && twImage.getAttribute('content')?.startsWith('/')) {
      twImage.content = `${window.location.origin}${twImage.getAttribute('content')}`;
    }
  }, [language]);

  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <SeoMetadataSync />
      <div className="relative min-h-screen bg-[#09090D] text-white">
        <IntroReveal />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#4A071F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <AmbientMotionLayer />
        <DesktopCursorGlow />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ExpertiseSection />
          <ProjectsSection />
          <JourneySection />
          <TechStackSection />
          <CodeShowcaseSection />
          <BeyondSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
}
