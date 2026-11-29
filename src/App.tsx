import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { LeadershipSection } from './components/LeadershipSection';
import { AchievementsSection } from './components/AchievementsSection';
import { JourneyProcessSection } from './components/JourneyProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal, ModalKey } from './components/CaseStudyModal';
import { CustomCursor, KineticMarquee } from './components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [modalKey, setModalKey] = useState<ModalKey>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 24,
          opacity: 0.85,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'bottom 8%',
            toggleActions: 'play reverse play reverse',
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen flex flex-col overflow-x-clip bg-surface">
        <CustomCursor />
        <Navbar />
        <main className="flex-1">
          <HeroSection onOpenResume={() => setModalKey('resume')} />
          <KineticMarquee />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onOpenCaseStudy={(id) => setModalKey(id)} />
          <ServicesSection />
          <JourneyProcessSection />
          <LeadershipSection />
          <AchievementsSection />
          <ContactSection />
        </main>
        <Footer />
        <CaseStudyModal modalKey={modalKey} onClose={() => setModalKey(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
