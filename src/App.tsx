import { useEffect, useRef } from 'react';
import { TopNav } from './components/layout/TopNav';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExploringSection } from './components/sections/ExploringSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { CustomCursor } from './components/ui/CustomCursor';

export default function App() {
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = window.innerHeight || 900;
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / heroHeight, 0), 1.5);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <CustomCursor />
      <TopNav />
      <main>
        <HeroSection scrollProgressRef={scrollProgressRef} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExploringSection />
        <EducationSection />
      </main>
      <ContactSection />
    </div>
  );
}
