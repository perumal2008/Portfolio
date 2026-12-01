import { useCallback, useEffect, useMemo, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioAssistant } from './components/PortfolioAssistant';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Toast } from './components/Toast';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const {
    personal,
    education,
    skillCategories,
    coreInterests,
    projects,
    contact,
    navigation,
  } = PORTFOLIO_DATA;

  const sectionIds = useMemo(() => navigation.map((item) => item.id), [navigation]);
  const activeSection = useActiveSection(sectionIds);

  const [assistantOpen, setAssistantOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = window.setTimeout(() => setToastMessage(''), 4200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="app-shell">
      <div className="ambient-backdrop" aria-hidden="true" />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        personal={personal}
        navigation={navigation}
        activeSection={activeSection}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <main id="main-content">
        <Hero
          personal={personal}
          education={education}
          skillCategories={skillCategories}
          onOpenAssistant={() => setAssistantOpen(true)}
        />

        <About
          personal={personal}
          education={education}
          coreInterests={coreInterests}
        />

        <Skills
          skillCategories={skillCategories}
          coreInterests={coreInterests}
        />

        <Projects projects={projects} onNotify={showToast} />

        <Education education={education} />

        <Contact contact={contact} onNotify={showToast} />
      </main>

      <Footer personal={personal} contact={contact} onNotify={showToast} />

      <PortfolioAssistant
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </div>
  );
}
