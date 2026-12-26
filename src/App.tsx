import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AffiliationsSection } from './components/AffiliationsSection';
import { AmbientBackground } from './components/AmbientBackground';
import { ContactSection } from './components/ContactSection';
import { EventsSection } from './components/EventsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingDock } from './components/FloatingDock';
import { HackathonsSection } from './components/HackathonsSection';
import { HeroSection } from './components/HeroSection';
import { McpAgentProvider } from './components/McpAgentContext';
import { McpAgentDrawer } from './components/McpAgentDrawer';
import { McpAgentSection } from './components/McpAgentSection';
import { ProgrammingSection } from './components/ProgrammingSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { SITE } from './data/portfolio';

export default function App() {
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowDock(true), 1600);
    const onScroll = () => {
      if (window.scrollY > 250) setShowDock(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <McpAgentProvider>
      <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
        <AmbientBackground />
        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <ProgrammingSection />
          <HackathonsSection />
          <EventsSection />
          <AffiliationsSection />
          <McpAgentSection />
          <ContactSection />
          <footer className="py-7 border-t border-blue-500/10 pb-24">
            <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
              <p>© {new Date().getFullYear()} {SITE.copyrightName}. All Rights Reserved.</p>
            </div>
          </footer>
        </main>
        {showDock && <FloatingDock />}
        <McpAgentDrawer />
      </div>
    </McpAgentProvider>
  );
}
