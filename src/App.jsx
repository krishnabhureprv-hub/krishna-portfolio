import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import SelectedWork from './components/sections/SelectedWork';
import Capabilities from './components/sections/Capabilities';
import Experience from './components/sections/Experience';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import CommandPalette from './components/ui/CommandPalette';
import { useActiveSection } from './hooks/useActiveSection';
import { useRouter } from './hooks/useRouter';
import { useTheme } from './hooks/useTheme';

const CaseStudyPage = lazy(() => import('./components/projects/CaseStudyPage'));

const SECTION_IDS = ['work', 'experience', 'about', 'contact'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { pathname, navigate } = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const isCaseStudy = pathname.startsWith('/work/');
  const caseSlug = isCaseStudy ? pathname.replace('/work/', '').split('/')[0] : null;
  const activeSection = useActiveSection(SECTION_IDS, !isCaseStudy);

  const notify = useCallback((message) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-ink">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
          onNavigate={navigate}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {isCaseStudy ? (
            <Suspense
              fallback={
                <div className="container-editorial py-28 text-[15px] text-ink-muted">
                  Loading case study...
                </div>
              }
            >
              <CaseStudyPage slug={caseSlug} onNavigate={navigate} />
            </Suspense>
          ) : (
            <>
              <Hero onNavigate={navigate} />
              <SelectedWork onNavigate={navigate} />
              <Capabilities onNavigate={navigate} />
              <Experience />
              <About />
              <Contact />
            </>
          )}
        </main>

        <Footer onNavigate={navigate} />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={navigate}
          onNotify={notify}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.18 }}
              className="floating-dialog fixed right-5 bottom-5 z-[95] px-4 py-2.5 text-[13px] font-medium text-ink"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
