import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectShowcase from './components/ProjectShowcase';
import CapabilitiesBento from './components/CapabilitiesBento';
import ExperienceTimeline from './components/ExperienceTimeline';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function applyTheme(nextTheme) {
  document.documentElement.setAttribute('data-theme', nextTheme);
  localStorage.setItem('portfolio-theme', nextTheme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', nextTheme === 'dark' ? '#0E0E10' : '#F4F3EF');
  }
}

export default function App() {
  // Dark-First Precision Engineering: default to dark unless the user explicitly saved light
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      applyTheme(theme);
    } catch {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }, [theme]);

  const toggleTheme = (event) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    document.documentElement.style.setProperty('--theme-x', `${x}px`);
    document.documentElement.style.setProperty('--theme-y', `${y}px`);

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof document.startViewTransition === 'function' && !prefersReduced) {
      document.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
        applyTheme(nextTheme);
      });
    } else {
      setTheme(nextTheme);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="arch-grid-bg relative min-h-screen bg-canvas text-ink">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <ProjectShowcase />
          <CapabilitiesBento />
          <ExperienceTimeline />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
